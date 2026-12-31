/**
 * @title Anchored toast after an async failure
 * @description Show loading on the button, then place the failure message above it.
 * @tags toast, feedback, overlays
 */
"use client"

import { useEffect, useRef, useState } from "react"
import { createToaster } from "@/components/ui/toast"
import { AnchoredToaster } from "@/registry/components/anchored-toaster"
import { Button } from "@/components/ui/button"
import { LoaderCircleIcon } from "lucide-react"

export default function Example() {
  const [toaster] = useState(() => createToaster())
  const [anchor, setAnchor] = useState<HTMLButtonElement | null>(null)
  const [pending, setPending] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  return (
    <div className="relative grid justify-items-center">
      <Button
        ref={setAnchor}
        variant="outline"
        disabled={pending}
        onClick={() => {
          setPending(true)
          toaster.dismiss("submission-error")
          timer.current = window.setTimeout(() => {
            setPending(false)
            toaster.error({
              id: "submission-error",
              title: "Error submitting form",
              description: "The server did not respond. Try again.",
            })
          }, 750)
        }}
      >
        {pending ? (
          <>
            <LoaderCircleIcon aria-hidden="true" className="animate-spin" />
            Submitting…
          </>
        ) : (
          "Submit"
        )}
      </Button>
      <AnchoredToaster anchor={anchor} toaster={toaster} />
    </div>
  )
}
