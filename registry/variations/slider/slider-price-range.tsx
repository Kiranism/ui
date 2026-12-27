/**
 * @title Price range slider
 * @description Show both prices while adjusting the range.
 * @tags slider, range, controls
 */
"use client"

import { useState } from "react"
import { Slider } from "@/registry/components/slider-control"

const min = 5
const max = 1240

export default function Particle() {
  const [values, setValues] = useState([min, max])

  const formatPrice = (price: number) =>
    price === max
      ? `$${price.toLocaleString("en-US")}+`
      : `$${price.toLocaleString("en-US")}`

  return (
    <fieldset className="flex w-full flex-col gap-3">
      <legend className="tabular-nums">
        From {formatPrice(values[0] ?? min)} to {formatPrice(values[1] ?? max)}
      </legend>
      <Slider
        aria-label="Price range"
        thumbLabels={["Minimum price", "Maximum price"]}
        className="flex-1"
        max={max}
        min={min}
        name="price-range"
        onValueChange={setValues}
        value={values}
      />
    </fieldset>
  )
}
