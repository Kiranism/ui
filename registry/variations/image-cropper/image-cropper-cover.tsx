/**
 * @title Cover photo
 * @description A wide 3:1 crop with zoom, rotate and flip in a toolbar under it.
 * @tags media, profile, settings
 */
"use client"

import {
  ImageCropper,
  ImageCropperFlip,
  ImageCropperHandle,
  ImageCropperImage,
  ImageCropperRotate,
  ImageCropperSelection,
  ImageCropperViewport,
  ImageCropperZoom,
} from "@/registry/components/image-cropper"

const photo = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4c58a"/><stop offset="1" stop-color="#f7e6d0"/></linearGradient></defs><rect width="900" height="600" fill="url(#s)"/><circle cx="610" cy="210" r="70" fill="#fff4e0"/><path d="M0 390 170 250l130 110 160-170 170 150 120-80 150 90v250H0z" fill="#9a7b66"/><path d="M0 450l210-100 150 80 190-100 350 120v150H0z" fill="#5b4a42"/><path d="M0 520q230-50 450-15t450-10v105H0z" fill="#2f2826"/></svg>`
)}`

export default function ImageCropperCover() {
  return (
    <ImageCropper
      aria-label="Cover photo"
      src={photo}
      aspectRatio={3}
      maxZoom={3}
      className="max-w-lg"
    >
      <ImageCropperViewport>
        <ImageCropperImage alt="Mountains at sunset" />
        <ImageCropperSelection />
        <ImageCropperHandle position="w" />
        <ImageCropperHandle position="e" />
      </ImageCropperViewport>
      <div className="flex items-center gap-2 rounded-lg border p-1.5">
        <ImageCropperZoom aria-label="Zoom cover photo" className="mx-1.5" />
        <ImageCropperRotate aria-label="Rotate cover photo" />
        <ImageCropperFlip aria-label="Flip cover photo horizontally" />
        <ImageCropperFlip
          direction="vertical"
          aria-label="Flip cover photo vertically"
        />
      </div>
    </ImageCropper>
  )
}
