/**
 * @title Dialog with discard confirmation
 * @description Ask before closing a message draft with unsaved text.
 * @tags overlay, confirmation
 */
"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import { AlertDialogClose } from "@ui-sdk/react/alert-dialog"

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Textarea } from "@/registry/components/ui-sdk-textarea"

export default function DraftDialog() {
  const [open, setOpen] = React.useState(false)
  const [confirm, setConfirm] = React.useState(false)
  const [draft, setDraft] = React.useState("")
  const [posted, setPosted] = React.useState("")

  function close() {
    setConfirm(false)
    setOpen(false)
    setDraft("")
  }

  return (
    <div className="space-y-2">
      <Dialog
        open={open}
        dismissible={!draft}
        onDismissAttempt={() => setConfirm(true)}
        onOpenChange={(next, details) => {
          if (next) setOpen(true)
          else if (draft) {
            details.cancel()
            setConfirm(true)
          } else close()
        }}
      >
        <DialogTrigger render={<Button variant="outline" />}>
          New workspace update
        </DialogTrigger>
        <DialogContent showCloseButton={false}>
          <DialogHeader>
            <DialogTitle>Write an update</DialogTitle>
            <DialogDescription>
              Share a message with your workspace.
            </DialogDescription>
          </DialogHeader>
          <form
            className="grid gap-4"
            onSubmit={(event) => {
              event.preventDefault()
              if (!draft.trim()) return
              setPosted(draft.trim())
              close()
            }}
          >
            <label className="grid gap-1.5 text-sm font-medium">
              Update message
              <Textarea
                value={draft}
                onChange={(event) => setDraft(event.currentTarget.value)}
              />
            </label>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>
                Cancel draft
              </DialogClose>
              <Button type="submit" disabled={!draft.trim()}>
                Post update
              </Button>
            </DialogFooter>
          </form>
          <AlertDialog
            open={confirm}
            onOpenChange={(next, details) => {
              if (!next && details.returnValue === "discard") close()
              else setConfirm(next)
            }}
          >
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Discard this draft?</AlertDialogTitle>
                <AlertDialogDescription>
                  Your update has not been posted.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Keep editing</AlertDialogCancel>
                <AlertDialogClose
                  value="discard"
                  render={<Button variant="destructive" data-agent-confirm />}
                >
                  Discard update
                </AlertDialogClose>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </DialogContent>
      </Dialog>
      {posted && (
        <p role="status" className="text-sm text-muted-foreground">
          Posted: {posted}
        </p>
      )}
    </div>
  )
}
