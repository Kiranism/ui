"use client"

import * as React from "react"

import {
  FileInput,
  FileInputDropzone,
  FileInputList,
  formatFileSize,
} from "@/registry/components/file-input"

function sampleFiles() {
  return [
    new File(["a".repeat(182_000)], "q4-report.pdf", {
      type: "application/pdf",
    }),
    new File(["b".repeat(48_000)], "team-roster.csv", { type: "text/csv" }),
    new File(["c".repeat(920_000)], "launch-banner.png", { type: "image/png" }),
  ]
}

export default function FileInputDemo() {
  const [files] = React.useState(sampleFiles)
  const [rejected, setRejected] = React.useState<string[]>([])
  const maxSize = 2 * 1024 * 1024

  return (
    <FileInput
      multiple
      maxFiles={5}
      maxSize={maxSize}
      defaultValue={files}
      onReject={(items) =>
        setRejected(
          items.map((item) => `${item.file.name}: ${item.reasons.join(", ")}`)
        )
      }
      className="max-w-md"
    >
      <FileInputDropzone
        description={`Up to 5 files, ${formatFileSize(maxSize)} each`}
      />
      <FileInputList />
      {rejected.length > 0 && (
        <p role="status" className="text-xs text-destructive">
          {rejected.join(" · ")}
        </p>
      )}
    </FileInput>
  )
}
