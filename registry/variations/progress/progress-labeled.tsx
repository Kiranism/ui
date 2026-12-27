/**
 * @title Progress with a visible label
 * @description Show a task name and its completion percentage alongside the bar.
 * @tags status, loading
 */
"use client"

import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress"

export default function LabeledProgress() {
  return (
    <Progress value={60} className="w-full max-w-xs">
      <ProgressLabel>Exporting reports</ProgressLabel>
      <ProgressValue />
    </Progress>
  )
}
