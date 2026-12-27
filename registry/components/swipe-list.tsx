"use client"

import * as React from "react"
import {
  createRovingFocus,
  createSwipeActions,
  definePrimitive,
  live,
  type SwipeDraft,
  type SwipeOpen,
  type SwipeSide,
} from "@ui-sdk/core"
import { createParts, type PartProps } from "@ui-sdk/react/primitive"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

/**
 * Rows with actions behind them, like a phone's inbox, on UI SDK's
 * `createSwipeActions`: swipe a row aside with a finger, mouse or pen to
 * show its buttons, or keep going to run one (`onFullSwipe`). A press that
 * moves up or down first stays a scroll. One row is open at a time, and a
 * press elsewhere closes it. From the keyboard, Up and Down move between rows
 * (`createRovingFocus`), Left and Right open a row's actions and move between
 * them, and Escape closes them. The row's offset is a CSS variable, so a
 * swipe doesn't re-render.
 */

type SwipeListOptions = {
  /** Runs an action from a long swipe; return whether it did. */
  onFullSwipe?: (key: string, side: SwipeSide) => boolean
  /** How far across the row a long swipe goes, 0 to 1. Defaults to 0.6. */
  fullSwipe?: number
  /** Rows that don't swipe, like a pinned message. */
  disabled?: string[]
}

const swipeList = definePrimitive({
  name: "swipe-list",
  options: {
    onFullSwipe: "value",
    fullSwipe: "number",
    disabled: "list",
  },
  live: ["swiping"],
  // The parameter types `context.options()`.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  state: (_options: SwipeListOptions) => ({
    focused: null as string | null,
    open: null as SwipeOpen | null,
    swiping: null as SwipeDraft | null,
  }),
  api: (context) => {
    const options = () => context.options()
    const roving = createRovingFocus(context, {
      slot: "row",
      key: "focused",
      orientation: () => "vertical",
    })
    const swipe = createSwipeActions(context, {
      key: "open",
      draft: "swiping",
      onFullSwipe: options().onFullSwipe
        ? (key, side) => options().onFullSwipe?.(key, side) ?? false
        : undefined,
      fullSwipe: () => options().fullSwipe ?? 0.6,
      disabled: (key) => options().disabled?.includes(key) ?? false,
    })
    return { roving, swipe }
  },
  slots: (slot) => ({
    root: slot({
      role: "list",
    }),
    row: slot<{ value: string }>({
      props: { value: "string" },
      role: "listitem",
      attrs: (state, { api, key }) => ({
        tabindex: api.roving.tabIndex(state, { key, props: { value: key } }),
        "data-open": state.open?.key === key ? state.open.side : undefined,
        style: "position:relative;overflow:hidden;touch-action:pan-y",
      }),
      on: {
        pointerdown: (event, { el, api, key }) =>
          api.swipe.pointerdown(event as PointerEvent, key, el!),
        keydown: (event, { el, api, key }) => {
          const keyboard = event as KeyboardEvent
          // The swipe takes Left, Right and Escape; Up and Down move rows,
          // only from the row itself so the actions keep their arrows.
          if (!api.swipe.keydown(keyboard, key) && event.target === el)
            api.roving.keydown(keyboard, el!)
        },
      },
      bind: (el, part) => {
        const cleanups = [
          part.api.roving.bind(el, part),
          part.api.swipe.bindRow(el, part.key),
        ]
        return () => cleanups.forEach((cleanup) => cleanup())
      },
    }),
    // Each part needs its own key (`value`), or the rows' parts share one.
    content: slot<{ value: string; row: string }>({
      props: { value: "string", row: "string" },
      live: live((state, { api, props }) =>
        api.swipe.contentAttrs(state, props.row)
      ),
    }),
    actions: slot<{ value: string; row: string; side: string }>({
      props: { value: "string", row: "string", side: "string" },
      attrs: (state, { api, props }) =>
        api.swipe.actionsAttrs(state, props.row, props.side as SwipeSide),
      bind: (el, { api, props }) =>
        api.swipe.bindActions(el, props.row, props.side as SwipeSide),
    }),
  }),
})

const parts = createParts(swipeList, {
  root: "div",
  row: "div",
  content: "div",
  actions: "div",
})

const RowContext = React.createContext<string | null>(null)

function useRow(part: string) {
  const row = React.useContext(RowContext)
  if (row === null)
    throw new Error(`\`${part}\` must be used within \`SwipeRow\``)
  return row
}

type SwipeListProps = Omit<PartProps<"div">, "className"> &
  SwipeListOptions & { className?: string }

function SwipeList({ className, ...props }: SwipeListProps) {
  return (
    <parts.Root
      className={cn("flex flex-col divide-y overflow-hidden", className)}
      {...props}
    />
  )
}

type SwipeRowProps = Omit<PartProps<"div">, "className"> & {
  value: string
  className?: string
}

function SwipeRow({ value, className, ...props }: SwipeRowProps) {
  return (
    <RowContext.Provider value={value}>
      <parts.Row
        value={value}
        className={cn(
          "outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset",
          className
        )}
        {...props}
      />
    </RowContext.Provider>
  )
}

/** What the row shows. It slides aside over the actions. */
function SwipeContent({
  className,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  const row = useRow("SwipeContent")
  return (
    <parts.Content
      value={row}
      row={row}
      className={cn(
        "relative z-10 flex [transform:translateX(var(--swipe-x,0px))] items-center gap-3 bg-background px-4 py-3",
        "transition-transform duration-200 ease-out data-swiping:transition-none motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

type SwipeActionsProps = Omit<PartProps<"div">, "className"> & {
  /** `start` shows when the row swipes toward the end (right in English). */
  side: SwipeSide
  className?: string
}

/** The buttons behind one side of the row. */
function SwipeActions({ side, className, ...props }: SwipeActionsProps) {
  const row = useRow("SwipeActions")
  return (
    <parts.Actions
      value={`${row}:${side}`}
      row={row}
      side={side}
      className={cn(
        "absolute inset-y-0 flex",
        side === "start" ? "start-0" : "end-0",
        className
      )}
      {...props}
    />
  )
}

/** A button behind the row. The arrow keys reach it, so it skips Tab. */
function SwipeAction({
  className,
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      tabIndex={-1}
      className={cn(
        "h-full w-20 flex-col gap-1 rounded-none text-xs [&_svg]:size-4",
        className
      )}
      {...props}
    />
  )
}

export {
  SwipeAction,
  SwipeActions,
  SwipeContent,
  SwipeList,
  SwipeRow,
  type SwipeSide,
}
