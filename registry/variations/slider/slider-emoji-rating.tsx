/**
 * @title Emoji rating slider
 * @description Use a five-point slider with readable rating labels.
 * @tags slider, range, controls
 */
"use client"

import { Slider, SliderValue } from "@/registry/components/slider-control"

const ratings = ["Awful", "Poor", "Okay", "Good", "Amazing"]

export default function Example() {
  return (
    <Slider
      defaultValue={3}
      format={(value) => ratings[value - 1] ?? ""}
      min={1}
      max={5}
      thumbLabels={["Rate your experience"]}
      className="grid w-full max-w-sm grid-cols-[auto_1fr_auto] items-center gap-x-2"
    >
      <div className="col-span-3 flex justify-between text-sm">
        <span>Rate your experience</span>
        <SliderValue />
      </div>
      <span aria-hidden="true" className="text-xl">
        😡
      </span>
      <span aria-hidden="true" className="order-1 text-xl">
        😍
      </span>
    </Slider>
  )
}
