/**
 * @title Popover with a form
 * @description Collect and submit feedback in a small panel anchored to its trigger.
 * @tags overlay, form
 */
"use client"

import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

import * as React from "react"

import { Textarea } from "@/registry/components/ui-sdk-textarea"

export default function FeedbackPopover() {
  const [open, setOpen] = React.useState(false)
  const [submitted, setSubmitted] = React.useState("")

  return (
    <div className="space-y-2">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger render={<Button variant="outline" />}>
          Leave feedback
        </PopoverTrigger>
        <PopoverContent align="start" className="max-w-(--available-width)">
          <PopoverTitle>Dashboard feedback</PopoverTitle>
          <PopoverDescription>
            Tell us how workspace reports could work better.
          </PopoverDescription>
          <form
            className="grid gap-3"
            onSubmit={(event) => {
              event.preventDefault()
              const value = String(
                new FormData(event.currentTarget).get("feedback")
              ).trim()
              if (!value) return
              setSubmitted(value)
              setOpen(false)
            }}
          >
            <label className="grid gap-1.5 text-sm font-medium">
              Feedback message
              <Textarea name="feedback" required rows={3} />
            </label>
            <Button type="submit" size="sm">
              Submit feedback
            </Button>
          </form>
        </PopoverContent>
      </Popover>
      {submitted && (
        <p role="status" className="text-sm text-muted-foreground">
          Feedback recorded.
        </p>
      )}
    </div>
  )
}
