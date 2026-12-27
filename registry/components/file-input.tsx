"use client"

import * as React from "react"
import * as FileInputPrimitive from "@ui-sdk/react/file-input"
import { FileIcon, UploadIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { cx } from "@/registry/lib/kiranism-utils"

const formatFileSize = FileInputPrimitive.formatFileSize

type FileRules = {
  accept?: string | readonly string[]
  maxSize?: number
  minSize?: number
  maxFiles?: number
}

const acceptLabels: Record<string, string> = {
  "image/*": "images",
  "video/*": "videos",
  "audio/*": "audio files",
  "text/*": "text files",
  "application/pdf": "PDF files",
}

function describeAccept(accept: FileRules["accept"]) {
  const entries = (
    typeof accept === "string" ? accept.split(",") : (accept ?? [])
  )
    .map((entry) => entry.trim())
    .filter(Boolean)
  const labels = [
    ...new Set(
      entries.map(
        (entry) =>
          acceptLabels[entry.toLowerCase()] ??
          (entry.startsWith(".")
            ? `${entry.slice(1).toUpperCase()} files`
            : entry)
      )
    ),
  ]
  if (labels.length < 2) return labels[0]
  return `${labels.slice(0, -1).join(", ")} and ${labels.at(-1)}`
}

/**
 * Says why a file was rejected, in words a person can act on. Pass the same
 * rules the file input got, e.g. `describeFileRejection(rejection, { accept,
 * maxSize, maxFiles })` → "File is larger than 2 MB". A reason your
 * `validate` returned is passed through as is.
 */
function describeFileRejection(
  rejection: FileInputPrimitive.FileRejection,
  rules: FileRules = {}
) {
  return rejection.reasons
    .map((reason) => {
      switch (reason) {
        case "file-type": {
          const accepted = describeAccept(rules.accept)
          return accepted
            ? `Only ${accepted} are accepted`
            : "This file type isn't accepted"
        }
        case "file-too-large":
          return rules.maxSize === undefined
            ? "File is too large"
            : `File is larger than ${formatFileSize(rules.maxSize)}`
        case "file-too-small":
          return rules.minSize === undefined
            ? "File is too small"
            : `File is smaller than ${formatFileSize(rules.minSize)}`
        case "too-many-files":
          return rules.maxFiles === undefined
            ? "Too many files"
            : `You can upload up to ${rules.maxFiles} ${rules.maxFiles === 1 ? "file" : "files"}`
        default:
          return reason
      }
    })
    .join(". ")
}

/**
 * Pick, drop or paste files. The value is a `File[]`. Checks (`accept`,
 * `maxFiles`, `maxSize`, `validate`) reject files before they join it, and
 * `onReject` says why (`describeFileRejection` turns that into a message).
 */
function FileInput({
  className,
  ...props
}: React.ComponentProps<typeof FileInputPrimitive.FileInput>) {
  return (
    <FileInputPrimitive.FileInput
      className={cx(
        "flex w-full flex-col gap-4 data-disabled:opacity-60",
        className
      )}
      {...props}
    />
  )
}

/**
 * The drop area. Without children it shows an icon, `title`, `description`
 * and a browse button that also makes the whole area clickable.
 */
function FileInputDropzone({
  className,
  children,
  title = "Drag and drop files here, or click to browse",
  description,
  ...props
}: React.ComponentProps<typeof FileInputPrimitive.FileInputDropzone> & {
  title?: React.ReactNode
  description?: React.ReactNode
}) {
  return (
    <FileInputPrimitive.FileInputDropzone
      className={cx(
        "group/dropzone relative grid min-h-44 w-full place-items-center rounded-lg border-2 border-dashed border-muted-foreground/25 px-5 py-6 text-center transition-colors hover:bg-muted/25 data-drag-reject:border-destructive/60 data-drag-reject:bg-destructive/5 data-dragging:border-muted-foreground/50 data-dragging:bg-muted/40 data-disabled:pointer-events-none data-disabled:opacity-60",
        className
      )}
      {...props}
    >
      {(state) =>
        children !== undefined ? (
          typeof children === "function" ? (
            children(state)
          ) : (
            children
          )
        ) : (
          <div className="flex flex-col items-center gap-4">
            <div className="rounded-full border border-dashed p-3">
              <UploadIcon
                aria-hidden
                className="size-7 text-muted-foreground"
              />
            </div>
            <div className="flex flex-col gap-1">
              <p className="font-medium text-muted-foreground">
                {state.dragReject
                  ? "These files can't be added"
                  : state.dragging
                    ? "Drop the files here"
                    : title}
              </p>
              {description && (
                <p className="text-sm text-muted-foreground/70">
                  {description}
                </p>
              )}
            </div>
            <FileInputTrigger className="after:absolute after:inset-0 after:rounded-lg">
              Browse files
            </FileInputTrigger>
          </div>
        )
      }
    </FileInputPrimitive.FileInputDropzone>
  )
}

/** Opens the system file picker. */
function FileInputTrigger({
  className,
  ...props
}: React.ComponentProps<typeof FileInputPrimitive.FileInputTrigger>) {
  return (
    <FileInputPrimitive.FileInputTrigger
      className={cx(
        buttonVariants({ variant: "outline", size: "sm" }),
        className
      )}
      {...props}
    />
  )
}

/**
 * The chosen files. Renders its item once per file; without children each
 * file shows a preview, its name and size, and a remove button.
 */
function FileInputList({
  className,
  children,
  "aria-label": ariaLabel = "Files",
  ...props
}: React.ComponentProps<typeof FileInputPrimitive.FileInputList>) {
  return (
    <FileInputPrimitive.FileInputList
      aria-label={ariaLabel}
      className={cx(
        "flex max-h-64 flex-col gap-2 overflow-y-auto outline-none empty:hidden",
        className
      )}
      {...props}
    >
      {children ?? <FileInputItem />}
    </FileInputPrimitive.FileInputList>
  )
}

function FileInputItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof FileInputPrimitive.FileInputItem>) {
  return (
    <FileInputPrimitive.FileInputItem
      className={cx(
        "flex items-center gap-3 rounded-lg border bg-card p-2 pe-1 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className
      )}
      {...props}
    >
      {(state) =>
        children !== undefined ? (
          typeof children === "function" ? (
            children(state)
          ) : (
            children
          )
        ) : (
          <>
            <FilePreview file={state.file} />
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="truncate font-medium text-foreground/80">
                {state.file.name}
              </span>
              <span className="text-xs text-muted-foreground">
                {formatFileSize(state.file.size)}
              </span>
            </div>
            <FileInputItemRemove />
          </>
        )
      }
    </FileInputPrimitive.FileInputItem>
  )
}

