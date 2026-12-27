/**
 * @title Group with a copyable input
 * @description Copy the current URL without leaving the group.
 * @tags form, controls
 */
"use client"

import { useRef, useState } from "react"
import { CheckIcon, CopyIcon } from "lucide-react"
import { ButtonGroup, ButtonGroupSeparator } from "@/components/ui/button-group"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export default function Example() {
  const input = useRef<HTMLInputElement>(null)
  const [status, setStatus] = useState("")
  return (
    <div className="grid gap-2">
      <ButtonGroup aria-label="URL input">
        <Input
          ref={input}
          aria-label="URL"
          defaultValue="https://example.com"
          onChange={() => setStatus("")}
        />
        <ButtonGroupSeparator />
        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                aria-label="Copy URL"
                size="icon"
                variant="outline"
                onClick={async () => {
                  if (!input.current) return
                  try {
                    await navigator.clipboard.writeText(input.current.value)
                    setStatus("URL copied.")
                  } catch {
                    setStatus("Clipboard unavailable.")
                  }
                }}
              />
            }
          >
            {status === "URL copied." ? (
              <CheckIcon aria-hidden="true" />
            ) : (
              <CopyIcon aria-hidden="true" />
            )}
          </TooltipTrigger>
          <TooltipContent>Copy to clipboard</TooltipContent>
        </Tooltip>
      </ButtonGroup>
      <output className="text-xs text-muted-foreground">{status}</output>
    </div>
  )
}
