/**
 * @title Composer with people, teams, and actions
 * @description Type @ to mention a person or team, or / to insert an action.
 * @tags chat, composer, input
 */
"use client"

import { useState } from "react"
import { Composer } from "@/registry/components/composer"
import type { TriggerDefinition } from "@ui-sdk/react/trigger-menu"

const people = [
  { value: "alex", label: "Alex Morgan" },
  { value: "sam", label: "Sam Rivera" },
  { value: "taylor", label: "Taylor Kim" },
]
const actions = [
  { value: "summarize", label: "Summarize" },
  { value: "rewrite", label: "Rewrite" },
]
const triggers: TriggerDefinition[] = [
  {
    char: "@",
    items: [
      { type: "group", label: "People", items: people },
      {
        type: "group",
        label: "Teams",
        items: [
          { value: "design", label: "Design team" },
          { value: "engineering", label: "Engineering team" },
        ],
      },
    ],
  },
  { char: "/", type: "action", items: actions },
]
export default function Example() {
  const [sent, setSent] = useState("")
  return (
    <div className="grid w-full max-w-xl gap-2">
      <Composer
        triggers={triggers}
        placeholder="Try @ for people and teams, or / for actions"
        onSend={({ text }) => setSent(text)}
      />
      <output className="text-sm text-muted-foreground">
        {sent && `Sent: ${sent}`}
      </output>
    </div>
  )
}
