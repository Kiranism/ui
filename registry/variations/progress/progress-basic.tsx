/**
 * @title Updating progress bar
 * @description Show the progress of a task that updates until it reaches completion.
 * @tags status, loading
 */
"use client"

import * as React from "react"
import { Progress } from "@/components/ui/progress"

export default function UpdatingProgress() {
  const [value, setValue] = React.useState(20)

  React.useEffect(() => {
    if (value === 100) return
    const timer = window.setTimeout(
      () => setValue(Math.min(value + 20, 100)),
      800
    )
    return () => window.clearTimeout(timer)
  }, [value])

  return (
    <Progress
      aria-label="Preparing workspace"
      className="w-full max-w-xs"
      value={value}
    />
  )
}
