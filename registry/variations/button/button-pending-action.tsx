/**
 * @title Button with UI SDK pending state
 * @description Keep the control pending and show a spinner until its asynchronous action finishes.
 * @tags controls, loading
 */
"use client"

import { Button } from "@/components/ui/button"

import { Spinner } from "@/components/ui/spinner"

export default function PendingActionButton() {
  return (
    <Button
      onClick={() =>
        new Promise<void>((resolve) => window.setTimeout(resolve, 900))
      }
      pendingAnnouncement="Saving changes"
    >
      <Spinner
        aria-hidden="true"
        className="hidden group-data-pending/button:inline-block motion-reduce:animate-none"
      />
      Save changes
    </Button>
  )
}
