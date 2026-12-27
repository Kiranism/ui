/**
 * @title Weekly availability with time pickers
 * @description Toggle available days, choose multiple searchable time ranges, and copy them to other days.
 * @tags form, scheduling
 */
"use client"

import { WeeklyAvailability } from "@/registry/components/weekly-availability"

export default function AvailabilityExample() {
  return <WeeklyAvailability layout="separate" />
}
