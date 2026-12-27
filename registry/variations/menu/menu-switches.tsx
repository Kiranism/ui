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

export default function Particle() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Open menu
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <MenuSwitchItem defaultChecked value="auto-save">
          Auto save
        </MenuSwitchItem>
        <MenuSwitchItem value="notifications">Notifications</MenuSwitchItem>
        <MenuSwitchItem defaultChecked value="dark-mode">
          Dark mode
        </MenuSwitchItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
