/**
 * @title Saved layout
 * @description A layout kept with UI SDK storage between visits, a pinned header widget that stays put, and a reset.
 * @tags dashboard, storage
 */
"use client"

import * as React from "react"
import { createSessionStorage } from "@ui-sdk/core"
import { PinIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Widget,
  WidgetCard,
  WidgetGrid,
  WidgetHeader,
  WidgetMoveHandle,
  WidgetResizeHandle,
  type WidgetLayout,
} from "@/registry/components/widget-grid"

const defaults: WidgetLayout = {
  goal: { x: 0, y: 0, width: 6, height: 2 },
  pipeline: { x: 0, y: 2, width: 3, height: 3 },
  tickets: { x: 3, y: 2, width: 3, height: 3 },
}

const titles: Record<string, string> = {
  goal: "Quarter goal",
  pipeline: "Pipeline",
  tickets: "Open tickets",
}

// Session storage keeps the docs demo from changing for good; use
// createLocalStorage, a cookie or your database in an app.
const storage = createSessionStorage("kiranism-widget-layout")

function read(saved: string | null): WidgetLayout {
  try {
    return saved ? (JSON.parse(saved) as WidgetLayout) : defaults
  } catch {
    return defaults
  }
}

export default function WidgetGridSavedVariation() {
  // Saved layouts read in the browser; the server renders the defaults.
  const saved = React.useSyncExternalStore(
    storage.subscribe,
    storage.get,
    () => null
  )
  const layout = React.useMemo(() => read(saved), [saved])
  const save = (next: WidgetLayout) => storage.set(JSON.stringify(next))

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <div className="flex justify-end">
        <Button variant="outline" size="sm" onClick={() => save(defaults)}>
          Reset layout
        </Button>
      </div>
      <WidgetGrid
        aria-label="Team dashboard"
        columns={6}
        value={layout}
        onValueChange={save}
        locked={["goal"]}
        itemLabel={(key) => titles[key]}
      >
        {Object.keys(layout).map((id) => (
          <Widget key={id} value={id} label={titles[id]!}>
            <WidgetCard>
              <WidgetHeader>
                {id === "goal" ? (
                  <PinIcon
                    aria-label="Pinned"
                    className="mx-1.5 size-3.5 text-muted-foreground"
                  />
                ) : (
                  <WidgetMoveHandle />
                )}
                {titles[id]}
              </WidgetHeader>
              <div className="flex flex-1 flex-col justify-center gap-1 p-3 text-sm">
                {id === "goal" ? (
                  <>
                    <span className="text-muted-foreground">
                      $310k of $400k booked
                    </span>
                    <div className="h-2 rounded-full bg-muted">
                      <div className="h-full w-[78%] rounded-full bg-primary" />
                    </div>
                  </>
                ) : (
                  <span className="text-2xl font-semibold tabular-nums">
                    {id === "pipeline" ? "$1.2M" : "41"}
                  </span>
                )}
              </div>
              <WidgetResizeHandle />
            </WidgetCard>
          </Widget>
        ))}
      </WidgetGrid>
    </div>
  )
}
