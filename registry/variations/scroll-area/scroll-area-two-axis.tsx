/**
 * @title Two-axis scroll area
 * @description Navigate both axes of a table inside one bounded viewport.
 * @tags layout, table
 */
"use client"

import {
  ScrollArea,
  ScrollAreaCorner,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from "@ui-sdk/react/scroll-area"

const dates = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const hours = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
]

export default function ScheduleScrollArea() {
  return (
    <ScrollArea
      className="relative h-52 w-full max-w-sm min-w-0 overflow-hidden rounded-lg border"
      type="auto"
    >
      <ScrollAreaViewport
        tabIndex={0}
        aria-label="Weekly schedule viewport"
        className="size-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      >
        <table
          aria-label="Weekly schedule"
          className="min-w-max border-collapse text-sm"
        >
          <thead className="bg-muted">
            <tr>
              <th scope="col" className="p-3">
                Time
              </th>
              {dates.map((date) => (
                <th key={date} scope="col" className="min-w-28 p-3">
                  {date}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {hours.map((hour, index) => (
              <tr key={hour} className="border-t">
                <th scope="row" className="p-3">
                  {hour}
                </th>
                {dates.map((date, day) => (
                  <td key={date} className="border-s p-3 text-center">
                    {day === index ? "Reserved" : "Open"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </ScrollAreaViewport>
      <ScrollAreaScrollbar className="absolute inset-y-0 end-0 flex w-2.5 touch-none p-0.5 opacity-0 data-[visible]:opacity-100">
        <ScrollAreaThumb className="flex-1 rounded-full bg-border" />
      </ScrollAreaScrollbar>
      <ScrollAreaScrollbar
        orientation="horizontal"
        className="absolute inset-x-0 bottom-0 flex h-2.5 touch-none p-0.5 opacity-0 data-[visible]:opacity-100"
      >
        <ScrollAreaThumb className="flex-1 rounded-full bg-border" />
      </ScrollAreaScrollbar>
      <ScrollAreaCorner className="absolute end-0 bottom-0 bg-background" />
    </ScrollArea>
  )
}
