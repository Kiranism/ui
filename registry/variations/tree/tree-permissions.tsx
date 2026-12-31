/**
 * @title Cascading permission checkboxes
 * @description Check a module to include every permission or select individual actions and see mixed branches.
 * @tags permissions, checkboxes, hierarchy
 */
"use client"
import * as React from "react"
import { TreeItemCheckbox, type TreeItemData } from "@ui-sdk/react/tree"
import { CheckIcon, MinusIcon } from "lucide-react"
import {
  Tree,
  TreeItem,
  TreeItemIndicator,
  TreeItemLabel,
  TreeGroup,
} from "@/registry/components/tree"

const modules: TreeItemData[] = [
  {
    value: "orders",
    label: "Orders",
    children: [
      { value: "view", label: "View orders" },
      { value: "ship", label: "Ship orders" },
    ],
  },
  {
    value: "billing",
    label: "Billing",
    children: [
      { value: "invoices", label: "Read invoices" },
      { value: "refunds", label: "Issue refunds" },
    ],
  },
]
function Permission({ item }: { item: TreeItemData }) {
  return (
    <TreeItem value={item.value}>
      <TreeItemLabel>
        <TreeItemIndicator />
        <TreeItemCheckbox className="flex size-4 items-center justify-center rounded border border-input data-[checked]:border-primary data-[checked]:bg-primary data-[checked]:text-primary-foreground">
          {({ checked }) =>
            checked === "indeterminate" ? (
              <MinusIcon className="size-3" aria-hidden />
            ) : checked ? (
              <CheckIcon className="size-3" aria-hidden />
            ) : null
          }
        </TreeItemCheckbox>
        {item.label}
      </TreeItemLabel>
      {item.children && (
        <TreeGroup>
          {item.children.map((child) => (
            <Permission key={child.value} item={child} />
          ))}
        </TreeGroup>
      )}
    </TreeItem>
  )
}
export default function TreePermissions() {
  const [checked, setChecked] = React.useState(["view"])
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Tree
        aria-label="Role permissions"
        items={modules}
        defaultExpanded={["orders", "billing"]}
        checkable
        mode="none"
        checked={checked}
        onCheckedChange={setChecked}
        className="rounded-lg border p-1"
      >
        {modules.map((item) => (
          <Permission key={item.value} item={item} />
        ))}
      </Tree>
      <span role="status" className="text-xs text-muted-foreground">
        Permissions selected · {checked.length}
      </span>
    </div>
  )
}
