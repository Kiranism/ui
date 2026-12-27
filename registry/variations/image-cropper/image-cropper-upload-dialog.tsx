/**
 * @title Upload avatar in a dialog
 * @description Pick a file, crop it in a dialog, and see the new avatar in place.
 * @tags avatar, upload, settings, dialog
 */
"use client"

import * as React from "react"
import { cropImage } from "@ui-sdk/react/image"
import type { ImageCrop } from "@ui-sdk/react/image-cropper"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { FileInput, FileInputTrigger } from "@/registry/components/file-input"
import {
  ImageCropper,
  ImageCropperImage,
  ImageCropperSelection,
  ImageCropperViewport,
  ImageCropperZoom,
} from "@/registry/components/image-cropper"

export default function ImageCropperUploadDialog() {
  const [source, setSource] = React.useState<string>()
  const [crop, setCrop] = React.useState<ImageCrop>()
  const [avatar, setAvatar] = React.useState<string>()

  React.useEffect(
    () => () => {
      if (source) URL.revokeObjectURL(source)
    },
    [source]
  )
  React.useEffect(
    () => () => {
      if (avatar) URL.revokeObjectURL(avatar)
    },
    [avatar]
  )

  async function save() {
    if (!source || !crop) return
    // Upload this file to your API; here it only shows in the avatar.
    const file = await cropImage(source, crop, { width: 256, shape: "circle" })
    setAvatar(URL.createObjectURL(file))
    setSource(undefined)
  }

  return (
    <div className="flex items-center gap-4">
      <Avatar size="lg">
        {avatar && <AvatarImage src={avatar} alt="Your profile photo" />}
        <AvatarFallback>AP</AvatarFallback>
      </Avatar>
      <div className="flex flex-col gap-1">
        <FileInput
          aria-label="Choose a profile photo"
          accept="image/png,image/jpeg,image/webp"
          value={[]}
          onValueChange={([file]) => {
            if (!file) return
            setCrop(undefined)
            setSource(URL.createObjectURL(file))
          }}
        >
          <FileInputTrigger render={<Button size="sm" variant="outline" />}>
            Upload photo
          </FileInputTrigger>
        </FileInput>
        <span className="text-xs text-muted-foreground">PNG, JPG or WebP</span>
      </div>
      <Dialog
        open={Boolean(source)}
        onOpenChange={(open) => {
          if (!open) setSource(undefined)
        }}
      >
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Crop your photo</DialogTitle>
            <DialogDescription>
              Drag to move it, and zoom to fit.
            </DialogDescription>
          </DialogHeader>
          {source && (
            <ImageCropper
              aria-label="Profile photo"
              src={source}
              mode="frame"
              shape="circle"
              aspectRatio={1}
              maxZoom={4}
              crop={crop}
              onCropChange={setCrop}
            >
              <ImageCropperViewport>
                <ImageCropperImage alt="The photo you chose" />
                <ImageCropperSelection />
              </ImageCropperViewport>
              <ImageCropperZoom />
            </ImageCropper>
          )}
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>
              Cancel
            </DialogClose>
            <Button onClick={save} disabled={!crop}>
              Save photo
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
