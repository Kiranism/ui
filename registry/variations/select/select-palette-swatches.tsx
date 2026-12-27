/**
 * @title Color palette select
 * @description Show three color swatches next to each palette name in a labeled select.
 * @tags form, filter
 */
"use client"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useId } from "react"
import {
  palettes,
  PaletteSwatches,
} from "@/registry/components/palette-swatches"

const options = palettes

type Option = (typeof options)[number]

function renderOption(item: Option) {
  return (
    <span className="inline-flex items-center gap-2">
      <PaletteSwatches colors={item.colors} />
      {item.label}
    </span>
  )
}

export default function RichSelectExample() {
  const id = useId()
  return (
    <div className="grid w-fit gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        Color palette
      </label>
      <Select<Option>
        defaultValue={options[0]}
        itemToValue={(item) => item.value}
        itemToLabel={(item) => item.label}
        isItemEqualToValue={(item, selected) => item.value === selected.value}
      >
        <SelectTrigger className="w-56" id={id}>
          <SelectValue>
            {({ value }) => {
              const item = value as Option | null
              return item ? renderOption(item) : "Choose an option"
            }}
          </SelectValue>
        </SelectTrigger>
        <SelectContent
          alignItemWithTrigger={false}
          align="start"
          className="max-w-(--available-width) min-w-(--anchor-width)"
        >
          {options.map((option) => (
            <SelectItem key={option.value} value={option}>
              {renderOption(option)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
