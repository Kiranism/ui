/**
 * @title Bulk entry with duplicate detection
 * @description Paste one identifier per line and preview the unique rows before importing.
 * @tags bulk, paste, validation
 */
"use client"
import * as React from "react"
import { Textarea } from "@/registry/components/ui-sdk-textarea"

export default function TextareaBulkEntry() {
  const id = React.useId()
  const [text, setText] = React.useState("SKU-102\nSKU-208\nSKU-102")
  const rows = text
    .split("\n")
    .map((row) => row.trim())
    .filter(Boolean)
  const unique = Array.from(new Set(rows))
  return (
    <div className="grid w-full max-w-sm gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        Product IDs
      </label>
      <Textarea
        id={id}
        aria-label="Product IDs"
        autoResize
        value={text}
        onValueChange={setText}
        placeholder="One ID per line"
        className="max-h-48 font-mono"
      />
      <span role="status" className="text-xs text-muted-foreground">
        Unique IDs · {unique.length} &nbsp; Duplicates skipped ·{" "}
        {rows.length - unique.length}
      </span>
      {unique.length > 0 && (
        <ul aria-label="Import preview" className="flex flex-wrap gap-1.5">
          {unique.map((row) => (
            <li
              key={row}
              className="max-w-full rounded bg-muted px-2 py-1 font-mono text-xs wrap-anywhere"
            >
              {row}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
