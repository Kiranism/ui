/**
 * @title Composer with a custom suggestion list
 * @description Show each person's team in a two-line suggestion and match name prefixes without accents.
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

const normalize = (value: string) =>
  value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()

const directory = [
  { value: "alex", label: "Álex Morgan", team: "Design" },
  { value: "ines", label: "Inès Silva", team: "Accessibility" },
  { value: "sam", label: "Sam Rivera", team: "Platform engineering" },
  { value: "omar", label: "Omar Reid", team: "Customer success" },
  { value: "nora", label: "Nora Iqbal", team: "Content" },
]
const teamById = new Map(directory.map(({ value, team }) => [value, team]))
const triggers: TriggerDefinition[] = [
  {
    char: "@",
    items: directory,
    filter: (item, query) =>
      normalize(item.label ?? item.value).startsWith(normalize(query)),
  },
]
export default function Example() {
  const [sent, setSent] = useState("")
  return (
    <div className="grid w-full max-w-xl gap-2">
      <Composer
        triggers={triggers}
        placeholder="Find teammates with @"
        suggestions={
          <TriggerMenuContent side="top">
            <TriggerMenuEmpty />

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
