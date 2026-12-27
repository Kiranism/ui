/**
 * @title Menu with switch items
 * @description Toggle settings with switch styling and checkbox menu semantics.
 * @tags menu, navigation, controls
 */
"use client"

import { MenuSwitchItem } from "@/registry/components/menu-switch-item"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function MenuSwitchesExample() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Email alerts
      </DropdownMenuTrigger>
      <DropdownMenuContent className="min-w-44">
        {["Weekly summary", "Product news", "Reply alerts"].map(
          (label, index) => (
            <MenuSwitchItem
              key={label}
              value={label}
              defaultChecked={index === 0}
            >
              {label}
            </MenuSwitchItem>
          )
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
