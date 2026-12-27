import { ThemeToggle } from "@/registry/components/theme-toggle"

export default function ThemeToggleDemo() {
  return (
    <div className="flex flex-col items-center gap-3">
      <ThemeToggle />
      <p className="text-sm text-muted-foreground">
        Click it, or press <kbd className="font-mono">⌘⇧D</kbd>
      </p>
    </div>
  )
}
