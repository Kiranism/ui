/**
 * @title Chat drawer with a pinned composer
 * @description Keep the composer above the on-screen keyboard while the conversation history scrolls.
 * @tags drawer, overlay, navigation
 */
"use client"

import {
  Drawer,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { DrawerSurface } from "@/registry/components/drawer-surface"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import type { TriggerDefinition } from "@ui-sdk/react/trigger-menu"
import { Chat, ChatLog, ChatMessage } from "@/registry/components/chat"
import { Composer } from "@/registry/components/composer"

const history = [
  "The review notes are up.",
  "I added the screenshots to the shared folder.",
  "Please verify the small-screen flows.",
  "The form validation update looks good.",
  "Can you check the remaining keyboard interactions?",
  "I can take the first round of feedback.",
  "Use this thread for questions before the handoff.",
]
const triggers: TriggerDefinition[] = [
  { char: "@", items: ["Maya Chen", "Alex Rivera", "Jordan Lee"] },
  { char: "/", type: "action", items: ["Summarize", "Rewrite"] },
]
export default function Example() {
  const [messages, setMessages] = useState<string[]>([])
  return (
    <Drawer showSwipeHandle>
      <DrawerTrigger render={<Button variant="outline" />}>
        Open chat drawer
      </DrawerTrigger>
      <DrawerSurface className="h-[min(40rem,calc(var(--visual-viewport-height,100dvh)-2rem))] data-[swipe-axis=y]:max-h-[var(--visual-viewport-height,100dvh)]">
        <DrawerHeader>
          <DrawerTitle>Project chat</DrawerTitle>
          <DrawerDescription>
            Write a message without losing sight of the conversation.
          </DrawerDescription>
        </DrawerHeader>
        <Chat className="mx-auto min-h-0 w-full max-w-xl flex-1">
          <ChatLog aria-label="Project chat history" className="min-h-0 flex-1">
            {history.map((text) => (
              <ChatMessage key={text} from="them">
                {text}
              </ChatMessage>
            ))}
            {messages.map((text, index) => (
              <ChatMessage key={index} from="me">
                {text}
              </ChatMessage>
            ))}
          </ChatLog>
          <div className="shrink-0 border-t bg-background p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <Composer
              triggers={triggers}
              onSend={({ text }) =>
                setMessages((current) => [...current, text])
              }
            />
          </div>
        </Chat>
      </DrawerSurface>
    </Drawer>
  )
}
