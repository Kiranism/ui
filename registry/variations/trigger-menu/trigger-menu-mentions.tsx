/**
 * @title Comment with mentions
 * @description A comment box where @ suggests teammates with their avatar and role.
 * @tags comments, collaboration, mention
 */
"use client"

import * as React from "react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuInput,
  TriggerMenuItem,
  TriggerMenuList,
  TriggerMenuStatus,
} from "@/registry/components/trigger-menu"

const people = [
  {
    value: "ava",
    label: "Ava Patel",
    role: "Account executive",
    keywords: ["Account executive"],
  },
  {
    value: "noah",
    label: "Noah Kim",
    role: "Support lead",
    keywords: ["Support lead"],
  },
  { value: "mia", label: "Mia Garcia", role: "Finance", keywords: ["Finance"] },
  {
    value: "liam",
    label: "Liam Chen",
    role: "Engineering",
    keywords: ["Engineering"],
  },
  {
    value: "sofia",
    label: "Sofia Rossi",
    role: "Customer success",
    keywords: ["Customer success"],
  },
]

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
}

export default function TriggerMenuMentions() {
  const [text, setText] = React.useState("")
  const [mentioned, setMentioned] = React.useState<string[]>([])
  const [posted, setPosted] = React.useState<string | null>(null)

  return (
    <form
      className="flex w-full max-w-md flex-col gap-2"
      onSubmit={(event) => {
        event.preventDefault()
        if (!text.trim()) return
        setPosted(
          mentioned.length
            ? `Posted, notifying ${mentioned.join(", ")}`
            : "Posted"
        )
        setText("")
        setMentioned([])
      }}
    >
      <TriggerMenu
        triggers={[{ char: "@", items: people }]}
        onSelect={(value) => {
          const person = people.find((item) => item.value === value)
          if (person)
            setMentioned((list) =>
              list.includes(person.label) ? list : [...list, person.label]
            )
        }}
      >
        <TriggerMenuInput
          aria-label="Comment"
          placeholder="Add a comment. Type @ to mention a teammate"
          value={text}
          onChange={(event) => setText(event.currentTarget.value)}
        />
        <TriggerMenuContent className="w-72">
          <TriggerMenuEmpty />
          <TriggerMenuList>
            {(state) =>
              (state.items as typeof people).map((person) => (
                <TriggerMenuItem
                  key={person.value}
                  value={person.value}
                  label={person.label}
                  keywords={[person.role]}
                >
                  <Avatar size="sm">
                    <AvatarFallback className="text-[10px]">
                      {initials(person.label)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="flex min-w-0 flex-col">
                    <span className="truncate">{person.label}</span>
                    <span className="truncate text-xs text-muted-foreground in-data-highlighted:text-accent-foreground/70">
                      {person.role}
                    </span>
                  </span>
                </TriggerMenuItem>
              ))
            }
          </TriggerMenuList>
        </TriggerMenuContent>
        <TriggerMenuStatus />
      </TriggerMenu>
      <div className="flex items-center justify-between gap-3">
        <span aria-live="polite" className="text-xs text-muted-foreground">
          {posted ?? ""}
        </span>
        <Button type="submit" size="sm" disabled={!text.trim()}>
          Comment
        </Button>
      </div>
    </form>
  )
}
