/**
 * @title Search a file tree
 * @description Keep matching files inside their folders and restore expanded folders when the query clears.
 * @tags files, search, filter
 */
"use client"
import * as React from "react"
import { FileTextIcon, FolderIcon } from "lucide-react"
import { Input } from "@/components/ui/input"
import {
  Tree,
  TreeItem,
  TreeItemIndicator,
  TreeItemLabel,
  TreeGroup,
} from "@/registry/components/tree"

const folders = [
  {
    value: "reports",
    label: "Reports",
    children: [
      { value: "usage", label: "Usage.csv" },
      { value: "sales", label: "Sales.csv" },
    ],
  },
  {
    value: "notes",
    label: "Notes",
    children: [
      { value: "review", label: "Sales review.md" },
      { value: "ideas", label: "Ideas.md" },
    ],
  },
]
export default function TreeSearch() {
  const [query, setQuery] = React.useState("")
  const [expanded, setExpanded] = React.useState(["reports"])
  const term = query.trim().toLowerCase()
  const items = folders
    .map((folder) => ({
      ...folder,
      children: folder.label.toLowerCase().includes(term)
        ? folder.children
        : folder.children.filter((file) =>
            file.label.toLowerCase().includes(term)
          ),
    }))
    .filter((folder) => folder.children.length)
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Input
        type="search"
        aria-label="Search files"
        placeholder="Search files or folders"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      {items.length ? (
        <Tree
          key={term}
          aria-label="Workspace files"
          items={items}
          defaultExpanded={term ? items.map((item) => item.value) : expanded}
          onExpandedChange={(next) => {
            if (!term) setExpanded(next)
          }}
          className="rounded-lg border p-1"
        >
          {items.map((folder) => (
            <TreeItem key={folder.value} value={folder.value}>
              <TreeItemLabel>
                <TreeItemIndicator />
                <FolderIcon aria-hidden />
                {folder.label}
              </TreeItemLabel>
              <TreeGroup>
                {folder.children.map((file) => (
                  <TreeItem key={file.value} value={file.value}>
                    <TreeItemLabel>
                      <TreeItemIndicator />
                      <FileTextIcon aria-hidden />
                      {file.label}
                    </TreeItemLabel>
                  </TreeItem>
                ))}
              </TreeGroup>
            </TreeItem>
          ))}
        </Tree>
      ) : (
        <p
          role="status"
          className="p-3 text-center text-sm text-muted-foreground"
        >
          No files found
        </p>
      )}
    </div>
  )
}
