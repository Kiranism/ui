/**
 * @title Archive and restore
 * @description Archive an update and offer a way to bring it back from an empty inbox.
 * @tags notification, archive, empty
 */
"use client"
import * as React from "react"
import { InboxIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NotificationCard } from "@/registry/components/notification-card"

export default function NotificationCardArchive() {
  const [archived, setArchived] = React.useState(false)
  if (archived)
    return (
      <div className="flex w-full max-w-sm flex-col items-center gap-3 rounded-xl border border-dashed p-6">
        <InboxIcon aria-hidden className="size-5 text-muted-foreground" />
        <p className="text-sm" role="status">
          Inbox empty · 1 archived
        </p>
        <Button size="sm" variant="outline" onClick={() => setArchived(false)}>
          Restore update
        </Button>
      </div>
    )
  return (
    <NotificationCard
      id="backup"
      title="Backup complete"
      body="All 18 projects were backed up."
      className="max-w-sm"
      actions={[{ id: "archive", type: "api_call", label: "Archive" }]}
      onAction={() => setArchived(true)}
    />
  )
}
