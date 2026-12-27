"use client"

import * as React from "react"
import { LockIcon } from "lucide-react"

import {
  Scheduler,
  SchedulerSpan,
  SchedulerSpanEdge,
  SchedulerTrack,
  type SchedulerItem,
} from "@/registry/components/scheduler"

const weeks = [
  "Jan 4",
  "Jan 11",
  "Jan 18",
  "Jan 25",
  "Feb 1",
  "Feb 8",
  "Feb 15",
  "Feb 22",
]
const teams = ["Design", "Platform", "Growth", "Mobile"]

const initial: SchedulerItem[] = [
  { id: "p1", track: "Design", start: 0, end: 2, title: "Research" },
  { id: "p2", track: "Design", start: 2, end: 5, title: "Prototype" },
  { id: "p3", track: "Platform", start: 1, end: 4, title: "Billing API" },
  { id: "p4", track: "Platform", start: 5, end: 8, title: "Data migration" },
  { id: "p5", track: "Growth", start: 3, end: 6, title: "Pricing test" },
  { id: "p6", track: "Mobile", start: 0, end: 3, title: "Offline mode" },
  { id: "p7", track: "Mobile", start: 4, end: 7, title: "Beta" },
]
const locked = ["p4"]

const label = (phase: SchedulerItem) =>
  `${phase.title}, ${phase.track}, week of ${weeks[phase.start]} to week of ${weeks[phase.end - 1]}`

export default function SchedulerDemo() {
  const [phases, setPhases] = React.useState(initial)
  const next = React.useRef(initial.length)

  return (
    <div className="w-full max-w-3xl overflow-x-auto rounded-xl border">
      <div className="min-w-160">
        <div className="grid grid-cols-[7rem_1fr] border-b bg-muted/40 text-xs text-muted-foreground">
          <div className="px-3 py-2">Team</div>
          <div className="grid grid-cols-8">
            {weeks.map((week) => (
              <div key={week} className="border-s px-2 py-2 tabular-nums">
                {week}
              </div>
            ))}
          </div>
        </div>
        <Scheduler
          aria-label="Roadmap"
          value={phases}
          onValueChange={setPhases}
          min={0}
          max={weeks.length}
          step={1}
          overlap={false}
          disabled={locked}
          label={label}
          create={(span) => ({
            ...span,
            id: `p${++next.current}`,
            title: "New phase",
          })}
          className="divide-y"
        >
          {teams.map((team) => (
            <div key={team} className="grid grid-cols-[7rem_1fr]">
              <div className="flex items-center px-3 text-sm font-medium">
                {team}
              </div>
              <SchedulerTrack
                value={team}
                aria-label={team}
                className="h-12 cursor-crosshair"
              >
                {(spans) => (
                  <>
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 grid grid-cols-8"
                    >
                      {weeks.map((week) => (
                        <div key={week} className="border-s" />
                      ))}
                    </div>
                    {spans.map((phase) => {
                      const isLocked = locked.includes(phase.id)
                      return (
                        <SchedulerSpan
                          key={phase.id}
                          value={phase.id}
                          aria-label={label(phase)}
                          className="top-2 flex h-8 items-center gap-1.5 border-primary/30 bg-primary/10 px-2.5 font-medium aria-disabled:cursor-default aria-disabled:border-border aria-disabled:bg-muted aria-disabled:text-muted-foreground"
                        >
                          {!isLocked && <SchedulerSpanEdge side="start" />}
                          {isLocked && (
                            <LockIcon aria-hidden className="size-3 shrink-0" />
                          )}
                          <span className="truncate">{phase.title}</span>
                          {!isLocked && <SchedulerSpanEdge side="end" />}
                        </SchedulerSpan>
                      )
                    })}
                  </>
                )}
              </SchedulerTrack>
            </div>
          ))}
        </Scheduler>
      </div>
    </div>
  )
}
