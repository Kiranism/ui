"use client"

import { useRef, useState, type ReactNode } from "react"
import { useShortcut } from "@ui-sdk/react/shortcuts"
import { createInputController } from "@ui-sdk/react/textarea"
import {
  createTokenInputController,
  type Token,
  type TokenInputController,
  type TokenInputValue,
} from "@ui-sdk/react/token-input"
import {
  createTriggerMenuController,
  type TriggerDefinition,
  type TriggerMenuController,
  type TriggerMenuSelectDetails,
  type TriggerMenuProps,
} from "@ui-sdk/react/trigger-menu"
import {
  AtSignIcon,
  ArrowUpIcon,
  PaperclipIcon,
  PlusIcon,
  SlashIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  FileInput,
  FileInputList,
  FileInputTrigger,
} from "@/registry/components/file-input"
import { TokenInput, TokenInputEditor } from "@/registry/components/token-input"
import {
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuStatus,
} from "@/registry/components/trigger-menu"
import { Textarea } from "@/registry/components/ui-sdk-textarea"

type ComposerDraft = {
  text: string
  content: TokenInputValue
  files: File[]
}

type ComposerProps = {
  onSend: (draft: ComposerDraft) => void
  label?: string
  placeholder?: string
  describedBy?: string
  submitShortcut?: "enter" | "mod+enter"
  native?: boolean
  disabled?: boolean
  layout?: "stacked" | "adaptive"
  appearance?: "default" | "rounded" | "compact"
  attachment?: "paperclip" | "plus"
  triggers?: TriggerDefinition[]
  triggerButtons?: boolean
  controller?: TriggerMenuController
  editorController?: TokenInputController
  suggestions?: ReactNode
  onSuggestionsOpenChange?: TriggerMenuProps["onOpenChange"]
  onSuggestionSelect?: (
    value: string,
    details: TriggerMenuSelectDetails
  ) => void
  renderToken?: (token: Token) => ReactNode
  className?: string
}

const fieldClass =
  "min-h-8 max-h-36 min-w-24 overflow-y-auto border-0 bg-transparent px-2.5 py-1 leading-6 shadow-none ring-0 focus-visible:ring-0 dark:bg-transparent"
const attachmentRules = {
  maxFiles: 3,
  maxSize: 5 * 1024 * 1024,
  multiple: true,
}
const FileIcon = { paperclip: PaperclipIcon, plus: PlusIcon }

