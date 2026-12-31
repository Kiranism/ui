/**
 * @title Project color presets
 * @description Choose a named color from a compact palette and see it on a project marker.
 * @tags swatches, settings, color
 */
"use client"
import * as React from "react"
import {
  ColorPicker,
  ColorPickerSwatches,
  ColorPickerSwatchItem,
} from "@/registry/components/color-picker"

const colors = [
  { name: "Ocean", value: "#0369a1" },
  { name: "Mint", value: "#059669" },
  { name: "Amber", value: "#d97706" },
  { name: "Rose", value: "#e11d48" },
  { name: "Violet", value: "#7c3aed" },
]
export default function ColorPickerSwatchesVariation() {
  const [color, setColor] = React.useState(colors[0].value)
  return (
    <div className="grid gap-4 rounded-xl border p-4">
      <div className="flex items-center gap-2 text-sm font-medium">
        <span
          aria-hidden
          className="size-3 rounded-full"
          style={{ backgroundColor: color }}
        />
        Launch plan
        <span role="status" className="ms-auto text-xs text-muted-foreground">
          {colors.find((c) => c.value === color.toLowerCase())?.name}
        </span>
      </div>
      <ColorPicker
        aria-label="Project color"
        value={color}
        format="hex"
        onValueChange={setColor}
      >
        <ColorPickerSwatches aria-label="Project palette" className="gap-3">
          {colors.map((item) => (
            <ColorPickerSwatchItem
              key={item.value}
              value={item.value}
              aria-label={item.name}
              className="size-8 rounded-full"
            />
          ))}
        </ColorPickerSwatches>
      </ColorPicker>
    </div>
  )
}
