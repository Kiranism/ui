"use client"

import * as React from "react"
import {
  createChange,
  createSpans,
  definePrimitive,
  stackSpans,
  type ChangeDetails,
  type Span,
  type SpanAction,
  type SpansDraft,
  type SpansReason,
} from "@ui-sdk/core"
import { createParts, usePart, type PartProps } from "@ui-sdk/react/primitive"

import { cn } from "@/lib/utils"

/**
 * Spans on tracks, like events on a calendar's days, bookings in rooms or
 * phases on a roadmap, on UI SDK's `createSpans`: drag across an empty
 * stretch to draw one (or click for one of `size`), drag a span to move it
 * along its track or onto another, and pull a `SchedulerSpanEdge` to resize
 * it. From the keyboard, the arrows move a focused span a `step` or to the
 * next track, Shift with an arrow moves its end, and Delete removes it.
 * Starts and ends snap to `step`, and each change is read out. With overlaps
 * allowed, `stackSpans` sets overlapping spans side by side.
 */

type SchedulerItem = Span & { title?: string }

type SchedulerChange = ChangeDetails<string> & {
  id?: string
  action?: SpanAction
}

type SchedulerOptions = {
  value?: SchedulerItem[]
  defaultValue?: SchedulerItem[]
  onValueChange?: (value: SchedulerItem[], details: SchedulerChange) => void
  /** `x`: tracks run across, like a roadmap's rows. `y`: down, like days. */
  axis?: "x" | "y"
  /** Where every track starts and ends, in your units (minutes, days...). */
  min: number
  max: number
  /** What starts and ends snap to, and how far an arrow moves. */
  step?: number
  minSize?: number
  maxSize?: number
  /** How long a span a click on an empty stretch makes. */
  size?: number
  /** Whether spans on one track can overlap. Defaults to true. */
  overlap?: boolean
  /** Makes a drawn span yours, with a new id; without it nothing is drawn. */
  create?: (span: Span) => SchedulerItem | null
  /** Ids of spans people can't change, like a locked meeting. */
  disabled?: string[]
  /** What screen readers call a span, like "Standup, Tuesday 9:00 to 9:30". */
  label?: (span: SchedulerItem) => string
}

const scheduler = definePrimitive({
  name: "scheduler",
  options: {
    value: "list",
    defaultValue: "list",
    onValueChange: "callback",
    axis: "string",
    min: "number",
    max: "number",
    step: "number",
    minSize: "number",
    maxSize: "number",
    size: "number",
    overlap: "boolean",
    create: "value",
    disabled: "list",
    label: "value",
  },
  controlled: ["value"],
  state: (options: SchedulerOptions) => ({
    value: options.value ?? options.defaultValue ?? [],
    draft: null as SpansDraft<SchedulerItem> | null,
  }),
  sync: (options) =>
    options.value === undefined ? {} : { value: options.value },
  api: (context) => {
    const change = createChange(context)
    const options = () => context.options()
    const spans = createSpans<
      { value: SchedulerItem[]; draft: SpansDraft<SchedulerItem> | null },
      SchedulerItem
    >(context, {
      key: "value",
      draft: "draft",
      set: (value, details) =>
        change(
          "value",
          value,
          details as typeof details & {
            reason: SpansReason
          }
        ),
      // `createSpans` reads `axis` and `overlap` once.
      axis: options().axis ?? "x",
      overlap: options().overlap ?? true,
      min: () => options().min,
      max: () => options().max,
      step: () => options().step ?? 1,
      minSize: () => options().minSize ?? options().step ?? 1,
      maxSize: () => options().maxSize ?? Infinity,
      size: () => options().size,
      create: (span) => options().create?.(span) ?? null,
      disabled: (span) => options().disabled?.includes(span.id) ?? false,
      label: (span) =>
        options().label?.(span) ??
        `${span.title ?? "Span"}, ${span.track}, ${span.start} to ${span.end}`,
    })
    // Overlapping spans share their track's breadth, a lane each.
    const place = (state: { value: SchedulerItem[] }, id: string) => {
      const all = spans.spans(state as never)
      const span = all.find((other) => other.id === id)
      if (!span) return undefined
      const lane =
        (options().overlap ?? true)
          ? stackSpans(all.filter((other) => other.track === span.track)).get(
              id
            )
          : undefined
      return spans.spanStyle(span, lane)
    }
    const locked = (id: string) => options().disabled?.includes(id) ?? false
    return { spans, place, locked }
  },
  slots: (slot) => ({
    root: slot({
      role: "group",
    }),
    track: slot<{ value: string }>({
      props: { value: "string" },
      role: "group",
      keys: { none: "Its spans take the keys." },
      state: (state, { api, key }) => ({
        spans: api.spans.spansOn(state, key),
      }),
      attrs: () => ({
        style: "position:relative;touch-action:none;user-select:none",
      }),
      on: {
        pointerdown: (event, { api, key }) =>
          api.spans.trackPointerdown(event as PointerEvent, key),
      },
      bind: (el, { api, key }) => api.spans.bindTrack(el, key),
    }),
    span: slot<{ value: string }>({
      props: { value: "string" },
      role: "button",
      focus: "tab-stop",
      press: { none: "Its own onClick runs, like opening the span." },
      attrs: (state, { api, key }) => ({
        tabindex: "0",
        ...api.spans.spanAttrs(state, key),
        "aria-disabled": api.locked(key) ? "true" : undefined,
        style: api.place(state, key),
      }),
      on: {
        pointerdown: (event, { api, key }) =>
          api.spans.spanPointerdown(event as PointerEvent, key),
        keydown: (event, { api, key }) =>
          api.spans.keydown(event as KeyboardEvent, key),
      },
      bind: (el, { api, key }) => api.spans.bindSpan(el, key),
    }),
  }),
})

