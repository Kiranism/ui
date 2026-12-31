/**
 * @title Collapsible output panel
 * @description Resize a vertical split or collapse the output panel with Enter.
 * @tags layout, panels
 */
"use client"

import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "@/components/ui/resizable"

export default function OutputSplit() {
  return (
    <div className="h-44 w-full max-w-md overflow-hidden rounded-xl border text-xs">
      <ResizablePanelGroup orientation="vertical">
        <ResizablePanel
          defaultSize={60}
          minSize={30}
          className="overflow-auto p-3"
        >
          <p className="mb-2 font-medium">Query</p>
          <code>SELECT name FROM projects</code>
        </ResizablePanel>
        <ResizableHandle withHandle aria-label="Resize query output" />
        <ResizablePanel
          defaultSize={40}
          minSize={20}
          collapsible
          className="overflow-auto bg-muted/40"
        >
          <div className="p-3">
            <p className="mb-1 font-medium">Results</p>Atlas · Horizon · Orbit
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}
