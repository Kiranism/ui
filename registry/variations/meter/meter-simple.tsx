/**
 * @title Simple meter
 * @description Display a bar for a known reading with an accessible name.
 * @tags status, dashboard
 */
"use client"

import { Meter } from "@/registry/components/meter"

export default function MeterExample() {
  return (
    <Meter value={50} aria-label="Storage used" className="w-full max-w-xs" />
  )
}
