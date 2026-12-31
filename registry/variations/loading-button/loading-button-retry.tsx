/**
 * @title Retry a failed sync
 * @description Simulate a failed request and keep the button disabled while the retry runs.
 * @tags loading, retry, error
 */
"use client"
import * as React from "react"
import { LoadingButton } from "@/registry/components/loading-button"

export default function LoadingButtonRetry() {
  const [state, setState] = React.useState<
    "idle" | "syncing" | "retrying" | "error" | "done"
  >("idle")
  const busy = state === "syncing" || state === "retrying"
  React.useEffect(() => {
    if (!busy) return
    const timer = setTimeout(
      () => setState(state === "syncing" ? "error" : "done"),
      1000
    )
    return () => clearTimeout(timer)
  }, [busy, state])
  return (
    <div className="flex flex-col items-center gap-3">
      <LoadingButton
        loading={busy}
        loadingLabel="Syncing contacts"
        onClick={() => setState(state === "error" ? "retrying" : "syncing")}
      >
        {state === "error" || state === "retrying"
          ? "Retry sync"
          : "Sync contacts"}
      </LoadingButton>
      {state === "error" && (
        <p role="alert" className="text-sm text-destructive">
          Connection lost. Try syncing again.
        </p>
      )}
      {state === "done" && (
        <p role="status" className="text-sm">
          24 contacts synced
        </p>
      )}
    </div>
  )
}
