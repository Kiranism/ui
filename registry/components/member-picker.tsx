"use client"

import * as React from "react"
import { keepFocus } from "@ui-sdk/core"
import { SearchIcon, XIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import { InputGroupAddon } from "@/components/ui/input-group"

const members = [
  {
    value: "riley",
    label: "Riley Morgan",
    initials: "RM",
    role: "Lead",
    weight: 50,
    photo:
      "https://images.unsplash.com/photo-1642243947382-524cecf14085?auto=format&fit=crop&crop=faces&w=96&h=96&q=75",
  },
  {
    value: "jamie",
    label: "Jamie Chen",
    initials: "JC",
    role: "Editor",
    weight: 30,
    photo:
      "https://images.unsplash.com/photo-1585917170055-e40d30c73414?auto=format&fit=crop&crop=faces&w=96&h=96&q=75",
  },
  {
    value: "avery",
    label: "Avery Shah",
    initials: "AS",
    role: "Reviewer",
    weight: 20,
    photo:
      "https://images.unsplash.com/photo-1638105179350-39fa9a8b03d4?auto=format&fit=crop&crop=faces&w=96&h=96&q=75",
  },
]

export function MemberPicker({
  layout = "stacked",
}: {
  layout?: "stacked" | "divided"
}) {
  const [open, setOpen] = React.useState(false)
  const [selected, setSelected] = React.useState(["riley", "jamie"])
  const input = React.useRef<HTMLInputElement>(null)
  const chosen = members.filter((member) => selected.includes(member.value))

  return (
    <div className="grid w-full max-w-sm gap-2">
      <Combobox
        multiple
        autoHighlight
        open={open}
        onOpenChange={setOpen}
        items={members}
        value={selected}
        onValueChange={(value, details) => {
          setSelected(value)
          if (details.reason === "item-press") setOpen(false)
        }}
      >
        <ComboboxInput
          ref={input}
          aria-label="Add team members"
          showTrigger={false}
          placeholder="Search team members"
        >
          <InputGroupAddon aria-hidden="true">
            <SearchIcon />
          </InputGroupAddon>
        </ComboboxInput>
        <ComboboxContent>
          <ComboboxEmpty>No matching members.</ComboboxEmpty>
          <ComboboxList>
            {members.map(({ value, label }) => (
              <ComboboxItem key={value} value={value} label={label}>
                {label}
              </ComboboxItem>
            ))}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      {chosen.length > 0 && (
        <ul
          aria-label="Selected members"
          className={
            layout === "divided" ? "divide-y rounded-lg border" : "grid gap-1.5"
          }
        >
          {chosen.map((member) => (
            <li
              key={member.value}
              className={
                layout === "divided"
                  ? "flex min-w-0 items-center gap-2 px-2.5 py-1.5 text-sm"
                  : "flex min-w-0 items-center gap-2 rounded-lg border px-2.5 py-1.5 text-sm"
              }
            >
              <Avatar size="sm" aria-hidden="true">
                <AvatarImage src={member.photo} alt="" />
                <AvatarFallback>{member.initials}</AvatarFallback>
              </Avatar>
              <span className="min-w-0 flex-1 truncate font-medium">
                {member.label}
              </span>
              <Badge variant="outline">{member.role}</Badge>
              <span className="text-xs text-muted-foreground tabular-nums">
                {member.weight}%
              </span>
              <Button
                type="button"
                size="icon-xs"
                variant="ghost"
                aria-label={`Remove ${member.label}`}
                onClick={() => {
                  setSelected((current) =>
                    current.filter((value) => value !== member.value)
                  )
                  keepFocus(() => input.current ?? undefined)
                }}
              >
                <XIcon aria-hidden="true" />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
