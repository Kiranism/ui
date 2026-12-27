"use client"

import { useState, type ComponentProps } from "react"
import { monthNames } from "@ui-sdk/react/date"
import { Calendar } from "@/components/ui/calendar"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "@/components/ui/combobox"
import { InputGroupAddon, InputGroupButton } from "@/components/ui/input-group"
import {
  CalendarHeading,
  CalendarMonth,
  CalendarNext,
  CalendarPrevious,
} from "@/registry/components/date-picker-calendar"

type MonthControlProps = {
  label: string
  items: string[]
  value: string
  onChange: (value: string) => void
  searchable: boolean
}

function MonthControl({
  label,
  items,
  value,
  onChange,
  searchable,
}: MonthControlProps) {
  if (searchable) {
    return (
      <Combobox
        items={items}
        value={value}
        onValueChange={(next) => {
          if (next !== null) onChange(next)
        }}
      >
        <ComboboxInput
          aria-label={label}
          className="min-w-0 flex-1"
          showTrigger={false}
        >
          <InputGroupAddon align="inline-end">
            <ComboboxTrigger
              aria-label={`Show ${label.toLowerCase()} options`}
              render={<InputGroupButton variant="ghost" size="icon-xs" />}
            />
          </InputGroupAddon>
        </ComboboxInput>
        <ComboboxContent>
          <ComboboxEmpty>No matches.</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    )
  }

  return (
    <Select
      items={items.map((item) => ({ value: item, label: item }))}
      value={value}
      onValueChange={(next) => {
        if (next !== null) onChange(next)
      }}
    >
      <SelectTrigger aria-label={label} className="min-w-0 flex-1">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {items.map((item) => (
          <SelectItem key={item} value={item}>
            {item}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

const months = monthNames("en-US", "long")

function CalendarNavigation({
  minYear = 1930,
  maxYear = 2030,
  searchable = false,
  yearOnly = false,
  defaultMonth = "2026-10",
  ...props
}: Omit<
  ComponentProps<typeof Calendar>,
  "children" | "min" | "max" | "month" | "onMonthChange" | "months"
> & {
  minYear?: number
  maxYear?: number
  searchable?: boolean
  yearOnly?: boolean
}) {
  const [month, setMonth] = useState(defaultMonth)
  const year = month.slice(0, 4)
  const monthNumber = month.slice(5)
  const monthName = months[Number(monthNumber) - 1]
  const years = Array.from({ length: maxYear - minYear + 1 }, (_, index) =>
    String(minYear + index)
  )

  return (
    <Calendar
      mode="single"
      min={`${minYear}-01-01`}
      max={`${maxYear}-12-31`}
      month={month}
      onMonthChange={setMonth}
      {...props}
    >
      <div className="grid gap-2">
        <div className="flex items-center justify-between gap-1">
          <CalendarPrevious />
          {yearOnly ? (
            <span className="text-sm">{monthName}</span>
          ) : (
            <MonthControl
              label="Month"
              value={monthName}
              items={months}
              searchable={searchable}
              onChange={(next) =>
                setMonth(
                  `${year}-${String(months.indexOf(next) + 1).padStart(2, "0")}`
                )
              }
            />
          )}
          <MonthControl
            label="Year"
            value={year}
            items={years}
            searchable={searchable}
            onChange={(next) => setMonth(`${next}-${monthNumber}`)}
          />
          <CalendarNext />
        </div>
        <CalendarHeading className="sr-only" />
        <CalendarMonth />
      </div>
    </Calendar>
  )
}

export { CalendarNavigation }
