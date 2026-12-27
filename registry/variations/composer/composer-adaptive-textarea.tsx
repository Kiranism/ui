/**
 * @title Adaptive composer with a native textarea
 * @description Use a native textarea that expands and moves the actions below a longer draft.
 * @tags chat, composer, input
 */
"use client"

import { useState } from "react"
import { Composer } from "@/registry/components/composer"

export default function Example() {
  const [sent, setSent] = useState("")
  return (
    <div className="grid w-full max-w-xl gap-2">
      <Composer
        native
        label="Plain message"
        layout="adaptive"
        attachment="plus"
        onSend={({ text, files }) => {
          const names = files.map((file) => file.name)
          setSent([text, ...names].filter(Boolean).join(" · "))
        }}
      />
      <output className="text-sm text-muted-foreground">
        {sent && `Sent: ${sent}`}
      </output>
    </div>
  )
}
