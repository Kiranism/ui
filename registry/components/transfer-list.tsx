"use client"

import * as React from "react"
import {
  createChange,
  createRovingFocus,
  createTransfer,
  definePrimitive,
  spatialMove,
  type ChangeDetails,
  type TransferDraft,
  type TransferLists,
  type TransferReason,
} from "@ui-sdk/core"
import { createParts, type PartProps } from "@ui-sdk/react/primitive"

import { cn } from "@/lib/utils"

/**
 * Two or more lists people move items between, on UI SDK behaviours:
 * `createTransfer` carries an item by dragging (a copy follows the pointer,
 * Escape puts it back) or with the keyboard (Space picks it up, Left / Right
 * change list, Up / Down place it, Space drops it), skips lists that refuse
 * it, and announces every step. `createRovingFocus` with `spatialMove` gives
 * all the lists one Tab stop. `TransferListMove` sends an item across in one
 * press, for people who'd rather click.
 */

type TransferListOptions = {
  /** Item keys by list key. Keys are unique across lists. */
  value?: TransferLists
  onValueChange?: (
    value: TransferLists,
    details: ChangeDetails<TransferReason>
  ) => void
  /** Whether a list takes an item. */
  accepts?: (key: string, list: string) => boolean
  /** Keys that can't be picked up. */
  locked?: string[]
  itemLabel?: (key: string) => string | undefined
  listLabel?: (list: string) => string | undefined
}

const transferList = definePrimitive({
  name: "transfer-list",
  options: {
    value: "value",
    onValueChange: "callback",
    accepts: "value",
    locked: "list",
    itemLabel: "value",
    listLabel: "value",
  },
  controlled: ["value"],
  state: (options: TransferListOptions) => ({
    value: options.value ?? ({} as TransferLists),
    focused: null as string | null,
    moving: null as TransferDraft | null,
  }),
  sync: (options) =>
    options.value === undefined ? {} : { value: options.value },
  api: (context) => {
    const change = createChange(context)
    const options = () => context.options()
    const locked = (key: string) => options().locked?.includes(key) ?? false
    const accepts = (key: string, list: string) =>
      options().accepts?.(key, list) ?? true

    const roving = createRovingFocus(context, {
      slot: "item",
      key: "focused",
      orientation: () => "both",
      move: spatialMove(),
    })
    const transfer = createTransfer(context, {
      key: "value",
      draft: "moving",
      set: (value, details) => change("value", value, details),
      accepts,
      disabled: locked,
      label: (key) => options().itemLabel?.(key),
      listLabel: (list) => options().listLabel?.(list),
    })

    return {
      roving,
      transfer,
      locked,
      accepts,
      /** Sends an item to the end of a list, in one change. */
      send(key: string, list: string) {
        const items = context.store.get().value[list] ?? []
        return transfer.move(key, list, items.length)
      },
    }
  },
  slots: (slot) => ({
    root: slot({}),
    board: slot<Record<never, never>, { lists: TransferLists }>({
      state: (state, { api }) => ({ lists: api.transfer.lists(state) }),
      attrs: (state) => ({
        "data-dragging": state.moving?.pointer ? "" : undefined,
      }),
    }),
    list: slot<{ value: string }>({
      props: { value: "string" },
      role: "listbox",
      keys: { none: "Its items handle the keys." },
      attrs: (state, { api, key }) => {
        const moving = state.moving?.key
        return {
          // While an item moves, lists that refuse it say so.
          "data-refuses": moving && !api.accepts(moving, key) ? "" : undefined,
        }
      },
      bind: (el, { api, key }) => api.transfer.bindList(el, key),
    }),
    item: slot<{ value: string }>({
      props: { value: "string" },
      role: "option",
      focus: "roving",
      press: {
        none: "Space and Enter pick the item up in keydown; a click does nothing.",
      },
      attrs: (state, { api, key }) => ({
        tabindex: api.roving.tabIndex(state, { key, props: { value: key } }),
        "aria-selected": String(api.transfer.moving(state, key)),
        "aria-disabled": api.locked(key) ? "true" : undefined,
        "data-moving": api.transfer.moving(state, key) ? "" : undefined,
        "data-dragging": api.transfer.dragging(state, key) ? "" : undefined,
        "data-locked": api.locked(key) ? "" : undefined,
      }),
      on: {
        keydown: (event, { el, api, key }) => {
          if (event.target !== el) return
          const keyboard = event as KeyboardEvent
          if (!api.transfer.keydown(keyboard, key))
            api.roving.keydown(keyboard, el!)
        },
        pointerdown: (event, { api, key }) =>
          api.transfer.pointerdown(event as PointerEvent, key),
      },
      bind: (el, part) => {
        const cleanups = [
          part.api.roving.bind(el, part),
          part.api.transfer.bindItem(el, part.key),
        ]
        return () => cleanups.forEach((cleanup) => cleanup())
      },
    }),
    move: slot<{ value: string; to: string }>({
      props: { value: "string", to: "string" },
      role: "button",
      focus: "native",
      press: ({ api, props }) => {
        api.send(props.value, props.to)
      },
      attrs: (_state, { api, props }) => ({
        type: "button",
        tabindex: "-1",
        disabled:
          api.locked(props.value) || !api.accepts(props.value, props.to)
            ? ""
            : undefined,
      }),
      on: {
        // The press belongs to the button, not to a drag of the item.
        pointerdown: (event) => event.stopPropagation(),
      },
    }),
  }),
})

const parts = createParts(transferList, {
  board: "div",
  list: "div",
  item: "div",
  move: "button",
})

type TransferListValue<T> = Record<string, T[]>

type TransferListContextValue = {
  items: Map<string, unknown>
  instructionsId: string
}

const TransferListContext =
  React.createContext<TransferListContextValue | null>(null)
