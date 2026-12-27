"use client"

import * as React from "react"

import {
  Chat,
  ChatComposer,
  ChatLog,
  ChatMessage,
} from "@/registry/components/chat"

type Message = { id: number; from: "me" | "them"; text: string }

const answer =
  "Revenue is up 6.1% this month, mostly from the Northwind renewal ($24,000) and two expansions in the Growth plan. Churn fell to 1.8%. The one to watch is Cobalt: their usage dropped 40% in the last two weeks, so a check-in before the renewal on the 14th would be worth it."

export default function ChatDemo() {
  const [messages, setMessages] = React.useState<Message[]>([
    {
      id: 0,
      from: "them",
      text: "Hi! Ask me anything about this month's numbers.",
    },
  ])
  const [streaming, setStreaming] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setInterval> | null>(null)
  React.useEffect(() => () => clearInterval(timer.current ?? undefined), [])

  const sent = messages.filter((m) => m.from === "me").map((m) => m.text)

  const send = (text: string) => {
    const id = Date.now()
    setMessages((all) => [
      ...all,
      { id, from: "me", text },
      { id: id + 1, from: "them", text: "" },
    ])
    setStreaming(true)
    // A fake answer that arrives a word at a time.
    const words = answer.split(" ")
    let count = 0
    timer.current = setInterval(() => {
      count++
      setMessages((all) =>
        all.map((m) =>
          m.id === id + 1 ? { ...m, text: words.slice(0, count).join(" ") } : m
        )
      )
      if (count >= words.length) {
        clearInterval(timer.current ?? undefined)
        setStreaming(false)
      }
    }, 60)
  }

  return (
    <Chat className="h-96 w-full max-w-md rounded-xl border">
      <ChatLog aria-label="Conversation" busy={streaming}>
        {messages.map((m) => (
          <ChatMessage key={m.id} from={m.from}>
            {m.text || "…"}
          </ChatMessage>
        ))}
      </ChatLog>
      <ChatComposer
        history={sent}
        onSend={send}
        disabled={streaming}
        placeholder="Ask about your numbers"
      />
    </Chat>
  )
}
