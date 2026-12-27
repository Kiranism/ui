/**
 * @title Long thread
 * @description A team thread that opens at the newest message, holds still while you read back, and offers a jump when replies arrive.
 * @tags support, team
 */
"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Chat,
  ChatComposer,
  ChatLog,
  ChatMessage,
} from "@/registry/components/chat"

type Message = { id: number; from: "me" | "them"; text: string }

const lines = [
  "Deploy for v2.14 is queued.",
  "Migrations look clean on staging.",
  "Can someone check the billing webhook retries?",
  "Retries are at 3 with backoff, all green.",
  "Dashboard p95 is 180 ms after the cache change.",
  "Nice. Shipping at 4 pm then.",
]

const initial: Message[] = Array.from({ length: 24 }, (_, index) => ({
  id: index,
  from: index % 3 === 2 ? "me" : "them",
  text: lines[index % lines.length]!,
}))

export default function ChatThreadVariation() {
  const [messages, setMessages] = React.useState(initial)
  const sent = messages.filter((m) => m.from === "me").map((m) => m.text)
  const add = (from: Message["from"], text: string) =>
    setMessages((all) => [...all, { id: all.length, from, text }])

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Button
        variant="outline"
        size="sm"
        className="self-end"
        onClick={() => add("them", "Heads up: release notes are in the doc.")}
      >
        Simulate a reply
      </Button>
      <Chat className="h-80 rounded-xl border">
        <ChatLog aria-label="Release thread">
          {messages.map((m) => (
            <ChatMessage key={m.id} from={m.from}>
              {m.text}
            </ChatMessage>
          ))}
        </ChatLog>
        <ChatComposer
          history={sent}
          onSend={(text) => add("me", text)}
          placeholder="Reply to the thread"
        />
      </Chat>
    </div>
  )
}
