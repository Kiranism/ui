"use client"

import * as React from "react"
import { CheckCheckIcon, ReplyIcon, ThumbsUpIcon } from "lucide-react"

import { Toggle } from "@ui-sdk/react/toggle"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Chat,
  ChatComposer,
  ChatLog,
  ChatMessage,
} from "@/registry/components/chat"

export type SupportMessage = {
  id: string
  from: "me" | "them"
  text: string
  replyTo?: string
  delivery?: "sending" | "delivered" | "read" | "failed"
}

export type SupportChatProps = {
  initialMessages?: SupportMessage[]
  onSend?: (
    message: Pick<SupportMessage, "id" | "text" | "replyTo">
  ) => Promise<void>
}

const sampleMessages: SupportMessage[] = [
  {
    id: "question",
    from: "me",
    text: "Can I download invoices for the whole workspace?",
    delivery: "read",
  },
  {
    id: "answer",
    from: "them",
    text: "Yes. Open Settings → Billing → Invoices to download a PDF for each billing period.",
  },
]

const deliveryLabels = {
  sending: "Sending…",
  delivered: "Delivered",
  read: "Read",
  failed: "Failed to send",
}

export function SupportChat({
  initialMessages = sampleMessages,
  onSend,
}: SupportChatProps) {
  const logId = React.useId()
  const [messages, setMessages] = React.useState(initialMessages)
  const [reply, setReply] = React.useState<SupportMessage>()
  const [reactions, setReactions] = React.useState<Record<string, boolean>>({})
  const history = messages
    .filter(({ from }) => from === "me")
    .map(({ text }) => text)

  async function deliver(message: SupportMessage) {
    function setDelivery(delivery: SupportMessage["delivery"]) {
      setMessages((current) =>
        current.map((item) =>
          item.id === message.id ? { ...item, delivery } : item
        )
      )
    }

    try {
      await onSend?.({
        id: message.id,
        text: message.text,
        replyTo: message.replyTo,
      })
      setDelivery("delivered")
    } catch {
      setDelivery("failed")
    }
  }

  function send(text: string) {
    const message: SupportMessage = {
      id: Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) =>
        byte.toString(16).padStart(2, "0")
      ).join(""),
      from: "me",
      text,
      replyTo: reply?.id,
      delivery: "sending",
    }
    setMessages((current) => [...current, message])
    setReply(undefined)
    void deliver(message)
  }

  function messageId(id: string) {
    return `${logId}-${encodeURIComponent(id)}`
  }

  return (
    <Chat className="min-h-0 flex-1">
      <ChatLog aria-label="Support conversation" className="gap-4">
        {messages.length === 0 && (
          <p className="m-auto text-center text-sm text-muted-foreground">
            Start the conversation with a message.
          </p>
        )}
        {messages.map((message, index) => {
          const quoted = messages.find(({ id }) => id === message.replyTo)
          return (
            <ChatMessage
              key={message.id}
              id={messageId(message.id)}
              from={message.from}
              tabIndex={-1}
              className="min-w-0 break-words target:ring-2 target:ring-ring"
            >
              {quoted && (
                <a
                  href={`#${encodeURIComponent(messageId(quoted.id))}`}
                  className="mb-1 block truncate border-l-2 border-current pl-2 text-xs underline"
                >
                  {quoted.text}
                </a>
              )}
              <p>{message.text}</p>
              <div className="mt-1 flex flex-wrap items-center gap-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  className="text-inherit"
                  aria-label={`Reply to message ${index + 1}`}
                  onClick={() => setReply(message)}
                >
                  <ReplyIcon aria-hidden="true" />
                </Button>
                <Toggle
                  className={buttonVariants({
                    size: "icon-xs",
                    variant: "ghost",
                    className:
                      "text-inherit aria-pressed:bg-background aria-pressed:text-foreground",
                  })}
                  aria-label={`Like message ${index + 1}`}
                  pressed={reactions[message.id] ?? false}
                  onPressedChange={(pressed) =>
                    setReactions((current) => ({
                      ...current,
                      [message.id]: pressed,
                    }))
                  }
                >
                  <ThumbsUpIcon aria-hidden="true" />
                </Toggle>
                {message.delivery && (
                  <span className="inline-flex items-center gap-1 text-xs">
                    {message.delivery === "read" && (
                      <CheckCheckIcon className="size-3" aria-hidden="true" />
                    )}
                    {deliveryLabels[message.delivery]}
                  </span>
                )}
                {message.delivery === "failed" && (
                  <Button
                    type="button"
                    variant="secondary"
                    size="xs"
                    aria-label={`Retry message ${index + 1}`}
                    onClick={() => {
                      setMessages((current) =>
                        current.map((item) =>
                          item.id === message.id
                            ? { ...item, delivery: "sending" }
                            : item
                        )
                      )
                      void deliver(message)
                    }}
                  >
                    Retry
                  </Button>
                )}
              </div>
            </ChatMessage>
          )
        })}
      </ChatLog>
      {reply && (
        <div className="flex items-center gap-2 border-t px-3 py-2 text-xs">
          <span className="min-w-0 flex-1 truncate" role="status">
            Replying to {reply.text}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={() => setReply(undefined)}
          >
            Cancel reply
          </Button>
        </div>
      )}
      <ChatComposer
        history={history}
        onSend={send}
        placeholder="Message support"
      />
    </Chat>
  )
}
