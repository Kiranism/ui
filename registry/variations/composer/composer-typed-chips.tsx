/**
 * @title Composer with person, team, and action chips
 * @description Insert people, teams, and actions as individually styled removable tokens.
 * @tags chat, composer, input
 */
"use client"

import { useState } from "react"
import { Composer } from "@/registry/components/composer"
import type { TriggerDefinition } from "@ui-sdk/react/trigger-menu"
import { SparklesIcon, UserRoundIcon, UsersRoundIcon } from "lucide-react"
import { TokenInputToken } from "@/registry/components/token-input"

const people = [
  { value: "alex", label: "Alex Morgan" },
  { value: "sam", label: "Sam Rivera" },
  { value: "mina", label: "Mina Roy" },
]
const actions = [
  { value: "summarize", label: "Summarize" },
  { value: "extract", label: "Extract tasks" },
]
const teams = [
  { value: "design", label: "Design team" },
  { value: "operations", label: "Operations team" },
]
const teamIds = new Set(teams.map(({ value }) => value))
const icons = {
  person: UserRoundIcon,
  team: UsersRoundIcon,
  action: SparklesIcon,
}
const triggers: TriggerDefinition[] = [
  {
    char: "@",
    items: [...people, ...teams],
    insert: (item) => ({
      type: teamIds.has(item.value) ? "team" : "person",
      value: item.value,
      label: item.label ?? item.value,
    }),
  },
  { char: "/", type: "action", items: actions },
]
export default function Example() {
  const [sent, setSent] = useState("")
  return (
    <div className="grid w-full max-w-xl gap-2">
      <Composer
        triggers={triggers}
        placeholder="Type @ or / to insert a chip"
        renderToken={(token) => {
          const Icon = icons[token.type as keyof typeof icons] ?? UserRoundIcon
          return (
            <TokenInputToken className="gap-1 data-[token-type=action]:bg-primary/10 [&>svg]:size-3">
              <Icon aria-hidden="true" />
              {token.label}
            </TokenInputToken>
          )
        }}
        onSend={({ text }) => setSent(text)}
      />
      <output className="text-sm text-muted-foreground">
        {sent && `Sent: ${sent}`}
      </output>
    </div>
  )
}
