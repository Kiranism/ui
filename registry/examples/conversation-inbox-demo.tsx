"use client"

import { useCallback, useEffect, useRef, useState } from "react"

import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ConversationInbox,
  type Conversation,
  type ConversationAccess,
  type ConversationConnection,
  type ConversationDeliveryEvent,
  type ConversationMessage,
  type ConversationSend,
} from "@/registry/blocks/conversation-inbox/conversation-inbox"

import { ConversationInboxDrawer } from "@/registry/blocks/conversation-inbox/conversation-inbox-drawer"

import { sampleConversations } from "@/registry/blocks/conversation-inbox/conversation-data"

type PreviewScenario =
  | "inbox"
  | "long-message"
  | "pinned"
  | "typing"
  | "typing-multiple"
  | "unread"
  | "loading"
  | "history-error"
  | "offline"
  | "delivery"
  | Exclude<ConversationAccess, "active">

const scenarios: { value: PreviewScenario; label: string }[] = [
  { value: "inbox", label: "Inbox" },
  { value: "long-message", label: "Long message" },
  { value: "pinned", label: "Pinned message" },
  { value: "typing", label: "Someone typing" },
  { value: "typing-multiple", label: "Multiple people typing" },
  { value: "invited", label: "First message" },
  { value: "loading", label: "Loading history" },
  { value: "history-error", label: "History error" },
  { value: "offline", label: "Disconnected" },
  { value: "access-lost", label: "Access lost" },
  { value: "removed", label: "Removed" },
  { value: "banned", label: "Banned" },
  { value: "left", label: "Left chat" },
  { value: "unread", label: "Unread messages" },
  { value: "delivery", label: "Delivery and retry" },
]

const handoffMessages = [
  "I’ve posted the launch checklist for review.",
  "I’ll review keyboard navigation in the registration form first.",
  "The form keeps the entered values when validation fails.",
  "The success message is also announced by screen readers now.",
  "Could we update the confirmation email before the preview goes out?",
  "Yes. I’ll send the revised wording this afternoon.",
  "The support team asked for a short onboarding walkthrough.",
  "I drafted one and linked it in the launch notes.",
  "The mobile screenshots are ready for review.",
  "Thanks. I’ll check them against the mobile layout in the preview.",
  "Please include the empty and offline states in the walkthrough.",
  "I’ll add both and send the revised walkthrough for sign-off.",
]

const unreadConversation: Conversation = {
  id: "handoff",
  name: "Launch handoff",
  kind: "group",
  members: [
    { id: "me", name: "You", role: "member" },
    { id: "host", name: "Sam Lee", role: "owner" },
  ],
  unreadFromId: "handoff-8",
  messages: handoffMessages.map((body, index) => ({
    id: `handoff-${index}`,
    senderId: index < 8 && index % 2 ? "me" : "host",
    sentAt: new Date(Date.UTC(2026, 11, 18, 9, index * 3)).toISOString(),
    body,
  })),
}

const connections: { value: ConversationConnection; label: string }[] = [
  { value: "online", label: "Online" },
  { value: "offline", label: "Offline" },
  { value: "reconnecting", label: "Reconnecting" },
]

function scenarioConversation(access: ConversationAccess): Conversation {
  return {
    id: "launch",
    name: "Launch planning",
    kind: "group",
    access,
    members: [{ id: "host", name: "Sam Lee", role: "owner" }],
    messages:
      access === "invited"
        ? []
        : [
            {
              id: "agenda",
              senderId: "host",
              body: "The launch agenda is ready for review.",
              sentAt: "2026-12-18T09:00:00Z",
            },
          ],
  }
}

