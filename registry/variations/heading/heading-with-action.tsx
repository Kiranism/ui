/**
 * @title Page heading with an action
 * @description Switch between active and archived projects and update the page summary.
 * @tags dashboard, navigation, archive
 */
"use client"
import * as React from "react"
import { ArchiveIcon, ArrowLeftIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Heading } from "@/registry/components/heading"

export default function HeadingWithAction() {
  const [archived, setArchived] = React.useState(false)
  return (
    <div className="flex w-full flex-wrap items-center justify-between gap-3">
      <Heading
        title={archived ? "Archived projects" : "Projects"}
        description={
          archived
            ? "3 projects are hidden from the workspace."
            : "12 active projects across 4 teams."
        }
      />
      <Button
        size="sm"
        variant="outline"
        onClick={() => setArchived(!archived)}
      >
        {archived ? (
          <>
            <ArrowLeftIcon aria-hidden className="rtl:scale-x-[-1]" />
            Back to projects
          </>
        ) : (
          <>
            <ArchiveIcon aria-hidden />
            View archive
          </>
        )}
      </Button>
    </div>
  )
}
