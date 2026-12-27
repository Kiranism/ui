/**
 * @title Toast with an undo action
 * @description Archive a draft and restore it through the toast’s Undo action.
 * @tags toast, feedback, overlays
 */
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { createToaster, Toaster } from "@/components/ui/toast"

export default function Example() {
  const [toast] = useState(() => createToaster())
  const [archived, setArchived] = useState(false)
  return (
    <Toaster toaster={toast}>
      <div className="grid justify-items-start gap-2">
        <Button
          variant="outline"
          disabled={archived}
          onClick={() => {
            setArchived(true)
            toast.success({
              title: "Draft archived",
              description: "You can restore this draft.",
              duration: Infinity,
              action: {
                label: "Undo",
                onAction: () => {
                  setArchived(false)
                  toast.info({
                    title: "Draft restored",
                    description: "The draft is back in your workspace.",
                  })
                },
              },
            })
          }}
        >
          Archive draft
        </Button>
        <output className="text-sm text-muted-foreground">
          {archived ? "Archived" : "Draft available"}
        </output>
      </div>
    </Toaster>
  )
}
