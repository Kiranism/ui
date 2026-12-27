/**
 * @title Weekly availability with grouped ranges
 * @description Group each start and end time visually and edit each day with switches, add, remove, and copy.
 * @tags form, scheduling
 */
"use client"

import { WeeklyAvailability } from "@/registry/components/weekly-availability"

export default function AvailabilityExample() {
  return <WeeklyAvailability layout="grouped" />
}
