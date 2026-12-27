"use client"

import * as React from "react"
import { keepFocus } from "@ui-sdk/core"
import * as ComboboxPrimitive from "@ui-sdk/react/combobox"

import { ChevronDownIcon } from "lucide-react"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxSeparator,
} from "@/components/ui/combobox"
import { cx } from "@/registry/lib/kiranism-utils"
import { cn } from "@/lib/utils"

// A filter popover: a button that shows what's picked, opening a searchable
// list of options. Built on the UI SDK Combobox with its input in the popup
// (UI SDK docs: Combobox, "Input in the Popup"), so the selection is the
// combobox's value: people get its keyboard and focus behavior, and agents
// can read it, set it by label and list its options with `query`.

type FacetedSelectedValue<Multiple extends boolean> = Multiple extends true
  ? string[]
  : string

interface FacetedOption {
  label: string
  value: string
}

const NO_ITEMS: FacetedOption[] = []

interface FacetedContextValue {
  value: string | string[] | undefined
  items: FacetedOption[]
  multiple: boolean
  trigger: HTMLButtonElement | null
  setTrigger: (trigger: HTMLButtonElement | null) => void
  /** Options with their own `onSelect`, which runs instead of changing the value. */
  handlers: Map<string, (value: string) => void>
}

const FacetedContext = React.createContext<FacetedContextValue | null>(null)

function useFaceted(name: string) {
  const context = React.useContext(FacetedContext)
  if (!context) throw new Error(`\`${name}\` must be used within \`Faceted\`.`)
  return context
}

function getSelectedValues(value: string | string[] | undefined) {
  if (Array.isArray(value)) return value
  return value ? [value] : []
}

function getSelectedItems(
  values: string[],
  items: FacetedOption[]
): FacetedOption[] {
  const labels = new Map(items.map((item) => [item.value, item.label]))
  return values.map((value) => ({ label: labels.get(value) ?? value, value }))
}

interface FacetedProps<Multiple extends boolean = false> {
  value?: FacetedSelectedValue<Multiple>
  defaultValue?: FacetedSelectedValue<Multiple>
  onValueChange?: (value: FacetedSelectedValue<Multiple> | undefined) => void
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  items?: FacetedOption[]
  multiple?: Multiple
  children?: React.ReactNode
}

function Faceted<Multiple extends boolean = false>(
  allProps: FacetedProps<Multiple>
) {
  const {
    open,
    defaultOpen,
    onOpenChange,
    value: valueProp,
    defaultValue,
    onValueChange,
    items = NO_ITEMS,
    multiple = false as Multiple,
    children,
  } = allProps
  // Passing `value`, even as undefined for "nothing picked", controls it.
  const isValueControlled = "value" in allProps
  const [internalValue, setInternalValue] = React.useState<
    string | string[] | undefined
  >(defaultValue)
  const value = isValueControlled ? valueProp : internalValue
  const [trigger, setTrigger] = React.useState<HTMLButtonElement | null>(null)
  const [query, setQuery] = React.useState("")

  const labels = React.useMemo(
    () => new Map(items.map((item) => [item.value, item.label])),
    [items]
  )

  const [handlers] = React.useState(
    () => new Map<string, (value: string) => void>()
  )

  const commit = (next: string | string[] | null) => {
    // Options toggled by this change, from a click, a key or an agent's setValue.
    const before = getSelectedValues(value)
    const after = getSelectedValues(next ?? undefined)
    const toggled = [
      ...before.filter((item) => !after.includes(item)),
      ...after.filter((item) => !before.includes(item)),
    ]
    const handled = toggled.filter((item) => handlers.has(item))
    for (const item of handled) handlers.get(item)?.(item)
    if (handled.length > 0 && handled.length === toggled.length) return

    const nextValue =
      next === null || (Array.isArray(next) && next.length === 0)
        ? undefined
        : next
    onValueChange?.(nextValue as FacetedSelectedValue<Multiple> | undefined)
    if (!isValueControlled) setInternalValue(nextValue)
  }

  const context = React.useMemo<FacetedContextValue>(
    () => ({ value, items, multiple, trigger, setTrigger, handlers }),
    [value, items, multiple, trigger, handlers]
  )

  return (
    <FacetedContext.Provider value={context}>
      <Combobox<string, boolean>
        multiple={multiple}
        value={
          multiple
            ? getSelectedValues(value)
            : ((value as string | undefined) ?? null)
        }
        onValueChange={(next) => commit(next)}
        itemToLabel={(itemValue: string) => labels.get(itemValue) ?? itemValue}
        // The options as data, so agents can list and choose them while it's closed.
        items={
          items.length > 0
            ? items.map(({ value, label }) => ({ value, label }))
            : undefined
        }
        open={open}
        defaultOpen={defaultOpen}
        onOpenChange={(nextOpen) => {
          // A fresh search each time it opens.
          if (nextOpen) setQuery("")
          onOpenChange?.(nextOpen)
        }}
        // The input lives in the popup, so focus goes back to the button.
        onOpenChangeComplete={(nextOpen) => {
          if (!nextOpen) keepFocus(() => trigger ?? undefined)
        }}
        query={query}
        onQueryChange={setQuery}
      >
        {children}
      </Combobox>
    </FacetedContext.Provider>
  )
}

