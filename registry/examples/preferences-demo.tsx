"use client"

import { FileTextIcon } from "lucide-react"

import {
  createLocalStorage,
  createPreference,
  PreferenceSegmentedControl,
  Preferences,
} from "@/registry/components/preferences"

const view = createPreference({
  values: ["list", "grid"],
  defaultValue: "list",
  attribute: "data-view",
  storage: createLocalStorage("kiranism-demo-view"),
})

const files = [
  { name: "Q4 board deck.pdf", detail: "2.4 MB" },
  { name: "Pricing 2027.xlsx", detail: "86 KB" },
  { name: "Churn analysis.md", detail: "12 KB" },
  { name: "Brand assets.zip", detail: "18 MB" },
]

export default function PreferencesDemo() {
  return (
    <Preferences preferences={[view]}>
      <div className="flex w-full max-w-md flex-col gap-3">
        <PreferenceSegmentedControl
          aria-label="View"
          size="sm"
          preference={view}
          options={[
            { value: "list", label: "List" },
            { value: "grid", label: "Grid" },
          ]}
          className="self-end"
        />
        <ul
          aria-label="Files"
          className="flex flex-col divide-y rounded-lg border in-data-[view=grid]:grid in-data-[view=grid]:grid-cols-2 in-data-[view=grid]:gap-2 in-data-[view=grid]:divide-y-0 in-data-[view=grid]:border-0"
        >
          {files.map((file) => (
            <li
              key={file.name}
              className="flex items-center gap-2 px-3 py-2 text-sm in-data-[view=grid]:flex-col in-data-[view=grid]:items-start in-data-[view=grid]:rounded-lg in-data-[view=grid]:border in-data-[view=grid]:p-3"
            >
              <FileTextIcon
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground in-data-[view=grid]:size-6"
              />
              <span className="min-w-0 flex-1 truncate">{file.name}</span>
              <span className="text-xs text-muted-foreground tabular-nums">
                {file.detail}
              </span>
            </li>
          ))}
        </ul>
        <p className="text-xs text-muted-foreground">
          Your choice is saved. Reload to see it kept.
        </p>
      </div>
    </Preferences>
  )
}
