"use client"

import { Meter, MeterLabel, MeterValue } from "@/registry/components/meter"

export default function MeterDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Meter value={68}>
        <MeterLabel>Storage</MeterLabel>
        <MeterValue />
      </Meter>
      <Meter
        value={9}
        max={10}
        format={(value) => `${value} of 10 seats`}
        indicatorClassName="bg-amber-500"
      >
        <MeterLabel>Seats</MeterLabel>
        <MeterValue />
      </Meter>
    </div>
  )
}
