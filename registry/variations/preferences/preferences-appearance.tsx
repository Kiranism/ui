/**
 * @title Appearance settings
 * @description Density, text size and motion for one area, with a live preview.
 * @tags settings, accessibility
 */
"use client"

import { createSessionStorage } from "@ui-sdk/core"

import {
  createPreference,
  PreferenceSegmentedControl,
  Preferences,
} from "@/registry/components/preferences"

// Session storage keeps the demo from changing the docs for good. Use
// createLocalStorage (or a cookie, to read it on the server) in your app,
// and `global: true` to put the attributes on <html>.
const density = createPreference({
  values: ["compact", "default"],
  defaultValue: "default",
  attribute: "data-density",
  storage: createSessionStorage("kiranism-appearance-density"),
})
const text = createPreference({
  values: ["sm", "md", "lg"],
  defaultValue: "md",
  attribute: "data-text",
  storage: createSessionStorage("kiranism-appearance-text"),
})
const motion = createPreference({
  values: ["system", "reduce"],
  defaultValue: "system",
  attribute: "data-motion",
  storage: createSessionStorage("kiranism-appearance-motion"),
})

function Row({
  label,
  description,
  children,
}: {
  label: string
  description: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 py-3">
      <div className="flex flex-col">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-xs text-muted-foreground">{description}</span>
      </div>
      {children}
    </div>
  )
}

export default function PreferencesAppearance() {
  return (
    <Preferences preferences={[density, text, motion]}>
      <div className="grid w-full max-w-2xl gap-4 md:grid-cols-[minmax(0,1fr)_14rem]">
        <div className="flex flex-col divide-y rounded-xl border px-4">
          <Row label="Density" description="Space between rows and controls">
            <PreferenceSegmentedControl
              aria-label="Density"
              size="sm"
              preference={density}
              options={[
                { value: "compact", label: "Compact" },
                { value: "default", label: "Default" },
              ]}
            />
          </Row>
          <Row label="Text size" description="For the content area">
            <PreferenceSegmentedControl
              aria-label="Text size"
              size="sm"
              preference={text}
              options={[
                {
                  value: "sm",
                  label: <span className="text-xs">A</span>,
                  "aria-label": "Small",
                },
                {
                  value: "md",
                  label: <span className="text-sm">A</span>,
                  "aria-label": "Medium",
                },
                {
                  value: "lg",
                  label: <span className="text-base">A</span>,
                  "aria-label": "Large",
                },
              ]}
            />
          </Row>
          <Row label="Motion" description="Reduce moves and fades here">
            <PreferenceSegmentedControl
              aria-label="Motion"
              size="sm"
              preference={motion}
              options={[
                { value: "system", label: "System" },
                { value: "reduce", label: "Reduce" },
              ]}
            />
          </Row>
        </div>
        <div
          aria-label="Preview"
          role="region"
          className="flex flex-col gap-3 rounded-xl border p-4 text-sm in-data-[density=compact]:gap-1.5 in-data-[density=compact]:p-3 in-data-[text=lg]:text-base in-data-[text=sm]:text-xs"
        >
          <span className="text-xs text-muted-foreground">Preview</span>
          {["Northwind renewal", "Acme onboarding", "Cobalt QBR"].map(
            (task, index) => (
              <div
                key={task}
                className="flex items-center gap-2 rounded-md bg-muted/50 px-2 py-1.5 in-data-[density=compact]:py-0.5"
              >
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full bg-primary not-in-data-[motion=reduce]:motion-safe:animate-pulse"
                  style={{ animationDelay: `${index * 200}ms` }}
                />
                {task}
              </div>
            )
          )}
        </div>
      </div>
    </Preferences>
  )
}
