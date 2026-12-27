/**
 * @title Long-running toast with cancel
 * @description Show progress during report generation and let the toast cancel the request.
 * @tags toast, feedback, overlays
 */
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { createToaster, Toaster } from "@/components/ui/toast"
import { useEffect, useRef } from "react"

export default function Example() {
  const [toast] = useState(() => createToaster())
  const [progress, setProgress] = useState<number | null>(null)
  const current = useRef<AbortController | null>(null)
  useEffect(
    () => () => {
      const request = current.current
      current.current = null
      request?.abort()
    },
    []
  )

  async function generate() {
    if (current.current) return
    const request = new AbortController()
    current.current = request
    setProgress(0)
    const id = toast.loading({
      title: "Generating report…",
      description: "The report will be ready shortly.",
      action: {
        label: "Cancel",
        dismiss: false,
        onAction: () => request.abort(),
      },
    })
    const started = Date.now()
    const interval = window.setInterval(() => {
      setProgress(Math.min(99, Math.floor((Date.now() - started) / 40)))
    }, 160)
    try {
      await new Promise<void>((resolve, reject) => {
        const timeout = window.setTimeout(() => {
          request.signal.removeEventListener("abort", cancel)
          resolve()
        }, 4000)
        function cancel() {
          window.clearTimeout(timeout)
          reject(request.signal.reason)
        }
        request.signal.addEventListener("abort", cancel, { once: true })
      })
      if (current.current === request)
        toast.update(id, {
          title: "Report ready",
          type: "success",
          description: "The example report finished generating.",
          action: undefined,
          duration: 4000,
        })
    } catch {
      if (current.current === request)
        toast.update(id, {
          title: "Cancelled",
          type: "info",
          description: "Report generation was cancelled.",
          action: undefined,
          duration: 4000,
        })
    } finally {
      window.clearInterval(interval)
      if (current.current === request) {
        current.current = null
        setProgress(null)
      }
    }
  }
  return (
    <Toaster toaster={toast}>
      <Button
        variant="outline"
        disabled={progress !== null}
        onClick={() => void generate()}
      >
        {progress === null ? (
          <>Generate report</>
        ) : (
          <>
            Generating… <span className="tabular-nums">{progress}%</span>
          </>
        )}
      </Button>
    </Toaster>
  )
}
