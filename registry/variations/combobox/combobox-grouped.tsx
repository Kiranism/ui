/**
 * @title Grouped combobox
 * @description Search across labeled categories and hide groups that have no matching options.
 * @tags form, filter
 */
"use client"

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"

import { Fragment } from "react"

import {
  ComboboxGroup,
  ComboboxLabel,
  ComboboxSeparator,
} from "@/components/ui/combobox"

const groups = [
  { label: "Status", items: ["Open", "In progress", "Closed"] },
  { label: "Priority", items: ["Urgent", "High", "Normal"] },
  { label: "Team", items: ["Design", "Engineering", "Support"] },
]

export default function GroupedTagsCombobox() {
  return (
    <div className="w-full max-w-xs">
      <Combobox>
        <ComboboxInput
          aria-label="Search issue tags"
          placeholder="Choose an issue tag"
          showTrigger={false}
        />
        <ComboboxContent>
          <ComboboxEmpty>No matching tags.</ComboboxEmpty>
          <ComboboxList>
            {groups.map((group, index) => (
              <Fragment key={group.label}>
                {index > 0 && <ComboboxSeparator />}
                <ComboboxGroup>
                  <ComboboxLabel>{group.label}</ComboboxLabel>
                  {group.items.map((item) => (
                    <ComboboxItem key={item} value={item}>
                      {item}
                    </ComboboxItem>
                  ))}
                </ComboboxGroup>
              </Fragment>
            ))}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}
