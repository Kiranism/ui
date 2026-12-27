/**
 * @title Input group with a copy button
 * @description Copy the current URL and show feedback.
 * @tags form, controls
 */
"use client"

import { useState } from "react"
import { CheckIcon, CopyIcon } from "lucide-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupButton,
} from "@/registry/components/input-group-control"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export default function Example() {
  const [value, setValue] = useState("https://example.com")
  const [status, setStatus] = useState("")
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setStatus("copied")
    } catch {
      setStatus("failed")
    }
  }
  return (
    <div className="grid w-full max-w-sm gap-2">
      <InputGroup>
        <InputGroupInput
          aria-label="URL"
          value={value}
          onChange={(event) => {
            setValue(event.currentTarget.value)
            setStatus("")
          }}
        />
        <InputGroupAddon align="inline-end">
          <Tooltip>
            <TooltipTrigger
              render={
                <InputGroupButton
                  aria-label="Copy URL"
                  size="icon-xs"
                  onClick={() => void copy()}
                />
              }
            >
              {status === "copied" ? (
                <CheckIcon aria-hidden="true" />
              ) : (
                <CopyIcon aria-hidden="true" />
              )}
            </TooltipTrigger>
            <TooltipContent>Copy to clipboard</TooltipContent>
          </Tooltip>
        </InputGroupAddon>
      </InputGroup>
      <output className="text-xs text-muted-foreground">
        {status === "copied"
          ? "URL copied."
          : status === "failed"
            ? "Clipboard unavailable."
            : ""}
      </output>
    </div>
  )
}
