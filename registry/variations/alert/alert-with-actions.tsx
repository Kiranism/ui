/**
 * @title Alert with actions
 * @description Retry a failed sync or dismiss its notice.
 * @tags status, feedback
 */
"use client"

import * as React from "react"
import { RefreshCwIcon } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

export default function AlertWithActions() {
  const [state, setState] = React.useState<"failed" | "synced" | "dismissed">(
    "failed"
  )

  if (state === "dismissed") {
    return (
      <Button size="sm" variant="outline" onClick={() => setState("failed")}>
        Show sync notice
      </Button>
    )
  }

  return (
    <Alert role="status" className="max-w-md">
      <RefreshCwIcon aria-hidden="true" />
      <AlertTitle>
        {state === "failed" ? "Report sync interrupted" : "Reports synced"}
      </AlertTitle>
      <AlertDescription>
        {state === "failed" && (
          <p>Sync again when your connection is available.</p>
        )}
        <div className="mt-2 flex flex-wrap gap-2">
          {state === "failed" && (
            <Button size="sm" onClick={() => setState("synced")}>
              Retry sync
            </Button>
          )}
          <Button
            size="sm"
            variant="outline"
            onClick={() => setState("dismissed")}
          >
            Dismiss notice
          </Button>
        </div>
      </AlertDescription>
    </Alert>
  )
}