const deliveryDate = "2026-12-18T10:00:00Z"
const deliveryConversation: Conversation = {
  id: "delivery",
  name: "Review coordination",
  kind: "group",
  members: [
    { id: "me", name: "You", role: "member" },
    { id: "host", name: "Sam Lee", role: "owner" },
    { id: "lee", name: "Lee Park", role: "member" },
  ],
  messages: [
    {
      id: "delivery-sending",
      senderId: "me",
      sentAt: deliveryDate,
      body: "Sending the latest review notes.",
      delivery: "sending",
    },
    {
      id: "delivery-sent",
      senderId: "me",
      sentAt: deliveryDate,
      body: "The updated checklist is on its way.",
      delivery: "sent",
    },
    {
      id: "delivery-delivered",
      senderId: "me",
      sentAt: deliveryDate,
      body: "The team has received the review schedule.",
      receipts: [
        { memberId: "host", deliveredAt: deliveryDate },
        { memberId: "lee", deliveredAt: deliveryDate },
      ],
    },
    {
      id: "delivery-read",
      senderId: "me",
      sentAt: deliveryDate,
      body: "Our notes are ready for the next review.",
      receipts: [
        { memberId: "host", deliveredAt: deliveryDate, readAt: deliveryDate },
        { memberId: "lee", deliveredAt: deliveryDate, readAt: deliveryDate },
      ],
    },
    {
      id: "delivery-failed",
      senderId: "me",
      sentAt: deliveryDate,
      body: "Can we meet at two?",
      delivery: "failed",
    },
  ],
}

const base = sampleConversations[0]
const longMessage: ConversationMessage = {
  id: "forwarded-notes",
  senderId: "maya",
  sentAt: "2026-12-18T10:00:00Z",
  forwarded: true,
  body: "Before the launch review, please check the registration flow from start to finish. Try opening the form from a phone, submitting it with a missing field, and returning to the previous page. Confirm that the keyboard reaches every action in order and that error messages point to the right field. Once the form is submitted, review the confirmation email and the support link. Add any issues to the checklist before the review so the team can pick them up together.",
}

function conversationsFor(scenario: PreviewScenario) {
  switch (scenario) {
    case "invited":
    case "access-lost":
    case "removed":
    case "banned":
    case "left":
      return [scenarioConversation(scenario)]
    case "unread":
      return [unreadConversation]
    case "delivery":
      return [deliveryConversation]
    case "long-message":
      return [
        {
          ...base,
          unreadFromId: undefined,
          messages: [...base.messages, longMessage],
        },
      ]
    case "pinned":
      return [{ ...base, unreadFromId: undefined }]
    case "typing-multiple":
      return [sampleConversations[1]]
    default:
      return undefined
  }
}

const liveUpdates = [
  "The revised walkthrough is ready.",
  "The review is confirmed for tomorrow.",
  "I updated the launch notes with the latest feedback.",
]

