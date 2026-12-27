/**
 * @title Menu with checkboxes
 * @description Toggle autosave and notifications independently while the menu stays open.
 * @tags menu, navigation, controls
 */
"use client"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function MenuCheckboxesExample() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Editor preferences
      </DropdownMenuTrigger>
      <DropdownMenuContent className="min-w-44">
        {["Save automatically", "Receive notifications"].map((label, index) => (
          <DropdownMenuCheckboxItem
            closeOnSelect={false}
            key={label}
            defaultChecked={index === 0}
          >
            {label}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
