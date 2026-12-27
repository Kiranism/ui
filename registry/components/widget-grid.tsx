"use client"

import * as React from "react"
import {
  createChange,
  createResize,
  definePrimitive,
  type ChangeDetails,
  type ResizeBox,
  type ResizeDraft,
  type ResizeReason,
} from "@ui-sdk/core"
import { createParts, type PartProps } from "@ui-sdk/react/primitive"
import { GripHorizontalIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * A dashboard of widgets people move and resize on a grid of square cells,
 * built on UI SDK's `createResize`: boxes are kept in cells, `scale` is the
 * cell's size in pixels, so a drag follows the pointer and lands on whole
 * cells. Each widget has a move handle and a corner handle, both buttons:
 * drag them, or focus one and use the arrow keys (Shift for bigger steps).
 * Escape puts a drag back, a drop that would overlap another widget is
 * refused, and screen readers hear each change.
 */

export type WidgetLayout = Record<string, ResizeBox>

type WidgetGridOptions = {
  /** Each widget's box, in cells: `{ x, y, width, height }`. */
  value?: WidgetLayout
  defaultValue?: WidgetLayout
  onValueChange?: (
    value: WidgetLayout,
    details: ChangeDetails<ResizeReason>
  ) => void
  /** Columns in the grid. Defaults to 12. */
  columns?: number
  /** The smallest size of a widget, in cells. */
  minSize?: (key: string) => { width: number; height: number }
  /** Widgets that can't be moved or resized. */
  locked?: string[]
  itemLabel?: (key: string) => string | undefined
}

const overlaps = (a: ResizeBox, b: ResizeBox) =>
  a.x < b.x + b.width &&
  b.x < a.x + a.width &&
  a.y < b.y + b.height &&
  b.y < a.y + a.height

const snapped = (box: ResizeBox): ResizeBox => ({
  x: Math.round(box.x),
  y: Math.round(box.y),
  width: Math.max(1, Math.round(box.width)),
  height: Math.max(1, Math.round(box.height)),
})

/** Whether a widget's box overlaps another in the layout. */
function collides(layout: WidgetLayout, key: string, box: ResizeBox) {
  return Object.entries(layout).some(
    ([other, otherBox]) => other !== key && overlaps(box, otherBox)
  )
}

const widgetGrid = definePrimitive({
  name: "widget-grid",
  options: {
    value: "value",
    defaultValue: "value",
    onValueChange: "callback",
    columns: "number",
    minSize: "value",
    locked: "list",
    itemLabel: "value",
  },
  controlled: ["value"],
  state: (options: WidgetGridOptions) => ({
    value: options.value ?? options.defaultValue ?? ({} as WidgetLayout),
    draft: null as ResizeDraft | null,
    /** One cell's size in pixels, measured from the grid's width. */
    cell: 0,
  }),
  sync: (options) =>
    options.value === undefined ? {} : { value: options.value },
  api: (context) => {
    const change = createChange(context)
    const options = () => context.options()
    const columns = () => options().columns ?? 12
    const locked = (key: string) => options().locked?.includes(key) ?? false

    const resize = createResize(context, {
      boxes: (state) => state.value,
      draft: "draft",
      // A drop that lands on another widget is refused and slides back.
      set: (value, details) => {
        const next = Object.fromEntries(
          Object.entries(value).map(([key, box]) => [key, snapped(box)])
        )
        const clash = Object.entries(next).some(([key, box]) =>
          collides(next, key, box)
        )
        return !clash && change("value", next, details)
      },
      min: (key) => options().minSize?.(key) ?? { width: 2, height: 2 },
      bounds: () => ({ left: 0, top: 0, right: columns(), bottom: 1000 }),
      step: () => 1,
      largeStep: () => 2,
      scale: () => context.store.get().cell || 1,
      disabled: locked,
      label: (key) => options().itemLabel?.(key),
      message: ({ label, handle, box }) =>
        handle === "move"
          ? `${label} moved to column ${box.x + 1}, row ${box.y + 1}.`
          : `${label} is ${box.width} columns by ${box.height} rows.`,
    })

    return { resize, columns, locked }
  },
  slots: (slot) => ({
    root: slot({
      attrs: (state, { api }) => ({
        "data-dragging": state.draft ? "" : undefined,
        style: `--widget-columns:${api.columns()};--widget-cell:${state.cell || 80}px`,
      }),
      // Cells are square: a column's width sets the row height and `scale`.
      bind: (el, { api, store }) => {
        const measure = () => {
          const cell = el.clientWidth / api.columns()
          if (cell && cell !== store.get().cell) store.set({ cell })
        }
        measure()
        const observer = new ResizeObserver(measure)
        observer.observe(el)
        return () => observer.disconnect()
      },
    }),
    widget: slot<
      { value: string },
      { box: ResizeBox; dragging: boolean; collides: boolean }
    >({
      props: { value: "string" },
      state: (state, { api, key }) => {
        const box = snapped(api.resize.box(state, key))
        return {
          box,
          dragging: Boolean(api.resize.dragging(state, key)),
          collides: Boolean(state.draft) && collides(state.value, key, box),
        }
      },
      attrs: (state, { api, key }) => {
        const box = snapped(api.resize.box(state, key))
        const handle = api.resize.dragging(state, key)
        return {
          style: `grid-column:${box.x + 1} / span ${box.width};grid-row:${box.y + 1} / span ${box.height}`,
          "data-dragging": handle ? "" : undefined,
          "data-resizing": handle && handle !== "move" ? "" : undefined,
          "data-collides":
            handle && collides(state.value, key, box) ? "" : undefined,
          "data-locked": api.locked(key) ? "" : undefined,
        }
      },
    }),
    move: slot<{ value: string }>({
      props: { value: "string" },
      role: "button",
      focus: "native",
      press: {
        none: "Arrow keys and drags move the widget; a click does nothing.",
      },
      attrs: (_state, { api, key }) => ({
        type: "button",
        // Not handleAttrs("move"): createResize ignores a move that starts
        // on a [data-resize-handle], which is how resize handles opt out.
        style: "cursor:grab;touch-action:none",
        disabled: api.locked(key) ? "" : undefined,
      }),
      on: {
        keydown: (event, { api, key }) => {
          api.resize.keydown(event as KeyboardEvent, key, "move")
        },
        pointerdown: (event, { el, api, key }) =>
          api.resize.pointerdown(event as PointerEvent, key, "move", el!),
      },
    }),
    resize: slot<{ value: string }>({
      props: { value: "string" },
      role: "button",
      focus: "native",
      press: {
        none: "Arrow keys and drags resize the widget; a click does nothing.",
      },
      attrs: (_state, { api, key }) => ({
        type: "button",
        ...api.resize.handleAttrs("se"),
        disabled: api.locked(key) ? "" : undefined,
      }),
      on: {
        keydown: (event, { api, key }) => {
          api.resize.keydown(event as KeyboardEvent, key, "se")
        },
        pointerdown: (event, { el, api, key }) =>
          api.resize.pointerdown(event as PointerEvent, key, "se", el!),
      },
    }),
  }),
})

const parts = createParts(widgetGrid, {
  root: "div",
  widget: "section",
  move: "button",
  resize: "button",
})

const WidgetContext = React.createContext<{
  value: string
  label: string
} | null>(null)

function useWidgetContext(part: string) {
  const context = React.useContext(WidgetContext)
  if (!context) throw new Error(`\`${part}\` must be used within \`Widget\``)
  return context
}

type WidgetGridProps = Omit<PartProps<"div">, "defaultValue" | "onChange"> &
  WidgetGridOptions

function WidgetGrid({
  value,
  defaultValue,
  onValueChange,
  columns,
  minSize,
  locked,
  itemLabel,
  className,
  ...props
}: WidgetGridProps) {
  return (
    <parts.Root
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      columns={columns}
      minSize={minSize}
      locked={locked}
      itemLabel={itemLabel}
      className={cn(
        "relative grid w-full auto-rows-(--widget-cell) grid-cols-[repeat(var(--widget-columns),minmax(0,1fr))] data-dragging:select-none",
        className
      )}
      {...props}
    />
  )
}

type WidgetProps = Omit<PartProps<"section">, "className"> & {
  value: string
  /** Names the widget and its handles, like "Revenue". */
  label: string
  className?: string
}

function Widget({ value, label, className, ...props }: WidgetProps) {
  const context = React.useMemo(() => ({ value, label }), [value, label])
  return (
    <WidgetContext.Provider value={context}>
      <parts.Widget
        value={value}
        aria-label={label}
        className={cn(
          // The cell's padding is the gap between widgets.
          "group/widget relative min-h-0 min-w-0 p-1.5 data-dragging:z-10",
          className
        )}
        {...props}
      />
    </WidgetContext.Provider>
  )
}

/** The widget's surface: a card that lifts while it moves. */
function WidgetCard({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="widget-card"
      className={cn(
        "relative flex size-full flex-col overflow-hidden rounded-xl border bg-card text-card-foreground shadow-xs transition-shadow motion-reduce:transition-none",
        "group-data-dragging/widget:shadow-lg group-data-dragging/widget:ring-2 group-data-dragging/widget:ring-ring/40",
        "group-data-collides/widget:ring-destructive/60",
        className
      )}
      {...props}
    />
  )
}

function WidgetHeader({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="widget-header"
      className={cn(
        "flex h-10 shrink-0 items-center gap-1.5 border-b px-2 text-sm font-medium",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

/** Drag it, or focus it and use the arrow keys, to move the widget. */
function WidgetMoveHandle({
  className,
  children,
  ...props
}: Omit<PartProps<"button">, "className" | "value"> & { className?: string }) {
  const { value, label } = useWidgetContext("WidgetMoveHandle")
  return (
    <parts.Move
      value={value}
      aria-label={`Move ${label}`}
      aria-keyshortcuts="ArrowUp ArrowDown ArrowLeft ArrowRight"
      className={cn(
        "inline-flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-4",
        className
      )}
      {...props}
    >
      {children ?? <GripHorizontalIcon aria-hidden />}
    </parts.Move>
  )
}

/** The bottom corner: drag it, or focus it and use the arrow keys, to resize. */
function WidgetResizeHandle({
  className,
  ...props
}: Omit<PartProps<"button">, "className" | "value"> & { className?: string }) {
  const { value, label } = useWidgetContext("WidgetResizeHandle")
  return (
    <parts.Resize
      value={value}
      aria-label={`Resize ${label}`}
      aria-keyshortcuts="ArrowUp ArrowDown ArrowLeft ArrowRight"
      className={cn(
        "absolute end-1.5 bottom-1.5 z-10 size-5 rounded-br-xl outline-none disabled:hidden",
        "after:absolute after:end-1.5 after:bottom-1.5 after:size-2 after:border-e-2 after:border-b-2 after:border-muted-foreground/40 hover:after:border-foreground focus-visible:after:border-ring",
        "opacity-0 group-hover/widget:opacity-100 group-data-dragging/widget:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100",
        className
      )}
      {...props}
    />
  )
}

export {
  Widget,
  WidgetCard,
  WidgetGrid,
  WidgetHeader,
  WidgetMoveHandle,
  WidgetResizeHandle,
}
