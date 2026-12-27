/**
 * @title Anchored deduplicated error toast
 * @description Update one compact notification above the same button when the action repeats.
 * @tags toast, feedback, overlays
 */
"use client"

import { useRef } from "react"
import { SaveIcon } from "lucide-react"
import { useState } from "react"
import { createToaster } from "@/components/ui/toast"
import { AnchoredToaster } from "@/registry/components/anchored-toaster"
import { Button } from "@/components/ui/button"

export default function Example() {
  const [toaster] = useState(() => createToaster())
  const [anchor, setAnchor] = useState<HTMLButtonElement | null>(null)
  const revision = useRef(0)
  return (
    <div className="relative grid justify-items-center">
      <Button
        ref={setAnchor}
        aria-label="Save draft"
        size="icon"
        variant="outline"
        onClick={() => {
          if (anchor)
            toaster.error({
              id: "draft-feedback",
              title: "Could not save draft",
              duration: 2000,
              data: ++revision.current,
            })
        }}
      >
        <SaveIcon aria-hidden="true" />
      </Button>
      <AnchoredToaster anchor={anchor} toaster={toaster} compact />
    </div>
  )
}