function Composer({
  onSend,
  label = "Message",
  placeholder = "Write a message…",
  describedBy,
  submitShortcut = "enter",
  native = false,
  disabled = false,
  layout = "stacked",
  appearance = "default",
  attachment,
  triggers,
  triggerButtons = false,
  controller,
  editorController,
  suggestions,
  onSuggestionSelect,
  onSuggestionsOpenChange,
  renderToken,
  className,
}: ComposerProps) {
  const [localEditor] = useState(createTokenInputController)
  const [nativeEditor] = useState(createInputController)
  const editor = editorController ?? localEditor
  const [localMenu] = useState(createTriggerMenuController)
  const menu = controller ?? localMenu
  const [content, setContent] = useState<TokenInputValue>([])
  const [text, setText] = useState("")
  const [files, setFiles] = useState<File[]>([])
  const [attachmentError, setAttachmentError] = useState("")
  const textarea = useRef<HTMLTextAreaElement>(null)
  const draftText = native
    ? text
    : content
        .map((part) => (typeof part === "string" ? part : part.label))
        .join("")
  const canSend = Boolean(draftText.trim() || files.length)
  const AttachmentIcon = attachment ? FileIcon[attachment] : null

  function send() {
    if (disabled) return
    const value = native ? [text] : editor.getValue()
    const message = native ? text.trim() : editor.getLabel().trim()
    if (!message && files.length === 0) return
    onSend({ text: message, content: value, files })
    if (native) {
      setText("")
      nativeEditor.focus()
    } else {
      menu.close()
      editor.clear()
      editor.focus()
    }
    setFiles([])
    setAttachmentError("")
  }

  useShortcut(submitShortcut, send, {
    layer: textarea,
    allowInInput: true,
    when: () =>
      native && !disabled && document.activeElement === textarea.current,
    description: "Send message",
  })

  const multiline = draftText.includes("\n")
  const adaptive = layout === "adaptive" && !multiline
  const editorClass = cn(
    fieldClass,
    adaptive ? "w-max max-w-full grow" : "basis-full"
  )
  const actionClass = appearance !== "default" ? "rounded-full" : undefined

  return (
    <form
      className={cn(
        "flex w-full flex-wrap items-end gap-1 rounded-xl border border-input bg-background p-1.5 focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50",
        appearance === "rounded" && "rounded-3xl p-2",
        appearance === "compact" && "gap-0.5 rounded-3xl p-1",
        className
      )}
      aria-label={`${label} composer`}
      onSubmit={(event) => {
        event.preventDefault()
        send()
      }}
    >
      {native ? (
        <Textarea
          controller={nativeEditor}
          disabled={disabled}
          ref={textarea}
          aria-label={label}
          aria-describedby={describedBy}
          placeholder={placeholder}
          className={cn(editorClass, "resize-none")}
          rows={1}
          value={text}
          onChange={(event) => setText(event.currentTarget.value)}
        />
      ) : (
        <TokenInput
          disabled={disabled}
          controller={editor}
          onValueChange={setContent}
          onSubmit={send}
          submitShortcut={submitShortcut}
          renderToken={renderToken}
        >
          <TokenInputEditor
            aria-label={label}
            aria-describedby={describedBy}
            placeholder={placeholder}
            className={editorClass}
          />
          {triggers && !disabled && (
            <TriggerMenu
              triggers={triggers}
              controller={menu}
              onSelect={onSuggestionSelect}
              onOpenChange={onSuggestionsOpenChange}
              autoHighlight
            >
              <TriggerMenuStatus aria-label={`${label} suggestions`} />
              {suggestions ?? <TriggerMenuContent side="top" />}
            </TriggerMenu>
          )}
        </TokenInput>
      )}

      {AttachmentIcon && (
        <FileInput
          disabled={disabled}
          aria-label="Draft attachments"
          className={cn("w-auto gap-1", files.length > 0 && "basis-full")}
          value={files}
          onValueChange={(next) => {
            setFiles(next)
            setAttachmentError("")
          }}
          onReject={(rejections) => {
            setAttachmentError(
              `Could not add ${rejections.map(({ file }) => file.name).join(", ")}. Choose up to three files, each up to 5 MB.`
            )
          }}
          {...attachmentRules}
        >
          {files.length > 0 && (
            <FileInputList
              aria-label="Selected attachments"
              className="max-h-24"
            />
          )}
          <FileInputTrigger
            aria-label="Attach files"
            title="Attach files"
            type="button"
            render={
              <Button size="icon-sm" variant="ghost" className={actionClass} />
            }
          >
            <AttachmentIcon aria-hidden="true" />
          </FileInputTrigger>
        </FileInput>
      )}
      {triggerButtons && triggers && (
        <div className="flex items-center gap-1">
          <Button
            disabled={disabled}
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Mention a person"
            onClick={() => void menu.open({ trigger: "@" })}
          >
            <AtSignIcon aria-hidden="true" />
          </Button>
          <Button
            disabled={disabled}
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Insert a slash action"
            onClick={() => void menu.open({ trigger: "/" })}
          >
            <SlashIcon aria-hidden="true" />
          </Button>
        </div>
      )}
      <Button
        type="submit"
        size="icon-sm"
        aria-label="Send message"
        disabled={disabled || !canSend}
        className={cn("ms-auto shrink-0", actionClass)}
      >
        <ArrowUpIcon aria-hidden="true" />
      </Button>
      {attachmentError && (
        <p className="basis-full px-2 text-xs text-destructive" role="alert">
          {attachmentError}
        </p>
      )}
    </form>
  )
}

export { Composer, type ComposerDraft }
