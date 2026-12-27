/**
 * @title Input group with textarea actions
 * @description Place an action menu, usage indicator, and send button below a draft.
 * @tags form, controls
 */
"use client"

import { useState } from "react"
import { createFileInputController } from "@ui-sdk/react/file-input"
import { ArrowUpIcon, PlusIcon } from "lucide-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
} from "@/registry/components/input-group-control"
import { FileInput, FileInputList } from "@/registry/components/file-input"
import { Textarea } from "@/registry/components/ui-sdk-textarea"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"

export default function Example() {
  const [mode, setMode] = useState("")
  const [draft, setDraft] = useState("")
  const [sent, setSent] = useState("")
  const [attachments] = useState(createFileInputController)
  const [files, setFiles] = useState<File[]>([])
  return (
    <form
      className="grid w-full max-w-sm gap-2"
      onSubmit={(event) => {
        event.preventDefault()
        if (!draft.trim() && !files.length) return
        setSent(
          [mode, draft.trim(), ...files.map(({ name }) => name)]
            .filter(Boolean)
            .join(" · ")
        )
        setDraft("")
        setFiles([])
      }}
    >
      <InputGroup>
        <Textarea
          data-slot="input-group-control"
          aria-label="Message"
          value={draft}
          onChange={(event) => setDraft(event.currentTarget.value)}
          placeholder="Ask, search, or chat…"
          maxLength={500}
          className="min-h-20 resize-none border-0 bg-transparent shadow-none ring-0 focus-visible:ring-0 dark:bg-transparent"
        />
        <InputGroupAddon align="block-end">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <InputGroupButton
                  aria-label="Draft options"
                  size="icon-sm"
                  className="rounded-full"
                />
              }
            >
              <PlusIcon aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem onClick={() => attachments.open()}>
                Add photos and files
              </DropdownMenuItem>
              {["Create image", "Thinking", "Deep research"].map((choice) => (
                <DropdownMenuItem key={choice} onClick={() => setMode(choice)}>
                  {choice}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <InputGroupText className="ms-auto">
            {mode && `${mode} · `}
            {Math.round(draft.length / 5)}% used
          </InputGroupText>
          <InputGroupButton
            type="submit"
            aria-label="Send message"
            size="icon-sm"
            variant="default"
            className="rounded-full"
            disabled={!draft.trim() && !files.length}
          >
            <ArrowUpIcon aria-hidden="true" />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <FileInput
        controller={attachments}
        aria-label="Draft attachments"
        multiple
        maxFiles={3}
        value={files}
        onValueChange={setFiles}
      >
        {files.length > 0 && (
          <FileInputList aria-label="Selected files" className="max-h-24" />
        )}
      </FileInput>
      <output className="text-xs text-muted-foreground">
        {sent && `Sent: ${sent}`}
      </output>
    </form>
  )
}
