"use client"

import * as React from "react"
import {
  createChange,
  createReorder,
  createTransfer,
  definePrimitive,
  type ChangeDetails,
  type ReorderDraft,
  type ReorderReason,
  type TransferDraft,
  type TransferLists,
  type TransferReason,
} from "@ui-sdk/core"
import { createParts, type PartProps } from "@ui-sdk/react/primitive"

import { cn } from "@/lib/utils"

/**
 * A kanban board on UI SDK behaviors. `createTransfer` moves cards within and
 * between columns, `createReorder` reorders the columns by their handle. Both
 * keep a draft while something moves, so the app's value only changes on drop,
 * and both announce every step to screen readers.
 *
 * While a pointer drags, a copy of the card or column (`data-drag-preview`)
 * follows it above the page, and the original shows where it will land with
 * `data-dragging`.
 */

type KanbanOptions = {
  /** Card keys by column key. Keys are unique across columns. */
  lists?: TransferLists
  /** Column keys in order. */
  columns?: string[]
  onListsChange?: (
    lists: TransferLists,
    details: ChangeDetails<TransferReason>
  ) => void
  onColumnsChange?: (
    columns: string[],
    details: ChangeDetails<ReorderReason>
  ) => void
  accepts?: (key: string, column: string) => boolean
  /** The name screen readers hear for a card. */
  itemLabel?: (item: string) => string | undefined
  /** The name screen readers hear for a column. */
  columnLabel?: (column: string) => string | undefined
}

const kanban = definePrimitive({
  name: "kanban",
  options: {
    lists: "value",
    columns: "list",
    onListsChange: "callback",
    onColumnsChange: "callback",
    accepts: "value",
    itemLabel: "value",
    columnLabel: "value",
  },
  controlled: ["lists", "columns"],
  state: (options: KanbanOptions) => ({
    lists: options.lists ?? {},
    columns: options.columns ?? Object.keys(options.lists ?? {}),
    movingItem: null as TransferDraft | null,
    movingColumn: null as ReorderDraft | null,
  }),
  sync: (options) => ({
    ...(options.lists === undefined ? {} : { lists: options.lists }),
    ...(options.columns === undefined ? {} : { columns: options.columns }),
  }),
  api: (context) => {
    const change = createChange(context)
    const columnLabel = (column: string) =>
      context.options().columnLabel?.(column) ?? column

    const transfer = createTransfer(context, {
      key: "lists",
      draft: "movingItem",
      set: (value, details) => change("lists", value, details),
      order: () => context.store.get().columns,
      accepts: (key, column) =>
        context.options().accepts?.(key, column) ?? true,
      label: (item) => context.options().itemLabel?.(item),
      listLabel: columnLabel,
    })

    const reorder = createReorder(context, {
      slot: "column",
      key: "columns",
      draft: "movingColumn",
      set: (value, details) => change("columns", value, details),
      // A row of columns on desktop and a stack on mobile: grid handles both.
      orientation: () => "grid",
      preview: true,
      label: (column) => `${columnLabel(column)} column`,
    })

    return { transfer, reorder }
  },
  slots: (slot) => ({
    root: slot({}),
    board: slot<
      Record<never, never>,
      { columns: string[]; lists: TransferLists }
    >({
      state: (state, { api }) => ({
        columns: api.reorder.order(state),
        lists: api.transfer.lists(state),
      }),
      attrs: (state) => ({
        "data-dragging":
          state.movingItem?.pointer || state.movingColumn?.pointer
            ? ""
            : undefined,
      }),
    }),
    column: slot<{ value: string }>({
      props: { value: "string" },
      attrs: (state, { api, key }) => ({
        "data-moving": api.reorder.moving(state, key) ? "" : undefined,
        "data-dragging": api.reorder.dragging(state, key) ? "" : undefined,
      }),
      bind: (el, part) => {
        const cleanups = [
          part.api.transfer.bindList(el, part.key),
          part.api.reorder.bind(el, part),
        ]
        return () => cleanups.forEach((cleanup) => cleanup())
      },
    }),
    "column-handle": slot<{ value: string }>({
      props: { value: "string" },
      role: "button",
      focus: "native",
      press: {
        none: "Space and Enter pick the column up in keydown; a click does nothing.",
      },
      attrs: (state, { api, key }) => ({
        type: "button",
        "aria-pressed": String(api.reorder.moving(state, key)),
        "data-moving": api.reorder.moving(state, key) ? "" : undefined,
        "data-dragging": api.reorder.dragging(state, key) ? "" : undefined,
      }),
      on: {
        keydown: (event, { api, key }) => {
          api.reorder.keydown(event as KeyboardEvent, key)
        },
        pointerdown: (event, { api, key }) =>
          api.reorder.pointerdown(event as PointerEvent, key),
      },
    }),
    item: slot<{ value: string }>({
      props: { value: "string" },
      role: "button",
      focus: "tab-stop",
      press: {
        none: "Space and Enter pick the card up in keydown; a click does nothing.",
      },
      attrs: (state, { api, key }) => ({
        tabindex: "0",
        "aria-pressed": String(api.transfer.moving(state, key)),
        "data-moving": api.transfer.moving(state, key) ? "" : undefined,
        "data-dragging": api.transfer.dragging(state, key) ? "" : undefined,
      }),
      on: {
        keydown: (event, { api, key }) => {
          api.transfer.keydown(event as KeyboardEvent, key)
        },
        pointerdown: (event, { api, key }) =>
          api.transfer.pointerdown(event as PointerEvent, key),
      },
      bind: (el, { api, key }) => api.transfer.bindItem(el, key),
    }),
  }),
})

