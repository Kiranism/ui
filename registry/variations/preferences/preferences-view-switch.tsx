/**
 * @title View switch with icons
 * @description Board, list or calendar for a page, read with usePreference to render each.
 * @tags view, toolbar, project
 */
"use client"

import { CalendarIcon, KanbanIcon, ListIcon } from "lucide-react"

import {
  createLocalStorage,
  createPreference,
  PreferenceSegmentedControl,
  Preferences,
  usePreference,
} from "@/registry/components/preferences"

const view = createPreference({
  values: ["board", "list", "calendar"],
  defaultValue: "board",
  attribute: "data-project-view",
  storage: createLocalStorage("kiranism-project-view"),
})

const columns = {
  "To do": ["Draft Q1 plan", "Review pricing"],
  Doing: ["Northwind renewal"],
  Done: ["Ship CSV export"],
}

function Content() {
  const { value } = usePreference(view)

  if (value === "list") {
    return (
      <ul className="divide-y rounded-lg border text-sm">
        {Object.entries(columns).flatMap(([status, tasks]) =>
          tasks.map((task) => (
            <li key={task} className="flex justify-between px-3 py-2">
              {task}
              <span className="text-xs text-muted-foreground">{status}</span>
            </li>
          ))
        )}
      </ul>
    )
  }
  if (value === "calendar") {
    return (
      <div className="grid grid-cols-7 gap-1 text-center text-xs">
        {Array.from({ length: 14 }, (_, day) => (
          <div
            key={day}
            className="flex aspect-square flex-col items-center rounded-md border p-1 text-muted-foreground"
          >
            {day + 1}
            {day === 3 && (
              <span className="mt-auto size-1.5 rounded-full bg-primary" />
            )}
          </div>
        ))}
      </div>
    )
  }
  return (
    <div className="grid grid-cols-3 gap-2 text-sm">
      {Object.entries(columns).map(([status, tasks]) => (
        <div
          key={status}
          className="flex flex-col gap-2 rounded-lg bg-muted/50 p-2"
        >
          <span className="text-xs text-muted-foreground">{status}</span>
          {tasks.map((task) => (
            <div key={task} className="rounded-md border bg-background p-2">
              {task}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

export default function PreferencesViewSwitch() {
  return (
    <Preferences preferences={[view]}>
      <div className="flex w-full max-w-lg flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Website relaunch</span>
          <PreferenceSegmentedControl
            aria-label="Project view"
            size="sm"
            preference={view}
            options={[
              {
                value: "board",
                label: <KanbanIcon aria-hidden="true" />,
                "aria-label": "Board",
              },
              {
                value: "list",
                label: <ListIcon aria-hidden="true" />,
                "aria-label": "List",
              },
              {
                value: "calendar",
                label: <CalendarIcon aria-hidden="true" />,
                "aria-label": "Calendar",
              },
            ]}
          />
        </div>
        <Content />
      </div>
    </Preferences>
  )
}
