/**
 * @title Card with a header and footer
 * @description Place a project form between a card header and a footer note.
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
  CardFooter,
} from "@/components/ui/card"
import { CircleAlertIcon } from "lucide-react"

export default function Example() {
  return (
    <Card className="w-full max-w-xs">
      <CardHeader>
        <CardTitle>Create project</CardTitle>
        <CardDescription>
          Choose how to deploy your new project.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ProjectForm />
      </CardContent>
      <CardFooter className="gap-2 text-xs text-muted-foreground">
        <CircleAlertIcon aria-hidden="true" className="size-4 shrink-0" />
        <p>This example prepares a local project draft.</p>
      </CardFooter>
    </Card>
  )
}