const TransferListItemContext = React.createContext<string | null>(null)

function useTransferListContext(part: string) {
  const context = React.useContext(TransferListContext)
  if (!context)
    throw new Error(`\`${part}\` must be used within \`TransferList\``)
  return context
}

type TransferListProps<T> = {
  /** Items by list key. The key order is the order Left and Right go. */
  value: TransferListValue<T>
  /** Called once per drop or press with the new lists, never while dragging. */
  onValueChange?: (value: TransferListValue<T>) => void
  /** A unique, stable key for an item. Keep it a stable reference. */
  getItemValue: (item: T) => string
  /** The name screen readers hear for an item. Defaults to its text. */
  getItemLabel?: (item: T) => string
  /** Names each list for screen readers, like "Shown columns". */
  listLabels?: Record<string, string>
  /** Whether a list takes an item, like a list at its limit. */
  accepts?: (item: T, list: string) => boolean
  /** Items that can't be picked up or sent. */
  isItemLocked?: (item: T) => boolean
  children?: React.ReactNode
}

function TransferList<T>({
  value,
  onValueChange,
  getItemValue,
  getItemLabel,
  listLabels,
  accepts,
  isItemLocked,
  children,
}: TransferListProps<T>) {
  const instructionsId = React.useId()
  const { lists, items, locked } = React.useMemo(() => {
    const items = new Map<string, T>()
    const locked: string[] = []
    const lists: TransferLists = {}
    for (const [list, listItems] of Object.entries(value)) {
      lists[list] = listItems.map((item) => {
        const key = getItemValue(item)
        items.set(key, item)
        if (isItemLocked?.(item)) locked.push(key)
        return key
      })
    }
    return { lists, items, locked }
  }, [value, getItemValue, isItemLocked])

  const context = React.useMemo(
    () => ({ items, instructionsId }),
    [items, instructionsId]
  )
  const toItems = (keys: string[]) =>
    keys.flatMap((key) => (items.has(key) ? [items.get(key) as T] : []))

  return (
    <parts.Root
      value={lists}
      onValueChange={(next) =>
        onValueChange?.(
          Object.fromEntries(
            Object.entries(next).map(([list, keys]) => [list, toItems(keys)])
          )
        )
      }
      accepts={
        accepts
          ? (key, list) => {
              const item = items.get(key)
              return item === undefined ? true : accepts(item as T, list)
            }
          : undefined
      }
      locked={locked}
      itemLabel={(key) => {
        const item = items.get(key)
        return item === undefined ? undefined : getItemLabel?.(item as T)
      }}
      listLabel={(list) => listLabels?.[list]}
    >
      <TransferListContext.Provider value={context}>
        {children}
        <span id={instructionsId} hidden>
          To move an item, press space or enter. Use left and right to change
          list and up and down to place it, then press space or enter to drop
          it, or escape to cancel.
        </span>
      </TransferListContext.Provider>
    </parts.Root>
  )
}

type TransferListBoardProps<T> = Omit<
  PartProps<"div">,
  "children" | "className"
> & {
  className?: string
  /** Renders the lists as they show now, a drag's draft included. */
  children: (value: TransferListValue<T>) => React.ReactNode
}

function TransferListBoard<T>({
  className,
  children,
  ...props
}: TransferListBoardProps<T>) {
  const { items } = useTransferListContext("TransferListBoard")
  return (
    <parts.Board
      className={cn("grid gap-3 sm:grid-cols-2", className)}
      {...props}
    >
      {({ lists }) =>
        children(
          Object.fromEntries(
            Object.entries(lists).map(([list, keys]) => [
              list,
              keys.flatMap((key) =>
                items.has(key) ? [items.get(key) as T] : []
              ),
            ])
          )
        )
      }
    </parts.Board>
  )
}

type TransferListListProps = Omit<PartProps<"div">, "className"> & {
  value: string
  className?: string
}

function TransferListList({
  value,
  className,
  ...props
}: TransferListListProps) {
  return (
    <parts.List
      value={value}
      className={cn(
        "flex min-h-24 flex-col gap-1 rounded-xl border bg-muted/40 p-1.5 transition-opacity data-refuses:opacity-50 motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

type TransferListItemProps = Omit<PartProps<"div">, "className"> & {
  value: string
  className?: string
}

function TransferListItem({
  value,
  className,
  ...props
}: TransferListItemProps) {
  const { instructionsId } = useTransferListContext("TransferListItem")
  return (
    <TransferListItemContext.Provider value={value}>
      <parts.Item
        value={value}
        aria-describedby={instructionsId}
        className={cn(
          "flex cursor-grab touch-none items-center gap-2 rounded-lg border bg-card px-2.5 py-1.5 text-sm outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 data-dragging:cursor-grabbing data-dragging:border-dashed data-dragging:bg-transparent data-dragging:text-transparent data-locked:cursor-default data-locked:text-muted-foreground data-moving:ring-3 data-moving:ring-ring/50 data-dragging:[&_*]:invisible",
          className
        )}
        {...props}
      />
    </TransferListItemContext.Provider>
  )
}

type TransferListMoveProps = Omit<
  PartProps<"button">,
  "className" | "value"
> & {
  /** The list it sends the item to. */
  to: string
  className?: string
  "aria-label": string
}

function TransferListMove({ to, className, ...props }: TransferListMoveProps) {
  const value = React.useContext(TransferListItemContext)
  if (value === null)
    throw new Error("`TransferListMove` must be used within `TransferListItem`")
  return (
    <parts.Move
      value={value}
      to={to}
      className={cn(
        "ml-auto inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-3.5",
        className
      )}
      {...props}
    />
  )
}

export {
  TransferList,
  TransferListBoard,
  TransferListItem,
  TransferListList,
  TransferListMove,
}
