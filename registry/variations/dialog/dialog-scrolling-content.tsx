/**
 * @title Dialog with scrolling content
 * @description Keep the dialog title and its actions available while a long body scrolls.
 * @tags overlay, scrolling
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

const sections = [
  {
    title: "Access",
    text: "Use your own account. Workspace owners can grant or revoke access to shared reports and datasets.",
  },
  {
    title: "Working copies",
    text: "Copy a report before you change its shared filters. Published reports appear in every team member’s workspace.",
  },
  {
    title: "Data retention",
    text: "Archived reports are kept for 90 days. Export records that you need to keep before they expire.",
  },
  {
    title: "Sharing",
    text: "Only share approved data through workspace links. Check whether people outside your team can open a link before sending it.",
  },
  {
    title: "Notifications",
    text: "Team members can choose email or in-app notifications for changes to reports they follow.",
  },
  {
    title: "Support",
    text: "Contact your workspace owner to request access or report incorrect data.",
  },
]

export default function ScrollingContentDialog() {
  const [accepted, setAccepted] = React.useState(false)

  return (
    <div className="space-y-2">
      <Dialog>
        <DialogTrigger render={<Button variant="outline" />}>
          Review workspace guide
        </DialogTrigger>
        <DialogContent
          showCloseButton={false}
          className="max-h-[85dvh] grid-rows-[auto_minmax(0,1fr)_auto]"
        >
          <DialogHeader>
            <DialogTitle>Workspace guide</DialogTitle>
            <DialogDescription>
              Review the practices that apply to shared reports.
            </DialogDescription>
          </DialogHeader>
          <div
            role="region"
            aria-label="Workspace guide sections"
            tabIndex={0}
            className="max-h-56 space-y-4 overflow-y-auto pr-3 text-sm"
          >
            {sections.map((section) => (
              <section key={section.title}>
                <h3 className="font-medium">{section.title}</h3>
                <p className="mt-1 text-muted-foreground">{section.text}</p>
              </section>
            ))}
          </div>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>
              Close guide
            </DialogClose>
            <DialogClose action={() => setAccepted(true)} render={<Button />}>
              Acknowledge guide
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {accepted && (
        <p role="status" className="text-sm text-muted-foreground">
          Workspace guide acknowledged.
        </p>
      )}
    </div>
  )
}
