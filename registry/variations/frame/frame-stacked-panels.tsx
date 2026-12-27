/**
 * @title Frame with stacked sections
 * @description Stack related sections inside one panel with a separator.
 * @tags layout, content
 */
"use client"

import {
  Frame,
  FrameHeader,
  FrameTitle,
  FrameDescription,
  FramePanel,
} from "@/registry/components/frame"
import { Separator } from "@/components/ui/separator"

export default function Example() {
  return (
    <Frame className="w-full max-w-md">
      <FrameHeader>
        <FrameTitle>Workspace overview</FrameTitle>
        <FrameDescription>Activity and plans for your team.</FrameDescription>
      </FrameHeader>
      <FramePanel className="gap-0 p-0">
        <div className="p-4">
          <h3 className="font-medium">Recent activity</h3>
          <p className="text-sm text-muted-foreground">
            Review the latest workspace changes.
          </p>
        </div>
        <Separator />
        <div className="p-4">
          <h3 className="font-medium">Upcoming work</h3>
          <p className="text-sm text-muted-foreground">
            See what the team plans to do next.
          </p>
        </div>
      </FramePanel>
    </Frame>
  )
}
