/**
 * @title Loading member list
 * @description Replace placeholders with each member as their details arrive.
 * @tags loading, team
 */
"use client"

import * as React from "react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Skeleton } from "@/components/ui/skeleton"

const members = [
  { name: "Riley Chen", initials: "RC", role: "Workspace owner" },
  { name: "Alex Rivera", initials: "AR", role: "Editor" },
  { name: "Jordan Knight", initials: "JK", role: "Reviewer" },
]

export default function MemberListSkeleton() {
  const [loaded, setLoaded] = React.useState(0)

  React.useEffect(() => {
    if (loaded === members.length) return
    const timer = window.setTimeout(() => setLoaded(loaded + 1), 600)
    return () => window.clearTimeout(timer)
  }, [loaded])

  return (
    <ul
      className="w-full max-w-xs space-y-4"
      aria-label="Workspace members"
      aria-busy={loaded < members.length}
    >
      {members.map((member, index) => (
        <li key={member.name} className="flex min-h-10 items-center gap-3">
          {index < loaded ? (
            <>
              <Avatar aria-hidden="true">
                <AvatarFallback>{member.initials}</AvatarFallback>
              </Avatar>
              <div className="text-sm">
                <p className="font-medium">{member.name}</p>
                <p className="text-muted-foreground">{member.role}</p>
              </div>
            </>
          ) : (
            <div className="flex w-full items-center gap-3" aria-hidden="true">
              <Skeleton className="size-8 rounded-full motion-reduce:animate-none" />
              <div className="space-y-1">
                <Skeleton className="h-4 w-24 motion-reduce:animate-none" />
                <Skeleton className="h-3 w-20 motion-reduce:animate-none" />
              </div>
            </div>
          )}
        </li>
      ))}
    </ul>
  )
}
