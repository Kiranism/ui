/**
 * @title Drag handle
 * @description Sidebar sections with a show or hide switch, dragged by their grip so the switch keeps its clicks.
 * @tags settings, navigation
 */
"use client"

import * as React from "react"
import {
  ChartBarIcon,
  FolderIcon,
  InboxIcon,
  LayoutDashboardIcon,
  UsersIcon,
} from "lucide-react"

import { Switch } from "@/components/ui/switch"
import {
  Sortable,
  SortableHandle,
  SortableItem,
  SortableList,
} from "@/registry/components/sortable"

type Section = {
  id: string
  label: string
  icon: React.ComponentType<{ className?: string }>
  visible: boolean
}

const initial: Section[] = [
  {
    id: "overview",
    label: "Overview",
    icon: LayoutDashboardIcon,
    visible: true,
  },
  { id: "inbox", label: "Inbox", icon: InboxIcon, visible: true },
  { id: "customers", label: "Customers", icon: UsersIcon, visible: true },
  { id: "reports", label: "Reports", icon: ChartBarIcon, visible: false },
  { id: "files", label: "Files", icon: FolderIcon, visible: true },
]

export default function SortableHandleVariation() {
  const [sections, setSections] = React.useState(initial)
  return (
    <Sortable
      handle
      value={sections}
      onValueChange={setSections}
      getItemValue={(section) => section.id}
      getItemLabel={(section) => section.label}
    >
      <SortableList<Section>
        aria-label="Sidebar sections"
        className="w-full max-w-sm gap-0 divide-y rounded-xl border"
      >
        {(order) =>
          order.map((section) => {
            const Icon = section.icon
            const id = `section-${section.id}`
            return (
              <SortableItem
                key={section.id}
                value={section.id}
                className="rounded-none border-0 bg-transparent py-1.5 first:rounded-t-xl last:rounded-b-xl data-dragging:bg-card"
              >
                <SortableHandle aria-label={`Reorder ${section.label}`} />
                <Icon className="size-4 text-muted-foreground" />
                <label htmlFor={id} className="flex-1 truncate">
                  {section.label}
                </label>
                <Switch
                  id={id}
                  size="sm"
                  checked={section.visible}
                  onCheckedChange={(visible) =>
                    setSections((all) =>
                      all.map((item) =>
                        item.id === section.id ? { ...item, visible } : item
                      )
                    )
                  }
                />
              </SortableItem>
            )
          })
        }
      </SortableList>
    </Sortable>
  )
}
