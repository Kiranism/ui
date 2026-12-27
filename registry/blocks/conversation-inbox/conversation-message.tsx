"use client"

import {
  useLayoutEffect,
  useRef,
  useState,
  type MouseEventHandler,
  type ReactNode,
} from "react"
import {
  CheckCheckIcon,
  CheckIcon,
  CircleAlertIcon,
  ClockIcon,
  CopyIcon,
  InfoIcon,
  MoreHorizontalIcon,
  PinIcon,
  ReplyIcon,
  SmilePlusIcon,
  Trash2Icon,
  XIcon,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { ChatMessage } from "@/registry/components/chat"

import {
  deliveryLabel,
  reactions,
  receiptStatus,
  timeLabel,
  type ConversationMember,
  type ConversationMessage,
  type MessageReceipt,
} from "./conversation-data"

export function MemberAvatar({ name }: { name: string }) {
  return (
    <Avatar size="sm" className="shrink-0" aria-hidden="true">
      <AvatarFallback>
        {name
          .split(" ")
          .slice(0, 2)
          .map((word) => word[0])
          .join("")}
      </AvatarFallback>
    </Avatar>
  )
}

function MessageReceipts({
  message,
  quoted,
  receipts,
  members,
  label,
  status,
}: {
  message: ConversationMessage
  quoted?: QuotedMessage
  receipts: MessageReceipt[]
  members: ConversationMember[]
  label: string
  status: string
}) {
  const [expanded, setExpanded] = useState(false)
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            size="icon-xs"
            variant="ghost"
            aria-label={`Message info for ${label}`}
            title="Message info"
          />
        }
      >
        <InfoIcon aria-hidden="true" />
      </DialogTrigger>
      <DialogContent className="z-50 max-h-[min(85dvh,30rem)] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Message info</DialogTitle>
          <DialogDescription>{status}</DialogDescription>
        </DialogHeader>
        <div className="max-h-40 overflow-auto rounded-md bg-muted px-3 py-2 text-sm whitespace-pre-wrap">
          <MessageBody
            message={message}
            quoted={quoted && { body: quoted.body, author: quoted.author }}
            expanded={expanded}
            onToggle={() => setExpanded((value) => !value)}
          />
        </div>
        {(["Read", "Delivered", "Pending"] as const).map((state) => {
          const entries = receipts.filter(
            (receipt) => receiptStatus(receipt) === state
          )
          if (!entries.length) return null
          const heading =
            state === "Read"
              ? "Read by"
              : state === "Delivered"
                ? "Delivered to"
                : "Pending delivery"
          return (
            <section key={state} aria-label={heading} className="grid gap-1">
              <h3 className="text-xs font-medium text-muted-foreground">
                {heading}
              </h3>
              <ul className="divide-y">
                {entries.map(({ memberId, readAt, deliveredAt }) => {
                  const name =
                    members.find(({ id }) => id === memberId)?.name ?? memberId
                  const date = readAt ?? deliveredAt
                  return (
                    <li
                      key={memberId}
                      className="flex items-center gap-2 py-2 text-sm"
                    >
                      <MemberAvatar name={name} />
                      <span className="flex-1">{name}</span>
                      {date && (
                        <time
                          dateTime={date}
                          className="text-xs text-muted-foreground"
                        >
                          {timeLabel.format(new Date(date))}
                        </time>
                      )}
                    </li>
                  )
                })}
              </ul>
            </section>
          )
        })}
      </DialogContent>
    </Dialog>
  )
}

