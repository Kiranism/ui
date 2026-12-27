/**
 * @title Button with a notification badge
 * @description Show a notification total next to the action that opens the updates.
 * @tags controls, notifications
 */
"use client"

import { Button } from "@/components/ui/button"

import { BellIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

const updates = ["Report ready", "Invoice generated", "Project archived"]

export default function NotificationsButton() {
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            aria-label={`Notifications, ${updates.length} unread`}
          />
        }
      >
        <BellIcon aria-hidden="true" />
        Notifications{" "}
        <Badge variant="outline" aria-hidden="true">
          {updates.length}
        </Badge>
      </PopoverTrigger>
      <PopoverContent className="w-57 max-w-(--available-width)">
        <PopoverTitle>Unread notifications</PopoverTitle>
        <ul className="grid list-disc gap-1 ps-4 text-muted-foreground">
          {updates.map((update) => (
            <li key={update}>{update}</li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  )
}
