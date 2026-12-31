/**
 * @title Anchored toast after copying
 * @description Show a compact confirmation above the copy button when clipboard writing completes.
 * @tags toast, feedback, overlays
 */
"use client"

import { useState } from "react"
import { createToaster } from "@/components/ui/toast"
import { AnchoredToaster } from "@/registry/components/anchored-toaster"
import { Button } from "@/components/ui/button"
import { CheckIcon, CopyIcon } from "lucide-react"

export default function Example() {
  const [toaster] = useState(() => createToaster())
  const [anchor, setAnchor] = useState<HTMLButtonElement | null>(null)
  const [copied, setCopied] = useState(false)
  return (
    <div className="relative grid justify-items-center">
      <Button
        ref={setAnchor}
        size="icon"
        variant="outline"
        aria-label="Copy link"
        disabled={copied}
        onClick={async () => {
          if (!anchor) return
          try {
            await navigator.clipboard.writeText("https://example.com")
            if (!anchor.isConnected) return
            setCopied(true)
            toaster.success({
              title: "Copied!",
              duration: 2000,
              onDismiss: () => setCopied(false),
            })
          } catch {
            if (!anchor.isConnected) return
            toaster.error({ title: "Could not copy the link" })
          }
        }}
      >
        {copied ? (
          <CheckIcon aria-hidden="true" />
        ) : (
          <CopyIcon aria-hidden="true" />
        )}
      </Button>
      <AnchoredToaster anchor={anchor} toaster={toaster} compact />
    </div>
  )
}
