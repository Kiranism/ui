/**
 * @title Group with a member filter
 * @description Search and select team members, show a selection summary, and clear the filter.
 * @tags form, controls
 */
"use client"

import { useState } from "react"
import { FunnelIcon, XIcon } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group"
import { Button } from "@/components/ui/button"
import {
  Combobox,
  ComboboxTrigger,
  ComboboxContent,
  ComboboxInput,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"

const members = [
  "Maya Chen",
  "Alex Rivera",
  "Jordan Lee",
  "Sam Taylor",
  "Casey Reed",
]
function MemberAvatar({ name }: { name: string }) {
  return (
    <Avatar size="sm" aria-hidden="true" className="size-5">
      <AvatarFallback>
        {name
          .split(" ")
          .map((word) => word[0])
          .join("")}
      </AvatarFallback>
    </Avatar>
  )
}

export default function Example() {
  const [value, setValue] = useState(members.slice(0, 2))
  return (
    <ButtonGroup aria-label="Member filter">
      <ButtonGroupText>
        <FunnelIcon aria-hidden="true" />
        Member
      </ButtonGroupText>
      <Combobox
        items={members}
        value={value}
        onValueChange={setValue}
        multiple
        autoHighlight
      >
        <ComboboxTrigger
          render={<Button aria-label="Select members" variant="outline" />}
        >
          {value[0] ? (
            <>
              <MemberAvatar name={value[0]} />
              <span className="truncate">{value[0]}</span>
            </>
          ) : (
            "Select members"
          )}
          {value.length > 1 && (
            <Badge variant="secondary">+{value.length - 1}</Badge>
          )}
        </ComboboxTrigger>
        <ComboboxContent className="w-64">
          <div className="border-b p-2">
            <ComboboxInput
              aria-label="Search members"
              placeholder="Search members…"
              showTrigger={false}
            />
          </div>
          <ComboboxEmpty>No members found.</ComboboxEmpty>
          <ComboboxList>
            {(member: string) => (
              <ComboboxItem key={member} value={member}>
                <MemberAvatar name={member} />
                {member}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <Button
        aria-label="Remove member filter"
        size="icon"
        variant="outline"
        onClick={() => setValue([])}
      >
        <XIcon aria-hidden="true" />
      </Button>
    </ButtonGroup>
  )
}
