"use client"

import * as React from "react"
import * as ColorPickerPrimitive from "@ui-sdk/react/color-picker"
import { PipetteIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cx } from "@/registry/lib/kiranism-utils"

/**
 * A color picker. The value is a CSS color string (hex by default). Compose
 * the parts you need, or use `ColorPickerControl` for a form field.
 */
function ColorPicker({
  className,
  ...props
}: React.ComponentProps<typeof ColorPickerPrimitive.ColorPicker>) {
  return (
    <ColorPickerPrimitive.ColorPicker
      className={cx(
        "flex w-full flex-col gap-3 data-disabled:pointer-events-none data-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

const thumbClasses =
  "absolute size-4 -translate-1/2 rounded-full border-2 border-white bg-(--color-picker-color) shadow-sm ring-1 ring-black/15 outline-none focus-visible:ring-3 focus-visible:ring-ring/60"

/** The saturation and brightness square, with its thumb. */
function ColorPickerArea({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ColorPickerPrimitive.ColorPickerArea>) {
  return (
    <ColorPickerPrimitive.ColorPickerArea
      className={cx(
        "relative h-36 w-full touch-none rounded-md bg-(image:--color-area-background) ring-1 ring-foreground/10 ring-inset",
        className
      )}
      {...props}
    >
      {children ?? (
        <ColorPickerPrimitive.ColorPickerAreaThumb className={thumbClasses} />
      )}
    </ColorPickerPrimitive.ColorPickerArea>
  )
}

/**
 * A slider for one channel: `channel="hue"` (default) or `"alpha"`, among
 * others. Alpha shows a checkerboard behind its gradient.
 */
function ColorPickerSlider({
  className,
  channel = "hue",
  children,
  ...props
}: React.ComponentProps<typeof ColorPickerPrimitive.ColorPickerSlider>) {
  return (
    <ColorPickerPrimitive.ColorPickerSlider
      channel={channel}
      className={cx(
        "relative h-3 w-full touch-none rounded-full ring-1 ring-foreground/10 [background:var(--color-slider-background),repeating-conic-gradient(var(--color-muted)_0_25%,var(--color-background)_0_50%)_0_0/8px_8px] ring-inset",
        className
      )}
      {...props}
    >
      {children ?? (
        <ColorPickerPrimitive.ColorPickerSliderThumb
          className={cn(thumbClasses, "top-1/2")}
        />
      )}
    </ColorPickerPrimitive.ColorPickerSlider>
  )
}

/** The current color, as a filled square. */
function ColorPickerSwatch({
  className,
  ...props
}: React.ComponentProps<typeof ColorPickerPrimitive.ColorPickerSwatch>) {
  return (
    <ColorPickerPrimitive.ColorPickerSwatch
      className={cx(
        "block size-6 shrink-0 rounded-md bg-(--color-picker-color) ring-1 ring-foreground/15 ring-inset",
        className
      )}
      {...props}
    />
  )
}

/** A text input that takes any CSS color on Enter or blur. */
function ColorPickerInput({
  className,
  ...props
}: React.ComponentProps<typeof ColorPickerPrimitive.ColorPickerInput>) {
  return (
    <ColorPickerPrimitive.ColorPickerInput
      className={cx(
        "h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 font-mono text-sm uppercase outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30",
        className
      )}
      {...props}
    />
  )
}

/** A number input for one channel, like `channel="red"`. */
function ColorPickerChannelInput({
  className,
  ...props
}: React.ComponentProps<typeof ColorPickerPrimitive.ColorPickerChannelInput>) {
  return (
    <ColorPickerPrimitive.ColorPickerChannelInput
      className={cx(
        "h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2 text-sm tabular-nums outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30",
        className
      )}
      {...props}
    />
  )
}

/** Picks a color from the screen. Hidden where the browser can't. */
function ColorPickerEyeDropper({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ColorPickerPrimitive.ColorPickerEyeDropper>) {
  return (
    <ColorPickerPrimitive.ColorPickerEyeDropper
      aria-label="Pick a color from the screen"
      className={cx(
        cn(
          buttonVariants({ variant: "outline", size: "icon" }),
          "data-unsupported:hidden"
        ),
        className
      )}
      {...props}
    >
      {children ?? <PipetteIcon aria-hidden />}
    </ColorPickerPrimitive.ColorPickerEyeDropper>
  )
}

/** Preset colors. Pass `colors`, or `ColorPickerSwatchItem`s as children. */
function ColorPickerSwatches({
  className,
  colors,
  children,
  "aria-label": ariaLabel = "Presets",
  ...props
}: React.ComponentProps<typeof ColorPickerPrimitive.ColorPickerSwatches> & {
  colors?: string[]
}) {
  return (
    <ColorPickerPrimitive.ColorPickerSwatches
      aria-label={ariaLabel}
      className={cx("flex flex-wrap gap-1.5", className)}
      {...props}
    >
      {children ??
        colors?.map((color) => (
          <ColorPickerSwatchItem key={color} value={color} />
        ))}
    </ColorPickerPrimitive.ColorPickerSwatches>
  )
}

function ColorPickerSwatchItem({
  className,
  ...props
}: React.ComponentProps<typeof ColorPickerPrimitive.ColorPickerSwatchItem>) {
  return (
    <ColorPickerPrimitive.ColorPickerSwatchItem
      className={cx(
        "size-6 cursor-pointer rounded-md bg-(--color-picker-color) ring-1 ring-foreground/15 outline-none ring-inset focus-visible:ring-3 focus-visible:ring-ring/60 data-[selected]:ring-2 data-[selected]:ring-foreground data-[selected]:ring-offset-2 data-[selected]:ring-offset-background",
        className
      )}
      {...props}
    />
  )
}

/** Area, hue and alpha sliders, eye dropper, hex input and presets. */
function ColorPickerPanel({
  presets,
  alpha = true,
}: {
  presets?: string[]
  alpha?: boolean
}) {
  return (
    <div data-slot="color-picker-panel" className="flex flex-col gap-3">
      <ColorPickerArea />
      <ColorPickerSlider channel="hue" aria-label="Hue" />
      {alpha && <ColorPickerSlider channel="alpha" aria-label="Opacity" />}
      <div className="flex items-center gap-2">
        <ColorPickerEyeDropper />
        <ColorPickerInput aria-label="Color value" />
      </div>
      {presets && presets.length > 0 && (
        <ColorPickerSwatches colors={presets} />
      )}
    </div>
  )
}

/**
 * A form field: a swatch that opens the full picker, next to a typed value.
 * Place it inside a `ColorPicker`.
 */
function ColorPickerControl({
  className,
  presets,
  alpha,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  presets?: string[]
  alpha?: boolean
}) {
  return (
    <div
      data-slot="color-picker-control"
      className={cn(
        "flex h-8 w-full min-w-0 items-center gap-1 rounded-lg border border-input bg-transparent ps-1 transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 dark:bg-input/30",
        className
      )}
      {...props}
    >
      <Popover>
        <PopoverTrigger
          aria-label="Open color picker"
          className="flex size-6 shrink-0 cursor-pointer rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <ColorPickerSwatch className="size-full" />
        </PopoverTrigger>
        <PopoverContent align="start" className="w-64 gap-3 p-3">
          {children ?? <ColorPickerPanel presets={presets} alpha={alpha} />}
        </PopoverContent>
      </Popover>
      <ColorPickerInput
        aria-label="Color value"
        className="h-full border-0 bg-transparent ps-1 focus-visible:ring-0 dark:bg-transparent"
      />
    </div>
  )
}

export {
  ColorPicker,
  ColorPickerArea,
  ColorPickerChannelInput,
  ColorPickerControl,
  ColorPickerEyeDropper,
  ColorPickerInput,
  ColorPickerPanel,
  ColorPickerSlider,
  ColorPickerSwatch,
  ColorPickerSwatches,
  ColorPickerSwatchItem,
}
