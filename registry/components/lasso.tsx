"use client"

import * as React from "react"
import {
  createChange,
  createLasso,
  createRovingFocus,
  createSelection,
  definePrimitive,
  live,
  matchesShortcut,
  spatialMove,
  type ChangeDetails,
  type LassoDraft,
} from "@ui-sdk/core"
import { createParts, type PartProps } from "@ui-sdk/react/primitive"

import { cn } from "@/lib/utils"

/**
 * A surface of items people select several at a time, on UI SDK behaviours:
 * `createLasso` draws a rectangle from a drag (Shift adds, Escape cancels, a
 * click stays a click), `createSelection` handles clicks (Shift extends,
 * ⌘ / Ctrl toggles), Space and ⌘A, and `createRovingFocus` with `spatialMove`
 * walks the items with the arrows in whatever layout they have.
 */

type LassoOptions = {
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[], details: ChangeDetails<string>) => void
  /** Keys the rectangle and clicks skip, like seats that are taken. */
  disabled?: string[]
  /** What screen readers hear after a drag, like "3 files selected". */
  message?: (count: number) => string
}

const lasso = definePrimitive({
  name: "lasso",
  options: {
    value: "list",
    defaultValue: "list",
    onValueChange: "callback",
    disabled: "list",
    message: "value",
  },
  controlled: ["value"],
  live: ["draft"],
  state: (options: LassoOptions) => ({
    value: options.value ?? options.defaultValue ?? [],
    focused: null as string | null,
    draft: null as LassoDraft | null,
  }),
  sync: (options) =>
    options.value === undefined ? {} : { value: options.value },
  api: (context) => {
    const change = createChange(context)
    const options = () => context.options()
    const selectable = (key: string) =>
      !(options().disabled?.includes(key) ?? false)

    const roving = createRovingFocus(context, {
      slot: "item",
      key: "focused",
      orientation: () => "both",
      move: spatialMove(),
    })
    const selection = createSelection(context, {
      key: "value",
      set: (value, details) => change("value", value, details),
      order: () => roving.items().map((item) => item.key),
      multiple: () => true,
      selectable,
    })
    const rectangle = createLasso(context, {
      slot: "item",
      draft: "draft",
      selected: () => context.store.get().value,
      set: (keys, details) => change("value", keys, details),
      selectable,
      message: (count) =>
        options().message?.(count) ??
        `${count} ${count === 1 ? "item" : "items"} selected`,
    })

    return {
      roving,
      selection,
      rectangle,
      selectable,
      clear: (event?: Event) =>
        change("value", [], { reason: "imperative", event }),
    }
  },
  slots: (slot) => ({
    root: slot({
      role: "listbox",
      keys: { none: "Its options handle the keys." },
      attrs: () => ({
        "aria-multiselectable": "true",
        style: "position:relative;touch-action:none;user-select:none",
      }),
      on: {
        // A drag can start anywhere, items included; a press that doesn't
        // travel stays a click.
        pointerdown: (event, { el, api }) =>
          api.rectangle.pointerdown(event as PointerEvent, el!),
        // A click on empty space clears the selection.
        click: (event, { el, api, store }) => {
          const mouse = event as MouseEvent
          if (event.target !== el || mouse.shiftKey) return
          if (store.get().value.length > 0) api.clear(event)
        },
      },
    }),
    rect: slot({
      attrs: () => ({ "aria-hidden": "true" }),
      live: live((state, { api }) => ({ style: api.rectangle.style(state) })),
    }),
    item: slot<{ value: string }>({
      props: { value: "string" },
      role: "option",
      focus: "roving",
      press: ({ api, key }, event) => {
        const mouse = event as MouseEvent | undefined
        const why = { reason: "item-press", event }
        if (mouse?.shiftKey) api.selection.extend(key, why)
        else if (mouse?.metaKey || mouse?.ctrlKey)
          api.selection.toggle(key, why)
        else api.selection.choose(key, why)
      },
      attrs: (state, { api, key }) => ({
        tabindex: api.roving.tabIndex(state, { key, props: { value: key } }),
        "aria-selected": String(state.value.includes(key)),
        "aria-disabled": api.selectable(key) ? undefined : "true",
        "data-selected": state.value.includes(key) ? "" : undefined,
        "data-disabled": api.selectable(key) ? undefined : "",
      }),
      live: live((state, { api, key }) => ({
        "data-lassoed": api.rectangle.touches(state, key) ? "" : undefined,
      })),
      on: {
        keydown: (event, { el, api, key }) => {
          const keyboard = event as KeyboardEvent
          const why = { reason: "item-press", event }
          if (matchesShortcut(keyboard, "space")) {
            event.preventDefault()
            if (!keyboard.repeat) api.selection.toggle(key, why)
          } else if (matchesShortcut(keyboard, "mod+a")) {
            event.preventDefault()
            if (!keyboard.repeat) api.selection.toggleAll(why)
          } else {
            api.roving.keydown(keyboard, el!)
          }
        },
      },
      bind: (el, part) => part.api.roving.bind(el, part),
    }),
  }),
})

const parts = createParts(lasso, {
  root: "div",
  rect: "div",
  item: "div",
})

type LassoProps = Omit<
  PartProps<"div">,
  "defaultValue" | "onChange" | "className" | "children"
> &
  LassoOptions & { className?: string; children?: React.ReactNode }

/** The surface. Lay the items out however you like, like a grid. */
function Lasso({ className, children, ...props }: LassoProps) {
  return (
    <parts.Root
      className={cn("relative overflow-hidden rounded-xl", className)}
      {...props}
    >
      {children}
      <parts.Rect className="pointer-events-none absolute z-10 rounded-sm border border-primary bg-primary/10" />
    </parts.Root>
  )
}

type LassoItemProps = Omit<PartProps<"div">, "className"> & {
  value: string
  className?: string
}

function LassoItem({ className, ...props }: LassoItemProps) {
  return (
    <parts.Item
      className={cn(
        "cursor-default rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        "data-lassoed:bg-primary/10 data-[selected]:bg-primary/10 data-[selected]:ring-2 data-[selected]:ring-primary data-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Lasso, LassoItem }
