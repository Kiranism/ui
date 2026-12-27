import type { TokenInputValue } from "@ui-sdk/react/token-input"

export type ConversationMember = {
  id: string
  name: string
  role: "owner" | "member"
  muted?: boolean
  status?: "removed" | "banned"
}

export type MessageReceipt = {
  memberId: string
  deliveredAt?: string
  readAt?: string
}

export type ConversationMessage = {
  id: string
  senderId: string
  body: string
  content?: TokenInputValue
  sentAt: string
  replyTo?: string
  forwarded?: boolean
  attachmentNames?: string[]
  delivery?: "sending" | "sent" | "failed"
  receipts?: MessageReceipt[]
  reactions?: { emoji: string; memberIds: string[] }[]
  deleted?: boolean
}

export type ConversationAccess =
  "active" | "invited" | "access-lost" | "removed" | "banned" | "left"

export type ConversationConnection = "online" | "offline" | "reconnecting"

export type Conversation = {
  id: string
  name: string
  kind: "direct" | "group"
  access?: ConversationAccess
  members: ConversationMember[]
  messages: ConversationMessage[]
  pinnedId?: string
  unreadFromId?: string
}

export type ConversationDeliveryEvent = MessageReceipt & {
  conversationId: string
  messageId: string
}

export type ConversationSend = {
  conversationId: string
  message: ConversationMessage
  files: File[]
}

export const reactions = [
  { emoji: "👍", name: "Thumbs up" },
  { emoji: "❤️", name: "Heart" },
  { emoji: "😂", name: "Laugh" },
  { emoji: "😮", name: "Surprised" },
  { emoji: "😢", name: "Sad" },
  { emoji: "🙏", name: "Thanks" },
] as const

export const timeLabel = new Intl.DateTimeFormat("en", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: "UTC",
})

export const dayLabel = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeZone: "UTC",
})

export function receiptStatus(receipt: MessageReceipt) {
  return receipt.readAt ? "Read" : receipt.deliveredAt ? "Delivered" : "Pending"
}

export function deliveryLabel(
  message: ConversationMessage,
  receipts: MessageReceipt[]
) {
  if (message.delivery === "failed") return "Failed to send"
  if (message.delivery === "sending") return "Sending…"
  if (receipts.length && receipts.every(({ readAt }) => readAt)) return "Read"
  if (
    receipts.length &&
    receipts.every(({ deliveredAt, readAt }) => deliveredAt || readAt)
  )
    return "Delivered"
  return "Sent"
}

export function messageReceipts(
  conversation: Conversation,
  message: ConversationMessage,
  events: ConversationDeliveryEvent[]
) {
  const recipients: MessageReceipt[] =
    message.receipts ??
    conversation.members
      .filter(({ id, status }) => id !== message.senderId && !status)
      .map(({ id }) => ({ memberId: id }))
  const updates = events.filter(
    ({ conversationId, messageId }) =>
      conversationId === conversation.id && messageId === message.id
  )
  return recipients.map((receipt): MessageReceipt => {
    let deliveredAt = receipt.deliveredAt
    let readAt = receipt.readAt
    for (const update of updates) {
      if (update.memberId !== receipt.memberId) continue
      // Receipts record the first transition and never regress when events arrive out of order.
      if (
        update.deliveredAt &&
        (!deliveredAt ||
          Date.parse(update.deliveredAt) < Date.parse(deliveredAt))
      )
        deliveredAt = update.deliveredAt
      if (
        update.readAt &&
        (!readAt || Date.parse(update.readAt) < Date.parse(readAt))
      )
        readAt = update.readAt
    }
    return { memberId: receipt.memberId, deliveredAt, readAt }
  })
}

const me: ConversationMember = { id: "me", name: "You", role: "owner" }
const maya: ConversationMember = {
  id: "maya",
  name: "Maya Chen",
  role: "member",
}
const alex: ConversationMember = {
  id: "alex",
  name: "Alex Rivera",
  role: "member",
}
const jordan: ConversationMember = {
  id: "jordan",
  name: "Jordan Lee",
  role: "member",
}

export const sampleConversations: Conversation[] = [
  {
    id: "maya-direct",
    name: "Maya Chen",
    kind: "direct",
    members: [me, maya],
    pinnedId: "handoff",
    unreadFromId: "calendar",
    messages: [
      {
        id: "intro",
        senderId: "maya",
        body: "I put the onboarding feedback in the project notes. Could we review it tomorrow?",
        sentAt: "2026-12-14T15:10:00Z",
      },
      {
        id: "handoff",
        senderId: "me",
        body: "Yes. The handoff checklist is ready. The two open items are account invitations and empty states.",
        sentAt: "2026-12-14T15:14:00Z",
        replyTo: "intro",
        receipts: [
          {
            memberId: "maya",
            readAt: "2026-12-14T15:17:00Z",
            deliveredAt: "2026-12-14T15:14:00Z",
          },
        ],
        reactions: [{ emoji: "👍", memberIds: ["maya"] }],
      },
      {
        id: "calendar",
        senderId: "maya",
        body: "I reserved 20 minutes after the design review. I’ll bring the initial notes.",
        sentAt: "2026-12-15T09:42:00Z",
      },
    ],
  },
  {
    id: "studio",
    name: "Studio team",
    kind: "group",
    members: [me, maya, alex, jordan],
    messages: [
      {
        id: "session",
        senderId: "alex",
        body: "The research recordings are ready. I added a short index so you can skip to each topic.",
        sentAt: "2026-12-14T12:30:00Z",
      },
      {
        id: "feedback",
        senderId: "me",
        body: "I’ll collect the feedback by Thursday and share a short summary. Please add anything you notice in the first-run experience.",
        sentAt: "2026-12-15T09:32:00Z",
        receipts: [
          { memberId: "maya", readAt: "2026-12-15T09:35:00Z" },
          { memberId: "alex", deliveredAt: "2026-12-15T09:33:00Z" },
          { memberId: "jordan" },
        ],
      },
      {
        id: "queue",
        senderId: "jordan",
        body: "I can review the draft once the accessibility notes are in.",
        sentAt: "2026-12-15T09:41:00Z",
      },
    ],
  },
]
