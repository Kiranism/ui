/**
 * @title Download button with progress and cancel
 * @description Show report preparation progress, cancel it while pending, or download the sample when ready.
 * @tags controls, loading
 */
"use client"

import { Button } from "@/components/ui/button"

import * as React from "react"
import { DownloadIcon, XIcon } from "lucide-react"

import { ButtonGroup } from "@/components/ui/button-group"
import { Progress } from "@/components/ui/progress"
import { Spinner } from "@/components/ui/spinner"

const report =
  "data:text/csv;charset=utf-8," +
  encodeURIComponent("Report,Count\nMarch,24\nApril,31\n")

export default function CancelableDownloadButton() {
  const [state, setState] = React.useState<
    number | "idle" | "cancelled" | "ready"
  >("idle")
  const running = typeof state === "number"

  React.useEffect(() => {
    if (typeof state !== "number") return
    const timer = window.setTimeout(() => {
      setState(state >= 90 ? "ready" : state + 10)
    }, 300)
    return () => window.clearTimeout(timer)
  }, [state])

  return (
    <div className="grid w-full max-w-xs gap-3">
      {typeof state === "number" ? (
        <>
          <ButtonGroup
            aria-label="Report preparation"
            className="justify-self-start"
          >
            <Button variant="outline" disabled>
              <Spinner
                aria-hidden="true"
                className="motion-reduce:animate-none"
              />
              Preparing {state}%
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label="Cancel report preparation"
              onClick={() => setState("cancelled")}
            >
              <XIcon aria-hidden="true" />
            </Button>
          </ButtonGroup>
          <Progress value={state} aria-label="Report preparation progress" />
        </>
      ) : (
        <Button
          variant="outline"
          className="justify-self-start"
          render={
            state === "ready" ? (
              <a href={report} download="workspace-report.csv" />
            ) : undefined
          }
          onClick={state === "ready" ? undefined : () => setState(0)}
        >
          <DownloadIcon aria-hidden="true" />
          {state === "ready" ? "Download CSV" : "Prepare report"}
        </Button>
      )}
      <p role="status" className="text-xs text-muted-foreground">
        {running
          ? "Generating a sample report."
          : state === "cancelled"
            ? "Report preparation cancelled."
            : state === "ready"
              ? "Sample report ready."
              : ""}
      </p>
    </div>
  )
}
