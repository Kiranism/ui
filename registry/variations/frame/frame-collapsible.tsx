/**
 * @title Collapsible frame with removal
 * @description Expand or collapse the panel and remove the frame independently.
 * @tags layout, content
 */
"use client"

import { useRef, useState } from "react"
import { ChevronDownIcon, TrashIcon } from "lucide-react"
import { keepFocus } from "@ui-sdk/core"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible"
import { Frame, FrameHeader, FramePanel } from "@/registry/components/frame"

export default function Example() {
  const [visible, setVisible] = useState(true)
  const reset = useRef<HTMLButtonElement>(null)
  return (
    <div className="w-full max-w-md">
      {visible ? (
        <Frame>
          <Collapsible>
            <FrameHeader className="flex-row items-center justify-between p-2">
              <CollapsibleTrigger render={<Button variant="ghost" />}>
                <ChevronDownIcon
                  aria-hidden="true"
                  className="transition-transform [[aria-expanded=true]>&]:rotate-180"
                />{" "}
                Activity summary
              </CollapsibleTrigger>
              <Button
                aria-label="Remove section"
                variant="ghost"
                size="icon"
                onClick={() => {
                  setVisible(false)
                  keepFocus(() => reset.current ?? undefined)
                }}
              >
                <TrashIcon aria-hidden="true" />
              </Button>
            </FrameHeader>
            <CollapsibleContent>
              <FramePanel>
                <h3 className="font-medium">Recent activity</h3>
                <p className="text-sm text-muted-foreground">
                  Review the latest workspace changes.
                </p>
              </FramePanel>
            </CollapsibleContent>
          </Collapsible>
        </Frame>
      ) : (
        <Button ref={reset} variant="outline" onClick={() => setVisible(true)}>
          Restore section
        </Button>
      )}
    </div>
  )
}
