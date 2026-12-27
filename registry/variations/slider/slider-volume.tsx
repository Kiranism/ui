/**
 * @title Slider with icons
 * @description Show volume with icons at the ends of the track.
 * @tags slider, range, controls
 */
"use client"

import { Volume2Icon, VolumeXIcon } from "lucide-react"
import { Slider, SliderValue } from "@/registry/components/slider-control"

export default function Example() {
  return (
    <Slider
      defaultValue={25}
      thumbLabels={["Volume"]}
      aria-label="Volume"
      className="grid w-full max-w-sm grid-cols-[auto_1fr_auto] items-center gap-x-2"
    >
      <div className="col-span-3 flex justify-between text-sm">
        <span>Volume</span>
        <SliderValue />
      </div>
      <VolumeXIcon aria-hidden="true" className="size-4" />
      <Volume2Icon aria-hidden="true" className="order-1 size-4" />
    </Slider>
  )
}