function ReactionPicker({
  label,
  selected,
  onReact,
}: {
  label: string
  selected: Set<string>
  onReact: (emoji: string) => void
}) {
  const [open, setOpen] = useState(false)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            size="icon-xs"
            variant="ghost"
            aria-label={`React to ${label}`}
            title="React to message"
          />
        }
      >
        <SmilePlusIcon aria-hidden="true" />
      </PopoverTrigger>
      <PopoverContent side="top" align="start" className="z-50 w-fit gap-1">
        <PopoverTitle className="sr-only">Choose a reaction</PopoverTitle>
        <div className="flex gap-0.5">
          {reactions.map(({ emoji, name }) => (
            <Button
              key={emoji}
              aria-label={name}
              aria-pressed={selected.has(emoji)}
              size="icon-sm"
              variant={selected.has(emoji) ? "secondary" : "ghost"}
              onClick={() => {
                onReact(emoji)
                setOpen(false)
              }}
            >
              <span aria-hidden="true">{emoji}</span>
            </Button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  )
}

type QuotedMessage = {
  href?: string
  body: string
  author?: string
  onClick?: MouseEventHandler<HTMLAnchorElement>
}

function MessageText({
  message,
  expanded,
}: {
  message: ConversationMessage
  expanded: boolean
}) {
  let remaining = expanded ? Infinity : 360
  if (!message.content?.some((part) => typeof part !== "string")) {
    return (
      <>
        {message.body.slice(0, remaining)}
        {message.body.length > remaining && "…"}
      </>
    )
  }

  const parts: ReactNode[] = []
  for (const [index, part] of message.content.entries()) {
    if (remaining <= 0) break
    const text = typeof part === "string" ? part : part.label
    const visible = text.slice(0, remaining)
    remaining -= text.length
    parts.push(
      typeof part === "string" ? (
        visible
      ) : (
        <span
          key={index}
          className="font-semibold underline decoration-current/40 underline-offset-2"
        >
          {visible}
        </span>
      )
    )
  }
  return (
    <>
      {parts}
      {message.body.length > 360 && !expanded && "…"}
    </>
  )
}

function MessageBody({
  message,
  quoted,
  expanded,
  onToggle,
}: {
  message: ConversationMessage
  quoted?: QuotedMessage
  expanded: boolean
  onToggle: () => void
}) {
  const long = message.body.length > 360
  const quoteContents = quoted && (
    <>
      {quoted.author && (
        <span className="block truncate font-semibold">{quoted.author}</span>
      )}
      <span className="block truncate">{quoted.body}</span>
    </>
  )
  const quoteClass = "mb-2 block max-w-full border-s-2 ps-2 text-xs opacity-85"
  return (
    <>
      {message.deleted ? (
        <p className="italic opacity-75">Message deleted</p>
      ) : (
        <>
          {message.forwarded && (
            <p className="mb-1 text-xs italic opacity-75">Forwarded</p>
          )}
          {quoted?.href ? (
            <a
              className={cn(quoteClass, "hover:underline")}
              href={quoted.href}
              onClick={quoted.onClick}
            >
              {quoteContents}
            </a>
          ) : (
            quoteContents && <div className={quoteClass}>{quoteContents}</div>
          )}
          {message.body && (
            <p>
              <MessageText message={message} expanded={expanded} />
            </p>
          )}
          {long && (
            <button
              type="button"
              className="mt-1 cursor-pointer text-sm underline"
              onClick={onToggle}
              aria-expanded={expanded}
            >
              {expanded ? "Show less" : "Read more"}
            </button>
          )}
          {Boolean(message.attachmentNames?.length) && (
            <ul aria-label="Attachments" className="mt-1 text-xs">
              {message.attachmentNames?.map((name, index) => (
                <li key={`${name}-${index}`}>{name}</li>
              ))}
            </ul>
          )}
        </>
      )}
    </>
  )
}

export function animateReplyBubble(bubble: HTMLElement, from: DOMRect) {
  if (
    !bubble.animate ||
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  )
    return
  const to = bubble.getBoundingClientRect()
  const x = from.left - to.left
  const y = from.top - to.top
  if (!x && !y) return
  return bubble.animate(
    [{ transform: `translate(${x}px, ${y}px)` }, { transform: "none" }],
    { duration: 220, easing: "ease-out" }
  )
}

export function LiftedReply({
  message,
  quoted,
  source,
  initiallyExpanded,
  from,
  author,
  onCancel,
}: {
  message: ConversationMessage
  quoted?: QuotedMessage
  source: HTMLDivElement
  initiallyExpanded: boolean
  from: "me" | "them"
  author: string
  onCancel: () => void
}) {
  const bubble = useRef<HTMLDivElement>(null)
  const [expanded, setExpanded] = useState(initiallyExpanded)
  useLayoutEffect(() => {
    if (!bubble.current || !source.isConnected) return
    const origin = source.getBoundingClientRect()
    if (origin.width) bubble.current.style.width = `${origin.width}px`
    const animation = animateReplyBubble(bubble.current, origin)
    return () => animation?.cancel()
  }, [source])

  return (
    <div className="absolute inset-0 z-20 flex min-h-0 flex-col justify-end overflow-hidden">
      <button
        type="button"
        tabIndex={-1}
        aria-label="Dismiss reply preview"
        onClick={onCancel}
        className="absolute inset-0 bg-background/45 backdrop-blur-sm"
      />
      <section
        aria-label="Reply preview"
        className={cn(
          "pointer-events-none relative flex max-h-full min-h-0 w-full flex-col gap-1 overflow-auto p-4",
          from === "me" ? "items-end" : "items-start"
        )}
      >
        <div className="pointer-events-auto flex items-center gap-2 rounded-md bg-popover px-2 py-0.5 text-xs text-muted-foreground">
          <span role="status">
            Replying to {from === "me" ? "your message" : author}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            aria-label="Cancel reply"
            onClick={onCancel}
          >
            <XIcon aria-hidden="true" />
          </Button>
        </div>
        <ChatMessage
          ref={bubble}
          from={from}
          data-slot="reply-preview-bubble"
          className="pointer-events-auto max-w-[min(90%,36rem)] break-words shadow-md"
        >
          <MessageBody
            message={message}
            quoted={quoted}
            expanded={expanded}
            onToggle={() => setExpanded((value) => !value)}
          />
        </ChatMessage>
      </section>
    </div>
  )
}

type MessageRowProps = {
  id: string
  message: ConversationMessage
  userId: string
  label: string
  members: ConversationMember[]
  receipts: MessageReceipt[]
  pinned: boolean
  quoted?: QuotedMessage
  canModerate: boolean
  canRetry: boolean
  onReact: (emoji: string) => void
  grouped?: boolean
  highlighted?: boolean
  lifted?: boolean
  onReply: (target: {
    source: HTMLDivElement
    trigger: HTMLElement
    expanded: boolean
  }) => void
  onPin: () => void
  onCopy: () => void
  onDelete: (trigger: HTMLButtonElement | null) => void
  onRetry: () => void
}

export function ConversationMessageRow({
  id,
  message,
  userId,
  label,
  members,
  receipts,
  pinned,
  quoted,
  canModerate,
  canRetry,
  onReact,
  onReply,
  grouped,
  highlighted,
  lifted,
  onPin,
  onCopy,
  onDelete,
  onRetry,
}: MessageRowProps) {
  const [expanded, setExpanded] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const own = message.senderId === userId
  const author =
    members.find(({ id: memberId }) => memberId === message.senderId)?.name ??
    message.senderId
  const status = deliveryLabel(message, receipts)
  const DeliveryIcon =
    status === "Sending…"
      ? ClockIcon
      : status === "Failed to send"
        ? CircleAlertIcon
        : status === "Sent"
          ? CheckIcon
          : CheckCheckIcon
  const messageReactions = message.reactions ?? []
  const selected = new Set(
    messageReactions
      .filter(({ memberIds }) => memberIds.includes(userId))
      .map(({ emoji }) => emoji)
  )
  const bubble = useRef<HTMLDivElement>(null)

  return (
    <article
      id={id}
      tabIndex={-1}
      aria-label={label}
      data-message-id={message.id}
      data-grouped={grouped || undefined}
      data-highlighted={highlighted || undefined}
      className={cn(
        "grid min-w-0 scroll-mt-11 justify-items-start gap-1 rounded-lg transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-ring",
        own && "justify-items-end",
        highlighted && "bg-accent ring-1 ring-primary/45"
      )}
    >
      <div
        className={cn(
          "flex items-center gap-1.5 px-1 text-xs text-muted-foreground",
          grouped && !pinned && "sr-only"
        )}
      >
        {!own && !grouped && <MemberAvatar name={author} />}
        <span className={cn(grouped && "sr-only")}>{author}</span>
        <time dateTime={message.sentAt}>
          {timeLabel.format(new Date(message.sentAt))}
        </time>
        {pinned && <PinIcon aria-label="Pinned" className="size-3" />}
      </div>
      <ChatMessage
        ref={bubble}
        from={own ? "me" : "them"}
        className={cn(
          "max-w-[min(90%,36rem)] break-words",
          grouped && (own ? "rounded-tr-md" : "rounded-tl-md"),
          lifted && "invisible"
        )}
      >
        <MessageBody
          message={message}
          quoted={quoted}
          expanded={expanded}
          onToggle={() => setExpanded((value) => !value)}
        />
      </ChatMessage>
      {!message.deleted && (
        <div className="flex max-w-full flex-wrap items-center gap-1">
          {messageReactions.map(({ emoji, memberIds }) => {
            const name =
              reactions.find((reaction) => reaction.emoji === emoji)?.name ??
              emoji
            const membersWhoReacted = memberIds.map(
              (memberId) =>
                members.find(({ id }) => id === memberId)?.name ?? memberId
            )
            return (
              <div
                key={emoji}
                className="inline-flex items-center overflow-hidden rounded-full border"
              >
                <Button
                  size="xs"
                  variant={selected.has(emoji) ? "secondary" : "ghost"}
                  className="rounded-none"
                  onClick={() => onReact(emoji)}
                  aria-label={`${name} reaction for ${label}`}
                  aria-pressed={selected.has(emoji)}
                >
                  <span aria-hidden="true">{emoji}</span>
                </Button>
                <Popover>
                  <PopoverTrigger
                    render={
                      <Button
                        size="xs"
                        variant="ghost"
                        className="rounded-none px-1.5 tabular-nums"
                        aria-label={`View ${name.toLowerCase()} reactions for ${label}`}
                      />
                    }
                  >
                    {memberIds.length}
                  </PopoverTrigger>
                  <PopoverContent
                    align="start"
                    side="top"
                    className="z-50 w-48"
                  >
                    <PopoverTitle>People who reacted</PopoverTitle>
                    <ul
                      aria-label={`${name} reactions`}
                      className="grid max-h-36 gap-2 overflow-y-auto"
                    >
                      {membersWhoReacted.map((name, index) => (
                        <li
                          key={memberIds[index]}
                          className="flex items-center gap-2"
                        >
                          <MemberAvatar name={name} />
                          {name}
                        </li>
                      ))}
                    </ul>
                  </PopoverContent>
                </Popover>
              </div>
            )
          })}
          <ReactionPicker label={label} selected={selected} onReact={onReact} />
          <Button
            size="icon-xs"
            variant="ghost"
            aria-label={`Reply to ${label}`}
            title="Reply"
            onClick={(event) => {
              if (bubble.current)
                onReply({
                  source: bubble.current,
                  trigger: event.currentTarget,
                  expanded,
                })
            }}
          >
            <ReplyIcon aria-hidden="true" />
          </Button>
          {own && (
            <MessageReceipts
              message={message}
              quoted={quoted}
              receipts={receipts}
              members={members}
              label={label}
              status={status}
            />
          )}
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  ref={trigger}
                  size="icon-xs"
                  variant="ghost"
                  aria-label={`More actions for ${label}`}
                  title="Message actions"
                />
              }
            >
              <MoreHorizontalIcon aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="z-50" align={own ? "end" : "start"}>
              <DropdownMenuItem disabled={!message.body} onClick={onCopy}>
                <CopyIcon aria-hidden="true" />
                Copy text
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onPin}>
                <PinIcon aria-hidden="true" />
                {pinned ? "Unpin message" : "Pin message"}
              </DropdownMenuItem>
              {(own || canModerate) && (
                <DropdownMenuItem
                  variant="destructive"
                  data-agent-confirm="Deletes this message for everyone in the conversation"
                  onClick={() => onDelete(trigger.current)}
                >
                  <Trash2Icon aria-hidden="true" />
                  Delete message
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
          {own && (
            <span className="flex items-center gap-1 px-1 text-xs text-muted-foreground">
              <DeliveryIcon
                aria-hidden="true"
                className={cn(
                  "size-3.5",
                  status === "Read" && "text-primary",
                  message.delivery === "failed" && "text-destructive"
                )}
              />
              {status}
            </span>
          )}
          {own && message.delivery === "failed" && (
            <Button
              variant="outline"
              size="xs"
              disabled={!canRetry}
              onClick={onRetry}
              aria-label={`Retry ${label}`}
            >
              Retry
            </Button>
          )}
        </div>
      )}
    </article>
  )
}
