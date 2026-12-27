/**
 * @title Card inside a frame with a header
 * @description Place project context above the form card inside a padded frame.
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
} from "@/registry/components/frame"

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
    </Frame>
  )
}
