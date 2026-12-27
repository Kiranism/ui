"use client"

import * as React from "react"
import { FileTextIcon, ImageIcon, SheetIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Lasso, LassoItem } from "@/registry/components/lasso"

const files = [
  { id: "q3-report", name: "Q3 report.pdf", icon: FileTextIcon },
  { id: "logo", name: "Logo.png", icon: ImageIcon },
  { id: "pipeline", name: "Pipeline.xlsx", icon: SheetIcon },
  { id: "contract", name: "Contract.pdf", icon: FileTextIcon },
  { id: "banner", name: "Banner.png", icon: ImageIcon },
  { id: "budget", name: "Budget.xlsx", icon: SheetIcon },
  { id: "notes", name: "Notes.pdf", icon: FileTextIcon },
  { id: "team", name: "Team.png", icon: ImageIcon },
]

export default function LassoDemo() {
  const [selected, setSelected] = React.useState<string[]>([])
  return (
    <div className="flex w-full max-w-lg flex-col gap-2">
      <div className="flex h-8 items-center justify-between text-sm">
        <span className="text-muted-foreground tabular-nums">
          {selected.length
            ? `${selected.length} of ${files.length} selected`
            : "Drag across files to select"}
        </span>
        {selected.length > 0 && (
          <Button variant="ghost" size="sm" onClick={() => setSelected([])}>
            Clear
          </Button>
        )}
      </div>
      <Lasso
        aria-label="Files"
        value={selected}
        onValueChange={setSelected}
        message={(count) =>
          `${count} ${count === 1 ? "file" : "files"} selected`
        }
        className="grid grid-cols-4 gap-2 border p-3"
      >
        {files.map((file) => (
          <LassoItem
            key={file.id}
            value={file.id}
            aria-label={file.name}
            className="flex flex-col items-center gap-1.5 p-2 text-center"
          >
            <file.icon className="size-8 text-muted-foreground" aria-hidden />
            <span className="w-full truncate text-xs">{file.name}</span>
          </LassoItem>
        ))}
      </Lasso>
    </div>
  )
}
