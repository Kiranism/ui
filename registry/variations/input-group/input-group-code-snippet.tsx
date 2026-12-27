/**
 * @title Input group with a code snippet
 * @description Choose a snippet language, edit the code, and copy its current contents.
 * @tags form, controls
 */
"use client"

import { useState } from "react"
import { CheckIcon, CopyIcon } from "lucide-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
} from "@/registry/components/input-group-control"
import { Textarea } from "@/registry/components/ui-sdk-textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function Example() {
  const [code, setCode] = useState("")
  const [status, setStatus] = useState("")
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setStatus("copied")
    } catch {
      setStatus("failed")
    }
  }
  return (
    <div className="grid w-full max-w-sm gap-2">
      <InputGroup>
        <InputGroupAddon
          align="block-start"
          className="justify-between rounded-t-lg border-b bg-muted p-2"
        >
          <Select defaultValue="JavaScript">
            <SelectTrigger aria-label="Code language" size="sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {["JavaScript", "TypeScript", "Python", "Go", "Rust"].map(
                (language) => (
                  <SelectItem key={language} value={language}>
                    {language}
                  </SelectItem>
                )
              )}
            </SelectContent>
          </Select>
          <InputGroupButton
            aria-label="Copy snippet"
            size="icon-sm"
            disabled={!code}
            onClick={() => void copy()}
          >
            {status === "copied" ? (
              <CheckIcon aria-hidden="true" />
            ) : (
              <CopyIcon aria-hidden="true" />
            )}
          </InputGroupButton>
        </InputGroupAddon>
        <Textarea
          data-slot="input-group-control"
          aria-label="Code snippet"
          value={code}
          onChange={(event) => {
            setCode(event.currentTarget.value)
            setStatus("")
          }}
          rows={6}
          className="min-h-20 resize-none border-0 bg-transparent font-mono shadow-none ring-0 focus-visible:ring-0 dark:bg-transparent"
          placeholder="Paste your code here…"
        />
      </InputGroup>
      <output className="text-xs text-muted-foreground">
        {status === "copied"
          ? "Snippet copied."
          : status === "failed"
            ? "Clipboard unavailable."
            : ""}
      </output>
    </div>
  )
}
