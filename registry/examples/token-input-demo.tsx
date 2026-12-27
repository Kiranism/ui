"use client"

import * as React from "react"

import {
  TagsInput,
  TokenInput,
  TokenInputEditor,
} from "@/registry/components/token-input"

export default function TokenInputDemo() {
  const [tags, setTags] = React.useState(["dashboard", "analytics"])

  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <span className="text-sm font-medium">Tags</span>
        <TagsInput aria-label="Tags" value={tags} onValueChange={setTags} />
        <p className="text-xs text-muted-foreground">
          {tags.length} tags: {tags.join(", ") || "none"}
        </p>
      </div>
      <div className="flex flex-col gap-1.5">
        <span className="text-sm font-medium">Prompt</span>
        <TokenInput
          defaultValue={[
            "Summarize ",
            { type: "file", value: "reports/q4.pdf", label: "q4.pdf" },
            " for ",
            { type: "mention", value: "olivia", label: "@olivia" },
          ]}
        >
          <TokenInputEditor aria-label="Prompt" placeholder="Ask anything..." />
        </TokenInput>
      </div>
    </div>
  )
}
