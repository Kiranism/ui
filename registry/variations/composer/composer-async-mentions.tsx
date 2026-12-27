/**
 * @title Composer with asynchronous mentions
 * @description Search for people by name or team, cancel older queries, and show loading feedback.
 * @tags chat, composer, input
 */
"use client"

import { useState } from "react"
import { Composer } from "@/registry/components/composer"
import type { TriggerDefinition } from "@ui-sdk/react/trigger-menu"
import {
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuItem,
  TriggerMenuList,
} from "@/registry/components/trigger-menu"
import type { TriggerMenuDataItem } from "@ui-sdk/react/trigger-menu"

import { LoaderCircleIcon } from "lucide-react"

const normalize = (value: string) =>
  value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()

const directory = [
  { value: "alex", label: "Álex Morgan", team: "Design" },
  { value: "sam", label: "Sam Rivera", team: "Engineering" },
  { value: "taylor", label: "Taylor Kim", team: "Product" },
  { value: "jordan", label: "Jordan Lee", team: "Marketing" },
  { value: "casey", label: "Casey Chen", team: "Support" },
  { value: "morgan", label: "Morgan Davis", team: "Operations" },
  { value: "jamie", label: "Jamie Wilson", team: "Finance" },
  { value: "riley", label: "Riley Patel", team: "Research" },
]
const teamById = new Map(directory.map(({ value, team }) => [value, team]))
const triggers: TriggerDefinition[] = [
  {
    char: "@",
    items: (query, { signal }) =>
      new Promise((resolve) => {
        const timer = setTimeout(() => {
          signal.removeEventListener("abort", cancel)
          resolve(
            directory.filter(
              ({ label, team }) =>
                normalize(label).includes(normalize(query)) ||
                normalize(team).includes(normalize(query))
            )
          )
        }, 350)
        function cancel() {
          clearTimeout(timer)
          resolve([])
        }
        signal.addEventListener("abort", cancel, { once: true })
      }),
  },
]
export default function Example() {
  const [sent, setSent] = useState("")
  return (
    <div className="grid w-full max-w-xl gap-2">
      <Composer
        triggers={triggers}
        placeholder="Search people by name or team with @"
        suggestions={
          <TriggerMenuContent side="top">
            <TriggerMenuEmpty>
              {({ loading, empty }) =>
                loading ? (
                  <span className="flex items-center justify-between gap-2">
                    Searching…{" "}
                    <LoaderCircleIcon
                      aria-hidden="true"
                      className="size-4 animate-spin"
                    />
                  </span>
                ) : empty ? (
                  "No people found"
                ) : null
              }
            </TriggerMenuEmpty>

            <TriggerMenuList>
              {({ items }) =>
                (items as TriggerMenuDataItem[]).map(({ value, label }) => (
                  <TriggerMenuItem key={value} value={value} label={label}>
                    <span className="grid min-w-0 gap-0.5">
                      <span className="truncate">{label}</span>
                      <span className="truncate text-xs text-muted-foreground">
                        {teamById.get(value)}
                      </span>
                    </span>
                  </TriggerMenuItem>
                ))
              }
            </TriggerMenuList>
          </TriggerMenuContent>
        }
        onSend={({ text }) => setSent(text)}
      />
      <output className="text-sm text-muted-foreground">
        {sent && `Sent: ${sent}`}
      </output>
    </div>
  )
}