function FacetedTrigger({
  className,
  ...props
}: React.ComponentProps<typeof ComboboxPrimitive.ComboboxTrigger>) {
  const { setTrigger } = useFaceted("FacetedTrigger")
  return (
    <ComboboxPrimitive.ComboboxTrigger
      ref={setTrigger}
      data-slot="faceted-trigger"
      className={cx(
        "justify-between text-left has-[>[data-slot=faceted-value]>[data-slot=faceted-badge-list]]:pl-1",
        className
      )}
      {...props}
    />
  )
}

interface FacetedValueProps {
  placeholder?: React.ReactNode
  children?: React.ReactNode | ((selected: FacetedOption[]) => React.ReactNode)
}

function FacetedValue({
  placeholder = "Select options...",
  children,
}: FacetedValueProps) {
  const { value, items, multiple } = useFaceted("FacetedValue")
  const values = getSelectedValues(value)

  if (typeof children === "function")
    return children(getSelectedItems(values, items))
  if (children != null) return children

  const selected =
    multiple && values.length > 2 ? [] : getSelectedItems(values, items)
  const [item] = selected

  return (
    <span
      data-slot="faceted-value"
      className={cn(
        "flex w-full min-w-0 items-center gap-1",
        values.length === 0 && "text-muted-foreground"
      )}
    >
      {multiple && values.length > 0 ? (
        <FacetedBadgeList>
          {values.length > 2 ? (
            <FacetedBadge>{values.length} selected</FacetedBadge>
          ) : (
            selected.map((selectedItem) => (
              <FacetedBadge key={selectedItem.value}>
                <span className="truncate">{selectedItem.label}</span>
              </FacetedBadge>
            ))
          )}
        </FacetedBadgeList>
      ) : (
        <span className="truncate">{item ? item.label : placeholder}</span>
      )}
      <ChevronDownIcon
        aria-hidden
        className="ml-auto size-4 shrink-0 text-muted-foreground"
      />
    </span>
  )
}

function FacetedBadgeList({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="faceted-badge-list"
      className={cn(
        "flex w-max max-w-full flex-wrap items-center gap-1",
        className
      )}
      {...props}
    />
  )
}

function FacetedBadge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="faceted-badge"
      className={cn(
        "flex h-[calc(--spacing(5.25))] w-fit max-w-full min-w-0 items-center justify-center gap-1 rounded-sm bg-input/60 px-1.5 text-xs font-medium whitespace-nowrap text-foreground [&_svg]:pointer-events-none [&_svg]:size-3 [&_svg]:shrink-0",
        className
      )}
      {...props}
    />
  )
}

