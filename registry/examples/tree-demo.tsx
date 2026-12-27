"use client"

import { FileIcon, FolderIcon } from "lucide-react"

import {
  Tree,
  TreeGroup,
  TreeItem,
  TreeItemIndicator,
  TreeItemLabel,
} from "@/registry/components/tree"

type Node = { value: string; label: string; children?: Node[] }

const files: Node[] = [
  {
    value: "app",
    label: "app",
    children: [
      { value: "app/layout.tsx", label: "layout.tsx" },
      {
        value: "app/dashboard",
        label: "dashboard",
        children: [
          { value: "app/dashboard/page.tsx", label: "page.tsx" },
          { value: "app/dashboard/loading.tsx", label: "loading.tsx" },
        ],
      },
    ],
  },
  {
    value: "components",
    label: "components",
    children: [
      { value: "components/data-grid.tsx", label: "data-grid.tsx" },
      { value: "components/sidebar.tsx", label: "sidebar.tsx" },
    ],
  },
  { value: "package.json", label: "package.json" },
]

function Item({ node }: { node: Node }) {
  const Icon = node.children ? FolderIcon : FileIcon
  return (
    <TreeItem value={node.value}>
      <TreeItemLabel>
        <TreeItemIndicator />
        <Icon className="text-muted-foreground" />
        <span className="truncate">{node.label}</span>
      </TreeItemLabel>
      {node.children && (
        <TreeGroup>
          {node.children.map((child) => (
            <Item key={child.value} node={child} />
          ))}
        </TreeGroup>
      )}
    </TreeItem>
  )
}

export default function TreeDemo() {
  return (
    <Tree
      aria-label="Project files"
      // The whole shape up front, so levels match between server and browser.
      items={files}
      defaultExpanded={["app", "app/dashboard"]}
      defaultValue="app/dashboard/page.tsx"
      className="w-full max-w-64 rounded-lg border p-1.5"
    >
      {files.map((node) => (
        <Item key={node.value} node={node} />
      ))}
    </Tree>
  )
}
