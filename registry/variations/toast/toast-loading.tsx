/**
 * @title Loading toast
 * @description Keep a spinner and loading message visible until the toast is dismissed.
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
          toast.loading({
            title: "Loading…",
            description: "Please wait while the request runs.",
          })
        }
      >
        Loading toast
      </Button>
    </Toaster>
  )
}
