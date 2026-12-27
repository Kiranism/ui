/**
 * @title Input group with voice and send actions
 * @description Place voice mode and send controls beneath a message draft.
 * @tags form, controls
 */
"use client"

import { useState } from "react"
import { ArrowUpIcon } from "lucide-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
} from "@/registry/components/input-group-control"
import { Textarea } from "@/registry/components/ui-sdk-textarea"
import { VoiceInputButton } from "@/registry/components/voice-input-button"

export default function Example() {
  const [draft, setDraft] = useState("")
  const [sent, setSent] = useState("")
  return (
    <form
      className="grid w-full max-w-sm gap-2"
      onSubmit={(event) => {
        event.preventDefault()
        if (!draft.trim()) return
        setSent(draft.trim())
        setDraft("")
      }}
    >
      <InputGroup>
        <Textarea
          data-slot="input-group-control"
          aria-label="Chat message"
          placeholder="Type a message…"
          value={draft}
          maxLength={500}
          onChange={(event) => setDraft(event.currentTarget.value)}
          className="min-h-20 resize-none border-0 bg-transparent shadow-none ring-0 focus-visible:ring-0 dark:bg-transparent"
        />
        <InputGroupAddon align="block-end">
          <VoiceInputButton
            label="Voice message"
            className="rounded-full"
            onText={(text) =>
              setDraft((current) =>
                [current, text].filter(Boolean).join(" ").slice(0, 500)
              )
            }
          />
          <InputGroupText className="ms-auto text-xs">
            {draft.length} / 500
          </InputGroupText>
          <InputGroupButton
            aria-label="Send message"
            className="rounded-full"
            type="submit"
            variant="default"
            size="icon-sm"
            disabled={!draft.trim()}
          >
            <ArrowUpIcon aria-hidden="true" />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <output className="text-sm text-muted-foreground">
        {sent && `Sent: ${sent}`}
      </output>
    </form>
  )
}
