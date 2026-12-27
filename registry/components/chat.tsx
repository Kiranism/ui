"use client"

import * as React from "react"
import {
  createInputHistory,
  createStickToBottom,
  keepFocus,
  type StickToBottom,
} from "@ui-sdk/core"
import { useShortcut, useShortcutHint } from "@ui-sdk/react/shortcuts"
import { ArrowDownIcon, ArrowUpIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/registry/components/ui-sdk-textarea"

/**
 * A chat panel on UI SDK behaviours. `ChatLog` follows new messages with
 * `createStickToBottom` (an answer that grows a word at a time stays in view;
 * scrolling up lets go and holds still), `ChatJump` appears when something
 * arrived out of sight, and `ChatComposer` brings back earlier messages with
 * `createInputHistory` (ArrowUp / ArrowDown at the field's edge) and sends on
 * Enter through the shortcut registry, so Shift+Enter adds a line and an
 * input method's Enter never sends.
 */

type ChatContextValue = {
  stick: StickToBottom
}

const ChatContext = React.createContext<ChatContextValue | null>(null)

function useChat(part: string) {
  const context = React.useContext(ChatContext)
  if (!context) throw new Error(`\`${part}\` must be used within \`Chat\``)
  return context
}

function useStickState(stick: StickToBottom) {
  return React.useSyncExternalStore(stick.subscribe, stick.get, stick.get)
}

function nearLatest(log: HTMLElement) {
  return log.scrollHeight - log.clientHeight - log.scrollTop <= 24
}

function Chat({
  className,
  scrollController,
  ...props
}: React.ComponentProps<"div"> & { scrollController?: StickToBottom }) {
  const [localStick] = React.useState(createStickToBottom)
  const stick = scrollController ?? localStick
  const context = React.useMemo(() => ({ stick }), [stick])
  return (
    <ChatContext.Provider value={context}>
      <div
        data-slot="chat"
        className={cn("relative flex min-h-0 flex-col", className)}
        {...props}
      />
    </ChatContext.Provider>
  )
}

type ChatLogProps = React.ComponentProps<"div"> & {
  /** While an answer streams, so screen readers wait for all of it. */
  busy?: boolean
  initialAnchorId?: string
  latestMessageId?: string
  onReachLatest?: () => void
  paused?: boolean
}

/** The scrolling conversation. Name it, like `aria-label="Conversation"`. */
function ChatLog({
  busy,
  className,
  children,
  initialAnchorId,
  latestMessageId,
  onReachLatest,
  paused,
  ...props
}: ChatLogProps) {
  const { stick } = useChat("ChatLog")
  const [element, target] = React.useState<HTMLDivElement | null>(null)
  const wasPaused = React.useRef(false)
  const setupPosition = React.useEffectEvent((log: HTMLDivElement) => {
    const anchor =
      initialAnchorId && log.ownerDocument.getElementById(initialAnchorId)
    if (anchor && log.contains(anchor) && log.scrollHeight > log.clientHeight) {
      const offset =
        anchor.getBoundingClientRect().top - log.getBoundingClientRect().top
      const margin =
        Number.parseFloat(getComputedStyle(anchor).scrollMarginTop) || 0
      stick.release()
      log.scrollTop = Math.max(0, log.scrollTop + offset - margin)
      if (nearLatest(log)) stick.scrollToBottom()
    } else {
      stick.scrollToBottom()
    }
  })
  const reportLatest = React.useEffectEvent((log: HTMLDivElement) => {
    if (
      !paused &&
      log.clientHeight > 0 &&
      stick.get().following &&
      stick.get().atBottom &&
      nearLatest(log)
    ) {
      onReachLatest?.()
    }
  })
  React.useLayoutEffect(() => {
    if (!element) return
    setupPosition(element)
    return stick.connect(element)
  }, [element, stick])

  React.useEffect(() => {
    if (paused) stick.release()
    else if (wasPaused.current && stick.get().atBottom) stick.scrollToBottom()
    wasPaused.current = Boolean(paused)
  }, [paused, stick])

  const reportsLatest = Boolean(onReachLatest)
  React.useEffect(() => {
    if (!element || !reportsLatest || paused) return
    const log = element
    let frame = 0
    function check() {
      cancelAnimationFrame(frame)
      // Let the SDK's resize observer settle the scroll position before reporting it.
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => reportLatest(log))
      })
    }
    const unsubscribe = stick.subscribe(check)
    check()
    return () => {
      unsubscribe()
      cancelAnimationFrame(frame)
    }
  }, [element, latestMessageId, paused, reportsLatest, stick])

  return (
    <div
      ref={target}
      role="log"
      tabIndex={0}
      aria-busy={busy || undefined}
      aria-hidden={paused || undefined}
      inert={paused || undefined}
      data-slot="chat-log"
      className={cn(
        "flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain p-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

type ChatMessageProps = React.ComponentProps<"div"> & {
  from: "me" | "them"
}

function ChatMessage({ from, className, ...props }: ChatMessageProps) {
  return (
    <div
      data-slot="chat-message"
      data-from={from}
      className={cn(
        "max-w-[85%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed whitespace-pre-wrap",
        "data-[from=me]:self-end data-[from=me]:rounded-br-md data-[from=me]:bg-primary data-[from=me]:text-primary-foreground",
        "data-[from=them]:self-start data-[from=them]:rounded-bl-md data-[from=them]:bg-muted",
        className
      )}
      {...props}
    />
  )
}

/** Jumps back to the newest message. Shows only while scrolled up. */
function ChatJump({
  className,
  children,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { stick } = useChat("ChatJump")
  const { following, atBottom, unseen } = useStickState(stick)
  if (following || atBottom) return null
  return (
    <Button
      variant="secondary"
      size="sm"
      data-unseen={unseen || undefined}
      onClick={(event) => {
        stick.scrollToBottom({ behavior: "smooth" })
        // The button goes away; keep keyboard users on the log.
        const chat = event.currentTarget.closest("[data-slot=chat]")
        keepFocus(
          () =>
            chat?.querySelector<HTMLElement>("[data-slot=chat-log]") ??
            undefined
        )
      }}
      className={cn(
        "absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 rounded-full shadow-md data-unseen:bg-primary data-unseen:text-primary-foreground",
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          <ArrowDownIcon />
          {unseen ? "New messages" : "Latest"}
        </>
      )}
    </Button>
  )
}

type ChatComposerProps = Omit<
  React.ComponentProps<"form">,
  "onSubmit" | "children"
> & {
  /** What the person sent before, oldest first, for ArrowUp to bring back. */
  history?: readonly string[]
  onSend: (text: string) => void
  placeholder?: string
  disabled?: boolean
}

function ChatComposer({
  history,
  onSend,
  placeholder = "Message",
  disabled,
  className,
  ...props
}: ChatComposerProps) {
  const { stick } = useChat("ChatComposer")
  const [value, setValue] = React.useState("")
  const field = React.useRef<HTMLTextAreaElement>(null)
  const latest = React.useRef({ value, history })
  React.useEffect(() => {
    latest.current = { value, history }
  })

  // Made on the first key press, so it reads the latest value and history.
  const inputHistory = React.useRef<ReturnType<
    typeof createInputHistory<string>
  > | null>(null)
  const historyKeydown = (event: KeyboardEvent) => {
    inputHistory.current ??= createInputHistory<string>({
      entries: () => latest.current.history,
      read: () => latest.current.value,
      write: (next) => {
        latest.current.value = next
        setValue(next)
      },
    })
    inputHistory.current.keydown(event)
  }

  const send = () => {
    const text = value.trim()
    if (!text || disabled) return
    onSend(text)
    setValue("")
    // Your own message is always in view.
    stick.scrollToBottom()
  }

  useShortcut("enter", send, {
    layer: field,
    allowInInput: true,
    when: () => document.activeElement === field.current,
    description: "Send message",
  })
  const sendHint = useShortcutHint("enter")

  return (
    <form
      data-slot="chat-composer"
      className={cn("relative flex items-end gap-2 border-t p-3", className)}
      onSubmit={(event) => {
        event.preventDefault()
        send()
      }}
      {...props}
    >
      <ChatJump />
      <Textarea
        ref={field}
        aria-label={placeholder}
        aria-keyshortcuts={`${sendHint.ariaKeyshortcuts} ArrowUp`}
        placeholder={placeholder}
        value={value}
        rows={1}
        onChange={(event) => setValue(event.target.value)}
        // eslint-disable-next-line no-restricted-syntax -- feeds UI SDK createInputHistory
        onKeyDown={(event) => historyKeydown(event.nativeEvent)}
        className="max-h-40 min-h-9 resize-none"
      />
      <Button
        type="submit"
        size="icon"
        aria-label="Send"
        disabled={disabled || !value.trim()}
      >
        <ArrowUpIcon />
      </Button>
    </form>
  )
}

export { Chat, ChatComposer, ChatJump, ChatLog, ChatMessage }
