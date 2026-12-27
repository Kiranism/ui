/**
 * @title Week calendar
 * @description Days run down the page: drag down a day to add an event or click for an hour, drag events between days, pull their bottom edge, and overlapping events sit side by side.
 * @tags calendar, events, week
 */
"use client"

import * as React from "react"

import {
  Scheduler,
  SchedulerSpan,
  SchedulerSpanEdge,
  SchedulerTrack,
  type SchedulerItem,
} from "@/registry/components/scheduler"

const days = ["Mon 14", "Tue 15", "Wed 16"]
const open = 8 * 60
const close = 18 * 60
const hours = Array.from({ length: (close - open) / 60 }, (_, i) => 8 + i)

const time = (minutes: number) =>
  `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`

const initial: SchedulerItem[] = [
  {
    id: "e1",
    track: "Mon 14",
    start: 9 * 60,
    end: 9 * 60 + 30,
    title: "Standup",
  },
  {
    id: "e2",
    track: "Mon 14",
    start: 11 * 60,
    end: 12 * 60 + 30,
    title: "Design review",
  },
  {
    id: "e3",
    track: "Mon 14",
    start: 11 * 60 + 30,
    end: 12 * 60 + 30,
    title: "Hiring sync",
  },
  {
    id: "e4",
    track: "Tue 15",
    start: 10 * 60,
    end: 11 * 60,
    title: "Cobalt renewal call",
  },
  {
    id: "e5",
    track: "Tue 15",
    start: 14 * 60,
    end: 16 * 60,
    title: "Planning",
  },
  {
    id: "e6",
    track: "Wed 16",
    start: 9 * 60,
    end: 9 * 60 + 30,
    title: "Standup",
  },
  {
    id: "e7",
    track: "Wed 16",
    start: 13 * 60,
    end: 14 * 60,
    title: "1:1 with Priya",
  },
]

const label = (event: SchedulerItem) =>
  `${event.title}, ${event.track}, ${time(event.start)} to ${time(event.end)}`

export default function SchedulerCalendar() {
  const [events, setEvents] = React.useState(initial)
  const next = React.useRef(initial.length)

  return (
    <div className="w-full max-w-xl overflow-hidden rounded-xl border">
      <div className="grid grid-cols-[3.5rem_repeat(3,1fr)] border-b bg-muted/40 text-xs text-muted-foreground">
        <div />
        {days.map((day) => (
          <div key={day} className="border-s px-2 py-2 font-medium">
            {day}
          </div>
        ))}
      </div>
      <div className="max-h-96 overflow-y-auto overscroll-contain">
        <div className="grid grid-cols-[3.5rem_1fr]">
          <div
            aria-hidden
            className="text-xs text-muted-foreground tabular-nums"
          >
            {hours.map((hour) => (
              <div key={hour} className="h-12 px-2 pt-0.5 text-end">
                {hour}:00
              </div>
            ))}
          </div>
          <Scheduler
            aria-label="Week of December 14"
            value={events}
            onValueChange={setEvents}
            axis="y"
            min={open}
            max={close}
            step={15}
            minSize={30}
            size={60}
            label={label}
            create={(span) => ({
              ...span,
              id: `e${++next.current}`,
              title: "New event",
            })}
            className="grid grid-cols-3"
          >
            {days.map((day) => (
              <SchedulerTrack
                key={day}
                value={day}
                aria-label={day}
                className="h-120 border-s"
              >
                {(spans) => (
                  <>
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0"
                    >
                      {hours.map((hour) => (
                        <div
                          key={hour}
                          className="h-12 border-t first:border-t-0"
                        />
                      ))}
                    </div>
                    {spans.map((event) => (
                      <SchedulerSpan
                        key={event.id}
                        value={event.id}
                        aria-label={label(event)}
                        data-short={
                          event.end - event.start < 45 ? "" : undefined
                        }
                        // Short events fit their time on the title's line.
                        className="flex flex-col border-s-2 border-s-primary bg-primary/10 px-1.5 py-1 leading-tight data-short:flex-row data-short:gap-1 data-short:py-0.5"
                      >
                        <span className="truncate font-medium">
                          {event.title}
                        </span>
                        <span className="truncate text-muted-foreground tabular-nums">
                          {time(event.start)}
                        </span>
                        <SchedulerSpanEdge side="end" axis="y" />
                      </SchedulerSpan>
                    ))}
                  </>
                )}
              </SchedulerTrack>
            ))}
          </Scheduler>
        </div>
      </div>
    </div>
  )
}
