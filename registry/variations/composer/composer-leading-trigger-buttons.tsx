/**
 * @title Composer with mention and action buttons
 * @description Open the mention or slash list from leading buttons or by typing the trigger.
 * @tags chat, composer, input
 */
"use client"

import { useState } from "react"
import { Composer } from "@/registry/components/composer"
import type { TriggerDefinition } from "@ui-sdk/react/trigger-menu"

const people = [
  { value: "alex", label: "Alex Morgan" },
  { value: "sam", label: "Sam Rivera" },
  { value: "mina", label: "Mina Roy" },
]
const actions = [
  { value: "summarize", label: "Summarize" },
  { value: "extract", label: "Extract tasks" },
]
const triggers: TriggerDefinition[] = [
  { char: "@", items: people },
  { char: "/", type: "action", items: actions },
]
export default function Example() {
  const [sent, setSent] = useState("")
  return (
    <div className="grid w-full max-w-xl gap-2">
      <Composer
        triggers={triggers}
        triggerButtons
        onSend={({ text }) => setSent(text)}
      />
      <output className="text-sm text-muted-foreground">
        {sent && `Sent: ${sent}`}
      </output>
    </div>
  )
}
