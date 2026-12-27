/**
 * @title Calendar with week numbers
 * @description Show ISO week numbers in a fixed six-row grid.
 * @tags calendar, date, selection
 */
"use client"

import { addDays, daysBetween } from "@ui-sdk/react/date"
import { CalendarGrid, CalendarWeekday } from "@ui-sdk/react/calendar"
import { Calendar, CalendarDay } from "@/components/ui/calendar"
import {
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
} from "@/registry/components/date-picker-calendar"

function getISOWeek(monday: string) {
  // The week belongs to the year containing its Thursday.
  const thursday = addDays(monday, 3)
  const startOfYear = `${thursday.slice(0, 4)}-01-01`
  return Math.floor(daysBetween(startOfYear, thursday) / 7) + 1
}

export default function Example() {
  return (
    <Calendar mode="single" fixedWeeks weekStartsOn={1}>
      <div className="grid gap-2">
        <div className="flex items-center justify-between">
          <CalendarPrevious />
          <CalendarHeading />
          <CalendarNext />
        </div>
        <CalendarGrid>
          {(grid) => (
            <>
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="px-1 text-xs font-medium text-muted-foreground"
                  >
                    Week
                  </th>
                  {grid.weekdays.map((day, index) => (
                    <CalendarWeekday
                      key={day}
                      index={index}
                      className="text-xs font-normal text-muted-foreground"
                    />
                  ))}
                </tr>
              </thead>
              <tbody>
                {grid.weeks.map((week) => (
                  <tr key={week[0].date}>
                    <th
                      scope="row"
                      className="text-center text-xs font-normal text-muted-foreground"
                    >
                      {getISOWeek(week[0].date)}
                    </th>
                    {week.map((cell) =>
                      cell.hidden ? (
                        <td key={cell.date} />
                      ) : (
                        <CalendarDay key={cell.date} value={cell.date} />
                      )
                    )}
                  </tr>
                ))}
              </tbody>
            </>
          )}
        </CalendarGrid>
      </div>
    </Calendar>
  )
}
