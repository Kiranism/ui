/**
 * @title Card frame with a header and footer
 * @description Frame the form card with an outer heading and note.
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
  CardFrameFooter,
} from "@/registry/components/frame"
import { CircleAlertIcon } from "lucide-react"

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
      <CardFrameFooter className="flex gap-2 text-xs">
        <CircleAlertIcon aria-hidden="true" className="size-4 shrink-0" />
        <p>This example prepares a local project draft.</p>
      </CardFrameFooter>
    </CardFrame>
  )
}
