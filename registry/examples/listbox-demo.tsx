"use client"

import {
  Listbox,
  ListboxItem,
  ListboxItemIndicator,
} from "@/registry/components/listbox"

const events = [
  { value: "comments", label: "Comments" },
  { value: "mentions", label: "Mentions" },
  { value: "invites", label: "Team invites" },
  { value: "billing", label: "Billing" },
  { value: "sign-ins", label: "New sign-ins" },
]

export default function ListboxDemo() {
  return (
    <div className="grid w-full max-w-56 gap-2">
      <Listbox
        multiple
        aria-label="Email me about"
        defaultValue={["mentions", "sign-ins"]}
        className="rounded-lg border p-1"
      >
        {events.map((event) => (
          <ListboxItem key={event.value} value={event.value}>
            {event.label}
            <ListboxItemIndicator />
          </ListboxItem>
        ))}
      </Listbox>
      <p className="text-xs text-muted-foreground">
        Shift selects a range; Ctrl or ⌘ adds one.
      </p>
    </div>
  )
}
