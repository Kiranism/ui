/**
 * @title Compact single attachment
 * @description Pick one file, replace it in place, or remove it before submitting.
 * @tags upload, compact, form
 */
"use client"
import * as React from "react"
import { PaperclipIcon } from "lucide-react"
import {
  FileInput,
  FileInputList,
  FileInputTrigger,
} from "@/registry/components/file-input"

export default function FileInputCompact() {
  const [files, setFiles] = React.useState<File[]>([])
  return (
    <FileInput
      aria-label="Invoice attachment"
      name="invoice"
      value={files}
      onValueChange={setFiles}
      className="max-w-sm gap-2"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-medium">Invoice attachment</span>
        <FileInputTrigger>
          <PaperclipIcon aria-hidden />
          {files.length ? "Replace file" : "Attach file"}
        </FileInputTrigger>
      </div>
      <FileInputList aria-label="Selected invoice" />
    </FileInput>
  )
}