const parts = createParts(kanban, {
  board: "div",
  column: "div",
  "column-handle": "button",
  item: "div",
})

type KanbanValue<T> = Record<string, T[]>

interface KanbanContextValue {
  items: Map<string, unknown>
  instructionsId: string
}

const KanbanContext = React.createContext<KanbanContextValue | null>(null)

function useKanbanContext(part: string) {
  const context = React.useContext(KanbanContext)
  if (!context) throw new Error(`\`${part}\` must be used within \`Kanban\``)
  return context
}

const KanbanColumnContext = React.createContext<string | null>(null)

interface KanbanProps<T> {
  /** Items by column key. The key order is the column order. */
  value: KanbanValue<T>
  /** Called once per drop with the new value, never while dragging. */
  onValueChange?: (value: KanbanValue<T>) => void
  /** Whether a card can enter another column by keyboard or drag. */
  accepts?: (item: T, column: string) => boolean
  /** A unique, stable key for an item. Keep it a stable reference. */
  getItemValue: (item: T) => string
  /** The name screen readers hear for an item. Defaults to its text. */
  getItemLabel?: (item: T) => string
  /** The name screen readers hear for a column. Defaults to its key. */
  getColumnLabel?: (column: string) => string
  children?: React.ReactNode
}

function Kanban<T>({
  value,
  onValueChange,
  accepts,
  getItemValue,
  getItemLabel,
  getColumnLabel,
  children,
}: KanbanProps<T>) {
  const instructionsId = React.useId()

  const { lists, columns, items } = React.useMemo(() => {
    const items = new Map<string, T>()
    const lists: TransferLists = {}
    for (const [column, columnItems] of Object.entries(value)) {
      lists[column] = columnItems.map((item) => {
        const key = getItemValue(item)
        items.set(key, item)
        return key
      })
    }
    return { lists, columns: Object.keys(value), items }
  }, [value, getItemValue])

  const context = React.useMemo(
    () => ({ items, instructionsId }),
    [items, instructionsId]
  )

  const toItems = (keys: string[]) =>
    keys.flatMap((key) => {
      const item = items.get(key)
      return item === undefined ? [] : [item]
    })

  return (
    <parts.Root
      lists={lists}
      columns={columns}
      onListsChange={(next) =>
        onValueChange?.(
          Object.fromEntries(
            Object.entries(next).map(([column, keys]) => [
              column,
              toItems(keys),
            ])
          )
        )
      }
      onColumnsChange={(order) =>
        onValueChange?.(
          Object.fromEntries(
            order.map((column) => [column, value[column] ?? []])
          )
        )
      }
      accepts={
        accepts
          ? (key, column) => {
              const item = items.get(key)
              return item !== undefined && accepts(item, column)
            }
          : undefined
      }
      itemLabel={(key) => {
        const item = items.get(key)
        return item === undefined ? undefined : getItemLabel?.(item)
      }}
      columnLabel={getColumnLabel}
    >
      <KanbanContext.Provider value={context}>
        {children}
        <span id={instructionsId} hidden>
          To pick up a card or column, press space or enter. Use the arrow keys
          to move it, and left and right to move a card to another column. Press
          space or enter again to drop it, or escape to cancel.
        </span>
      </KanbanContext.Provider>
    </parts.Root>
  )
}