function FileInputItemRemove({
  className,
  children,
  ...props
}: React.ComponentProps<typeof FileInputPrimitive.FileInputItemRemove>) {
  return (
    <FileInputPrimitive.FileInputItemRemove
      className={cx(
        cn(
          buttonVariants({ variant: "ghost", size: "icon-sm" }),
          "shrink-0 rounded-full text-muted-foreground"
        ),
        className
      )}
      {...props}
    >
      {children ?? <XIcon aria-hidden />}
    </FileInputPrimitive.FileInputItemRemove>
  )
}

/** A thumbnail for images, a file icon for anything else. */
function FilePreview({ file, className }: { file: File; className?: string }) {
  return (
    <div
      data-slot="file-preview"
      className={cn(
        "flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-md bg-muted text-muted-foreground",
        className
      )}
    >
      {file.type.startsWith("image/") ? (
        <ImageThumbnail file={file} />
      ) : (
        <FileIcon aria-hidden className="size-5" />
      )}
    </div>
  )
}

/** Shows an image file through an object URL it revokes when done. */
function ImageThumbnail({ file }: { file: File }) {
  const imageRef = React.useRef<HTMLImageElement>(null)

  React.useEffect(() => {
    const image = imageRef.current
    if (!image) return
    const url = URL.createObjectURL(file)
    image.src = url
    return () => URL.revokeObjectURL(url)
  }, [file])

  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={imageRef} alt="" className="size-full object-cover" />
}

export {
  describeFileRejection,
  FileInput,
  FileInputDropzone,
  FileInputItem,
  FileInputItemRemove,
  FileInputList,
  FileInputTrigger,
  FilePreview,
  formatFileSize,
}