const parts = createParts(scheduler, {
  root: "div",
  span: "div",
})

type SchedulerProps = Omit<
  PartProps<"div">,
  "defaultValue" | "onChange" | "className"
> &
  SchedulerOptions & { className?: string }

/** Holds the tracks. Lay them out however you like, rows or columns. */
function Scheduler({ className, ...props }: SchedulerProps) {
  return <parts.Root className={cn("relative", className)} {...props} />
}

type SchedulerTrackProps = Omit<PartProps<"div">, "className" | "children"> & {
  value: string
  className?: string
  /** Renders the track's spans, as they look right now (mid-drag too). */
  children?: (spans: SchedulerItem[]) => React.ReactNode
}

/** One strip that spans sit on, from `min` to `max`. Name it. */
function SchedulerTrack({
  value,
  className,
  children,
  ...props
}: SchedulerTrackProps) {
  const track: PartProps<"div", { spans: SchedulerItem[] }> = {
    ...props,
    className: cn("relative", className),
    children: (state) => children?.(state.spans),
  }
  // The slot's `state` gives `spans`; its type doesn't carry through `api`.
  return usePart(
    scheduler,
    "track",
    { value },
    track as PartProps<"div">,
    "div"
  )
}

type SchedulerSpanProps = Omit<PartProps<"div">, "className"> & {
  value: string
  className?: string
}

/** A span on its track. Give it a name that says what it is and when. */
function SchedulerSpan({ className, ...props }: SchedulerSpanProps) {
  return (
    <parts.Span
      className={cn(
        "group/span overflow-hidden rounded-md border bg-card text-xs shadow-xs outline-none select-none",
        "cursor-grab focus-visible:ring-3 focus-visible:ring-ring/50 data-dragging:cursor-grabbing data-dragging:shadow-md",
        "data-dragging:z-10 data-drawing:opacity-70 data-resizing:z-10",
        className
      )}
      {...props}
    />
  )
}

type SchedulerSpanEdgeProps = React.ComponentProps<"div"> & {
  side: "start" | "end"
  /** Match the scheduler's `axis`, so the edge sits on the right side. */
  axis?: "x" | "y"
}

/** A handle that pulls one end of its span. */
function SchedulerSpanEdge({
  side,
  axis = "x",
  className,
  ...props
}: SchedulerSpanEdgeProps) {
  return (
    <div
      aria-hidden
      data-span-edge={side}
      data-slot="scheduler-span-edge"
      className={cn(
        "absolute z-10 opacity-0 transition-opacity group-hover/span:opacity-100 after:absolute after:rounded-full after:bg-current after:opacity-40",
        axis === "x"
          ? "inset-y-0 w-2 cursor-ew-resize after:inset-y-1/4 after:left-1/2 after:w-0.5 after:-translate-x-1/2"
          : "inset-x-0 h-2 cursor-ns-resize after:inset-x-1/3 after:top-1/2 after:h-0.5 after:-translate-y-1/2",
        axis === "x"
          ? side === "start"
            ? "start-0"
            : "end-0"
          : side === "start"
            ? "top-0"
            : "bottom-0",
        className
      )}
      {...props}
    />
  )
}

export {
  Scheduler,
  SchedulerSpan,
  SchedulerSpanEdge,
  SchedulerTrack,
  type SchedulerChange,
  type SchedulerItem,
}
