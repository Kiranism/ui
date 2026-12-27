/**
 * @title Frame with separated panels
 * @description Give each related section its own inset panel and spacing.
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

export default function Example() {
  return (
    <Frame className="w-full max-w-md">
      <FrameHeader>
        <FrameTitle>Workspace overview</FrameTitle>
        <FrameDescription>Activity and plans for your team.</FrameDescription>
      </FrameHeader>
      <FramePanel>
        <h3 className="font-medium">Recent activity</h3>
        <p className="text-sm text-muted-foreground">
          Review the latest workspace changes.
        </p>
      </FramePanel>
      <FramePanel>
        <h3 className="font-medium">Upcoming work</h3>
        <p className="text-sm text-muted-foreground">
          See what the team plans to do next.
        </p>
      </FramePanel>
    </Frame>
  )
}
