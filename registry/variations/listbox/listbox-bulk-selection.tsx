/**
 * @title Select export columns
 * @description Choose a range of fields or toggle the full list with one action.
 * @tags multiple, export, bulk
 */
"use client"
import * as React from "react"
import { Button } from "@/components/ui/button"
import {
  Listbox,
  ListboxItem,
  ListboxItemIndicator,
} from "@/registry/components/listbox"

const fields = ["Email", "Company", "Plan", "Last active", "Renewal date"]
export default function ListboxBulkSelection() {
  const [selected, setSelected] = React.useState(["Email", "Plan"])
  const all = selected.length === fields.length
  return (
    <div className="grid w-full max-w-xs gap-2">
      <div className="flex items-center justify-between gap-2">
        <span role="status" className="text-sm font-medium">
          {selected.length} of {fields.length} fields
        </span>
        <Button
          size="xs"
          variant="outline"
          onClick={() => setSelected(all ? [] : fields)}
        >
          {all ? "Clear all" : "Select all"}
        </Button>
      </div>
      <Listbox
        multiple
        aria-label="Export columns"
        value={selected}
        onValueChange={setSelected}
        className="border p-1"
      >
        {fields.map((field) => (
          <ListboxItem key={field} value={field}>
            {field}
            <ListboxItemIndicator />
          </ListboxItem>
        ))}
      </Listbox>
      <p className="text-xs text-muted-foreground">
        Hold Shift to select a range or Ctrl / ⌘ to add a field.
      </p>
    </div>
  )
}
