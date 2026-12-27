"use client"

import * as React from "react"
import {
  createChange,
  createReorder,
  createRovingFocus,
  definePrimitive,
  spatialMove,
  type ChangeDetails,
  type ReorderDraft,
  type ReorderOrientation,
  type ReorderReason,
} from "@ui-sdk/core"
import { createParts, type PartProps } from "@ui-sdk/react/primitive"
import { GripVerticalIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * A list people put in their own order, on UI SDK behaviours:
 * `createReorder` moves an item by dragging it (3px threshold, Escape puts it
 * back) or with the keyboard (Space or Enter picks it up, arrows move it,
 * Space or Enter drops it), and announces every step. `createRovingFocus` with
 * `spatialMove` gives the list one Tab stop and arrows that follow the layout,
 * so the same parts sort a column, a row or a wrapping grid.
 *
 * Items with controls of their own drag by a `SortableHandle` instead.
 */

type SortableOptions = {
  /** Item keys in order. */
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (
    value: string[],
    details: ChangeDetails<ReorderReason>
  ) => void
  orientation?: ReorderOrientation
  /** Items drag by their `SortableHandle` only. */
  handle?: boolean
  /** Drags a copy above the page, for lists that scroll. */
  preview?: boolean
  /** Keys that can't be picked up. Others still move past them. */
  locked?: string[]
  /** The name screen readers hear for an item. Defaults to its text. */
  itemLabel?: (key: string) => string | undefined
}

const sortable = definePrimitive({
  name: "sortable",
  options: {
    value: "list",
    defaultValue: "list",
    onValueChange: "callback",
    orientation: "string",
    handle: "boolean",
    preview: "boolean",
    locked: "list",
    itemLabel: "value",
  },
  controlled: ["value"],
  state: (options: SortableOptions) => ({
    value: options.value ?? options.defaultValue ?? [],
    handle: options.handle ?? false,
    orientation: options.orientation ?? ("vertical" as ReorderOrientation),
    focused: null as string | null,
    moving: null as ReorderDraft | null,
  }),
  sync: (options) => ({
    ...(options.value === undefined ? {} : { value: options.value }),
    handle: options.handle ?? false,
    orientation: options.orientation ?? "vertical",
  }),
  api: (context) => {
    const change = createChange(context)
    const options = () => context.options()
    const orientation = () => options().orientation ?? "vertical"
    const locked = (key: string) => options().locked?.includes(key) ?? false

    const roving = createRovingFocus(context, {
      slot: "item",
      key: "focused",
      orientation: () => {
        const value = orientation()
        return value === "grid" ? "both" : value
      },
      // Arrows go to the nearest item on screen, so a wrapping grid works
      // at any width.
      move: spatialMove(),
    })

    const reorder = createReorder(context, {
      slot: "item",
      key: "value",
      draft: "moving",
      set: (value, details) => change("value", value, details),
      orientation,
      preview: options().preview ?? false,
      disabled: ({ key }) => locked(key),
      label: (key) => options().itemLabel?.(key),
    })

    return { roving, reorder, locked }
  },
  slots: (slot) => ({
    root: slot({}),
    list: slot<Record<never, never>, { order: string[] }>({
      role: (state) => (state.handle ? "list" : "listbox"),
      roles: ["list", "listbox"],
      keys: { none: "Each item, or its handle, handles its keys." },
      state: (state, { api }) => ({ order: api.reorder.order(state) }),
      attrs: (state) => ({
        "aria-roledescription": state.handle ? undefined : "sortable list",
        "aria-orientation":
          state.handle || state.orientation === "grid"
            ? undefined
            : state.orientation,
        "data-orientation": state.orientation,
        "data-dragging": state.moving?.pointer ? "" : undefined,
      }),
    }),
    item: slot<{ value: string }>({
      props: { value: "string" },
      role: (state) => (state.handle ? "listitem" : "option"),
      roles: ["listitem", "option"],
      focus: (state) =>
        state.handle ? { none: "Its handle takes focus." } : "roving",
      press: {
        none: "Space and Enter pick the item up in keydown; a click does nothing.",
      },
      attrs: (state, { api, key }) => ({
        tabindex: state.handle
          ? undefined
          : api.roving.tabIndex(state, { key, props: { value: key } }),
        "aria-selected": state.handle
          ? undefined
          : String(api.reorder.moving(state, key)),
        "aria-roledescription": state.handle ? undefined : "sortable item",
        "aria-disabled": api.locked(key) ? "true" : undefined,
        "data-moving": api.reorder.moving(state, key) ? "" : undefined,
        "data-dragging": api.reorder.dragging(state, key) ? "" : undefined,
        "data-locked": api.locked(key) ? "" : undefined,
      }),
      on: {
        keydown: (event, { el, api, key, store }) => {
          if (store.get().handle || event.target !== el) return
          const keyboard = event as KeyboardEvent
          if (!api.reorder.keydown(keyboard, key))
            api.roving.keydown(keyboard, el!)
        },
        pointerdown: (event, { api, key, store }) => {
          if (store.get().handle) return
          api.reorder.pointerdown(event as PointerEvent, key)
        },
      },
      bind: (el, part) => {
        const cleanups = [part.api.reorder.bind(el, part)]
        if (!part.store.get().handle)
          cleanups.push(part.api.roving.bind(el, part))
        return () => cleanups.forEach((cleanup) => cleanup())
      },
    }),
    handle: slot<{ value: string }>({
      props: { value: "string" },
      role: "button",
      focus: "native",
      press: {
        none: "Space and Enter pick the item up in keydown; a click does nothing.",
      },
      attrs: (state, { api, key }) => ({
        type: "button",
        "aria-pressed": String(api.reorder.moving(state, key)),
        disabled: api.locked(key) ? "" : undefined,
        "data-moving": api.reorder.moving(state, key) ? "" : undefined,
      }),
      on: {
        keydown: (event, { api, key }) => {
          api.reorder.keydown(event as KeyboardEvent, key)
        },
        pointerdown: (event, { api, key }) =>
          api.reorder.pointerdown(event as PointerEvent, key),
      },
    }),
  }),
})

const parts = createParts(sortable, {
  list: "div",
  item: "div",
  handle: "button",
})

type SortableContextValue = {
  items: Map<string, unknown>
  instructionsId: string
  handle: boolean
  preview: boolean
}

const SortableContext = React.createContext<SortableContextValue | null>(null)
const SortableItemContext = React.createContext<string | null>(null)

function useSortableContext(part: string) {
  const context = React.useContext(SortableContext)
  if (!context) throw new Error(`\`${part}\` must be used within \`Sortable\``)
  return context
}

type SortableProps<T> = {
  /** The items, in order. */
  value: T[]
  /** Called once per drop with the new order, never while dragging. */
  onValueChange?: (value: T[]) => void
  /** A unique, stable key for an item. Keep it a stable reference. */
  getItemValue: (item: T) => string
  /** The name screen readers hear for an item. Defaults to its text. */
  getItemLabel?: (item: T) => string
  /** "vertical" (default), "horizontal", or "grid" for items that wrap. */
  orientation?: ReorderOrientation
  /** Items drag by their `SortableHandle` only, for rows with controls. */
  handle?: boolean
  /** Drags a copy above the page, for lists that scroll. */
  preview?: boolean
  /** Items that can't be picked up. Others can still move past them. */
  isItemLocked?: (item: T) => boolean
  children?: React.ReactNode
}

function Sortable<T>({
  value,
  onValueChange,
  getItemValue,
  getItemLabel,
  orientation = "vertical",
  handle = false,
  preview = false,
  isItemLocked,
  children,
}: SortableProps<T>) {
  const instructionsId = React.useId()
  const { keys, items, locked } = React.useMemo(() => {
    const items = new Map<string, T>()
    const locked: string[] = []
    const keys = value.map((item) => {
      const key = getItemValue(item)
      items.set(key, item)
      if (isItemLocked?.(item)) locked.push(key)
      return key
    })
    return { keys, items, locked }
  }, [value, getItemValue, isItemLocked])

  const context = React.useMemo(
    () => ({ items, instructionsId, handle, preview }),
    [items, instructionsId, handle, preview]
  )

  return (
    <parts.Root
      value={keys}
      onValueChange={(next) =>
        onValueChange?.(
          next.flatMap((key) => (items.has(key) ? [items.get(key) as T] : []))
        )
      }
      orientation={orientation}
      handle={handle}
      preview={preview}
      locked={locked}
      itemLabel={(key) => {
        const item = items.get(key)
        return item === undefined ? undefined : getItemLabel?.(item)
      }}
    >
      <SortableContext.Provider value={context}>
        {children}
        <span id={instructionsId} hidden>
          {handle
            ? "To move an item, focus its handle and press space or enter. "
            : "To move an item, press space or enter. "}
          Use the arrow keys to move it, then press space or enter again to drop
          it, or escape to cancel.
        </span>
      </SortableContext.Provider>
    </parts.Root>
  )
}

type SortableListProps<T> = Omit<PartProps<"div">, "children" | "className"> & {
  className?: string
  /** Renders the items in the order they show now, a drag's draft included. */
  children: (items: T[]) => React.ReactNode
}

function SortableList<T>({
  className,
  children,
  ...props
}: SortableListProps<T>) {
  const { items } = useSortableContext("SortableList")
  return (
    <parts.List
      className={cn(
        "flex flex-col gap-2 data-[orientation=grid]:grid data-[orientation=grid]:grid-cols-[repeat(auto-fill,minmax(var(--sortable-min,8rem),1fr))] data-[orientation=horizontal]:flex-row",
        className
      )}
      {...props}
    >
      {({ order }) =>
        children(
          order.flatMap((key) => (items.has(key) ? [items.get(key) as T] : []))
        )
      }
    </parts.List>
  )
}

type SortableItemProps = Omit<PartProps<"div">, "className"> & {
  value: string
  className?: string
}

function SortableItem({ value, className, ...props }: SortableItemProps) {
  const { instructionsId, handle, preview } = useSortableContext("SortableItem")
  return (
    <SortableItemContext.Provider value={value}>
      <parts.Item
        value={value}
        aria-describedby={handle ? undefined : instructionsId}
        className={cn(
          "relative flex items-center gap-2 rounded-lg border bg-card px-3 py-2 text-sm outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50",
          !handle &&
            "cursor-grab touch-none data-dragging:cursor-grabbing data-locked:cursor-default",
          "data-moving:ring-3 data-moving:ring-ring/50",
          // Without a copy, the item follows the pointer by translating; with
          // one, it stays behind as the placeholder for where it will land.
          preview
            ? "data-dragging:opacity-40"
            : "data-dragging:z-10 data-dragging:[translate:var(--drag-x,0)_var(--drag-y,0)] data-dragging:shadow-lg",
          className
        )}
        {...props}
      />
    </SortableItemContext.Provider>
  )
}

type SortableHandleProps = Omit<PartProps<"button">, "className" | "value"> & {
  className?: string
  /** Names the handle, like "Reorder Revenue". */
  "aria-label": string
}

function SortableHandle({
  className,
  children,
  ...props
}: SortableHandleProps) {
  const { instructionsId } = useSortableContext("SortableHandle")
  const value = React.useContext(SortableItemContext)
  if (value === null)
    throw new Error("`SortableHandle` must be used within `SortableItem`")
  return (
    <parts.Handle
      value={value}
      aria-describedby={instructionsId}
      className={cn(
        "-ml-1 inline-flex size-7 shrink-0 cursor-grab touch-none items-center justify-center rounded-md text-muted-foreground outline-none select-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-40 data-moving:bg-accent data-moving:text-foreground [&_svg]:size-4",
        className
      )}
      {...props}
    >
      {children ?? <GripVerticalIcon aria-hidden />}
    </parts.Handle>
  )
}

export { Sortable, SortableHandle, SortableItem, SortableList }