export default function ConversationInboxDemo() {
  const [presentation, setPresentation] = useState<"inline" | "drawer">(
    "inline"
  )
  const Inbox =
    presentation === "drawer" ? ConversationInboxDrawer : ConversationInbox
  const [events, setEvents] = useState<ConversationDeliveryEvent[]>([])
  const [scenario, setScenario] = useState<PreviewScenario>("inbox")
  const [history, setHistory] = useState<"loading" | "error">()
  const [connection, setConnection] = useState<ConversationConnection>("online")
  const incoming = useRef<
    ((conversationId: string, message: ConversationMessage) => void) | null
  >(null)
  const nextIncoming = useRef(0)
  const failedAttempts = useRef(new Set<string>())
  const [liveTyping, setLiveTyping] = useState<Record<string, string[]>>({})

  const receiveUpdate = useCallback(
    (listener: NonNullable<typeof incoming.current>) => {
      const index = nextIncoming.current++
      listener(unreadConversation.id, {
        id: `handoff-live-${index}`,
        senderId: "host",
        body: liveUpdates[index % liveUpdates.length],
        sentAt: new Date().toISOString(),
      })
    },
    []
  )

  const subscribeToMessages = useCallback(
    (listener: NonNullable<typeof incoming.current>) => {
      incoming.current = listener
      const arrival =
        scenario === "unread"
          ? setTimeout(() => receiveUpdate(listener), 1800)
          : undefined
      return () => {
        clearTimeout(arrival)
        if (incoming.current === listener) incoming.current = null
      }
    },
    [scenario, receiveUpdate]
  )

  useEffect(() => {
    if (scenario !== "history-error" || history !== "loading") return
    const retry = setTimeout(() => setHistory(undefined), 650)
    return () => clearTimeout(retry)
  }, [scenario, history])

  useEffect(() => {
    if (connection !== "reconnecting") return
    const reconnect = setTimeout(() => setConnection("online"), 850)
    return () => clearTimeout(reconnect)
  }, [connection])

  async function send({ conversationId, message }: ConversationSend) {
    const listener = incoming.current
    await new Promise((resolve) => setTimeout(resolve, 400))
    if (incoming.current !== listener) return
    if (
      scenario === "delivery" &&
      message.id !== "delivery-failed" &&
      !failedAttempts.current.has(message.id)
    ) {
      failedAttempts.current.add(message.id)
      throw new Error("Simulated delivery failure")
    }

    const recipients = message.receipts ?? []
    const receiver = recipients[0]
    const deliveredAt = new Date().toISOString()
    setEvents((current) => [
      ...current,
      ...recipients.map(({ memberId }) => ({
        conversationId,
        messageId: message.id,
        memberId,
        deliveredAt,
      })),
    ])
    if (!receiver) return

    if (scenario === "inbox")
      setLiveTyping((current) => ({
        ...current,
        [conversationId]: [receiver.memberId],
      }))
    setTimeout(() => {
      if (incoming.current !== listener) return
      const readAt = new Date().toISOString()
      setEvents((current) => [
        ...current,
        ...recipients.map(({ memberId }) => ({
          conversationId,
          messageId: message.id,
          memberId,
          readAt,
        })),
      ])
      if (scenario !== "inbox") return
      setLiveTyping((current) => ({ ...current, [conversationId]: [] }))
      listener?.(conversationId, {
        id: `${message.id}-response`,
        senderId: receiver.memberId,
        body: "Thanks for the update. I’ll review it before the next handoff.",
        sentAt: readAt,
      })
    }, 1000)
  }

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-2 p-2 sm:p-4">
      <div className="flex flex-wrap items-center gap-2">
        <Select
          value={presentation}
          onValueChange={(value) => {
            if (value) setPresentation(value)
          }}
        >
          <SelectTrigger aria-label="Chat presentation" size="sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="inline">Inline inbox</SelectItem>
            <SelectItem value="drawer">Responsive drawer</SelectItem>
          </SelectContent>
        </Select>
        <Select
          items={scenarios}
          value={scenario}
          onValueChange={(value) => {
            if (!value) return
            setScenario(value)
            setConnection(value === "offline" ? "offline" : "online")
            setLiveTyping({})
            setHistory(
              value === "history-error"
                ? "error"
                : value === "loading"
                  ? "loading"
                  : undefined
            )
          }}
        >
          <SelectTrigger aria-label="Conversation preview scenario" size="sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {scenarios.map(({ value, label }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          items={connections}
          value={connection}
          onValueChange={(value) => {
            if (value) setConnection(value)
          }}
        >
          <SelectTrigger aria-label="Connection preview status" size="sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {connections.map(({ value, label }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {scenario === "loading" && history && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setHistory(undefined)}
          >
            Finish loading preview
          </Button>
        )}
        {scenario === "unread" && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              if (incoming.current) receiveUpdate(incoming.current)
            }}
          >
            Receive a message
          </Button>
        )}
      </div>
      <Inbox
        key={scenario}
        initialConversations={conversationsFor(scenario)}
        connection={connection}
        onReconnect={() => setConnection("reconnecting")}
        typingByConversation={
          scenario === "typing"
            ? { "maya-direct": ["maya"] }
            : scenario === "typing-multiple"
              ? { studio: ["alex", "jordan"] }
              : liveTyping
        }
        historyByConversation={
          history ? { "maya-direct": history, studio: history } : undefined
        }
        onRetryHistory={() => setHistory("loading")}
        onSend={send}
        deliveryEvents={events}
        subscribeToMessages={subscribeToMessages}
      />
    </div>
  )
}
