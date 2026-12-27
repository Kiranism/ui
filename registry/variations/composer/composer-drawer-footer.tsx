/**
 * @title Composer pinned in a drawer
 * @description Keep the message composer visible while the conversation scrolls inside a drawer.
 * @tags chat, composer, input
 */
"use client"

import { useState } from "react"
import { Composer } from "@/registry/components/composer"
import type { TriggerDefinition } from "@ui-sdk/react/trigger-menu"
import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { Chat, ChatLog, ChatMessage } from "@/registry/components/chat"

const people = [
  { value: "alex", label: "Alex Morgan" },
  { value: "sam", label: "Sam Rivera" },
  { value: "mina", label: "Mina Roy" },
]
const actions = [
  { value: "summarize", label: "Summarize" },
  { value: "extract", label: "Extract tasks" },
]
const triggers: TriggerDefinition[] = [
  { char: "@", items: people },
  { char: "/", type: "action", items: actions },
]
const updates = [
  "I shared the handoff checklist in the project folder.",
  "The dashboard is ready for a content review.",
  "Can you check that the empty states have links?",
  "The design team is reviewing the smaller layouts.",
  "I added the latest screenshots to the issue.",
  "The keyboard walkthrough is booked for Thursday.",
  "Please flag anything that might move the date.",
  "I can take the first round of feedback.",
  "The short demo is now in the shared folder.",
  "Let us use this thread for any final questions.",
]
export default function Example() {
  const [sent, setSent] = useState<string[]>([])
  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline" />}>
        Open composer drawer
      </DrawerTrigger>
      <DrawerContent className="h-[min(46rem,calc(100dvh-4rem))]">
        <DrawerHeader>
          <DrawerTitle>Project chat</DrawerTitle>
          <DrawerDescription>Discuss the upcoming handoff.</DrawerDescription>
        </DrawerHeader>
        <Chat className="mx-auto min-h-0 w-full max-w-2xl flex-1">
          <ChatLog aria-label="Project conversation" className="min-h-0 flex-1">
            {updates.map((message) => (
              <ChatMessage key={message} from="them">
                {message}
              </ChatMessage>
            ))}
            {sent.map((message, index) => (
              <ChatMessage key={index} from="me">
                {message}
              </ChatMessage>
            ))}
          </ChatLog>
          <div className="shrink-0 border-t p-3">
            <Composer
              triggers={triggers}
              onSend={({ text }) => setSent((messages) => [...messages, text])}
            />
          </div>
        </Chat>
      </DrawerContent>
    </Drawer>
  )
}
