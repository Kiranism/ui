/**
 * @title Range slider with swapping thumbs
 * @description Move either thumb through its neighbor while keeping focus on the thumb being moved.
 * @tags slider, range, controls
 */
"use client"

import { useState } from "react"
import {
  Slider,
  SliderControl,
  SliderThumb,
  SliderTrack,
} from "@ui-sdk/react/slider"

export default function Particle() {
  const [first, setFirst] = useState(25)
  const [second, setSecond] = useState(75)
  const firstIsLower = first <= second
  const lower = Math.min(first, second)
  const upper = Math.max(first, second)
  const midpoint = (lower + upper) / 2
  const thumbs = [
    { id: "first", isLower: firstIsLower, value: first, setValue: setFirst },
    {
      id: "second",
      isLower: !firstIsLower,
      value: second,
      setValue: setSecond,
    },
  ]

  return (
    <div
      role="group"
      aria-label="Range with swapping thumbs"
      className="relative h-7 w-full"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-muted"
      >
        <div
          className="absolute inset-y-0 rounded-full bg-primary"
          style={{ insetInlineStart: `${lower}%`, width: `${upper - lower}%` }}
        />
      </div>
      {/* Separate SDK sliders let a focused thumb move beyond the other value. */}
      {thumbs.map(({ id, isLower, value, setValue }) => (
        <Slider
          key={id}
          value={value}
          onValueChange={setValue}
          className="pointer-events-none absolute inset-0"
        >
          <SliderControl className="flex h-full items-center">
            <SliderTrack className="h-full w-full">
              <div
                aria-hidden="true"
                className="pointer-events-auto absolute inset-y-0"
                style={
                  isLower
                    ? { insetInlineStart: 0, width: `${midpoint}%` }
                    : { insetInlineEnd: 0, width: `${100 - midpoint}%` }
                }
              />
              <SliderThumb
                aria-label={isLower ? "Minimum value" : "Maximum value"}
                className="pointer-events-auto size-4 rounded-full border border-primary bg-background shadow-xs ring-ring/50 transition-shadow focus-within:z-10 hover:ring-3 has-focus-visible:ring-3 data-[dragging]:z-10"
              />
            </SliderTrack>
          </SliderControl>
        </Slider>
      ))}
    </div>
  )
}
