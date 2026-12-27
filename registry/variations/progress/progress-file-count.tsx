/**
 * @title Progress with a file count
 * @description Format progress as a count of processed files with a custom maximum.
 * @tags status, upload
 */
"use client"

import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress"

const total = 48

export default function FileCountProgress() {
  return (
    <Progress
      value={29}
      max={total}
      format={(value) => `${value} of ${total} files`}
      className="w-full max-w-xs"
    >
      <ProgressLabel>Importing files</ProgressLabel>
      <ProgressValue />
    </Progress>
  )
}
