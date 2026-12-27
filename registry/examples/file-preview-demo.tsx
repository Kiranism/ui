"use client"

import * as React from "react"

import {
  FilePreview,
  type UploadedFile,
} from "@/registry/components/file-preview"

const initial: UploadedFile[] = [
  {
    id: "1",
    name: "Q3 report.pdf",
    type: "application/pdf",
    description: "1.2 MB",
  },
  {
    id: "2",
    name: "budget.xlsx",
    type: "application/vnd.ms-excel",
    description: "84 KB",
  },
  { id: "3", name: "assets.zip", type: "application/zip", isUploading: true },
]

export default function FilePreviewDemo() {
  const [files, setFiles] = React.useState(initial)

  return (
    <FilePreview
      className="w-full max-w-md"
      files={files}
      onRemove={(id) =>
        setFiles((list) => list.filter((file) => file.id !== id))
      }
    />
  )
}
