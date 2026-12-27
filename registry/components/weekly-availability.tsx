"use client"

import * as React from "react"
import { CheckboxGroup } from "@ui-sdk/react/checkbox"
import { ArrowRightIcon, CopyIcon, PlusIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "@/components/ui/combobox"
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const

type Day = (typeof days)[number]
type Range = { id: number; start: number; end: number }
type Layout = "separate" | "grouped" | "labeled"
type Availability = Partial<Record<Day, { start: number; end: number }[]>>

const slotsPerDay = 96

function formatTime(slot: number) {
  const hour = Math.floor(slot / 4)
  const minute = (slot % 4) * 15
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`
}

const times = Array.from({ length: slotsPerDay + 1 }, (_, slot) =>
  formatTime(slot)
)
const starts = times.slice(0, -1)

const initialAvailability: Availability = {
  Monday: [{ start: 36, end: 68 }],
  Tuesday: [{ start: 36, end: 68 }],
  Wednesday: [{ start: 36, end: 68 }],
  Thursday: [{ start: 36, end: 68 }],
  Friday: [{ start: 36, end: 68 }],
}

function TimePicker({
  label,
  options,
  slot,
  onChange,
  caption,
}: {
  label: string
  options: string[]
  slot: number
  onChange: (slot: number) => void
  caption?: string
}) {
  const id = React.useId()

  return (
    <div className="min-w-0 flex-1">
      {caption && (
        <label
          htmlFor={id}
          className="mb-1 block text-xs text-muted-foreground"
        >
          {caption}
        </label>
      )}
      <Combobox
        aria-label={label}
        items={options}
        value={times[slot]}
        autoHighlight
        onValueChange={(value) => {
          if (typeof value === "string" && options.includes(value))
            onChange(times.indexOf(value))
        }}
      >
        <div className="relative">
          <ComboboxInput
            id={id}
            aria-label={label}
            showTrigger={false}
            className="w-full tabular-nums [&_input]:pe-7"
          />
          <ComboboxTrigger
            render={<Button type="button" size="icon-xs" variant="ghost" />}
            aria-label={`Show options for ${label}`}
            className="absolute end-1 top-1/2 -translate-y-1/2"
          />
        </div>
        <ComboboxContent>
          <ComboboxEmpty>No matching times.</ComboboxEmpty>
          <ComboboxList>
            {(time: string) => (
              <ComboboxItem key={time} value={time}>
                {time}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}

function CopyRanges({
  day,
  onCopy,
}: {
  day: Day
  onCopy: (targets: Day[]) => void
}) {
  const [open, setOpen] = React.useState(false)
  const [selected, setSelected] = React.useState<string[]>([])
  const targets = days.filter((target) => target !== day)

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (next) setSelected([])
      }}
    >
      <PopoverTrigger
        render={
          <Button
            size="icon-sm"
            variant="outline"
            aria-label={`Copy ${day} time ranges`}
          />
        }
      >
        <CopyIcon aria-hidden="true" />
      </PopoverTrigger>
      <PopoverContent align="end" className="w-56">
        <PopoverTitle>Copy {day} to</PopoverTitle>
        <CheckboxGroup
          aria-label={`Days to copy ${day} to`}
          value={selected}
          onValueChange={setSelected}
          className="grid gap-2"
        >
          {targets.map((target) => (
            <label key={target} className="flex items-center gap-2">
              <Checkbox value={target} aria-label={`Copy to ${target}`} />
              {target}
            </label>
          ))}
        </CheckboxGroup>
        <Button
          size="sm"
          disabled={selected.length === 0}
          onClick={() => {
            onCopy(targets.filter((target) => selected.includes(target)))
            setOpen(false)
          }}
        >
          Copy selected days
        </Button>
      </PopoverContent>
    </Popover>
  )
}

export function WeeklyAvailability({
  layout = "separate",
}: {
  layout?: Layout
}) {
  const nextId = React.useRef(100)
  const [week, setWeek] = React.useState(() => {
    const schedule: Partial<Record<Day, Range[]>> = {}
    for (const day of days) {
      schedule[day] = initialAvailability[day]?.map((range, id) => ({
        ...range,
        id,
      }))
    }
    return schedule
  })

  function addRange(day: Day) {
    const id = nextId.current++
    setWeek((current) => {
      const ranges = current[day] ?? []
      const lastEnd = Math.max(0, ...ranges.map(({ end }) => end))
      if (lastEnd >= slotsPerDay) return current
      const start = ranges.length ? Math.min(lastEnd + 4, slotsPerDay - 1) : 36
      const end = Math.min(start + (ranges.length ? 4 : 32), slotsPerDay)
      return { ...current, [day]: [...ranges, { id, start, end }] }
    })
  }

  function updateRange(day: Day, id: number, update: (range: Range) => Range) {
    setWeek((current) => ({
      ...current,
      [day]: current[day]?.map((range) =>
        range.id === id ? update(range) : range
      ),
    }))
  }

  function removeRange(day: Day, id: number) {
    setWeek((current) => ({
      ...current,
      [day]: current[day]?.filter((range) => range.id !== id),
    }))
  }

  function copyRanges(source: Day, targets: Day[]) {
    setWeek((current) => {
      const next = { ...current }
      for (const target of targets) {
        next[target] = current[source]?.map((range) => ({ ...range }))
      }
      return next
    })
  }

  return (
    <div className="w-full max-w-2xl divide-y rounded-xl border bg-card px-3 sm:px-4">
      {days.map((day) => {
        const ranges = week[day] ?? []
        const enabled = ranges.length > 0

        return (
          <section
            key={day}
            aria-label={`${day} availability`}
            className="grid min-w-0 gap-2 py-3 text-sm sm:grid-cols-[7.75rem_minmax(0,1fr)_auto] sm:items-start"
          >
            <label className="flex h-8 items-center gap-2 font-medium">
              <Switch
                aria-label={`Enable ${day}`}
                checked={enabled}
                onCheckedChange={(checked) => {
                  if (checked) addRange(day)
                  else setWeek((current) => ({ ...current, [day]: [] }))
                }}
              />
              {day}
            </label>
            <div className="grid min-w-0 gap-2">
              {!enabled && (
                <p className="flex h-8 items-center text-muted-foreground">
                  Unavailable
                </p>
              )}
              {ranges.map((range, index) => {
                const label = `${day} range ${index + 1}`

                return (
                  <div key={range.id} className="flex min-w-0 items-end gap-2">
                    <div
                      role="group"
                      aria-label={label}
                      className={cn(
                        "flex min-w-0 flex-1 items-end gap-1.5",
                        layout === "grouped" &&
                          "rounded-lg border bg-muted/40 p-1",
                        layout === "labeled" && "rounded-lg border p-1.5"
                      )}
                    >
                      <TimePicker
                        label={`${label} start time`}
                        options={starts}
                        slot={range.start}
                        caption={layout === "labeled" ? "From" : undefined}
                        onChange={(start) =>
                          updateRange(day, range.id, (current) => ({
                            ...current,
                            start,
                            end:
                              current.end <= start
                                ? Math.min(start + 4, slotsPerDay)
                                : current.end,
                          }))
                        }
                      />
                      {layout === "grouped" && (
                        <ArrowRightIcon
                          aria-hidden="true"
                          className="mb-2 size-3.5 shrink-0 text-muted-foreground"
                        />
                      )}
                      <TimePicker
                        label={`${label} end time`}
                        options={times.slice(range.start + 1)}
                        slot={range.end}
                        caption={layout === "labeled" ? "To" : undefined}
                        onChange={(end) =>
                          updateRange(day, range.id, (current) => ({
                            ...current,
                            end,
                          }))
                        }
                      />
                    </div>
                    <Button
                      size="icon-sm"
                      variant="ghost"
                      aria-label={`Remove ${label}`}
                      onClick={() => removeRange(day, range.id)}
                    >
                      <XIcon aria-hidden="true" />
                    </Button>
                  </div>
                )
              })}
            </div>
            {enabled && (
              <div className="flex items-center gap-1 sm:justify-end">
                <Button
                  size="icon-sm"
                  variant="outline"
                  aria-label={`Add ${day} time range`}
                  disabled={ranges.some(({ end }) => end === slotsPerDay)}
                  onClick={() => addRange(day)}
                >
                  <PlusIcon aria-hidden="true" />
                </Button>
                <CopyRanges
                  day={day}
                  onCopy={(targets) => copyRanges(day, targets)}
                />
              </div>
            )}
          </section>
        )
      })}
    </div>
  )
}
