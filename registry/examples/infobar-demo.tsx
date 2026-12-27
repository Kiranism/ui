"use client"

import { Button } from "@/components/ui/button"
import {
  Infobar,
  InfobarContent,
  InfobarHeader,
  InfobarProvider,
  InfobarTrigger,
  useInfobar,
} from "@/registry/components/infobar"

function OpenHelpButton() {
  const { open, toggleInfobar } = useInfobar()

  return (
    <Button variant="outline" aria-expanded={open} onClick={toggleInfobar}>
      Help
    </Button>
  )
}

export default function InfobarDemo() {
  return (
    <InfobarProvider
      shortcut={null}
      className="overflow-hidden rounded-xl border"
    >
      <div className="flex min-h-44 flex-1 items-start p-4">
        <OpenHelpButton />
      </div>
      <Infobar className="static h-44 max-w-[50vw]">
        <InfobarHeader className="flex-row items-center justify-between">
          <h3 className="text-sm font-medium">Project help</h3>
          <InfobarTrigger />
        </InfobarHeader>
        <InfobarContent className="px-2 text-sm text-muted-foreground">
          Invite people to your project from the Members settings.
        </InfobarContent>
      </Infobar>
    </InfobarProvider>
  )
}
