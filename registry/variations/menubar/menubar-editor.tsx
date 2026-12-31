/**
 * @title Editor menubar
 * @description Choose a heading style or switch paragraph alignment from adjacent menus.
 * @tags navigation, editor
 */
"use client"

import { useState } from "react"
import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
} from "@/components/ui/menubar"

export default function EditorBar() {
  const [style, setStyle] = useState("font-medium")
  const [align, setAlign] = useState("text-left")
  return (
    <div className="grid w-full max-w-xs gap-3">
      <Menubar aria-label="Editor">
        <MenubarMenu onAction={setStyle}>
          <MenubarTrigger>Format</MenubarTrigger>
          <MenubarContent>
            <MenubarItem value="font-medium">Regular</MenubarItem>
            <MenubarItem value="font-bold">Bold</MenubarItem>
            <MenubarItem value="italic">Italic</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu onAction={setAlign}>
          <MenubarTrigger>Align</MenubarTrigger>
          <MenubarContent>
            <MenubarItem value="text-left">Left</MenubarItem>
            <MenubarItem value="text-center">Center</MenubarItem>
            <MenubarItem value="text-right">Right</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <p className={`rounded-lg border p-4 ${style} ${align}`}>Project brief</p>
    </div>
  )
}
