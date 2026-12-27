"use client"

import * as React from "react"

import {
  ColorPicker,
  ColorPickerControl,
  ColorPickerPanel,
} from "@/registry/components/color-picker"

const presets = [
  "#ef4444",
  "#f97316",
  "#eab308",
  "#22c55e",
  "#0ea5e9",
  "#6366f1",
  "#a855f7",
  "#ec4899",
]

export default function ColorPickerDemo() {
  const [brand, setBrand] = React.useState("#6366f1")

  return (
    <div className="flex flex-wrap items-start justify-center gap-8">
      <ColorPicker
        aria-label="Accent color"
        defaultValue="#0ea5e9"
        className="w-64 rounded-lg border p-3"
      >
        <ColorPickerPanel presets={presets} />
      </ColorPicker>
      <div className="flex w-56 flex-col gap-1.5">
        <span className="text-sm font-medium">Brand color</span>
        <ColorPicker
          aria-label="Brand color"
          format="hex"
          value={brand}
          onValueChange={(value) => setBrand(value)}
        >
          <ColorPickerControl presets={presets} />
        </ColorPicker>
        <p className="text-xs text-muted-foreground">Saved as {brand}</p>
      </div>
    </div>
  )
}
