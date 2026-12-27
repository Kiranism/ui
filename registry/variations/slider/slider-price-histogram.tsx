/**
 * @title Price slider with histogram
 * @description Filter a price distribution with a range and numeric inputs.
 * @tags slider, range, controls
 */
"use client"

import { useState } from "react"
import { Slider } from "@/registry/components/slider-control"
import {
  NumberInput,
  NumberInputGroup,
  NumberInputControl,
} from "@/registry/components/number-input"
import { Button } from "@/components/ui/button"

// Inventory at each advertised nightly rate. Both endpoints are inclusive.
const offers = [
  1, 3, 5, 4, 9, 11, 8, 12, 14, 8, 7, 6, 8, 4, 6, 5, 3, 4, 2, 3, 1,
].map((rooms, index) => ({ price: 60 + index * 10, rooms }))
const lowest = offers[0].price
const highest = offers[offers.length - 1].price
const peak = Math.max(...offers.map((offer) => offer.rooms))

export default function NightlyRateFilter() {
  const [range, setRange] = useState([lowest, highest])
  const [low, high] = range
  const [applied, setApplied] = useState<number | null>(null)
  const count = offers.reduce(
    (sum, { price, rooms }) =>
      price >= low && price <= high ? sum + rooms : sum,
    0
  )
  function preview(prices: number[]) {
    setRange(prices)
    setApplied(null)
  }
  return (
    <fieldset className="grid w-full min-w-0 gap-3">
      <legend className="mb-2 text-sm font-medium">Nightly rate</legend>
      <div>
        <div aria-hidden="true" className="flex h-14 items-end gap-0.5 px-1">
          {offers.map(({ rooms, price }) => (
            <div
              key={price}
              style={{ height: (rooms / peak) * 100 + "%" }}
              className={`flex-1 rounded-t-sm ${price >= low && price <= high ? "bg-primary/70" : "bg-muted"}`}
            />
          ))}
        </div>
        <Slider
          thumbLabels={["Minimum price", "Maximum price"]}
          value={range}
          onValueChange={preview}
          min={lowest}
          max={highest}
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        {["Minimum", "Maximum"].map((label, index) => (
          <NumberInput
            key={label}
            locale="en-US"
            format={{
              currency: "USD",
              style: "currency",
              maximumFractionDigits: 0,
            }}
            min={index === 0 ? lowest : low}
            max={index === 0 ? high : highest}
            value={range[index]}
            onValueChange={(price) => {
              if (price !== null)
                preview(
                  index === 0
                    ? [Math.min(price, high), high]
                    : [low, Math.max(price, low)]
                )
            }}
          >
            <NumberInputGroup>
              <NumberInputControl
                aria-label={`Enter ${label.toLowerCase()} price`}
              />
            </NumberInputGroup>
          </NumberInput>
        ))}
      </div>
      <Button disabled={count === 0} onClick={() => setApplied(count)}>
        {count
          ? `Show ${count} ${count === 1 ? "room" : "rooms"}`
          : "No rooms available"}
      </Button>
      {applied !== null && (
        <output className="text-center text-xs text-muted-foreground">
          Showing {applied} {applied === 1 ? "room" : "rooms"} from{" "}
          {`$${low} to $${high}`}
        </output>
      )}
    </fieldset>
  )
}
