/**
 * @title View preferences
 * @description Toggle the editor preview and select a display density.
 * @tags navigation, settings
 */
"use client"

import { useState } from "react"
import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarCheckboxItem,
  MenubarRadioGroup,
  MenubarRadioItem,
} from "@/components/ui/menubar"

export default function ViewPreferences() {
  const [visible, setVisible] = useState(true)
  const [density, setDensity] = useState("Compact")
  return (
    <div className="grid w-full max-w-xs gap-3">
      <Menubar aria-label="Workspace">
        <MenubarMenu>
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarContent>
            <MenubarCheckboxItem checked={visible} onCheckedChange={setVisible}>
              Show preview
            </MenubarCheckboxItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>Density</MenubarTrigger>
          <MenubarContent>
            <MenubarRadioGroup value={density} onValueChange={setDensity}>
              {["Compact", "Comfortable"].map((value) => (
                <MenubarRadioItem key={value} value={value}>
                  {value}
                </MenubarRadioItem>
              ))}
            </MenubarRadioGroup>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      {visible && (
        <div
          className={`rounded-lg bg-muted text-sm ${density === "Compact" ? "p-2" : "p-5"}`}
        >
          Preview · {density}
        </div>
      )}
    </div>
  )
}
