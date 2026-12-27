/**
 * @title Color palette radio cards
 * @description Pick a palette from four-column swatch cards with focus and hover labels.
 * @tags form, theme
 */
"use client"

import { Radio } from "@ui-sdk/react/radio"

import { RadioGroup } from "@/components/ui/radio-group"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  palettes,
  PaletteSwatches,
} from "@/registry/components/palette-swatches"

export default function PaletteRadioCards() {
  return (
    <fieldset className="w-full max-w-sm">
      <legend className="mb-2 text-sm font-medium">Color palette</legend>
      <RadioGroup
        aria-label="Color palette"
        defaultValue="dusk"
        className="grid-cols-4 gap-2"
      >
        {palettes.map((palette) => (
          <Tooltip key={palette.value} type="label">
            <TooltipTrigger
              render={
                <Radio
                  value={palette.value}
                  aria-label={palette.label}
                  className="flex min-h-10 items-center justify-center rounded-lg border outline-none hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring data-checked:border-primary/50 data-checked:bg-muted"
                />
              }
            >
              <PaletteSwatches colors={palette.colors} />
            </TooltipTrigger>
            <TooltipContent>{palette.label}</TooltipContent>
          </Tooltip>
        ))}
      </RadioGroup>
    </fieldset>
  )
}