function FacetedContent({
  className,
  ...props
}: Omit<React.ComponentProps<typeof ComboboxContent>, "anchor">) {
  const { trigger } = useFaceted("FacetedContent")
  return (
    <ComboboxContent
      data-slot="faceted-content"
      anchor={trigger}
      align="start"
      className={cx("w-50 min-w-50 p-0", className)}
      {...props}
    />
  )
}

/** The search field, inside the popup. It takes focus when the popup opens. */
function FacetedInput({
  placeholder,
  ...props
}: Omit<React.ComponentProps<typeof ComboboxInput>, "showTrigger">) {
  return (
    <ComboboxInput
      data-slot="faceted-input"
      autoFocus
      showTrigger={false}
      aria-label={
        typeof placeholder === "string" ? `Search ${placeholder}` : undefined
      }
      placeholder={placeholder}
      {...props}
    />
  )
}

function FacetedList(props: React.ComponentProps<typeof ComboboxList>) {
  return <ComboboxList data-slot="faceted-list" {...props} />
}

/** Shows while no option matches the search. */
function FacetedEmpty(props: React.ComponentProps<typeof ComboboxEmpty>) {
  return <ComboboxEmpty data-slot="faceted-empty" {...props} />
}

function FacetedGroup(props: React.ComponentProps<typeof ComboboxGroup>) {
  return <ComboboxGroup data-slot="faceted-group" {...props} />
}

interface FacetedItemProps extends Omit<
  React.ComponentProps<typeof ComboboxItem>,
  "value" | "onSelect"
> {
  value: string
  /** Runs instead of toggling the option, with its value, like showing a column. */
  onSelect?: (value: string) => void
}

/** An option. Choosing it toggles it; the combobox shows a check once it's picked. */
function FacetedItem({ value, label, onSelect, ...props }: FacetedItemProps) {
  const { items, handlers } = useFaceted("FacetedItem")
  // The latest onSelect, kept current after each render, for the value-change handler.
  // It stays registered after the list closes and its items unmount: an agent's
  // setValue opens the list to read its labels, and the change can land after
  // it closes again. The handlers go with the filter.
  const latest = React.useRef(onSelect)
  React.useEffect(() => {
    latest.current = onSelect
  })
  const hasHandler = onSelect !== undefined
  React.useEffect(() => {
    if (hasHandler)
      handlers.set(value, (itemValue) => latest.current?.(itemValue))
  }, [handlers, value, hasHandler])

  return (
    <ComboboxItem
      data-slot="faceted-item"
      value={value}
      label={label ?? items.find((item) => item.value === value)?.label}
      {...props}
    />
  )
}

/** Extra detail on an option, like its count, before the check. */
function FacetedItemIndicator({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="faceted-item-indicator"
      className={cn(
        "ml-auto font-mono text-xs text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

/** Clears the selection. Shows only while something is picked. */
function FacetedClear({
  className,
  children = "Clear",
  ...props
}: React.ComponentProps<typeof ComboboxPrimitive.ComboboxClear>) {
  const { value } = useFaceted("FacetedClear")
  if (getSelectedValues(value).length === 0) return null

  return (
    <>
      <FacetedSeparator />
      <ComboboxPrimitive.ComboboxClear
        data-slot="faceted-clear"
        className={cx(
          "m-1 flex h-8 w-[calc(100%-0.5rem)] items-center justify-center rounded-md text-sm outline-hidden hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent",
          className
        )}
        {...props}
      >
        {children}
      </ComboboxPrimitive.ComboboxClear>
    </>
  )
}

function FacetedSeparator({
  className,
  ...props
}: React.ComponentProps<typeof ComboboxSeparator>) {
  return (
    <ComboboxSeparator
      data-slot="faceted-separator"
      className={cx("mx-0 my-0.5", className)}
      {...props}
    />
  )
}

export {
  Faceted,
  FacetedBadge,
  FacetedBadgeList,
  FacetedClear,
  FacetedContent,
  FacetedEmpty,
  FacetedGroup,
  FacetedInput,
  FacetedItem,
  FacetedItemIndicator,
  FacetedList,
  FacetedSeparator,
  FacetedTrigger,
  FacetedValue,
}
