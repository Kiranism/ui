/**
 * @title Promise toast
 * @description Replace a loading notification with a success or error message when the promise settles.
 * @tags toast, feedback, overlays
 */
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { createToaster, Toaster } from "@/components/ui/toast"

export default function Example() {
  const [toast] = useState(() => createToaster())
  function run(fail: boolean) {
    toast.promise(
      new Promise<string>((resolve, reject) => {
        window.setTimeout(() => {
          if (fail) reject(new Error("The report could not be loaded."))
          else resolve("The report is ready to view.")
        }, 750)
      }),
      {
        loading: {
          title: "Loading report",
          description: "Waiting for the request.",
        },
        success: (description) => ({ title: "Report loaded", description }),
        error: (error) => ({
          title: "Report unavailable",
          description: error instanceof Error ? error.message : "Try again.",
        }),
      }
    )
  }
  return (
    <Toaster toaster={toast}>
      <div className="flex flex-wrap justify-center gap-2">
        <Button variant="outline" onClick={() => run(false)}>
          Run successful request
        </Button>
        <Button variant="outline" onClick={() => run(true)}>
          Run failed request
        </Button>
      </div>
    </Toaster>
  )
}
