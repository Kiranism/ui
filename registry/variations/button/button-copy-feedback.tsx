/**
 * @title Copy button with text feedback
 * @description Copy a visible value and report success or an unavailable clipboard.
 * @tags controls, clipboard
 */
"use client"

import { Button } from "@/components/ui/button"

import * as React from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

const workspaceId = "atlas-studio"

export default function CopyWorkspaceId() {
  const [status, setStatus] = React.useState<"idle" | "copied" | "failed">(
    "idle"
  )

  React.useEffect(() => {
    if (status !== "copied") return
    const timer = window.setTimeout(() => setStatus("idle"), 1800)
    return () => window.clearTimeout(timer)
  }, [status])

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <code className="rounded-md bg-muted px-2 py-1.5 text-sm">
          {workspaceId}
        </code>
        <Button
          type="button"
          variant="outline"
          aria-label={
            status === "copied" ? "Workspace ID copied" : "Copy workspace ID"
          }
          onClick={async () => {
            try {
              if (!navigator.clipboard) throw new Error("Clipboard unavailable")
              await navigator.clipboard.writeText(workspaceId)
              setStatus("copied")
            } catch {
              setStatus("failed")
            }
          }}
        >
          {status === "copied" ? (
            <CheckIcon aria-hidden="true" />
          ) : (
            <CopyIcon aria-hidden="true" />
          )}
          {status === "copied" ? "Copied" : "Copy"}
        </Button>
      </div>
      <p role="status" className="text-xs text-muted-foreground">
        {status === "copied" && "Workspace ID copied."}
        {status === "failed" &&
          "Clipboard unavailable. Select and copy the text above."}
      </p>
    </div>
  )
}
