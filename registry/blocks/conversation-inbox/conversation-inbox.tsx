"use client"

import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type MouseEvent,
  type ReactNode,
  type RefObject,
} from "react"
import { createStickToBottom, keepFocus } from "@ui-sdk/core"
import { AlertDialogClose, createConfirm } from "@ui-sdk/react/alert-dialog"
import { useShortcut } from "@ui-sdk/react/shortcuts"
import { createTokenInputController } from "@ui-sdk/react/token-input"
import type { TriggerDefinition } from "@ui-sdk/react/trigger-menu"
import {
  BanIcon,
  ArrowDownIcon,
  CircleAlertIcon,
  LockIcon,
  LogOutIcon,
  MessageCircleIcon,
  MoreHorizontalIcon,
  PinIcon,
  UserXIcon,
  UsersIcon,
} from "lucide-react"

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { Chat, ChatJump, ChatLog } from "@/registry/components/chat"
import { Composer, type ComposerDraft } from "@/registry/components/composer"

import {
  dayLabel,
  messageReceipts,
  sampleConversations,
  type Conversation,
  type ConversationAccess,
  type ConversationConnection,
  type ConversationDeliveryEvent,
  type ConversationMember,
  type ConversationMessage,
  type ConversationSend,
} from "./conversation-data"
import {
  animateReplyBubble,
  ConversationMessageRow,
  LiftedReply,
  MemberAvatar,
} from "./conversation-message"
import { chatEmojiTrigger } from "./conversation-emoji"

export type {
  Conversation,
  ConversationAccess,
  ConversationConnection,
  ConversationDeliveryEvent,
  ConversationMessage,
  ConversationSend,
} from "./conversation-data"

type ConfirmRequest = {
  title: string
  description: string
  action: string
}

type ConversationInboxProps = {
  initialConversations?: Conversation[]
  userId?: string
  connection?: ConversationConnection
  onReconnect?: () => void
  historyByConversation?: Partial<Record<string, "loading" | "error">>
  onRetryHistory?: (conversationId: string) => void
  deliveryEvents?: ConversationDeliveryEvent[]
  typingByConversation?: Record<string, readonly string[]>
  subscribeToMessages?: (
    receive: (conversationId: string, message: ConversationMessage) => void
  ) => () => void
  onRead?: (conversationId: string, throughMessageId: string) => void
  onSend?: (draft: ConversationSend) => void | Promise<void>
  className?: string
}

type MemberAction = "mute" | "remove" | "ban" | "restore"

const noDeliveryEvents: ConversationDeliveryEvent[] = []

function subscribeToTouchInput(notify: () => void) {
  const pointer = window.matchMedia("(pointer: coarse)")
  pointer.addEventListener("change", notify)
  return () => pointer.removeEventListener("change", notify)
}

function usesTouchInput() {
  return window.matchMedia("(pointer: coarse)").matches
}

const accessMessages: Record<
  Exclude<ConversationAccess, "active">,
  {
    icon: typeof MessageCircleIcon
    title: string
    description: string
    action?: string
  }
> = {
  invited: {
    icon: MessageCircleIcon,
    title: "Join the conversation",
    description: "Join to read the conversation and send your first message.",
    action: "Join chat",
  },
  "access-lost": {
    icon: LockIcon,
    title: "This conversation is no longer available",
    description:
      "Contact the group admin if you think you should still have access.",
  },
  removed: {
    icon: UserXIcon,
    title: "You were removed from this chat",
    description: "You can rejoin through your conversation invitation.",
    action: "Rejoin chat",
  },
  banned: {
    icon: BanIcon,
    title: "You were banned from this chat",
    description: "A group admin must lift the ban before you can rejoin.",
  },
  left: {
    icon: LogOutIcon,
    title: "You left this chat",
    description: "Rejoin to read the conversation and receive new messages.",
    action: "Rejoin chat",
  },
}

function accessFor(conversation: Conversation, userId: string) {
  return (
    conversation.access ??
    conversation.members.find(({ id }) => id === userId)?.status ??
    "active"
  )
}

function unreadCount(conversation: Conversation, userId: string) {
  if (accessFor(conversation, userId) !== "active") return 0
  const start = conversation.messages.findIndex(
    ({ id }) => id === conversation.unreadFromId
  )
  return start < 0
    ? 0
    : conversation.messages
        .slice(start)
        .filter(({ senderId, deleted }) => senderId !== userId && !deleted)
        .length
}

