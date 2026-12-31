/**
 * @title Two-view inspector
 * @description Switch a side panel between file details and activity, or close the current view.
 * @tags details, activity, panel
 */
"use client"
import { Button } from "@/components/ui/button"
import {
  Infobar,
  InfobarProvider,
  InfobarHeader,
  InfobarContent,
  InfobarTrigger,
  useInfobar,
} from "@/registry/components/infobar"

function Inspector() {
  const { open, openMobile, isMobile, view, toggleView } = useInfobar()
  const visible = isMobile ? openMobile : open
  return (
    <>
      <div className="flex min-w-0 flex-1 flex-col items-start gap-2 p-3">
        <span className="mb-1 max-w-full truncate text-sm font-medium">
          Proposal.pdf
        </span>
        {["Details", "Activity"].map((name) => (
          <Button
            key={name}
            variant="outline"
            size="sm"
            aria-expanded={visible && view === name}
            onClick={() => toggleView(name)}
          >
            {name}
          </Button>
        ))}
      </div>
      <Infobar className="static h-48 motion-reduce:transition-none">
        <InfobarHeader className="flex-row items-center justify-between text-sm font-medium">
          {view}
          {visible && <InfobarTrigger aria-label="Close inspector" />}
        </InfobarHeader>
        <InfobarContent className="px-2 text-sm text-muted-foreground">
          {view === "Activity" ? (
            <ol className="grid gap-2">
              <li>Ana added a comment</li>
              <li>Jon uploaded version 2</li>
            </ol>
          ) : (
            <dl className="grid gap-1">
              <dt>Owner</dt>
              <dd className="text-foreground">Jon Bell</dd>
              <dt>Size</dt>
              <dd className="text-foreground">840 KB</dd>
            </dl>
          )}
        </InfobarContent>
      </Infobar>
    </>
  )
}
export default function InfobarInspector() {
  return (
    <InfobarProvider
      shortcut={null}
      className="@container min-w-0 overflow-hidden rounded-xl border"
      style={{ "--infobar-width": "min(14rem, 55cqw)" } as React.CSSProperties}
    >
      <Inspector />
    </InfobarProvider>
  )
}
