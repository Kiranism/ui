"use client"

import * as React from "react"
import * as TriggerMenuPrimitive from "@ui-sdk/react/trigger-menu"

import { cx } from "@/registry/lib/kiranism-utils"

/**
 * Suggestions inside a text field, opened by a character: @ for people,
 * / for commands, # for channels. Give it `triggers`, each with a `char` and
 * its `items` (data or a loader), then a `TriggerMenuInput` and a
 * `TriggerMenuContent`.
 */
const TriggerMenu = TriggerMenuPrimitive.TriggerMenu

/** A textarea styled like shadcn/ui's Textarea. `render={<input />}` for one line. */
function TriggerMenuInput({
  className,
  ...props
}: React.ComponentProps<typeof TriggerMenuPrimitive.TriggerMenuInput>) {
  return (
    <TriggerMenuPrimitive.TriggerMenuInput
      className={cx(
        "flex field-sizing-content min-h-16 w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 [&:is(input)]:field-sizing-fixed [&:is(input)]:h-8 [&:is(input)]:min-h-0 [&:is(input)]:py-1",
        className
      )}
      {...props}
    />
  )
}

/**
 * The popup, opened at the caret. Without children it shows "No matches"
 * and the current trigger's items.
 */
function TriggerMenuContent({
  className,
  children,
  side = "bottom",
  align = "start",
  sideOffset = 6,
  ...props
}: React.ComponentProps<typeof TriggerMenuPrimitive.TriggerMenuContent>) {
  return (
    <TriggerMenuPrimitive.TriggerMenuContent
      side={side}
      align={align}
      sideOffset={sideOffset}
      className={cx(
        "z-50 w-64 max-w-(--available-width) origin-(--transform-origin) overflow-hidden rounded-lg bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 [--list-height:var(--available-height)] data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2 data-[trigger='/']:font-mono data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          <TriggerMenuEmpty />
          <TriggerMenuList />
        </>
      )}
    </TriggerMenuPrimitive.TriggerMenuContent>
  )
}

type DataEntry =
  | string
  | { type: "separator" }
  | { type: "group"; label: string; items: DataEntry[] }
  | { value: unknown; label?: string; disabled?: boolean; keywords?: string[] }

function renderEntries(entries: DataEntry[]): React.ReactNode {
  return entries.map((entry, index) => {
    if (typeof entry === "string") {
      return (
        <TriggerMenuItem key={entry} value={entry}>
          {entry}
        </TriggerMenuItem>
      )
    }
    if ("type" in entry && entry.type === "separator") {
      return <TriggerMenuSeparator key={`separator-${index}`} />
    }
    if ("type" in entry && entry.type === "group") {
      return (
        <TriggerMenuGroup key={`group-${entry.label}`}>
          <TriggerMenuGroupLabel>{entry.label}</TriggerMenuGroupLabel>
          {renderEntries(entry.items)}
        </TriggerMenuGroup>
      )
    }
    const item = entry as Extract<DataEntry, { value: unknown }>
    const label = item.label ?? String(item.value)
    return (
      <TriggerMenuItem
        key={String(item.value)}
        value={item.value}
        label={label}
        disabled={item.disabled}
        keywords={item.keywords}
      >
        {label}
      </TriggerMenuItem>
    )
  })
}

/** The listbox. Without children it renders the current trigger's items. */
function TriggerMenuList({
  className,
  children,
  ...props
}: React.ComponentProps<typeof TriggerMenuPrimitive.TriggerMenuList>) {
  return (
    <TriggerMenuPrimitive.TriggerMenuList
      className={cx(
        "max-h-[min(--spacing(72),calc(var(--list-height)---spacing(2)))] scroll-py-1 overflow-y-auto overscroll-contain p-1 empty:hidden aria-busy:opacity-60",
        className
      )}
      {...props}
    >
      {children ?? ((state) => renderEntries(state.items as DataEntry[]))}
    </TriggerMenuPrimitive.TriggerMenuList>
  )
}

function TriggerMenuItem({
  className,
  ...props
}: React.ComponentProps<typeof TriggerMenuPrimitive.TriggerMenuItem>) {
  return (
    <TriggerMenuPrimitive.TriggerMenuItem
      className={cx(
        "relative flex w-full cursor-default items-center gap-2 rounded-md px-1.5 py-1 text-sm outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function TriggerMenuItemIcon({
  className,
  ...props
}: React.ComponentProps<typeof TriggerMenuPrimitive.TriggerMenuItemIcon>) {
  return (
    <TriggerMenuPrimitive.TriggerMenuItemIcon
      className={cx(
        "flex shrink-0 items-center text-muted-foreground in-data-highlighted:text-accent-foreground data-mirror:rtl:-scale-x-100 [&_svg]:size-4",
        className
      )}
      {...props}
    />
  )
}

function TriggerMenuGroup({
  className,
  ...props
}: React.ComponentProps<typeof TriggerMenuPrimitive.TriggerMenuGroup>) {
  return (
    <TriggerMenuPrimitive.TriggerMenuGroup className={className} {...props} />
  )
}

function TriggerMenuGroupLabel({
  className,
  ...props
}: React.ComponentProps<typeof TriggerMenuPrimitive.TriggerMenuGroupLabel>) {
  return (
    <TriggerMenuPrimitive.TriggerMenuGroupLabel
      className={cx(
        "px-2 py-1.5 font-sans text-xs text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function TriggerMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof TriggerMenuPrimitive.TriggerMenuSeparator>) {
  return (
    <TriggerMenuPrimitive.TriggerMenuSeparator
      className={cx("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}

/** Shows "No matches", or "Loading" while a loader runs. Keeps the menu open. */
function TriggerMenuEmpty({
  className,
  children,
  ...props
}: React.ComponentProps<typeof TriggerMenuPrimitive.TriggerMenuEmpty>) {
  return (
    <TriggerMenuPrimitive.TriggerMenuEmpty
      className={cx(
        "px-2 py-2 font-sans text-sm text-muted-foreground not-data-empty:hidden",
        className
      )}
      {...props}
    >
      {children ??
        ((state) =>
          state.loading ? "Loading" : state.empty ? "No matches" : null)}
    </TriggerMenuPrimitive.TriggerMenuEmpty>
  )
}

/** Ghost text at the caret for the arguments a command still needs. */
function TriggerMenuHint({
  className,
  ...props
}: React.ComponentProps<typeof TriggerMenuPrimitive.TriggerMenuHint>) {
  return (
    <TriggerMenuPrimitive.TriggerMenuHint
      className={cx(
        "pointer-events-none text-base whitespace-pre text-muted-foreground/70 md:text-sm",
        className
      )}
      {...props}
    />
  )
}

/** Read to screen readers: the count and the keys. Hidden on screen. */
function TriggerMenuStatus({
  className,
  ...props
}: React.ComponentProps<typeof TriggerMenuPrimitive.TriggerMenuStatus>) {
  return (
    <TriggerMenuPrimitive.TriggerMenuStatus
      className={cx("sr-only", className)}
      {...props}
    />
  )
}

export {
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuGroup,
  TriggerMenuGroupLabel,
  TriggerMenuHint,
  TriggerMenuInput,
  TriggerMenuItem,
  TriggerMenuItemIcon,
  TriggerMenuList,
  TriggerMenuSeparator,
  TriggerMenuStatus,
}
