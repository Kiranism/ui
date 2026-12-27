"use client"

import { useSyncExternalStore } from "react"

function offsetMinutes(offset: string) {
  const match = /^GMT([+-])(\d+)(?::(\d+))?$/.exec(offset)
  return match
    ? (match[1] === "-" ? -1 : 1) *
        (Number(match[2]) * 60 + Number(match[3] ?? 0))
    : 0
}

const zones = [
  ...new Set([
    "UTC",
    ...(Intl.supportedValuesOf?.("timeZone") ?? [
      "America/Los_Angeles",
      "America/New_York",
      "Europe/London",
      "Asia/Kolkata",
      "Asia/Tokyo",
      "Australia/Sydney",
    ]),
  ]),
]

export function getTimeZoneOptions(at = new Date()) {
  return zones
    .map((value) => {
      const offset =
        new Intl.DateTimeFormat("en-US", {
          timeZone: value,
          timeZoneName: "shortOffset",
        })
          .formatToParts(at)
          .find((part) => part.type === "timeZoneName")?.value ?? "GMT"

      return {
        value,
        label: `(${offset === "GMT" ? "GMT+0" : offset}) ${value.replaceAll("_", " ")}`,
        offset: offsetMinutes(offset),
      }
    })
    .sort(
      (first, second) =>
        first.offset - second.offset ||
        first.value.localeCompare(second.value, "en")
    )
}

let serverOptions: ReturnType<typeof getTimeZoneOptions> | undefined
let browserOptions: ReturnType<typeof getTimeZoneOptions> | undefined
const subscribe = () => () => {}

export function useTimeZoneOptions() {
  return useSyncExternalStore(
    subscribe,
    () => (browserOptions ??= getTimeZoneOptions()),
    // The same winter reference is used for prerender and hydration. The
    // browser then replaces it with offsets for the current date.
    () =>
      (serverOptions ??= getTimeZoneOptions(new Date("2026-01-15T12:00:00Z")))
  )
}
