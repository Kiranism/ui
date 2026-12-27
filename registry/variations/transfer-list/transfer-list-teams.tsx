/**
 * @title Team assignment
 * @description People moved between three teams, where a full team turns the item away and fades while it can't take it.
 * @tags team, capacity
 */
"use client"

import * as React from "react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  TransferList,
  TransferListBoard,
  TransferListItem,
  TransferListList,
} from "@/registry/components/transfer-list"

type Person = { id: string; name: string; role: string }

const person = (name: string, role: string): Person => ({
  id: name.toLowerCase().replace(/\s+/g, "-"),
  name,
  role,
})

const initial: Record<string, Person[]> = {
  unassigned: [
    person("Ava Brooks", "Designer"),
    person("Noah Kim", "Engineer"),
    person("Zara Ali", "Analyst"),
  ],
  growth: [person("Leo Martin", "Engineer"), person("Mia Chen", "PM")],
  platform: [
    person("Omar Haddad", "Engineer"),
    person("Ines Duarte", "Engineer"),
    person("Sam Patel", "SRE"),
  ],
}

const teams: Record<string, { name: string; limit?: number }> = {
  unassigned: { name: "Unassigned" },
  growth: { name: "Growth", limit: 3 },
  platform: { name: "Platform", limit: 3 },
}

export default function TransferListTeamsVariation() {
  const [lists, setLists] = React.useState(initial)
  return (
    <TransferList
      value={lists}
      onValueChange={setLists}
      getItemValue={(item) => item.id}
      getItemLabel={(item) => item.name}
      listLabels={Object.fromEntries(
        Object.entries(teams).map(([key, team]) => [key, team.name])
      )}
      accepts={(item, list) => {
        const limit = teams[list]?.limit
        const others = (lists[list] ?? []).filter((p) => p.id !== item.id)
        return limit === undefined || others.length < limit
      }}
    >
      <TransferListBoard<Person>
        aria-label="Team members"
        className="w-full max-w-3xl sm:grid-cols-3"
      >
        {(value) =>
          Object.entries(value).map(([list, people]) => {
            const team = teams[list]!
            return (
              <div key={list} className="flex flex-col gap-1.5">
                <div className="flex items-baseline justify-between px-1 text-xs">
                  <span id={`team-${list}`} className="font-medium">
                    {team.name}
                  </span>
                  <span className="text-muted-foreground tabular-nums">
                    {people.length}
                    {team.limit ? ` of ${team.limit}` : ""}
                  </span>
                </div>
                <TransferListList
                  value={list}
                  aria-labelledby={`team-${list}`}
                  className="min-h-40"
                >
                  {people.map((p) => (
                    <TransferListItem key={p.id} value={p.id}>
                      <Avatar size="sm">
                        <AvatarFallback>
                          {p.name
                            .split(" ")
                            .map((part) => part[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <span className="flex min-w-0 flex-col">
                        <span className="truncate font-medium">{p.name}</span>
                        <span className="text-xs text-muted-foreground">
                          {p.role}
                        </span>
                      </span>
                    </TransferListItem>
                  ))}
                </TransferListList>
              </div>
            )
          })
        }
      </TransferListBoard>
    </TransferList>
  )
}
