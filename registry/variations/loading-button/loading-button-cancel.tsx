/**
 * @title Cancelable export
 * @description Simulate preparing a report with a separate cancel button and an announced result.
 * @tags loading, cancel, export
 */
"use client"
import * as React from "react"
import { Button } from "@/components/ui/button"
import { LoadingButton } from "@/registry/components/loading-button"

export default function LoadingButtonCancel() {
  const [status, setStatus] = React.useState<
    "idle" | "working" | "canceled" | "ready"
  >("idle")
  const busy = status === "working"
  React.useEffect(() => {
    if (!busy) return
    const timer = setTimeout(() => setStatus("ready"), 3000)
    return () => clearTimeout(timer)
  }, [busy])
  return (
    <div className="grid justify-items-center gap-2">
      <div className="flex flex-wrap items-center gap-2">
        <LoadingButton
          loading={busy}
          loadingLabel="Preparing report"
          onClick={() => setStatus("working")}
        >
          Prepare report
        </LoadingButton>
        {busy && (
          <Button variant="outline" onClick={() => setStatus("canceled")}>
            Cancel export
          </Button>
        )}
      </div>
      <p role="status" className="text-sm text-muted-foreground">
        {status === "ready"
          ? "Report ready"
          : status === "canceled"
            ? "Export canceled"
            : busy
              ? "Preparing CSV…"
              : "CSV · 248 rows"}
      </p>
    </div>
  )
}
