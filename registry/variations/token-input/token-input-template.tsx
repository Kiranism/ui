/**
 * @title Message template with variables
 * @description Edit a message with inline variables and see the personalized text update as you type.
 * @tags template, variables, preview
 */
"use client"
import * as React from "react"
import type { TokenInputValue } from "@ui-sdk/react/token-input"
import {
  TokenInput,
  TokenInputEditor,
  TokenInputToken,
} from "@/registry/components/token-input"

const sample: Record<string, string> = { firstName: "Mina", workspace: "Atlas" }
const initial: TokenInputValue = [
  "Hi ",
  { type: "variable", value: "firstName", label: "First name" },
  ", welcome to ",
  { type: "variable", value: "workspace", label: "Workspace" },
  "!",
]
export default function TokenInputTemplate() {
  const [message, setMessage] = React.useState(initial)
  return (
    <div className="grid w-full max-w-sm gap-2 text-sm">
      <span className="font-medium">Welcome message</span>
      <TokenInput
        value={message}
        onValueChange={setMessage}
        renderToken={(token) => (
          <TokenInputToken className="bg-primary/10 text-primary">
            {token.label}
          </TokenInputToken>
        )}
      >
        <TokenInputEditor className="min-h-20" aria-label="Welcome message" />
      </TokenInput>
      <div className="grid gap-1 rounded-lg bg-muted p-3">
        <span className="text-xs text-muted-foreground">Recipient preview</span>
        <p className="wrap-anywhere whitespace-pre-wrap">
          {message
            .map((part) =>
              typeof part === "string"
                ? part
                : (sample[part.value] ?? part.label)
            )
            .join("")}
        </p>
      </div>
    </div>
  )
}
