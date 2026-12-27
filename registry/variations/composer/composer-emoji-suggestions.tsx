/**
 * @title Composer with inline emoji suggestions
 * @description Find emoji with a colon query and insert the selected character as plain text.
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

const emoji = [
  { value: "👍", label: "thumbsup", keywords: ["like", "agree"] },
  { value: "👎", label: "thumbsdown", keywords: ["dislike"] },
  { value: "❤️", label: "heart", keywords: ["love"] },
  { value: "🎉", label: "party", keywords: ["celebrate", "tada"] },
  { value: "👀", label: "eyes", keywords: ["look"] },
  { value: "😂", label: "laugh", keywords: ["tears", "funny"] },
  { value: "🔥", label: "fire", keywords: ["hot"] },
  { value: "✅", label: "check", keywords: ["done", "yes"] },
  { value: "👋", label: "wave", keywords: ["hello", "bye"] },
]
const triggers: TriggerDefinition[] = [
  { char: ":", items: emoji, insert: ({ value }) => `${value} ` },
]
export default function Example() {
  const [sent, setSent] = useState("")
  return (
    <div className="grid w-full max-w-xl gap-2">
      <Composer
        triggers={triggers}
        placeholder="Type :thu for 👍"
        suggestions={
          <TriggerMenuContent side="top">
            <TriggerMenuEmpty />
            <TriggerMenuList>
              {({ items }) =>
                (items as TriggerMenuDataItem[]).map(({ value, label }) => (
                  <TriggerMenuItem key={value} value={value} label={label}>
                    <span aria-hidden="true" className="text-lg">
                      {value}
                    </span>
                    <span>:{label}:</span>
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
