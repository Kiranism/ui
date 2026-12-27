/**
 * @title Stacked toast with a title and description
 * @description Show a timed notification in the shared stack.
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
          toast({
            title: "Project created",
            description: "It is ready to open from your workspace.",
          })
        }
      >
        Show toast
      </Button>
    </Toaster>
  )
}
