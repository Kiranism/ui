/**
 * @title Confirmation with a bare footer
 * @description Place confirmation actions on the same surface as the dialog body.
 * @tags confirmation, feedback
 */
"use client"

import * as React from "react"
import { AlertDialogClose } from "@ui-sdk/react/alert-dialog"

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"

export default function ConfirmDraftDeletion() {
  const [deleted, setDeleted] = React.useState(false)

  return (
    <div className="flex flex-wrap items-center gap-3">
      <AlertDialog
        onOpenChange={(open, details) => {
          if (!open && details.returnValue === "confirm") setDeleted(true)
        }}
      >
        <AlertDialogTrigger
          render={<Button variant="outline" disabled={deleted} />}
        >
          Delete draft
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this draft?</AlertDialogTitle>
            <AlertDialogDescription>
              The unpublished report and its notes will be removed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="border-0 bg-transparent">
            <AlertDialogCancel>Keep draft</AlertDialogCancel>
            <AlertDialogClose
              value="confirm"
              render={<Button variant="destructive" data-agent-confirm />}
            >
              Delete report draft
            </AlertDialogClose>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      {deleted && (
        <p role="status" className="text-sm text-muted-foreground">
          Draft deleted.
        </p>
      )}
    </div>
  )
}
