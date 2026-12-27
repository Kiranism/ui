/**
 * @title Slash commands
 * @description / at the start of a line lists commands with icons and a short description.
 * @tags editor, command, keyboard
 */
"use client"

import {
  CheckSquareIcon,
  CodeIcon,
  Heading2Icon,
  ImageIcon,
  ListIcon,
  QuoteIcon,
} from "lucide-react"

import {
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuInput,
  TriggerMenuItem,
  TriggerMenuItemIcon,
  TriggerMenuList,
  TriggerMenuStatus,
} from "@/registry/components/trigger-menu"

const blocks = [
  {
    value: "heading",
    icon: Heading2Icon,
    hint: "Section title",
    insert: "## ",
  },
  { value: "list", icon: ListIcon, hint: "Bulleted list", insert: "- " },
  {
    value: "todo",
    icon: CheckSquareIcon,
    hint: "Checklist item",
    insert: "- [ ] ",
  },
  { value: "quote", icon: QuoteIcon, hint: "Quote a customer", insert: "> " },
  { value: "code", icon: CodeIcon, hint: "Code block", insert: "```\n" },
  {
    value: "image",
    icon: ImageIcon,
    hint: "Image link",
    insert: "![alt](url)",
  },
]

export default function TriggerMenuSlashCommands() {
  return (
    <TriggerMenu
      triggers={[
        {
          char: "/",
          boundary: "start",
          items: blocks.map((block) => ({
            value: block.value,
            label: block.value,
          })),
          // Replace "/heading" with the markdown it stands for.
          insert: (item) =>
            blocks.find((block) => block.value === item.value)?.insert ?? "",
        },
      ]}
    >
      <TriggerMenuInput
        aria-label="Page content"
        placeholder="Type / at the start of a line for blocks"
        className="min-h-28 w-full max-w-md font-mono"
      />
      <TriggerMenuContent className="font-sans data-[trigger='/']:font-sans">
        <TriggerMenuEmpty />
        <TriggerMenuList>
          {blocks.map((block) => (
            <TriggerMenuItem
              key={block.value}
              value={block.value}
              label={block.value}
            >
              <TriggerMenuItemIcon>
                <block.icon />
              </TriggerMenuItemIcon>
              <span className="flex-1">{block.value}</span>
              <span className="text-xs text-muted-foreground in-data-highlighted:text-accent-foreground/70">
                {block.hint}
              </span>
            </TriggerMenuItem>
          ))}
        </TriggerMenuList>
      </TriggerMenuContent>
      <TriggerMenuStatus />
    </TriggerMenu>
  )
}
