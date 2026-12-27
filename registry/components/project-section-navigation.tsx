"use client"

import { useId, useSyncExternalStore } from "react"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import { cx } from "@/registry/lib/kiranism-utils"

const sections = [
  { id: "overview", label: "Overview" },
  { id: "activity", label: "Activity" },
  { id: "settings", label: "Settings" },
] as const

const sizes = {
  sm: "min-h-7 px-2 text-xs",
  md: "min-h-8 px-3 text-sm",
  lg: "min-h-10 px-4 text-sm",
}

function subscribe(listener: () => void) {
  window.addEventListener("hashchange", listener)
  return () => window.removeEventListener("hashchange", listener)
}

function ProjectSectionNavigation({
  size = "md",
}: {
  size?: keyof typeof sizes
}) {
  const id = useId()
  const sectionId = (section: string) => `${id}-${section}`
  const hash = useSyncExternalStore(
    subscribe,
    () => window.location.hash,
    () => ""
  )
  const current =
    sections.find((section) => `#${sectionId(section.id)}` === hash) ??
    sections[0]

  return (
    <div className="flex flex-col items-center gap-3">
      <NavigationMenu aria-label="Project sections">
        <NavigationMenuList className="gap-0.5 rounded-lg bg-muted p-0.5">
          {sections.map((section) => (
            <NavigationMenuItem key={section.id} value={section.id}>
              <NavigationMenuLink
                current={section.id === current.id}
                href={`#${sectionId(section.id)}`}
                className={cx(
                  "block rounded-md py-1 text-center font-medium text-muted-foreground data-[current]:bg-background data-[current]:text-foreground data-[current]:shadow-xs",
                  sizes[size]
                )}
              >
                {section.label}
              </NavigationMenuLink>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>
      {sections.map((section) => (
        <span key={section.id} id={sectionId(section.id)} className="sr-only">
          {section.label} section
        </span>
      ))}
    </div>
  )
}

export { ProjectSectionNavigation }
