"use client"

import * as React from "react"
import { MoonIcon, SunIcon } from "lucide-react"
import { useShortcut, useShortcutHint } from "@ui-sdk/react/shortcuts"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"

/**
 * Applies a theme change inside a View Transition that reveals the new theme
 * as a circle growing from `origin` (the click point). Falls back to an
 * instant change without the API or when the user prefers reduced motion.
 */
function startThemeTransition(
  apply: () => void,
  origin?: { clientX: number; clientY: number }
) {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches

  if (!document.startViewTransition || prefersReducedMotion) {
    apply()
    return
  }

  const root = document.documentElement
  root.style.setProperty("--theme-x", origin ? `${origin.clientX}px` : "50%")
  root.style.setProperty("--theme-y", origin ? `${origin.clientY}px` : "50%")
  document.startViewTransition(apply)
}

/** Light/dark toggle with a circular reveal. Also bound to ⌘⇧D / Ctrl+Shift+D. */
function ThemeToggle({
  onClick,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { resolvedTheme, setTheme } = useTheme()

  const toggle = React.useCallback(
    (origin?: { clientX: number; clientY: number }) => {
      const next = resolvedTheme === "dark" ? "light" : "dark"
      startThemeTransition(() => setTheme(next), origin)
    },
    [resolvedTheme, setTheme]
  )

  // Through UI SDK's shortcut registry: works in fields (it holds a
  // modifier) and pauses under a modal like every other page shortcut.
  useShortcut("mod+shift+d", () => toggle(), {
    description: "Toggle light and dark",
  })
  const hint = useShortcutHint("mod+shift+d")

  return (
    <Button
      variant="outline"
      size="icon"
      title={`Toggle theme (${hint.text})`}
      aria-keyshortcuts={hint.ariaKeyshortcuts}
      onClick={(event, details) => {
        onClick?.(event, details)
        // Keyboard activation reports 0,0: reveal from the center instead.
        toggle(event.detail === 0 ? undefined : event)
      }}
      {...props}
    >
      <SunIcon className="scale-100 rotate-0 transition-transform dark:scale-0 dark:-rotate-90" />
      <MoonIcon className="absolute scale-0 rotate-90 transition-transform dark:scale-100 dark:rotate-0" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}

export { ThemeToggle, startThemeTransition }
