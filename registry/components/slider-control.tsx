"use client"

import type { ComponentProps, ReactNode } from "react"
import {
  Slider as SliderRoot,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from "@ui-sdk/react/slider"
import { cx } from "@/registry/lib/kiranism-utils"

type SliderProps<Value extends number | number[]> = ComponentProps<
  typeof SliderRoot<Value>
> & {
  thumbLabels: string[]
  children?: ReactNode
}

function Slider<Value extends number | number[]>({
  thumbLabels,
  children,
  className,
  "aria-label": label = thumbLabels.join(" and "),
  ...props
}: SliderProps<Value>) {
  return (
    <SliderRoot
      aria-label={label}
      className={cx(
        "w-full min-w-0 data-[orientation=vertical]:h-40 data-[orientation=vertical]:w-7",
        className
      )}
      {...props}
    >
      {children}
      <SliderControl className="flex h-7 min-w-0 touch-none items-center data-[orientation=vertical]:h-full data-[orientation=vertical]:justify-center data-disabled:opacity-50">
        <SliderTrack className="relative h-1.5 w-full rounded-full bg-muted data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5">
          <SliderIndicator className="rounded-full bg-primary" />
          {thumbLabels.map((label, index) => (
            <SliderThumb
              key={label}
              index={index}
              aria-label={label}
              className="size-4 rounded-full border border-primary bg-background shadow-xs ring-ring/50 transition-shadow hover:ring-3 has-focus-visible:ring-3"
            />
          ))}
        </SliderTrack>
      </SliderControl>
    </SliderRoot>
  )
}

export { Slider, SliderValue }
