/**
 * @title Button with a leading icon
 * @description Pair an action label with a decorative icon.
 * @tags controls, layout
 */
"use client"

import { Button } from "@/components/ui/button"

import { DownloadIcon } from "lucide-react"

export default function ExportButton() {
  return (
    <Button>
      <DownloadIcon aria-hidden="true" data-icon="inline-start" />
      Export report
    </Button>
  )
}
