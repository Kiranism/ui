/**
 * @title Input group with message attachments
 * @description Pick files and compose a message with actions below the draft.
 * @tags form, controls
 */
"use client"

import { useState } from "react"
import { ImageIcon, PaperclipIcon } from "lucide-react"
import { InputGroup, InputGroupAddon } from "@/registry/components/input-group-control"
import { Textarea } from "@/registry/components/ui-sdk-textarea"
import {
  FileInput,
  FileInputList,
  FileInputTrigger,
} from "@/registry/components/file-input"
import { Button } from "@/components/ui/button"

export default function Example() {
  const [files, setFiles] = useState<File[]>([])
  const [images, setImages] = useState<File[]>([])
  return (
    <div className="grid w-full max-w-sm gap-2">
      <InputGroup>
        <Textarea
          data-slot="input-group-control"
          aria-label="Message"
          placeholder="Compose your message…"
          rows={4}
          className="min-h-20 resize-none border-0 bg-transparent shadow-none ring-0 focus-visible:ring-0 dark:bg-transparent"
        />
        <InputGroupAddon align="block-end" className="items-start border-t">
          <FileInput
            aria-label="Files"
            value={files}
            onValueChange={setFiles}
            multiple
            maxFiles={3}
            className="w-auto flex-1 gap-1"
          >
            <FileInputTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-xs"
                  aria-label="Attach files"
                />
              }
            >
              <PaperclipIcon aria-hidden="true" />
            </FileInputTrigger>
            {files.length > 0 && (
              <FileInputList aria-label="Selected files" className="max-h-24" />
            )}
          </FileInput>
          <FileInput
            aria-label="Images"
            accept="image/*"
            value={images}
            onValueChange={setImages}
            multiple
            maxFiles={3}
            className="w-auto flex-1 gap-1"
          >
            <FileInputTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-xs"
                  aria-label="Insert images"
                />
              }
            >
              <ImageIcon aria-hidden="true" />
            </FileInputTrigger>
            {images.length > 0 && (
              <FileInputList
                aria-label="Selected images"
                className="max-h-24"
              />
            )}
          </FileInput>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}
