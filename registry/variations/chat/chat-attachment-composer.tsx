/**
 * @title Chat composer with attachments
 * @description Pick or remove attachments before sending a note, with a file count and size limit.
 * @tags support, upload
 */
"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Chat, ChatLog, ChatMessage } from "@/registry/components/chat"
import {
  describeFileRejection,
  FileInput,
  FileInputList,
  FileInputTrigger,
} from "@/registry/components/file-input"
import { Textarea } from "@/registry/components/ui-sdk-textarea"

const rules = { maxFiles: 3, maxSize: 5 * 1024 * 1024 }

type Draft = {
  id: number
  text: string
  attachments: File[]
}

export default function ChatAttachmentComposer() {
  const [text, setText] = React.useState("")
  const [files, setFiles] = React.useState<File[]>([])
  const [messages, setMessages] = React.useState<Draft[]>([])
  const [error, setError] = React.useState("")

  return (
    <Chat className="h-96 w-full max-w-md rounded-xl border">
      <ChatLog aria-label="Attachment conversation">
        <ChatMessage from="them">
          Can you share the invoice for this order?
        </ChatMessage>
        {messages.map((message) => (
          <ChatMessage key={message.id} from="me" className="break-words">
            {message.text && <p>{message.text}</p>}
            <ul aria-label="Attached files" className="text-xs empty:hidden">
              {message.attachments.map((file, index) => (
                <li key={`${index}-${file.name}`}>{file.name}</li>
              ))}
            </ul>
          </ChatMessage>
        ))}
      </ChatLog>
      <form
        className="space-y-2 border-t p-3"
        onSubmit={(event) => {
          event.preventDefault()
          if (!text.trim() && files.length === 0) return
          setMessages((current) => [
            ...current,
            { id: current.length, text: text.trim(), attachments: files },
          ])
          setText("")
          setFiles([])
          setError("")
        }}
      >
        <Textarea
          aria-label="Message with attachments"
          placeholder="Write a message"
          value={text}
          rows={1}
          className="max-h-24 min-h-9 resize-none"
          onChange={(event) => setText(event.currentTarget.value)}
        />
        <FileInput
          aria-label="Message attachments"
          value={files}
          onValueChange={(next) => {
            setFiles(next)
            setError("")
          }}
          onReject={(rejections) => {
            setError(
              rejections
                .map(
                  (entry) =>
                    `${entry.file.name}: ${describeFileRejection(entry, rules)}`
                )
                .join(". ")
            )
          }}
          multiple
          {...rules}
        >
          <FileInputList
            className="max-h-24"
            aria-label="Selected attachments"
          />
          <div className="flex items-center justify-between gap-2">
            <FileInputTrigger type="button">Attach files</FileInputTrigger>
            <Button
              type="submit"
              size="sm"
              disabled={!text.trim() && files.length === 0}
            >
              Send with attachments
            </Button>
          </div>
        </FileInput>
        {error && (
          <p className="text-xs text-destructive" role="alert">
            {error}
          </p>
        )}
      </form>
    </Chat>
  )
}
