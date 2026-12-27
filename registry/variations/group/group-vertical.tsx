/**
 * @title Vertical group
 * @description Stack the zoom controls vertically.
 * @tags form, controls
 */
"use client"

import { useState } from "react"
import { ZoomInIcon, ZoomOutIcon } from "lucide-react"
import { ButtonGroup, ButtonGroupSeparator } from "@/components/ui/button-group"
import { Button } from "@/components/ui/button"

export default function Example() {
  const [zoom, setZoom] = useState(100)
  return (
    <div className="flex items-center gap-3">
      <ButtonGroup aria-label="Zoom controls" orientation="vertical">
        <Button
          aria-label="Zoom in"
          size="icon"
          variant="outline"
          disabled={zoom === 200}
          onClick={() => setZoom(zoom + 10)}
        >
          <ZoomInIcon aria-hidden="true" />
        </Button>
        <ButtonGroupSeparator orientation="horizontal" />
        <Button
          aria-label="Zoom out"
          size="icon"
          variant="outline"
          disabled={zoom === 50}
          onClick={() => setZoom(zoom - 10)}
        >
          <ZoomOutIcon aria-hidden="true" />
        </Button>
      </ButtonGroup>
      <output className="text-sm tabular-nums">{zoom}%</output>
    </div>
  )
}
