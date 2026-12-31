/**
 * @title Appearance selector
 * @description Pick light, dark or system mode with next-themes and respect reduced motion.
 * @tags theme, settings, appearance
 */
"use client"
import * as React from "react"
import { LaptopIcon, MoonIcon, SunIcon } from "lucide-react"
import { ThemeProvider, useTheme } from "next-themes"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/components/segmented-control"
import { startThemeTransition } from "@/registry/components/theme-toggle"

const options = [
  { value: "light", label: "Light", icon: SunIcon },
  { value: "dark", label: "Dark", icon: MoonIcon },
  { value: "system", label: "System", icon: LaptopIcon },
]
const subscribe = () => () => {}
function AppearanceOptions() {
  const { theme, setTheme } = useTheme()
  // The stored preference is only available after hydration.
  const mounted = React.useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  )
  // Select immediately, even if the view transition defers the theme change.
  const activeTheme = mounted ? theme ?? null : null
  const [previous, setPrevious] = React.useState(activeTheme)
  const [selected, setSelected] = React.useState(activeTheme)
  if (activeTheme !== previous) {
    setPrevious(activeTheme)
    setSelected(activeTheme)
  }
  return (
    <SegmentedControl
      aria-label="Appearance"
      className="h-20 w-full max-w-xs"
      value={selected}
      onValueChange={(next) => {
        if (!next) return
        setSelected(next)
        startThemeTransition(() => setTheme(next))
      }}
    >
      {options.map(({ value, label, icon: Icon }) => (
        <SegmentedControlItem
          key={value}
          value={value}
          className="flex-col gap-2"
        >
          <Icon aria-hidden />
          {label}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  )
}

export default function ThemeToggleAppearance() {
  return (
    <ThemeProvider attribute="class" disableTransitionOnChange>
      <AppearanceOptions />
    </ThemeProvider>
  )
}
