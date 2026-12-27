/**
 * @title Commands with arguments
 * @description /status asks for a status, then an optional time, with ghost hints at the caret.
 * @tags command, chat, keyboard
 */
"use client"

import * as React from "react"

import {
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuHint,
  TriggerMenuInput,
  TriggerMenuStatus,
} from "@/registry/components/trigger-menu"

const commands = [
  {
    value: "status",
    label: "status",
    arguments: [
      {
        name: "status",
        hint: "<status>",
        required: true,
        items: ["available", "busy", "away"],
      },
      {
        name: "until",
        hint: "[until]",
        items: ["30m", "1h", "4h", "today"],
        allowCustomValue: false,
      },
    ],
  },
  {
    value: "assign",
    label: "assign",
    arguments: [
      {
        name: "person",
        hint: "<person>",
        required: true,
        items: ["ava", "noah", "mia"],
      },
    ],
  },
  {
    value: "remind",
    label: "remind",
    arguments: [{ name: "when", hint: "<when>", required: true }],
  },
]

export default function TriggerMenuCommandArguments() {
  const [last, setLast] = React.useState<string | null>(null)

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <TriggerMenu
        triggers={[
          { char: "/", boundary: "start", type: "command", items: commands },
        ]}
        onSelect={(value, details) =>
          setLast(["/" + value, ...Object.values(details.arguments)].join(" "))
        }
      >
        <div className="relative">
          <TriggerMenuInput
            aria-label="Message"
            placeholder="Try /status, then Tab"
            className="min-h-10"
          />
          <TriggerMenuHint />
        </div>
        <TriggerMenuContent />
        <TriggerMenuStatus />
      </TriggerMenu>
      <p aria-live="polite" className="text-xs text-muted-foreground">
        {last ? (
          <>
            Ran <span className="font-mono text-foreground">{last}</span>
          </>
        ) : (
          "Tab accepts a suggestion and moves on, Enter runs the command"
        )}
      </p>
    </div>
  )
}
