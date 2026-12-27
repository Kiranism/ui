/**
 * @title Stacked toasts by type
 * @description Try success, error, info, and warning messages in the same stack.
 * @tags toast, feedback, overlays
 */
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { createToaster, Toaster } from "@/components/ui/toast"

const options = [
  {
    type: "success",
    title: "Changes saved",
    description: "Your preferences are up to date.",
  },
  {
    type: "error",
    title: "Could not save changes",
    description: "Try saving again.",
  },
  {
    type: "info",
    title: "New version available",
    description: "Refresh when you are ready to switch.",
  },
  {
    type: "warning",
    title: "Session expiring",
    description: "Your session is about to expire.",
  },
] as const
export default function Example() {
  const [toast] = useState(() => createToaster())

  return (
    <Toaster toaster={toast}>
      <div className="flex flex-wrap justify-center gap-2">
        {options.map(({ type, title, description }) => (
          <Button
            key={type}
            variant="outline"
            onClick={() => toast({ type, title, description })}
          >
            {type[0].toUpperCase() + type.slice(1)} toast
          </Button>
        ))}
      </div>
    </Toaster>
  )
}
