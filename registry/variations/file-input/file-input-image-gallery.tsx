/**
 * @title Image gallery with previews
 * @description Drop or paste images, inspect thumbnails and remove individual files before upload.
 * @tags upload, images, clipboard
 */
"use client"
import * as React from "react"
import {
  FileInput,
  FileInputDropzone,
  FileInputItem,
  FileInputItemRemove,
  FileInputList,
  FilePreview,
  describeFileRejection,
} from "@/registry/components/file-input"

const rules = { accept: "image/*", maxFiles: 6 }
export default function FileInputImageGallery() {
  const [files, setFiles] = React.useState<File[]>([])
  const [error, setError] = React.useState("")
  return (
    <FileInput
      aria-label="Product images"
      multiple
      {...rules}
      value={files}
      className="max-w-md gap-3"
      onValueChange={(next) => {
        setFiles(next)
        setError("")
      }}
      onReject={(items) =>
        setError(
          items
            .map(
              (item) =>
                item.file.name + " — " + describeFileRejection(item, rules)
            )
            .join(" · ")
        )
      }
    >
      <div className="flex justify-between gap-2 text-sm font-medium">
        Product images
        <span role="status" className="text-muted-foreground tabular-nums">
          {files.length} / {rules.maxFiles}
        </span>
      </div>
      <FileInputDropzone
        title="Drop or paste images"
        description="The first image is the cover."
        className="min-h-36"
      />
      {error && (
        <p role="alert" className="text-sm wrap-anywhere text-destructive">
          {error}
        </p>
      )}
      <FileInputList aria-label="Image previews" className="grid grid-cols-3">
        <FileInputItem className="relative flex-col items-stretch gap-1 p-1">
          {({ file, index }) => (
            <>
              <FilePreview
                file={file}
                className="aspect-square size-auto outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
              />
              <span className="truncate px-1 text-xs">
                {index === 0 ? "Cover · " : ""}
                {file.name}
              </span>
              <FileInputItemRemove
                aria-label={"Remove " + file.name}
                className="absolute end-1.5 top-1.5 bg-background text-foreground"
              />
            </>
          )}
        </FileInputItem>
      </FileInputList>
    </FileInput>
  )
}
