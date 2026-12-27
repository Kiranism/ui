/**
 * @title Stacked toasts with varying heights
 * @description Cycle through several description lengths to compare the collapsed and expanded stack.
 * @tags toast, feedback, overlays
 */
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { createToaster, Toaster } from "@/components/ui/toast"
import { useRef } from "react"

const messages = [
  "Short message.",
  "The report is ready to review. You can open it from the workspace.",
  "Four project updates are waiting for review. The inbox keeps them together so you can go through them when you have time.",
  "The import finished. The new records are available in the workspace. Expand the toast stack to read the complete result and open the project to review the latest changes.",
]
export default function Example() {
  const [toast] = useState(() => createToaster())
  const next = useRef(0)
  return (
    <Toaster toaster={toast}>
      <Button
        variant="outline"
        onClick={() => {
          const count = next.current++
          toast({
            title: `Toast ${count + 1}`,
            description: messages[count % messages.length],
            duration: 10000,
          })
        }}
      >
        Add varying-height toast
      </Button>
    </Toaster>
  )
}