function Participants({
  conversation,
  userId,
  canModerate,
  triggerRef,
  onAction,
}: {
  conversation: Conversation
  userId: string
  canModerate: boolean
  triggerRef: RefObject<HTMLButtonElement | null>
  onAction: (
    member: ConversationMember,
    action: MemberAction,
    returnFocus: () => HTMLElement | null
  ) => void
}) {
  const heading = useRef<HTMLHeadingElement>(null)
  const memberActions = useRef<Record<string, HTMLButtonElement | null>>({})
  const focusMember = (memberId: string) =>
    memberActions.current[memberId] ?? heading.current
  const active = conversation.members.filter(({ status }) => !status)
  const banned = conversation.members.filter(
    ({ status }) => status === "banned"
  )

  return (
    <Sheet>
      <SheetTrigger
        ref={triggerRef}
        render={
          <Button variant="outline" size="sm" aria-label="Participants" />
        }
      >
        <UsersIcon aria-hidden="true" />{" "}
        <span className="hidden sm:inline">Participants</span>
      </SheetTrigger>
      <SheetContent className="w-[min(100%,24rem)]">
        <SheetHeader>
          <SheetTitle ref={heading} tabIndex={-1}>
            Participants
          </SheetTitle>
          <SheetDescription>
            {conversation.name} · {active.length}{" "}
            {active.length === 1 ? "member" : "members"}
          </SheetDescription>
        </SheetHeader>
        <div className="min-h-0 overflow-y-auto px-4 pb-4">
          <ul aria-label="Active participants" className="divide-y">
            {active.map((member) => (
              <li key={member.id} className="flex items-center gap-2 py-2">
                <MemberAvatar name={member.name} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{member.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {member.role === "owner" ? "Owner" : "Member"}
                    {member.muted ? " · Muted" : ""}
                  </p>
                </div>
                {member.id !== userId && (
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      ref={(element) => {
                        memberActions.current[member.id] = element
                      }}
                      render={
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          aria-label={`Actions for ${member.name}`}
                        />
                      }
                    >
                      <MoreHorizontalIcon aria-hidden="true" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="z-[60]">
                      <DropdownMenuItem
                        onClick={() =>
                          onAction(member, "mute", () => focusMember(member.id))
                        }
                      >
                        {member.muted ? "Unmute" : "Mute"}
                      </DropdownMenuItem>
                      {canModerate && member.role !== "owner" && (
                        <>
                          <DropdownMenuItem
                            data-agent-confirm="Removes this person from the conversation"
                            onClick={() =>
                              onAction(member, "remove", () =>
                                focusMember(member.id)
                              )
                            }
                          >
                            Remove from conversation
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            variant="destructive"
                            data-agent-confirm="Bans this person from the conversation"
                            onClick={() =>
                              onAction(member, "ban", () =>
                                focusMember(member.id)
                              )
                            }
                          >
                            Ban participant
                          </DropdownMenuItem>
                        </>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </li>
            ))}
          </ul>
          {canModerate && banned.length > 0 && (
            <section
              className="mt-4 grid gap-2"
              aria-label="Banned participants"
            >
              <h3 className="text-sm font-medium">Banned participants</h3>
              <ul className="divide-y">
                {banned.map((member) => (
                  <li key={member.id} className="flex items-center gap-2 py-2">
                    <MemberAvatar name={member.name} />
                    <span className="min-w-0 flex-1 truncate">
                      {member.name}
                    </span>
                    <Button
                      size="xs"
                      variant="outline"
                      aria-label={`Unban ${member.name}`}
                      onClick={() =>
                        onAction(member, "restore", () =>
                          focusMember(member.id)
                        )
                      }
                    >
                      Unban
                    </Button>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}

function MessageTimeline({
  messages,
  unreadFromId,
  renderMessage,
}: {
  messages: ConversationMessage[]
  unreadFromId?: string
  renderMessage: (message: ConversationMessage, grouped: boolean) => ReactNode
}) {
  const days = Map.groupBy(messages, ({ sentAt }) => sentAt.slice(0, 10))
  return (
    <>
      {[...days].map(([date, messages]) => (
        <section
          key={date}
          aria-label={dayLabel.format(new Date(date))}
          className="grid gap-3"
        >
          <time
            dateTime={date}
            className="sticky top-0 z-10 justify-self-center rounded-full border bg-background px-2.5 py-0.5 text-xs font-medium text-muted-foreground shadow-xs"
          >
            {dayLabel.format(new Date(date))}
          </time>
          {messages.map((message, index) => {
            const previous = messages[index - 1]
            const grouped =
              previous?.senderId === message.senderId &&
              !previous.deleted &&
              !message.deleted &&
              message.id !== unreadFromId
            return renderMessage(message, grouped)
          })}
        </section>
      ))}
    </>
  )
}

function HistoryStatus({
  state,
  onRetry,
}: {
  state: "loading" | "error"
  onRetry?: () => void
}) {
  return (
    <div className="absolute inset-0 grid place-content-center gap-2 bg-background p-4 text-center">
      {state === "loading" ? (
        <>
          <div aria-hidden="true" className="grid w-52 gap-3">
            <Skeleton className="h-8 w-4/5 rounded-xl" />
            <Skeleton className="ml-auto h-8 w-3/5 rounded-xl" />
            <Skeleton className="h-8 w-2/3 rounded-xl" />
          </div>
          <p role="status" className="text-sm text-muted-foreground">
            Loading conversation…
          </p>
        </>
      ) : (
        <>
          <CircleAlertIcon
            aria-hidden="true"
            className="mx-auto size-5 text-muted-foreground"
          />
          <h3 role="alert" className="text-sm font-semibold">
            Couldn’t load the conversation
          </h3>
          <p className="text-sm text-muted-foreground">
            Your draft is kept here.
          </p>
          {onRetry && (
            <Button
              className="mx-auto"
              size="sm"
              variant="outline"
              onClick={onRetry}
            >
              Try again
            </Button>
          )}
        </>
      )}
    </div>
  )
}

function ConversationInbox({
  initialConversations = sampleConversations,
  userId = "me",
  connection = "online",
  onReconnect,
  historyByConversation,
  onRetryHistory,
  deliveryEvents = noDeliveryEvents,
  typingByConversation,
  subscribeToMessages,
  onRead,
  onSend,
  className,
}: ConversationInboxProps) {
  const [conversations, setConversations] = useState(initialConversations)
  const [selectedId, setSelectedId] = useState(initialConversations[0]?.id)
  const [reply, setReply] = useState<{
    conversationId: string
    messageId: string
    source: HTMLDivElement
    trigger: HTMLElement
    expanded: boolean
  }>()
  const [notice, setNotice] = useState("")
  const [highlightedId, setHighlightedId] = useState<string>()
  const highlightTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  )
  const [confirm] = useState(() => createConfirm<ConfirmRequest>())
  const confirmFocus = useRef<() => HTMLElement | null>(null)
  const [editor] = useState(createTokenInputController)
  const [scroll] = useState(createStickToBottom)
  const chatPanel = useRef<HTMLDivElement>(null)
  const instance = useId()
  const touchInput = useSyncExternalStore(
    subscribeToTouchInput,
    usesTouchInput,
    () => false
  )
  const sending = useRef(new Set<string>())
  const draftFiles = useRef(new Map<string, File[]>())
  const detailsTrigger = useRef<HTMLButtonElement>(null)
  const leaveTrigger = useRef<HTMLButtonElement>(null)
  const accessAction = useRef<HTMLButtonElement>(null)
  const composerFooter = useRef<HTMLElement>(null)
  const conversation = conversations.find(({ id }) => id === selectedId)
  const history = conversation && historyByConversation?.[conversation.id]
  const access = conversation ? accessFor(conversation, userId) : "active"
  const accessMessage = access === "active" ? undefined : accessMessages[access]
  const AccessIcon = accessMessage?.icon
  const isOnline = connection === "online"
  const canSend = isOnline && !history
  const unread = conversation ? unreadCount(conversation, userId) : 0
  const owner =
    conversation?.members.some(
      ({ id, role, status }) => id === userId && role === "owner" && !status
    ) ?? false
  const canModerate = Boolean(owner && conversation?.kind === "group")
  const quoted =
    reply?.conversationId === conversation?.id
      ? conversation?.messages.find(
          ({ id, deleted }) => id === reply?.messageId && !deleted
        )
      : undefined
  const quotedSource = conversation?.messages.find(
    ({ id }) => id === quoted?.replyTo
  )
  const replyAuthor =
    quoted &&
    conversation?.members.find(({ id }) => id === quoted.senderId)?.name
  const pinned = conversation?.messages.find(
    ({ id, deleted }) => id === conversation.pinnedId && !deleted
  )
  const typing =
    conversation?.members.filter(
      ({ id, status, muted }) =>
        !status &&
        !muted &&
        id !== userId &&
        typingByConversation?.[conversation.id]?.includes(id)
    ) ?? []
  const triggers: TriggerDefinition[] = [
    {
      char: "@",
      items:
        conversation?.members
          .filter(({ status, id }) => !status && id !== userId)
          .map(({ id, name }) => ({ value: id, label: name })) ?? [],
    },
    chatEmojiTrigger,
  ]

  useEffect(
    () =>
      subscribeToMessages?.((conversationId, message) => {
        setConversations((current) =>
          current.map((item) => {
            if (
              item.id !== conversationId ||
              item.messages.some(({ id }) => id === message.id)
            )
              return item
            return {
              ...item,
              messages: [...item.messages, message],
              unreadFromId:
                item.unreadFromId ??
                (message.senderId !== userId && !message.deleted
                  ? message.id
                  : undefined),
            }
          })
        )
      }),
    [subscribeToMessages, userId]
  )

  function domId(conversationId: string, messageId: string) {
    return `${instance}-${encodeURIComponent(conversationId)}-${encodeURIComponent(messageId)}`
  }

  function messageHref(conversationId: string, messageId: string) {
    return `#${encodeURIComponent(domId(conversationId, messageId))}`
  }

  useEffect(
    () => () => {
      clearTimeout(highlightTimer.current)
    },
    []
  )

  function jumpToMessage(
    event: MouseEvent<HTMLAnchorElement>,
    conversationId: string,
    messageId: string
  ) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return

    const id = domId(conversationId, messageId)
    const target = document.getElementById(id)
    if (!target) return

    // Let the native fragment link scroll and focus the message.
    scroll.release()
    if (quoted) {
      setReply(undefined)
      keepFocus(() => (target.isConnected ? target : undefined))
    }
    clearTimeout(highlightTimer.current)
    setHighlightedId(id)
    highlightTimer.current = setTimeout(() => setHighlightedId(undefined), 1200)
  }

  function patchConversation(
    id: string,
    patch: (current: Conversation) => Conversation
  ) {
    setConversations((current) =>
      current.map((item) => (item.id === id ? patch(item) : item))
    )
  }

  function patchMessage(
    conversationId: string,
    messageId: string,
    patch: (current: ConversationMessage) => ConversationMessage
  ) {
    patchConversation(conversationId, (current) => ({
      ...current,
      messages: current.messages.map((message) =>
        message.id === messageId && !message.deleted ? patch(message) : message
      ),
    }))
  }

  function readThrough(current: Conversation, lastReadId: string) {
    const first = current.messages.findIndex(
      ({ id }) => id === current.unreadFromId
    )
    const last = current.messages.findIndex(({ id }) => id === lastReadId)
    if (first < 0 || last < first) return current
    const next = current.messages
      .slice(last + 1)
      .find(({ senderId, deleted }) => senderId !== userId && !deleted)
    return { ...current, unreadFromId: next?.id }
  }

  function markRead(current: Conversation) {
    const last = current.messages.at(-1)
    if (!current.unreadFromId || !last) return
    patchConversation(current.id, (item) => readThrough(item, last.id))
    onRead?.(current.id, last.id)
  }

  function cancelReply() {
    if (!reply) return
    const from = chatPanel.current
      ?.querySelector('[data-slot="reply-preview-bubble"]')
      ?.getBoundingClientRect()
    setReply(undefined)
    keepFocus(() => (reply.trigger.isConnected ? reply.trigger : undefined))
    if (from)
      requestAnimationFrame(() => {
        if (reply.source.isConnected) animateReplyBubble(reply.source, from)
      })
  }

  useShortcut(quoted ? "escape" : null, cancelReply, {
    allowInInput: true,
    layer: chatPanel,
    description: "Cancel reply",
    when: () => Boolean(chatPanel.current?.contains(document.activeElement)),
  })

  async function deliver(
    conversationId: string,
    message: ConversationMessage,
    files: File[]
  ) {
    const thread = conversations.find(({ id }) => id === conversationId)
    const key = JSON.stringify([conversationId, message.id])
    if (!canSend || !thread || sending.current.has(key)) return
    sending.current.add(key)
    const pending = {
      ...message,
      delivery: "sending" as const,
      receipts: message.receipts ?? messageReceipts(thread, message, []),
    }
    patchMessage(conversationId, message.id, (current) => ({
      ...current,
      delivery: "sending",
      receipts: pending.receipts,
    }))
    try {
      await onSend?.({ conversationId, message: pending, files })
      draftFiles.current.delete(message.id)
      patchMessage(conversationId, message.id, (current) => ({
        ...current,
        delivery: "sent",
      }))
    } catch {
      patchMessage(conversationId, message.id, (current) => ({
        ...current,
        delivery: "failed",
      }))
    } finally {
      sending.current.delete(key)
    }
  }

  function send(current: Conversation, draft: ComposerDraft) {
    if (!canSend || accessFor(current, userId) !== "active") return
    const message: ConversationMessage = {
      id: Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) =>
        byte.toString(16).padStart(2, "0")
      ).join(""),
      senderId: userId,
      body: draft.text,
      content: draft.content,
      sentAt: new Date().toISOString(),
      replyTo: quoted?.id,
      attachmentNames: draft.files.map(({ name }) => name),
      delivery: "sending",
      receipts: current.members
        .filter(({ id, status }) => !status && id !== userId)
        .map(({ id }) => ({ memberId: id })),
    }
    markRead(current)
    scroll.scrollToBottom()
    patchConversation(current.id, (item) => ({
      ...item,
      messages: [...item.messages, message],
    }))
    setReply(undefined)
    setNotice("")
    draftFiles.current.set(message.id, draft.files)
    void deliver(current.id, message, draft.files)
  }

  function join(current: Conversation) {
    const status = accessFor(current, userId)
    if (
      !isOnline ||
      (status !== "invited" && status !== "left" && status !== "removed")
    )
      return
    patchConversation(current.id, (item) => ({
      ...item,
      access: "active",
      members: item.members.some(({ id }) => id === userId)
        ? item.members.map((member) =>
            member.id === userId ? { ...member, status: undefined } : member
          )
        : [...item.members, { id: userId, role: "member", name: "You" }],
    }))
    keepFocus(
      () =>
        composerFooter.current?.querySelector<HTMLElement>(
          '[role="textbox"]'
        ) ?? undefined
    )
  }

  async function leave(current: Conversation) {
    const trigger = leaveTrigger.current
    confirmFocus.current = () => accessAction.current ?? trigger
    const answer = await confirm({
      title: "Leave this chat?",
      description: "You will stop receiving updates until you rejoin.",
      action: "Leave chat",
    })
    if (!answer) return
    patchConversation(current.id, (item) => ({ ...item, access: "left" }))
    setReply(undefined)
    setNotice("")
    keepFocus(() => accessAction.current ?? undefined)
  }

  function react(conversationId: string, messageId: string, emoji: string) {
    patchMessage(conversationId, messageId, (message) => {
      const entries = message.reactions ?? []
      const entry = entries.find((reaction) => reaction.emoji === emoji)
      if (!entry)
        return {
          ...message,
          reactions: [...entries, { emoji, memberIds: [userId] }],
        }
      const memberIds = entry.memberIds.includes(userId)
        ? entry.memberIds.filter((id) => id !== userId)
        : [...entry.memberIds, userId]
      return {
        ...message,
        reactions: memberIds.length
          ? entries.map((reaction) =>
              reaction.emoji === emoji ? { emoji, memberIds } : reaction
            )
          : entries.filter((reaction) => reaction.emoji !== emoji),
      }
    })
  }

  async function deleteMessage(
    current: Conversation,
    messageId: string,
    trigger: HTMLButtonElement | null
  ) {
    const id = domId(current.id, messageId)
    confirmFocus.current = () =>
      trigger?.isConnected ? trigger : document.getElementById(id)
    if (
      !(await confirm({
        title: "Delete this message?",
        description:
          "A deleted-message notice stays in the conversation. The content and reactions are removed.",
        action: "Delete message",
      }))
    )
      return

    patchConversation(current.id, (item) => ({
      ...item,
      pinnedId: item.pinnedId === messageId ? undefined : item.pinnedId,
      messages: item.messages.map((message) =>
        message.id === messageId
          ? {
              ...message,
              body: "",
              content: undefined,
              attachmentNames: undefined,
              reactions: [],
              deleted: true,
            }
          : message
      ),
    }))
    draftFiles.current.delete(messageId)
    keepFocus(() => document.getElementById(id) ?? undefined)
  }

  async function actOnMember(
    current: Conversation,
    member: ConversationMember,
    action: MemberAction,
    returnFocus: () => HTMLElement | null
  ) {
    if (action === "ban" || action === "remove") {
      const ban = action === "ban"
      confirmFocus.current = returnFocus
      if (
        !(await confirm({
          title: ban ? `Ban ${member.name}?` : `Remove ${member.name}?`,
          description: ban
            ? "They will be listed under banned participants until unbanned."
            : "They will lose access to this conversation.",
          action: ban ? "Ban participant" : "Remove participant",
        }))
      )
        return
    }
    patchConversation(current.id, (item) => ({
      ...item,
      members: item.members.map((entry) => {
        if (entry.id !== member.id) return entry
        if (action === "mute") return { ...entry, muted: !entry.muted }
        if (action === "restore") return { ...entry, status: undefined }
        return { ...entry, status: action === "ban" ? "banned" : "removed" }
      }),
    }))
    if (action !== "mute") keepFocus(() => returnFocus() ?? undefined)
  }

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text)
      setNotice("Message copied.")
    } catch {
      setNotice("Could not copy the message.")
    }
  }

  return (
    <section
      aria-label="Conversation inbox"
      className={cn(
        "grid h-[min(39rem,100dvh)] min-h-96 w-full min-w-0 grid-rows-[auto_1fr] overflow-hidden rounded-xl border bg-background text-foreground md:grid-cols-[14rem_minmax(0,1fr)] md:grid-rows-1",
        className
      )}
    >
      <nav
        aria-label="Conversations"
        className="flex min-h-0 gap-1 overflow-auto border-b bg-muted/35 p-2 md:flex-col md:border-e md:border-b-0"
      >
        {conversations.map((item) => {
          const count = unreadCount(item, userId)
          return (
            <Button
              type="button"
              variant={item.id === selectedId ? "secondary" : "ghost"}
              aria-current={item.id === selectedId ? "true" : undefined}
              className="h-auto shrink-0 justify-start gap-2 px-2 py-2 md:w-full"
              key={item.id}
              onClick={() => {
                setSelectedId(item.id)
                setReply(undefined)
                setNotice("")
              }}
            >
              {item.kind === "direct" ? (
                <MemberAvatar name={item.name} />
              ) : (
                <UsersIcon aria-hidden="true" className="mx-1.5" />
              )}
              <span className="min-w-0 flex-1 truncate text-start">
                {item.name}
              </span>
              {count > 0 && (
                <Badge aria-label={`${count} unread`} variant="default">
                  {count}
                </Badge>
              )}
            </Button>
          )
        })}
      </nav>
      {conversation ? (
        <Chat
          key={conversation.id}
          ref={chatPanel}
          scrollController={scroll}
          className="min-w-0"
        >
          <header className="flex items-center gap-2 border-b p-3">
            <MemberAvatar name={conversation.name} />
            <div className="min-w-0 flex-1">
              <h2 className="truncate text-sm font-semibold">
                {conversation.name}
              </h2>
              <p className="text-xs text-muted-foreground">
                {conversation.kind === "direct"
                  ? "Direct message"
                  : "Group conversation"}
              </p>
            </div>
            {access === "active" && (
              <>
                <Participants
                  conversation={conversation}
                  userId={userId}
                  canModerate={canModerate}
                  triggerRef={detailsTrigger}
                  onAction={(member, action, trigger) =>
                    void actOnMember(conversation, member, action, trigger)
                  }
                />
                {conversation.kind === "group" && (
                  <Button
                    variant="ghost"
                    size="sm"
                    ref={leaveTrigger}
                    onClick={() => void leave(conversation)}
                  >
                    Leave chat
                  </Button>
                )}
              </>
            )}
          </header>
          {accessMessage && AccessIcon ? (
            <div className="m-auto grid max-w-sm justify-items-center gap-2 p-5 text-center">
              <AccessIcon
                aria-hidden="true"
                className="size-6 text-muted-foreground"
              />
              <h3 className="text-base font-semibold">{accessMessage.title}</h3>
              <p className="text-sm text-muted-foreground">
                {accessMessage.description}
              </p>
              {accessMessage.action && (
                <Button
                  ref={accessAction}
                  disabled={!isOnline}
                  onClick={() => join(conversation)}
                >
                  {accessMessage.action}
                </Button>
              )}
            </div>
          ) : (
            <>
              {!isOnline && (
                <div className="flex items-center justify-between gap-2 border-b bg-muted/35 px-3 py-2 text-sm text-muted-foreground">
                  <p role="status">
                    {connection === "offline"
                      ? "You’re offline"
                      : "Reconnecting…"}{" "}
                    Your draft is kept here.
                  </p>
                  {connection === "offline" && onReconnect && (
                    <Button size="xs" variant="outline" onClick={onReconnect}>
                      Reconnect
                    </Button>
                  )}
                </div>
              )}
              {pinned && !history && (
                <a
                  href={messageHref(conversation.id, pinned.id)}
                  onClick={(event) =>
                    jumpToMessage(event, conversation.id, pinned.id)
                  }
                  className="flex min-w-0 items-center gap-2 border-b bg-muted/35 px-3 py-2 text-sm hover:underline"
                  aria-label="Jump to pinned message"
                >
                  <PinIcon aria-hidden="true" className="size-4 shrink-0" />
                  <span className="truncate">
                    {pinned.body || pinned.attachmentNames?.join(", ")}
                  </span>
                </a>
              )}
              <div className="relative flex min-h-0 flex-1 flex-col">
                <ChatLog
                  initialAnchorId={
                    unread && conversation.unreadFromId
                      ? `${domId(conversation.id, conversation.unreadFromId)}-unread`
                      : undefined
                  }
                  latestMessageId={conversation.messages.at(-1)?.id}
                  onReachLatest={() => markRead(conversation)}
                  paused={Boolean(quoted || history)}
                  busy={history === "loading"}
                  aria-label={`${conversation.name} history`}
                  className={cn("gap-5", history && "invisible")}
                >
                  {conversation.messages.length === 0 && (
                    <p className="my-auto text-center text-sm text-muted-foreground">
                      Send the first message.
                    </p>
                  )}
                  <MessageTimeline
                    messages={conversation.messages}
                    unreadFromId={
                      unread ? conversation.unreadFromId : undefined
                    }
                    renderMessage={(message, grouped) => {
                      const replyMessage = conversation.messages.find(
                        ({ id }) => id === message.replyTo
                      )
                      const author =
                        conversation.members.find(
                          ({ id }) => id === message.senderId
                        )?.name ?? message.senderId
                      const label = `${author}, message ${conversation.messages.indexOf(message) + 1}`
                      return (
                        <div
                          key={message.id}
                          className={cn("grid gap-1", grouped && "-mt-1.5")}
                        >
                          {unread > 0 &&
                            message.id === conversation.unreadFromId && (
                              <div
                                id={`${domId(conversation.id, message.id)}-unread`}
                                className="mb-2 flex scroll-mt-10 items-center justify-between gap-2 border-t border-primary/30 pt-1 text-xs text-primary"
                              >
                                <span>
                                  {unread} unread{" "}
                                  {unread === 1 ? "message" : "messages"}
                                </span>
                                <Button
                                  size="xs"
                                  variant="ghost"
                                  onClick={() => markRead(conversation)}
                                >
                                  Mark as read
                                </Button>
                              </div>
                            )}
                          <ConversationMessageRow
                            id={domId(conversation.id, message.id)}
                            message={message}
                            grouped={grouped}
                            highlighted={
                              highlightedId ===
                              domId(conversation.id, message.id)
                            }
                            label={label}
                            userId={userId}
                            members={conversation.members}
                            pinned={pinned?.id === message.id}
                            canModerate={canModerate}
                            canRetry={canSend}
                            receipts={messageReceipts(
                              conversation,
                              message,
                              deliveryEvents
                            )}
                            quoted={
                              replyMessage
                                ? {
                                    href: messageHref(
                                      conversation.id,
                                      replyMessage.id
                                    ),
                                    onClick: (event) =>
                                      jumpToMessage(
                                        event,
                                        conversation.id,
                                        replyMessage.id
                                      ),
                                    body: replyMessage.deleted
                                      ? "Message deleted"
                                      : replyMessage.body || "Attachment",
                                    author:
                                      conversation.members.find(
                                        ({ id }) => id === replyMessage.senderId
                                      )?.name ?? replyMessage.senderId,
                                  }
                                : undefined
                            }
                            lifted={quoted?.id === message.id}
                            onReply={(target) => {
                              setReply({
                                ...target,
                                conversationId: conversation.id,
                                messageId: message.id,
                              })
                              if (isOnline) editor.focus()
                            }}
                            onReact={(emoji) =>
                              react(conversation.id, message.id, emoji)
                            }
                            onPin={() =>
                              patchConversation(conversation.id, (item) => ({
                                ...item,
                                pinnedId:
                                  item.pinnedId === message.id
                                    ? undefined
                                    : message.id,
                              }))
                            }
                            onCopy={() => void copy(message.body)}
                            onDelete={(trigger) =>
                              void deleteMessage(
                                conversation,
                                message.id,
                                trigger
                              )
                            }
                            onRetry={() =>
                              void deliver(
                                conversation.id,
                                message,
                                draftFiles.current.get(message.id) ?? []
                              )
                            }
                          />
                        </div>
                      )
                    }}
                  />
                </ChatLog>
                {history && (
                  <HistoryStatus
                    state={history}
                    onRetry={
                      onRetryHistory && (() => onRetryHistory(conversation.id))
                    }
                  />
                )}
                {quoted && reply && !history && (
                  <LiftedReply
                    key={quoted.id}
                    message={quoted}
                    quoted={
                      quotedSource
                        ? {
                            href: messageHref(conversation.id, quotedSource.id),
                            onClick: (event) =>
                              jumpToMessage(
                                event,
                                conversation.id,
                                quotedSource.id
                              ),
                            body: quotedSource.deleted
                              ? "Message deleted"
                              : quotedSource.body || "Attachment",
                            author:
                              conversation.members.find(
                                ({ id }) => id === quotedSource.senderId
                              )?.name ?? quotedSource.senderId,
                          }
                        : undefined
                    }
                    source={reply.source}
                    initiallyExpanded={reply.expanded}
                    from={quoted.senderId === userId ? "me" : "them"}
                    author={
                      conversation.members.find(
                        ({ id }) => id === quoted.senderId
                      )?.name ?? quoted.senderId
                    }
                    onCancel={cancelReply}
                  />
                )}
              </div>
              <footer
                ref={composerFooter}
                className="relative grid gap-1 border-t px-3 py-2"
              >
                {!quoted && !history && (
                  <ChatJump>
                    <ArrowDownIcon aria-hidden="true" />
                    {unread
                      ? `${unread} new ${unread === 1 ? "message" : "messages"}`
                      : "Jump to latest"}
                  </ChatJump>
                )}
                <div
                  role="status"
                  className="text-xs text-muted-foreground empty:sr-only"
                >
                  {typing.length > 0 &&
                    `${typing.map(({ name }) => name).join(", ")} ${typing.length === 1 ? "is" : "are"} typing…`}
                </div>
                <Composer
                  editorController={editor}
                  disabled={!canSend}
                  triggers={triggers}
                  attachment="paperclip"
                  layout="adaptive"
                  appearance="rounded"
                  placeholder={
                    replyAuthor
                      ? `Reply to ${replyAuthor}…`
                      : "Write a message…"
                  }
                  submitShortcut={touchInput ? "mod+enter" : "enter"}
                  describedBy={touchInput ? undefined : `${instance}-send-hint`}
                  onSend={(draft) => send(conversation, draft)}
                />
                {!touchInput && (
                  <p
                    id={`${instance}-send-hint`}
                    className="text-end text-xs text-muted-foreground"
                  >
                    Enter to send. Shift+Enter for a new line.
                  </p>
                )}
                <output className="text-xs text-muted-foreground empty:sr-only">
                  {notice}
                </output>
              </footer>
            </>
          )}
        </Chat>
      ) : (
        <div className="grid place-content-center justify-items-center gap-2 p-4 text-sm text-muted-foreground">
          <MessageCircleIcon aria-hidden="true" className="size-5" />
          No conversations
        </div>
      )}
      <AlertDialog controller={confirm.controller}>
        <AlertDialogContent
          finalFocus={() => confirmFocus.current?.() ?? detailsTrigger.current}
        >
          {({ payload }) => {
            const request = payload as ConfirmRequest | undefined
            return (
              <>
                <AlertDialogHeader>
                  <AlertDialogTitle>{request?.title}</AlertDialogTitle>
                  <AlertDialogDescription>
                    {request?.description}
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogClose
                    value="confirm"
                    render={<Button variant="destructive" />}
                  >
                    {request?.action}
                  </AlertDialogClose>
                </AlertDialogFooter>
              </>
            )
          }}
        </AlertDialogContent>
      </AlertDialog>
    </section>
  )
}

export { ConversationInbox }
export default ConversationInbox