interface KanbanBoardProps<T> extends Omit<
  PartProps<"div">,
  "children" | "className"
> {
  className?: string
  /** Renders the columns from the value as it shows now, a drag's draft included. */
  children: (value: KanbanValue<T>) => React.ReactNode
}

function KanbanBoard<T>({
  className,
  children,
  ...props
}: KanbanBoardProps<T>) {
  const { items } = useKanbanContext("KanbanBoard")

  return (
    <parts.Board className={cn("flex size-full gap-4", className)} {...props}>
      {({ columns, lists }) =>
        children(
          Object.fromEntries(
            columns.map((column) => [
              column,
              (lists[column] ?? []).flatMap((key) =>
                items.has(key) ? [items.get(key) as T] : []
              ),
            ])
          )
        )
      }
    </parts.Board>
  )
}

interface KanbanColumnProps extends Omit<PartProps<"div">, "className"> {
  value: string
  className?: string
}

function KanbanColumn({ value, className, ...props }: KanbanColumnProps) {
  return (
    <KanbanColumnContext.Provider value={value}>
      <parts.Column
        value={value}
        className={cn(
          "flex size-full flex-col gap-2 rounded-lg border bg-zinc-100 p-2.5 data-dragging:opacity-50 data-moving:ring-2 data-moving:ring-ring/50 dark:bg-zinc-900",
          className
        )}
        {...props}
      />
    </KanbanColumnContext.Provider>
  )
}

interface KanbanColumnHandleProps extends Omit<
  PartProps<"button">,
  "className" | "value"
> {
  className?: string
}

function KanbanColumnHandle({ className, ...props }: KanbanColumnHandleProps) {
  const { instructionsId } = useKanbanContext("KanbanColumnHandle")
  const value = React.useContext(KanbanColumnContext)
  if (value === null)
    throw new Error("`KanbanColumnHandle` must be used within `KanbanColumn`")

  return (
    <parts.ColumnHandle
      value={value}
      aria-describedby={instructionsId}
      className={cn(
        "cursor-grab touch-none select-none disabled:pointer-events-none disabled:opacity-50 data-dragging:cursor-grabbing",
        className
      )}
      {...props}
    />
  )
}

interface KanbanItemProps extends Omit<PartProps<"div">, "className"> {
  value: string
  className?: string
}

function KanbanItem({ value, className, ...props }: KanbanItemProps) {
  const { instructionsId } = useKanbanContext("KanbanItem")

  return (
    <parts.Item
      value={value}
      aria-describedby={instructionsId}
      className={cn(
        "cursor-grab touch-none outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 data-dragging:cursor-grabbing data-dragging:opacity-50 data-moving:ring-3 data-moving:ring-ring/50",
        className
      )}
      {...props}
    />
  )
}

export { Kanban, KanbanBoard, KanbanColumn, KanbanColumnHandle, KanbanItem }
