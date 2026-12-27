/**
 * @title Card frame with a header
 * @description Put the project heading in the frame above the form card.
 * @tags layout, content
 */
"use client"

import { ProjectForm } from "@/registry/components/project-form"
import { Card, CardContent } from "@/components/ui/card"
import {
  FrameTitle,
  FrameDescription,
  CardFrame,
  CardFrameHeader,
} from "@/registry/components/frame"

export default function Example() {
  return (
    <CardFrame className="w-full max-w-xs">
      <CardFrameHeader>
        <FrameTitle>Create project</FrameTitle>
        <FrameDescription>
          Choose how to deploy your new project.
        </FrameDescription>
      </CardFrameHeader>
      <Card>
        <CardContent>
          <ProjectForm />
        </CardContent>
      </Card>
    </CardFrame>
  )
}
