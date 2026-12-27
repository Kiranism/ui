"use client"

import * as React from "react"
import * as DatePickerPrimitive from "@ui-sdk/react/date-picker"
import { CalendarIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { CalendarBody } from "@/registry/components/date-picker-calendar"
import { cx } from "@/registry/lib/kiranism-utils"

type DatePickerContextValue = {
  mode: "single" | "range"
  months: number
  anchor: HTMLElement | null
  setAnchor: (element: HTMLElement | null) => void
}

const DatePickerContext = React.createContext<DatePickerContextValue>({
  mode: "single",
  months: 1,
  anchor: null,
  setAnchor: () => {},
})

/**
 * A date field with a calendar popup. Type a date or pick one. Values are ISO
 * date strings: `"2026-10-16"`, or `[start, end]` with `mode="range"`.
 * Without children it renders `<DatePickerControl />` and
 * `<DatePickerContent />`.
 */
function DatePicker({
  className,
  mode = "single",
  months = 1,
  children,
  ...props
}: React.ComponentProps<typeof DatePickerPrimitive.DatePicker>) {
  const [anchor, setAnchor] = React.useState<HTMLElement | null>(null)
  const context = React.useMemo(
    () => ({ mode: mode ?? "single", months: months ?? 1, anchor, setAnchor }),
    [mode, months, anchor]
  )

  return (
    <DatePickerContext.Provider value={context}>
      <DatePickerPrimitive.DatePicker
        mode={mode}
        months={months}
        className={cx(
          "group/date-picker flex w-full flex-col gap-1.5",
          className
        )}
        {...props}
      >
        {children ?? (
          <>
            <DatePickerControl />
            <DatePickerContent />
          </>
        )}
      </DatePickerPrimitive.DatePicker>
    </DatePickerContext.Provider>
  )
}

/**
 * The input (two in range mode) and the calendar button, drawn as one field.
 * The popup opens against this box.
 */
function DatePickerControl({
  className,
  placeholder,
  endPlaceholder,
  inputProps,
  endInputProps,
  clearable = false,
  ...props
}: React.ComponentProps<"div"> & {
  placeholder?: string
  endPlaceholder?: string
  inputProps?: React.ComponentProps<typeof DatePickerPrimitive.DatePickerInput>
  endInputProps?: React.ComponentProps<
    typeof DatePickerPrimitive.DatePickerInput
  >
  /** Show a button that clears the date. */
  clearable?: boolean
}) {
  const { mode, setAnchor } = React.useContext(DatePickerContext)
  const isRange = mode === "range"

  return (
    <div
      ref={setAnchor}
      data-slot="date-picker-control"
      className={cn(
        "flex h-8 w-full min-w-0 items-center gap-1 rounded-lg border border-input bg-transparent ps-2.5 pe-1 text-base transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 has-data-invalid:border-destructive has-data-invalid:ring-destructive/20 has-data-disabled:pointer-events-none has-data-disabled:opacity-50 md:text-sm dark:bg-input/30",
        className
      )}
      {...props}
    >
      <DatePickerInput
        placeholder={placeholder ?? (isRange ? "Start date" : "Pick a date")}
        {...(isRange ? { "aria-label": "Start date" } : {})}
        {...inputProps}
      />
      {isRange && (
        <>
          <span aria-hidden className="text-muted-foreground">
            –
          </span>
          <DatePickerInput
            end
            placeholder={endPlaceholder ?? "End date"}
            aria-label="End date"
            {...endInputProps}
          />
        </>
      )}
      {clearable && <DatePickerClear />}
      <DatePickerTrigger />
    </div>
  )
}

function DatePickerInput({
  className,
  ...props
}: React.ComponentProps<typeof DatePickerPrimitive.DatePickerInput>) {
  return (
    <DatePickerPrimitive.DatePickerInput
      className={cx(
        "h-full w-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground data-invalid:text-destructive",
        className
      )}
      {...props}
    />
  )
}

function DatePickerTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DatePickerPrimitive.DatePickerTrigger>) {
  return (
    <DatePickerPrimitive.DatePickerTrigger
      aria-label="Choose date"
      className={cx(
        cn(
          buttonVariants({ variant: "ghost", size: "icon-xs" }),
          "shrink-0 text-muted-foreground data-open:bg-muted data-open:text-foreground"
        ),
        className
      )}
      {...props}
    >
      {children ?? <CalendarIcon aria-hidden />}
    </DatePickerPrimitive.DatePickerTrigger>
  )
}

function DatePickerClear({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DatePickerPrimitive.DatePickerClear>) {
  return (
    <DatePickerPrimitive.DatePickerClear
      aria-label="Clear date"
      className={cx(
        cn(
          buttonVariants({ variant: "ghost", size: "icon-xs" }),
          "shrink-0 text-muted-foreground data-empty:hidden"
        ),
        className
      )}
      {...props}
    >
      {children ?? <XIcon aria-hidden />}
    </DatePickerPrimitive.DatePickerClear>
  )
}

/** The calendar popup. Without children it renders the calendar. */
function DatePickerContent({
  className,
  children,
  align = "start",
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof DatePickerPrimitive.DatePickerContent>) {
  const { anchor, months } = React.useContext(DatePickerContext)

  return (
    <DatePickerPrimitive.DatePickerContent
      anchor={anchor ?? undefined}
      align={align}
      sideOffset={sideOffset}
      className={cx(
        // UI SDK keeps the browser's popover border, padding and background
        // on this part, so they are all set here.
        "group/calendar z-50 m-0 w-auto origin-(--transform-origin) overflow-visible rounded-lg border-0 bg-popover p-2 text-popover-foreground shadow-md ring-1 ring-foreground/10 transition-[opacity,scale] duration-150 outline-none [--cell-radius:var(--radius-md)] [--cell-size:--spacing(8)] data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      {children ?? <CalendarBody months={months} />}
    </DatePickerPrimitive.DatePickerContent>
  )
}

/** A shortcut such as "Last 7 days". Place it inside `DatePickerContent`. */
function DatePickerPreset({
  className,
  ...props
}: React.ComponentProps<typeof DatePickerPrimitive.DatePickerPreset>) {
  return (
    <DatePickerPrimitive.DatePickerPreset
      className={cx(
        cn(
          buttonVariants({ variant: "ghost", size: "sm" }),
          "w-full justify-start font-normal data-[selected]:bg-muted"
        ),
        className
      )}
      {...props}
    />
  )
}

function DatePickerHint({
  className,
  ...props
}: React.ComponentProps<typeof DatePickerPrimitive.DatePickerHint>) {
  return (
    <DatePickerPrimitive.DatePickerHint
      className={cx("text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  DatePicker,
  DatePickerClear,
  DatePickerContent,
  DatePickerControl,
  DatePickerHint,
  DatePickerInput,
  DatePickerPreset,
  DatePickerTrigger,
}
