/**
 * @title Avatar editor
 * @description A round frame you pan and zoom, saved as a 256 pixel image.
 * @tags avatar, profile, settings
 */
"use client"

import * as React from "react"
import { cropImage } from "@ui-sdk/react/image"
import type { ImageCrop } from "@ui-sdk/react/image-cropper"

import { Button } from "@/components/ui/button"
import {
  ImageCropper,
  ImageCropperImage,
  ImageCropperRotate,
  ImageCropperSelection,
  ImageCropperViewport,
  ImageCropperZoom,
} from "@/registry/components/image-cropper"

const photo = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4c58a"/><stop offset="1" stop-color="#f7e6d0"/></linearGradient></defs><rect width="900" height="600" fill="url(#s)"/><circle cx="610" cy="210" r="70" fill="#fff4e0"/><path d="M0 390 170 250l130 110 160-170 170 150 120-80 150 90v250H0z" fill="#9a7b66"/><path d="M0 450l210-100 150 80 190-100 350 120v150H0z" fill="#5b4a42"/><path d="M0 520q230-50 450-15t450-10v105H0z" fill="#2f2826"/></svg>`
)}`

export default function ImageCropperAvatar() {
  const [crop, setCrop] = React.useState<ImageCrop>()
  const [avatar, setAvatar] = React.useState<string>()

  React.useEffect(
    () => () => {
      if (avatar) URL.revokeObjectURL(avatar)
    },
    [avatar]
  )

  async function save() {
    if (!crop) return
    const file = await cropImage(photo, crop, { width: 256, shape: "circle" })
    setAvatar(URL.createObjectURL(file))
  }

  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <ImageCropper
        aria-label="Profile photo"
        src={photo}
        mode="frame"
        shape="circle"
        aspectRatio={1}
        maxZoom={4}
        crop={crop}
        onCropChange={setCrop}
      >
        <ImageCropperViewport>
          <ImageCropperImage alt="Your photo" />
          <ImageCropperSelection />
        </ImageCropperViewport>
        <div className="flex items-center gap-2">
          <ImageCropperZoom />
          <ImageCropperRotate />
        </div>
      </ImageCropper>
      <div className="flex items-center gap-3">
        <Button size="sm" onClick={save}>
          Save photo
        </Button>
        {avatar && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={avatar}
            alt="Your new profile photo"
            className="size-10 rounded-full outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
          />
        )}
      </div>
    </div>
  )
}
