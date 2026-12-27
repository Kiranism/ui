/**
 * @title Card frame with a header action
 * @description Add a project from the frame header and update the card’s empty state.
 * @tags layout, content
 */
"use client"

import { useId, useState } from "react"
import { FolderIcon, PlusIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "@/components/ui/empty"
import {
  CardFrame,
  CardFrameHeader,
  CardFrameAction,
  FrameTitle,
  FrameDescription,
} from "@/registry/components/frame"

export default function Example() {
  const id = useId()
  const [open, setOpen] = useState(false)
  const [projects, setProjects] = useState<string[]>([])
  return (
    <CardFrame className="w-full max-w-md">
      <CardFrameHeader>
        <FrameTitle>Projects</FrameTitle>
        <FrameDescription>Manage your projects.</FrameDescription>
        <CardFrameAction>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger render={<Button variant="outline" />}>
              <PlusIcon aria-hidden="true" />
              Add project
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add project</DialogTitle>
                <DialogDescription>Give the project a name.</DialogDescription>
              </DialogHeader>
              <form
                className="grid gap-2"
                onSubmit={(event) => {
                  event.preventDefault()
                  const name = String(
                    new FormData(event.currentTarget).get("name") ?? ""
                  ).trim()
                  if (!name) return
                  setProjects((current) => [...current, name])
                  setOpen(false)
                }}
              >
                <label htmlFor={id} className="text-sm">
                  Project name
                </label>
                <Input id={id} name="name" required />
                <Button type="submit">Create project</Button>
              </form>
            </DialogContent>
          </Dialog>
        </CardFrameAction>
      </CardFrameHeader>
      <Card>
        <CardContent>
          {projects.length ? (
            <ul className="grid divide-y" aria-label="Projects">
              {projects.map((project, index) => (
                <li key={index} className="py-2">
                  {project}
                </li>
              ))}
            </ul>
          ) : (
            <Empty>
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <FolderIcon aria-hidden="true" />
                </EmptyMedia>
                <EmptyTitle>No projects yet</EmptyTitle>
                <EmptyDescription>
                  Add your first project to get started.
                </EmptyDescription>
              </EmptyHeader>
            </Empty>
          )}
        </CardContent>
      </Card>
    </CardFrame>
  )
}
