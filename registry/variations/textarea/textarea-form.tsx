/**
 * @title Textarea in a form
 * @description Validate a required textarea and show the submitted text.
 * @tags form, messaging
 */
"use client"

import { Textarea } from "@/registry/components/ui-sdk-textarea"

import * as React from "react"
import { Button } from "@/components/ui/button"

export default function MessageForm() {
  const [sent, setSent] = React.useState("")
  const id = React.useId()

  return (
    <form
      className="flex w-full max-w-sm flex-col gap-2"
      onSubmit={(event) => {
        event.preventDefault()
        const form = event.currentTarget
        const message = String(new FormData(form).get("message")).trim()
        if (!message) return
        setSent(message)
        form.reset()
      }}
    >
      <label htmlFor={id} className="text-sm font-medium">
        Message
      </label>
      <Textarea
        id={id}
        name="message"
        aria-label="Message"
        placeholder="Write a message"
        required
        rows={2}
      />
      <Button type="submit" className="self-stretch">
        Send message
      </Button>
      {sent && (
        <p role="status" className="text-sm break-words text-muted-foreground">
          Sent: {sent}
        </p>
      )}
    </form>
  )
}
