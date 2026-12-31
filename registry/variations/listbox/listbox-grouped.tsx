/**
 * @title Destinations grouped by workspace
 * @description Keep related folders together and let people deselect the current destination.
 * @tags grouped, folders, selection
 */
"use client"
import { FolderIcon } from "lucide-react"
import {
  Listbox,
  ListboxItem,
  ListboxItemIndicator,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxSeparator,
} from "@/registry/components/listbox"

export default function ListboxGrouped() {
  return (
    <Listbox
      aria-label="Move to folder"
      defaultValue="Design"
      deselectable
      className="w-full max-w-xs border p-1"
    >
      <ListboxGroup>
        <ListboxGroupLabel>Personal</ListboxGroupLabel>
        {["Drafts", "Archive"].map((name) => (
          <ListboxItem key={name} value={name}>
            <FolderIcon aria-hidden />
            {name}
            <ListboxItemIndicator />
          </ListboxItem>
        ))}
      </ListboxGroup>
      <ListboxSeparator />
      <ListboxGroup>
        <ListboxGroupLabel>Shared</ListboxGroupLabel>
        {["Design", "Research", "Operations"].map((name) => (
          <ListboxItem key={name} value={name}>
            <FolderIcon aria-hidden />
            {name}
            <ListboxItemIndicator />
          </ListboxItem>
        ))}
      </ListboxGroup>
    </Listbox>
  )
}
