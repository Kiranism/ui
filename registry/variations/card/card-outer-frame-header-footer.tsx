/**
 * @title Card inside a frame with a header and footer
 * @description Keep both the heading and footer note outside the form card within a padded frame.
 * @tags layout, content
 */
"use client"

import { ProjectForm } from "@/registry/components/project-form"
import { Card, CardContent } from "@/components/ui/card"
import {
  Frame,
  FrameHeader,
  FrameTitle,
  FrameDescription,
  FrameFooter,
} from "@/registry/components/frame"
import { CircleAlertIcon } from "lucide-react"

export default function Example() {
  return (
    <Frame className="w-full max-w-xs">
      <FrameHeader>
        <FrameTitle>Create project</FrameTitle>
        <FrameDescription>
          Choose how to deploy your new project.
        </FrameDescription>
      </FrameHeader>
      <Card>
        <CardContent>
          <ProjectForm />
        </CardContent>
      </Card>
      <FrameFooter className="flex gap-2 text-xs">
        <CircleAlertIcon aria-hidden="true" className="size-4 shrink-0" />
        <p>This example prepares a local project draft.</p>
      </FrameFooter>
    </Frame>
  )
}
