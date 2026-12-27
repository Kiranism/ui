/**
 * @title Group chat with a timeline
 * @description A team conversation with named participants, a date separator, an unread marker, and an expandable update.
 * @tags team, collaboration
 */
"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Chat,
  ChatComposer,
  ChatLog,
  ChatMessage,
} from "@/registry/components/chat"

export default function ChatGroupTimeline() {
  const [sent, setSent] = React.useState<{ id: number; text: string }[]>([])

  return (
    <Chat className="h-96 w-full max-w-md rounded-xl border">
      <ChatLog aria-label="Release planning">
        <p className="text-center text-xs text-muted-foreground">
          <time dateTime="2026-12-10">December 10</time>
        </p>
        <ChatMessage from="them">
          <p className="text-xs font-medium">Nadia Flores</p>
          <p>Are we ready to open the rollout to the pilot group?</p>
        </ChatMessage>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" aria-hidden="true" />
          Unread messages
          <span className="h-px flex-1 bg-border" aria-hidden="true" />
        </div>
        <ChatMessage from="them">
          <p className="text-xs font-medium">Jonah Lee</p>
          <p>Yes. The staging checks passed this morning.</p>
          <Collapsible>
            <CollapsibleTrigger
              render={<Button variant="link" size="xs" className="px-0" />}
            >
              Rollout details
            </CollapsibleTrigger>
            <CollapsibleContent>
              <p className="mt-1">
                We’ll start with 10 accounts and review error rates before
                opening the next batch. Support has the updated troubleshooting
                guide.
              </p>
            </CollapsibleContent>
          </Collapsible>
        </ChatMessage>
        {sent.map(({ id, text }) => (
          <ChatMessage key={id} from="me">
            {text}
          </ChatMessage>
        ))}
      </ChatLog>
      <ChatComposer
        history={sent.map(({ text }) => text)}
        onSend={(text) => {
          setSent((current) => [...current, { id: current.length, text }])
        }}
        placeholder="Message the release team"
      />
    </Chat>
  )
}
