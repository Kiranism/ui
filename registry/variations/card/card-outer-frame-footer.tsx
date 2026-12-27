/**
 * @title Card inside a frame with a footer
 * @description Use a padded frame around the project card and its footer note.
 * @tags layout, content
 */
"use client"

import { ProjectForm } from "@/registry/components/project-form"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Frame, FrameFooter } from "@/registry/components/frame"
import { CircleAlertIcon } from "lucide-react"

export default function Example() {
  return (
    <Frame className="w-full max-w-xs">
      <Card>
        <CardHeader>
          <CardTitle>Create project</CardTitle>
          <CardDescription>
            Choose how to deploy your new project.
          </CardDescription>
        </CardHeader>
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
