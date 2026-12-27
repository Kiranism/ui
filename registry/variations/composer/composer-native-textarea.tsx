/**
 * @title Composer with a native textarea
 * @description Write plain text, attach files, and send from a stacked composer.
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
        attachment="paperclip"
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
