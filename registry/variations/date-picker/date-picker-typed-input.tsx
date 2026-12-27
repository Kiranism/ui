/**
 * @title Date picker with an input
 * @description Enter a date or choose one from the popup and keep both controls in sync.
 * @tags calendar, date, selection
 */
"use client"

import {
  DatePicker,
  DatePickerControl,
  DatePickerContent,
} from "@/registry/components/date-picker"

export default function Example() {
  return (
    <DatePicker className="max-w-xs">
      <DatePickerControl inputProps={{ "aria-label": "Select date" }} />
      <DatePickerContent />
    </DatePicker>
  )
}
