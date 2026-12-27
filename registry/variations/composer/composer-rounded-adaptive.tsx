/**
 * @title Rounded adaptive composer
 * @description Pair an expanding draft with circular attachment and send buttons.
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
        layout="adaptive"
        appearance="rounded"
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
