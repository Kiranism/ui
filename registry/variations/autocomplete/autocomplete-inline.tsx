/**
 * @title Inline completion
 * @description Completes the text as you type; ArrowRight or End accepts it.
 * @tags form, keyboard
 */
"use client"

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteItemText,
  AutocompleteLabel,
  AutocompleteList,
} from "@/registry/components/autocomplete"

const departments = [
  "Customer Success",
  "Engineering",
  "Finance",
  "Marketing",
  "Operations",
  "People",
  "Product",
  "Sales",
]

export default function AutocompleteInline() {
  return (
    <Autocomplete inlineComplete autoHighlight filter="startsWith">
      <div className="flex w-full max-w-xs flex-col gap-2">
        <AutocompleteLabel>Department</AutocompleteLabel>
        <AutocompleteInput placeholder="Type “e” or “p”" />
      </div>
      <AutocompleteContent>
        <AutocompleteList>
          {departments.map((department) => (
            <AutocompleteItem key={department} value={department}>
              <AutocompleteItemText />
            </AutocompleteItem>
          ))}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  )
}
