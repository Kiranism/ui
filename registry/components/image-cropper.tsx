"use client"

import * as React from "react"
import * as ImageCropperPrimitive from "@ui-sdk/react/image-cropper"
import {
  RotateCwIcon,
  TrianglesCenterlineDashedHorizontalIcon,
  TrianglesCenterlineDashedVerticalIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { cx } from "@/registry/lib/kiranism-utils"

/**
 * Choose the part of a photo to keep. The crop is a box in the image's own
 * pixels; pass it to `cropImage` from `@ui-sdk/react/image` to make the file.
 * `mode="frame"` with `shape="circle"` makes an avatar editor.
 */
function ImageCropper({
  className,
  ...props
}: React.ComponentProps<typeof ImageCropperPrimitive.ImageCropper>) {
  return (
    <ImageCropperPrimitive.ImageCropper
      className={cx("flex w-full flex-col gap-3", className)}
      {...props}
    />
  )
}

/**
 * The area the image shows in. In box mode it takes the image's shape; in
 * frame mode it's square unless you size it.
 */
function ImageCropperViewport({
  className,
  ...props
}: React.ComponentProps<typeof ImageCropperPrimitive.ImageCropperViewport>) {
  return (
    <ImageCropperPrimitive.ImageCropperViewport
      className={cx(
        "relative aspect-(--image-cropper-aspect-ratio,4/3) w-full touch-none overflow-hidden rounded-lg bg-muted select-none data-[mode=frame]:aspect-square data-[mode=frame]:cursor-grab data-[mode=frame]:data-dragging:cursor-grabbing data-loading:motion-safe:animate-pulse",
        className
      )}
      {...props}
    />
  )
}

function ImageCropperImage({
  className,
  ...props
}: React.ComponentProps<typeof ImageCropperPrimitive.ImageCropperImage>) {
  return (
    <ImageCropperPrimitive.ImageCropperImage
      draggable={false}
      className={cx("max-w-none select-none data-loading:opacity-0", className)}
      {...props}
    />
  )
}

/**
 * The crop. It dims the image outside it and shows thirds while you drag.
 * Arrow keys move it, and R rotates the image.
 */
function ImageCropperSelection({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ImageCropperPrimitive.ImageCropperSelection>) {
  return (
    <ImageCropperPrimitive.ImageCropperSelection
      className={cx(
        "cursor-move shadow-[0_0_0_9999px_--alpha(var(--color-black)/55%)] ring-1 ring-white/80 outline-none focus-visible:ring-3 focus-visible:ring-ring data-[mode=frame]:cursor-[inherit] data-[shape=circle]:rounded-full",
        className
      )}
      {...props}
    >
      {children ?? <ImageCropperGrid />}
    </ImageCropperPrimitive.ImageCropperSelection>
  )
}

/** Lines in thirds, shown while a pointer drags. */
function ImageCropperGrid({
  className,
  ...props
}: React.ComponentProps<typeof ImageCropperPrimitive.ImageCropperGrid>) {
  return (
    <ImageCropperPrimitive.ImageCropperGrid
      className={cx(
        "pointer-events-none absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-150 before:absolute before:inset-y-0 before:right-1/3 before:left-1/3 before:border-x before:border-white/50 after:absolute after:inset-x-0 after:top-1/3 after:bottom-1/3 after:border-y after:border-white/50 data-dragging:opacity-100 data-[shape=circle]:rounded-full",
        className
      )}
      {...props}
    />
  )
}

/** Resizes the crop from an edge or corner, its `position`. Box mode only. */
function ImageCropperHandle({
  className,
  ...props
}: React.ComponentProps<typeof ImageCropperPrimitive.ImageCropperHandle>) {
  return (
    <ImageCropperPrimitive.ImageCropperHandle
      className={cx(
        "size-3 -translate-1/2 rounded-full border-2 border-white bg-primary shadow-sm outline-none after:absolute after:-inset-2 focus-visible:ring-3 focus-visible:ring-ring data-[position=e]:cursor-ew-resize data-[position=n]:cursor-ns-resize data-[position=ne]:cursor-nesw-resize data-[position=nw]:cursor-nwse-resize data-[position=s]:cursor-ns-resize data-[position=se]:cursor-nwse-resize data-[position=sw]:cursor-nesw-resize data-[position=w]:cursor-ew-resize",
        className
      )}
      {...props}
    />
  )
}

/** A range from the largest crop to `maxZoom`. */
function ImageCropperZoom({
  className,
  "aria-label": ariaLabel = "Zoom",
  ...props
}: React.ComponentProps<typeof ImageCropperPrimitive.ImageCropperZoom>) {
  return (
    <ImageCropperPrimitive.ImageCropperZoom
      aria-label={ariaLabel}
      className={cx(
        "h-1.5 w-full min-w-0 flex-1 cursor-pointer accent-primary disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

/** Turns the image a quarter clockwise. */
function ImageCropperRotate({
  children,
  "aria-label": ariaLabel = "Rotate",
  ...props
}: React.ComponentProps<typeof ImageCropperPrimitive.ImageCropperRotate>) {
  return (
    <ImageCropperPrimitive.ImageCropperRotate
      aria-label={children ? undefined : ariaLabel}
      render={<Button variant="outline" size={children ? "sm" : "icon-sm"} />}
      {...props}
    >
      {children ?? <RotateCwIcon aria-hidden="true" />}
    </ImageCropperPrimitive.ImageCropperRotate>
  )
}

/**
 * Mirrors the image left to right, or top to bottom with `direction="vertical"`.
 * The icon shows the mirror line: vertical for a left-right flip.
 */
function ImageCropperFlip({
  children,
  direction = "horizontal",
  "aria-label": ariaLabel,
  ...props
}: React.ComponentProps<typeof ImageCropperPrimitive.ImageCropperFlip>) {
  const Icon =
    direction === "vertical"
      ? TrianglesCenterlineDashedHorizontalIcon
      : TrianglesCenterlineDashedVerticalIcon
  return (
    <ImageCropperPrimitive.ImageCropperFlip
      direction={direction}
      aria-label={
        children
          ? undefined
          : (ariaLabel ??
            (direction === "vertical"
              ? "Flip vertically"
              : "Flip horizontally"))
      }
      render={<Button variant="outline" size={children ? "sm" : "icon-sm"} />}
      {...props}
    >
      {children ?? <Icon aria-hidden="true" />}
    </ImageCropperPrimitive.ImageCropperFlip>
  )
}

export {
  ImageCropper,
  ImageCropperFlip,
  ImageCropperGrid,
  ImageCropperHandle,
  ImageCropperImage,
  ImageCropperRotate,
  ImageCropperSelection,
  ImageCropperViewport,
  ImageCropperZoom,
}
