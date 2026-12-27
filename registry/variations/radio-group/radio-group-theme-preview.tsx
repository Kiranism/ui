/**
 * @title Theme selector with preview cards
 * @description Choose light, dark, or system with a visual preview in each radio card.
 * @tags form, theme
 */
"use client"

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const themes = [
  {
    value: "light",
    label: "Light",
    preview: "bg-zinc-100 text-zinc-900",
    panel: "bg-white",
  },
  {
    value: "dark",
    label: "Dark",
    preview: "bg-zinc-950 text-zinc-100",
    panel: "bg-zinc-800",
  },
  {
    value: "system",
    label: "System",
    preview:
      "bg-linear-to-br from-zinc-100 from-50% to-zinc-950 to-50% text-zinc-700",
    panel: "bg-zinc-400",
  },
]

export default function ThemePreviewRadioGroup() {
  return (
    <fieldset className="w-full max-w-sm">
      <legend className="mb-2 text-sm font-medium">Choose a theme</legend>
      <RadioGroup
        aria-label="Theme"
        defaultValue="system"
        className="grid-cols-3 gap-2.5"
      >
        {themes.map(({ value, label, preview, panel }) => (
          <label
            key={value}
            className="grid cursor-pointer gap-1 text-center text-sm"
          >
            <RadioGroupItem
              className="peer sr-only"
              value={value}
              aria-label={label}
            />
            <span
              aria-hidden="true"
              className={`block h-17 overflow-hidden rounded-lg border p-2 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring peer-data-checked:ring-2 peer-data-checked:ring-primary ${preview}`}
            >
              <span
                className={`grid h-full grid-cols-[1fr_2fr] gap-1 rounded-md p-1.5 shadow-sm ${panel}`}
              >
                <span className="rounded-sm bg-current/15" />
                <span className="space-y-1.5 pt-1.5">
                  <span className="block h-1.5 w-3/4 rounded-full bg-current/30" />
                  <span className="block h-1 w-full rounded-full bg-current/15" />
                  <span className="block h-1 w-2/3 rounded-full bg-current/15" />
                </span>
              </span>
            </span>
            <span>{label}</span>
          </label>
        ))}
      </RadioGroup>
    </fieldset>
  )
}
