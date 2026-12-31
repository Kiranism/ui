/**
 * @title Resizable inbox
 * @description Adjust the split between the message list and the selected message.
 * @tags layout, panels
 */
"use client"

import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "@/components/ui/resizable"

export default function Inbox() {
  return (
    <div className="h-36 w-full max-w-md overflow-hidden rounded-xl border text-sm">
      <ResizablePanelGroup>
        <ResizablePanel
          defaultSize={36}
          minSize={24}
          className="bg-muted/50 p-3"
        >
          <p className="mb-3 truncate font-medium">Inbox</p>
          <p className="truncate rounded-md bg-background px-2 py-1 text-xs shadow-xs">
            Release notes
          </p>
        </ResizablePanel>
        <ResizableHandle withHandle aria-label="Resize inbox" />
        <ResizablePanel
          defaultSize={64}
          minSize={36}
          className="overflow-auto p-4"
        >
          <p className="font-medium">Release notes</p>
          <p className="mt-2 text-xs text-muted-foreground">
            The new dashboard is ready for review.
          </p>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}
