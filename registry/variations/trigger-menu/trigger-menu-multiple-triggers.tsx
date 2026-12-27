/**
 * @title People, records and commands
 * @description @ for people, # for records loaded from your API, / for commands, in one field.
 * @tags editor, mention, async
 */
"use client"

import type { TriggerDefinition } from "@ui-sdk/react/trigger-menu"

import {
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuInput,
  TriggerMenuStatus,
} from "@/registry/components/trigger-menu"

const people = [
  { value: "ava", label: "Ava Patel" },
  { value: "noah", label: "Noah Kim" },
  { value: "mia", label: "Mia Garcia" },
]

const records = [
  "INV-1042",
  "INV-1043",
  "TICKET-812",
  "TICKET-809",
  "DEAL-Northwind",
  "DEAL-Acme",
]

// Swap for your API: fetch(`/api/search?q=${query}`, { signal }).
function searchRecords(query: string, { signal }: { signal: AbortSignal }) {
  return new Promise<string[]>((resolve, reject) => {
    const timer = setTimeout(
      () =>
        resolve(
          records.filter((record) =>
            record.toLowerCase().includes(query.toLowerCase())
          )
        ),
      350
    )
    signal.addEventListener("abort", () => {
      clearTimeout(timer)
      reject(signal.reason)
    })
  })
}

const triggers: TriggerDefinition[] = [
  { char: "@", items: people },
  { char: "#", items: searchRecords },
  {
    char: "/",
    boundary: "start",
    items: [
      {
        type: "group",
        label: "Ticket",
        items: ["close", "escalate", "snooze"],
      },
      { type: "separator" },
      { type: "group", label: "Message", items: ["template", "translate"] },
    ],
  },
]

export default function TriggerMenuMultipleTriggers() {
  return (
    <TriggerMenu triggers={triggers}>
      <TriggerMenuInput
        aria-label="Reply"
        placeholder="Type @, # or / at the start"
        className="w-full max-w-md"
      />
      <TriggerMenuContent />
      <TriggerMenuStatus />
    </TriggerMenu>
  )
}
