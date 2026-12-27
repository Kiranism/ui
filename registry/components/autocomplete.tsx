"use client"

import * as React from "react"
import * as AutocompletePrimitive from "@ui-sdk/react/autocomplete"
import { ChevronDownIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
} from "@/registry/components/input-group-control"
import { cx } from "@/registry/lib/kiranism-utils"

/**
 * A text field with suggestions, styled like shadcn/ui's Combobox. The value
 * is the text: suggestions help fill it in, and anything typed is valid. Use
 * Combobox when the value must be one of the options.
 */
function Autocomplete(
  props: React.ComponentProps<typeof AutocompletePrimitive.Autocomplete>
) {
  const field = React.useRef<HTMLDivElement | null>(null)
  return (
    <AutocompleteFieldContext.Provider value={field}>
      <AutocompletePrimitive.Autocomplete {...props} />
    </AutocompleteFieldContext.Provider>
  )
}

// The suggestions line up with the whole field, icons and buttons included,
// not just the text input inside it.
const AutocompleteFieldContext =
  React.createContext<React.RefObject<HTMLDivElement | null> | null>(null)

function AutocompleteLabel({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.AutocompleteLabel>) {
  return (
    <AutocompletePrimitive.AutocompleteLabel
      className={cx(
        "flex w-fit items-center gap-2 text-sm leading-snug font-medium select-none data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

/**
 * The field, drawn as an InputGroup. `showClear` adds a clear button and
 * `showTrigger` a button that opens the suggestions. Put an
 * `InputGroupAddon` in `children` for a search icon or a shortcut.
 */
function AutocompleteInput({
  className,
  children,
  showClear = false,
  showTrigger = false,
  clearLabel = "Clear",
  triggerLabel = "Show suggestions",
  disabled,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.AutocompleteInput> & {
  children?: React.ReactNode
  showClear?: boolean
  showTrigger?: boolean
  /** Names the clear button. Name it after the field when a page has several. */
  clearLabel?: string
  /** Names the trigger, after what it opens, like "Show cities". */
  triggerLabel?: string
}) {
  const field = React.useContext(AutocompleteFieldContext)
  return (
    <InputGroup ref={field} className={cn("w-full", className)}>
      <AutocompletePrimitive.AutocompleteInput
        disabled={disabled}
        render={
          <input
            data-slot="input-group-control"
            className="h-8 w-full min-w-0 flex-1 rounded-none border-0 bg-transparent px-2.5 py-1 text-base shadow-none ring-0 outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed aria-invalid:ring-0 md:text-sm [&::-webkit-search-cancel-button]:appearance-none"
          />
        }
        {...props}
      />
      {(showClear || showTrigger) && (
        <InputGroupAddon align="inline-end">
          {showClear && (
            <AutocompletePrimitive.AutocompleteClear
              aria-label={clearLabel}
              disabled={disabled}
              render={<InputGroupButton size="icon-xs" variant="ghost" />}
            >
              <XIcon aria-hidden="true" className="pointer-events-none" />
            </AutocompletePrimitive.AutocompleteClear>
          )}
          {showTrigger && (
            <AutocompletePrimitive.AutocompleteTrigger
              aria-label={triggerLabel}
              disabled={disabled}
              render={<InputGroupButton size="icon-xs" variant="ghost" />}
              className="data-open:[&_svg]:rotate-180"
            >
              <ChevronDownIcon
                aria-hidden="true"
                className="pointer-events-none text-muted-foreground transition-transform motion-reduce:transition-none"
              />
            </AutocompletePrimitive.AutocompleteTrigger>
          )}
        </InputGroupAddon>
      )}
      {children}
    </InputGroup>
  )
}

function AutocompleteContent({
  className,
  side = "bottom",
  sideOffset = 6,
  align = "start",
  anchor,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.AutocompleteContent>) {
  const field = React.useContext(AutocompleteFieldContext)
  const [fieldAnchor] = React.useState(() => ({
    getBoundingClientRect: () =>
      field?.current?.getBoundingClientRect() ?? new DOMRect(),
  }))
  return (
    <AutocompletePrimitive.AutocompleteContent
      anchor={anchor ?? (field ? fieldAnchor : undefined)}
      side={side}
      sideOffset={sideOffset}
      align={align}
      className={cx(
        "group/autocomplete-content relative max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) overflow-hidden rounded-lg bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 [--list-height:var(--available-height)] data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
        className
      )}
      {...props}
    />
  )
}

function AutocompleteList({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.AutocompleteList>) {
  return (
    <AutocompletePrimitive.AutocompleteList
      className={cx(
        "no-scrollbar max-h-[min(--spacing(72),calc(var(--list-height)---spacing(2)))] scroll-py-1 overflow-y-auto overscroll-contain p-1 empty:hidden",
        className
      )}
      {...props}
    />
  )
}

function AutocompleteItem({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.AutocompleteItem>) {
  return (
    <AutocompletePrimitive.AutocompleteItem
      className={cx(
        "relative flex w-full cursor-default items-center gap-2 rounded-md px-1.5 py-1 text-sm outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

/** The suggestion's text, with the typed part in the foreground weight. */
function AutocompleteItemText({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.AutocompleteItemText>) {
  return (
    <AutocompletePrimitive.AutocompleteItemText
      className={cx(
        "min-w-0 truncate [&_mark]:bg-transparent [&_mark]:font-semibold [&_mark]:text-current",
        className
      )}
      {...props}
    />
  )
}

function AutocompleteItemIcon({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.AutocompleteItemIcon>) {
  return (
    <AutocompletePrimitive.AutocompleteItemIcon
      className={cx(
        "flex shrink-0 items-center text-muted-foreground in-data-highlighted:text-accent-foreground data-mirror:rtl:-scale-x-100 [&_svg]:size-4",
        className
      )}
      {...props}
    />
  )
}

function AutocompleteGroup({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.AutocompleteGroup>) {
  return (
    <AutocompletePrimitive.AutocompleteGroup className={className} {...props} />
  )
}

function AutocompleteGroupLabel({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.AutocompleteGroupLabel>) {
  return (
    <AutocompletePrimitive.AutocompleteGroupLabel
      className={cx("px-2 py-1.5 text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

function AutocompleteSeparator({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.AutocompleteSeparator>) {
  return (
    <AutocompletePrimitive.AutocompleteSeparator
      className={cx("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}

/** Shows when nothing matches, or while results load. */
function AutocompleteEmpty({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.AutocompleteEmpty>) {
  return (
    <AutocompletePrimitive.AutocompleteEmpty
      className={cx(
        "flex w-full justify-center py-2 text-center text-sm text-muted-foreground empty:hidden",
        className
      )}
      {...props}
    />
  )
}

/** Result counts and loading, read to screen readers. Visible by default. */
function AutocompleteStatus({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.AutocompleteStatus>) {
  return (
    <AutocompletePrimitive.AutocompleteStatus
      className={cx(
        "flex items-center gap-2 border-b px-2.5 py-1.5 text-xs text-muted-foreground empty:hidden",
        className
      )}
      {...props}
    />
  )
}

export {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteItemIcon,
  AutocompleteItemText,
  AutocompleteLabel,
  AutocompleteList,
  AutocompleteSeparator,
  AutocompleteStatus,
}
