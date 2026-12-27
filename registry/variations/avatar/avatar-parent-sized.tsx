/**
 * @title Avatars sized by their parent
 * @description Share the avatar size from a parent container for a consistent roster.
 * @tags identity, layout
 */
"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const people = [
  {
    name: "Riley Morgan",
    initials: "RM",
    role: "Workspace owner",
    photo:
      "https://images.unsplash.com/photo-1642243947382-524cecf14085?auto=format&fit=crop&crop=faces&w=96&h=96&q=75",
  },
  {
    name: "Jamie Chen",
    initials: "JC",
    role: "Editor",
    photo:
      "https://images.unsplash.com/photo-1585917170055-e40d30c73414?auto=format&fit=crop&crop=faces&w=96&h=96&q=75",
  },
  { name: "Avery Shah", initials: "AS", role: "Reviewer" },
]

export default function ParentSizedRoster() {
  return (
    <ul
      aria-label="Workspace roster"
      className="grid gap-3 [--member-avatar-size:2.5rem]"
    >
      {people.map((person) => (
        <li key={person.name} className="flex items-center gap-3">
          <Avatar className="size-(--member-avatar-size)" aria-hidden="true">
            {person.photo && <AvatarImage src={person.photo} alt="" />}
            <AvatarFallback>{person.initials}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium">{person.name}</p>
            <p className="text-xs text-muted-foreground">{person.role}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
