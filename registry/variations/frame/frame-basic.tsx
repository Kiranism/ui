/**
 * @title Frame with a header and footer
 * @description Give a section its own header, content panel, and footer.
 * @tags layout, content
 */
"use client"

import {
  Frame,
  FrameHeader,
  FrameTitle,
  FrameDescription,
  FramePanel,
  FrameFooter,
} from "@/registry/components/frame"

export default function Example() {
  return (
    <Frame className="w-full max-w-md">
      <FrameHeader>
        <FrameTitle>Workspace overview</FrameTitle>
        <FrameDescription>Activity and plans for your team.</FrameDescription>
      </FrameHeader>
      <FramePanel>
        <h3 className="font-medium">Activity summary</h3>
        <p className="text-sm text-muted-foreground">
          Review the latest changes in the workspace.
        </p>
      </FramePanel>
      <FrameFooter>Last updated today</FrameFooter>
    </Frame>
  )
}
