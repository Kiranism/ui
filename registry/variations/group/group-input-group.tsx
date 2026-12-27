/**
 * @title Group with a nested input group
 * @description Place attachment and voice controls around a message field.
 * @tags form, controls
 */
"use client"

import { useState } from "react"
import { PaperclipIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/components/input-group-control"
import {
  FileInput,
  FileInputList,
  FileInputTrigger,
} from "@/registry/components/file-input"
import { VoiceInputButton } from "@/registry/components/voice-input-button"

export default function Example() {
  const [message, setMessage] = useState("")
  const [files, setFiles] = useState<File[]>([])
  return (
    <FileInput
      aria-label="Message attachments"
      multiple
      maxFiles={3}
      value={files}
      onValueChange={setFiles}
      className="w-full max-w-sm gap-2"
    >
      <ButtonGroup
        aria-label="Message composer"
        className="w-full [&_[data-slot=input-group]]:rounded-full"
      >
        <ButtonGroup aria-label="Attachments">
          <FileInputTrigger
            render={
              <Button
                aria-label="Attach file"
                size="icon"
                variant="outline"
                className="rounded-full"
              />
            }
          >
            <PaperclipIcon aria-hidden="true" />
          </FileInputTrigger>
        </ButtonGroup>
        <ButtonGroup aria-label="Message input" className="min-w-0 flex-1">
          <InputGroup>
            <InputGroupInput
              placeholder="Send a message"
              aria-label="Message"
              value={message}
              onChange={(event) => setMessage(event.currentTarget.value)}
            />
            <InputGroupAddon align="inline-end">
              <VoiceInputButton
                label="Voice mode"
                onText={(text) =>
                  setMessage((current) =>
                    [current, text].filter(Boolean).join(" ")
                  )
                }
              />
            </InputGroupAddon>
          </InputGroup>
        </ButtonGroup>
      </ButtonGroup>
      {files.length > 0 && (
        <FileInputList aria-label="Selected files" className="max-h-24" />
      )}
    </FileInput>
  )
}
