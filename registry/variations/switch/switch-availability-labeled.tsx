/**
 * @title Weekly availability with labeled ranges
 * @description Show From and To labels on each range while keeping the same editable weekly schedule.
 * @tags form, scheduling
 */
"use client"

import { WeeklyAvailability } from "@/registry/components/weekly-availability"

export default function AvailabilityExample() {
  return <WeeklyAvailability layout="labeled" />
}
