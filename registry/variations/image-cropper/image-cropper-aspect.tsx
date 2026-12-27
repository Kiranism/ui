/**
 * @title Aspect ratio presets
 * @description Free, square, 4:3 and 16:9, with the crop size in pixels.
 * @tags media, editor
 */
"use client"

import * as React from "react"
import type { ImageCrop } from "@ui-sdk/react/image-cropper"

import {
  ImageCropper,
  ImageCropperHandle,
  ImageCropperImage,
  ImageCropperSelection,
  ImageCropperViewport,
} from "@/registry/components/image-cropper"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/components/segmented-control"

const photo = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4c58a"/><stop offset="1" stop-color="#f7e6d0"/></linearGradient></defs><rect width="900" height="600" fill="url(#s)"/><circle cx="610" cy="210" r="70" fill="#fff4e0"/><path d="M0 390 170 250l130 110 160-170 170 150 120-80 150 90v250H0z" fill="#9a7b66"/><path d="M0 450l210-100 150 80 190-100 350 120v150H0z" fill="#5b4a42"/><path d="M0 520q230-50 450-15t450-10v105H0z" fill="#2f2826"/></svg>`
)}`

const presets = {
  free: { label: "Free", ratio: undefined },
  square: { label: "1:1", ratio: 1 },
  photo: { label: "4:3", ratio: 4 / 3 },
  wide: { label: "16:9", ratio: 16 / 9 },
} as const

type Preset = keyof typeof presets

const handles = ["n", "e", "s", "w", "nw", "ne", "sw", "se"] as const

export default function ImageCropperAspect() {
  const [preset, setPreset] = React.useState<Preset>("photo")
  const [crop, setCrop] = React.useState<ImageCrop>()

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <SegmentedControl<Preset>
          aria-label="Aspect ratio"
          size="sm"
          value={preset}
          onValueChange={(value) => value && setPreset(value)}
        >
          {(Object.keys(presets) as Preset[]).map((key) => (
            <SegmentedControlItem key={key} value={key}>
              {presets[key].label}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
        <span className="font-mono text-xs text-muted-foreground tabular-nums">
          {crop
            ? `${Math.round(crop.width)} × ${Math.round(crop.height)} px`
            : ""}
        </span>
      </div>
      <ImageCropper
        aria-label="Photo"
        src={photo}
        aspectRatio={presets[preset].ratio}
        crop={crop}
        onCropChange={setCrop}
      >
        <ImageCropperViewport>
          <ImageCropperImage alt="Mountains at sunset" />
          <ImageCropperSelection />
          {handles.map((position) => (
            <ImageCropperHandle key={position} position={position} />
          ))}
        </ImageCropperViewport>
      </ImageCropper>
    </div>
  )
}
