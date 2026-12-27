/**
 * @title Calendar with a searchable year
 * @description Keep the month heading and find a year by typing.
 * @tags calendar, date, selection
 */
"use client"

import { CalendarNavigation } from "@/registry/components/calendar-navigation"

export default function Example() {
  return <CalendarNavigation searchable yearOnly />
}
