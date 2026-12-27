/**
 * @title Deduplicated success toast
 * @description Reuse the same toast ID while repeatedly saving a draft.
 * @tags toast, feedback, overlays
 */
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { createToaster, Toaster } from "@/components/ui/toast"

export default function Example() {
  const [toast] = useState(() => createToaster())

  return (
    <Toaster toaster={toast}>
      <Button
        variant="outline"
        onClick={() =>
          toast.success({
            id: "draft-saved",
            title: "Draft saved",
            description: "Saving again updates this notification.",
          })
        }
      >
        One success toast
      </Button>
    </Toaster>
  )
}
