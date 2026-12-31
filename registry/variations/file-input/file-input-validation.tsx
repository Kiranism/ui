/**
 * @title PDF upload with validation
 * @description Limit the number, size and type of documents and explain each rejected file.
 * @tags upload, validation, dropzone
 */
"use client"
import * as React from "react"
import {
  FileInput,
  FileInputDropzone,
  FileInputList,
  describeFileRejection,
  formatFileSize,
} from "@/registry/components/file-input"

const rules = {
  accept: "application/pdf",
  maxFiles: 3,
  maxSize: 2 * 1024 * 1024,
  minSize: 1,
}

export default function FileInputValidation() {
  const [errors, setErrors] = React.useState<string[]>([])
  return (
    <FileInput
      aria-label="Supporting documents"
      multiple
      {...rules}
      className="max-w-sm gap-3"
      onValueChange={() => setErrors([])}
      onReject={(items) =>
        setErrors(
          items.map(
            (item) =>
              item.file.name + " — " + describeFileRejection(item, rules)
          )
        )
      }
    >
      <FileInputDropzone
        title="Drop supporting documents here"
        description={
          "Up to " +
          rules.maxFiles +
          " PDFs, " +
          formatFileSize(rules.maxSize) +
          " each"
        }
      />
      <FileInputList aria-label="Accepted documents" />
      {errors.length > 0 && (
        <div
          role="alert"
          className="grid gap-1 text-sm wrap-anywhere text-destructive"
        >
          {errors.map((message, i) => (
            <p key={i}>{message}</p>
          ))}
        </div>
      )}
    </FileInput>
  )
}
