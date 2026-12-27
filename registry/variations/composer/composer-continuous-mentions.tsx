/**
 * @title Composer with continuous mentions
 * @description Pick individual people or tags, or hold Shift to add multiple mentions without dismissing the suggestion list.
 * @tags chat, composer, mentions
 */
"use client"

import { useRef, useState } from "react"
import { useShortcut } from "@ui-sdk/react/shortcuts"
import { createTokenInputController } from "@ui-sdk/react/token-input"
import {
  createTriggerMenuController,
  type TriggerDefinition,
} from "@ui-sdk/react/trigger-menu"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Kbd } from "@/components/ui/kbd"
import { Composer } from "@/registry/components/composer"
import {
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuGroup,
  TriggerMenuGroupLabel,
  TriggerMenuItem,
  TriggerMenuList,
} from "@/registry/components/trigger-menu"

const sections: {
  type: "group"
  label: string
  items: { value: string; label: string; description: string }[]
}[] = [
  {
    type: "group",
    label: "Members",
    items: [
      { value: "alex", label: "Alex Morgan", description: "Design" },
      { value: "sam", label: "Sam Rivera", description: "Engineering" },
      { value: "casey", label: "Casey Chen", description: "Support" },
    ],
  },
  {
    type: "group",
    label: "Contacts",
    items: [
      { value: "ben", label: "Ben Carter", description: "Client" },
      { value: "chloe", label: "Chloe Martin", description: "Client" },
      { value: "aiden", label: "Aiden Brooks", description: "Newsletter" },
    ],
  },
  {
    type: "group",
    label: "Tags",
    items: [
      { value: "clients", label: "Clients", description: "2 people" },
      { value: "newsletter", label: "Newsletter", description: "1 person" },
    ],
  },
]

const items = new Map(
  sections.flatMap((section) =>
    section.items.map((item) => [
      item.value,
      {
        label: item.label,
        type: section.label === "Tags" ? "tag" : "mention",
        description: item.description,
      },
    ])
  )
)

const triggers: TriggerDefinition[] = [
  {
    char: "@",
    items: sections,
    insert: ({ value, label }) => ({
      type: items.get(value)?.type ?? "mention",
      value,
      label: `@${label ?? value}`,
    }),
  },
]

export default function ContinuousMentions() {
  const [menu] = useState(createTriggerMenuController)
  const [editor] = useState(createTokenInputController)
  const [sent, setSent] = useState("")
  const scope = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const continuedAt = useRef<number | null>(null)

  function keepMention(value: string) {
    const match = menu.getMatch()
    const item = items.get(value)
    if (!match || !item) return

    const inserted = editor.insert(
      [{ type: item.type, value, label: `@${item.label}` }, ` @${match.query}`],
      { at: { start: match.start, end: match.end } }
    )
    if (inserted) {
      const caret = editor.editor.selection()?.end
      continuedAt.current =
        caret === undefined ? null : caret - match.query.length - 1
      queueMicrotask(() => {
        void menu.open({ trigger: "@" })
      })
    }
  }

  useShortcut(
    "shift+enter",
    () => {
      const value =
        list.current?.querySelector<HTMLElement>("[data-highlighted]")?.dataset
          .mention
      if (value) keepMention(value)
    },
    {
      description: "Add mention and keep suggestions open",
      layer: scope,
      allowInInput: true,
      when: () =>
        menu.isOpen() &&
        Boolean(list.current?.querySelector("[data-highlighted]")),
    }
  )

  return (
    <div ref={scope} className="grid w-full max-w-xl gap-2">
      <Composer
        controller={menu}
        editorController={editor}
        triggers={triggers}
        placeholder="Type @ to mention someone or a tag…"
        onSuggestionSelect={(value, details) => {
          if (details.event?.shiftKey) {
            details.preventDefault()
            keepMention(value)
          } else {
            continuedAt.current = null
          }
        }}
        onSuggestionsOpenChange={(open, { reason }) => {
          if (open || reason !== "escape-key" || continuedAt.current === null)
            return
          const start = continuedAt.current
          continuedAt.current = null
          const selection = editor.editor.selection()
          if (
            !selection ||
            selection.start !== selection.end ||
            selection.end <= start
          )
            return
          const before = editor.editor.textBefore(selection.end - start)
          if (before?.offset === start && before.text.startsWith("@")) {
            editor.insert("", { at: { start, end: selection.end } })
          }
        }}
        onSend={({ text }) => setSent(text)}
        suggestions={
          <TriggerMenuContent side="top" className="w-80">
            <TriggerMenuEmpty />
            <TriggerMenuList ref={list}>
              {({ items: filtered }) =>
                (filtered as typeof sections).map((section) => (
                  <TriggerMenuGroup key={section.label}>
                    <TriggerMenuGroupLabel>
                      {section.label}
                    </TriggerMenuGroupLabel>
                    {section.items.map(({ value, label }) => {
                      const details = items.get(value)
                      return (
                        <TriggerMenuItem
                          key={value}
                          value={value}
                          label={label}
                          data-mention={value}
                        >
                          {details?.type === "tag" ? (
                            <span
                              aria-hidden="true"
                              className="mx-1.5 size-2 shrink-0 rounded-full bg-primary"
                            />
                          ) : (
                            <Avatar size="sm" aria-hidden="true">
                              <AvatarFallback>
                                {label
                                  ?.split(" ")
                                  .map((word) => word[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                          )}
                          <span className="grid min-w-0 gap-0.5">
                            <span className="truncate">{label}</span>
                            <span className="truncate text-xs text-muted-foreground">
                              {details?.description}
                            </span>
                          </span>
                        </TriggerMenuItem>
                      )
                    })}
                  </TriggerMenuGroup>
                ))
              }
            </TriggerMenuList>
            <p className="border-t px-2 py-1.5 text-xs text-muted-foreground">
              Hold <Kbd>Shift</Kbd> to add several mentions
            </p>
          </TriggerMenuContent>
        }
      />
      <output className="text-sm text-muted-foreground">
        {sent && `Sent: ${sent}`}
      </output>
    </div>
  )
}
