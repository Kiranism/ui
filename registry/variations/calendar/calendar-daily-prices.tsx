/**
 * @title Pricing calendar
 * @description Show a price next to each bookable date, with accessible price announcements.
 * @tags calendar, date, selection
 */
"use client"

import { daysBetween, todayDate } from "@ui-sdk/react/date"
import { useSyncExternalStore } from "react"
import { Calendar, CalendarDay } from "@/components/ui/calendar"
import {
  CalendarGrid,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
} from "@ui-sdk/react/calendar"
import {
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
} from "@/registry/components/date-picker-calendar"

const subscribe = () => () => {}
const serverToday = () => "2026-10-14"

export default function Example() {
  const today = useSyncExternalStore(subscribe, todayDate, serverToday)
  return (
    <Calendar mode="single" min={today} className="[--cell-size:--spacing(10)]">
      <div className="grid gap-2">
        <div className="flex items-center justify-between">
          <CalendarPrevious />
          <CalendarHeading />
          <CalendarNext />
        </div>
        <CalendarGrid className="table-fixed">
          <CalendarWeekdays>
            {(index) => (
              <CalendarWeekday
                index={index}
                className="text-xs font-normal text-muted-foreground"
              >
                {(day) => day.label.slice(0, 2)}
              </CalendarWeekday>
            )}
          </CalendarWeekdays>
          <CalendarWeeks>
            {({ date, outside }) => {
              const offset = daysBetween(today, date)
              const price = 80 + ((offset * 37) % 121)
              return (
                <CalendarDay
                  value={date}
                  aria-description={
                    !outside && offset >= 0
                      ? `Price: ${price} dollars`
                      : undefined
                  }
                >
                  {({ label }) => (
                    <>
                      {label}
                      {!outside && offset >= 0 && (
                        <span
                          aria-hidden="true"
                          className="text-xs tabular-nums"
                        >
                          ${price}
                        </span>
                      )}
                    </>
                  )}
                </CalendarDay>
              )
            }}
          </CalendarWeeks>
        </CalendarGrid>
      </div>
    </Calendar>
  )
}
