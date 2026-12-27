/**
 * @title Button with a shortcut indicator
 * @description Show the familiar print shortcut beside the print action.
 * @tags controls, keyboard
 */
"use client"

import { Button } from "@/components/ui/button"

import { PrinterIcon } from "lucide-react"

import { Kbd, KbdGroup } from "@/components/ui/kbd"

export default function PrintButton() {
  return (
    <Button variant="outline" onClick={() => window.print()}>
      <PrinterIcon aria-hidden="true" />
      Print
      <KbdGroup aria-hidden="true" className="ms-1">
        <Kbd>⌘</Kbd>
        <Kbd>P</Kbd>
      </KbdGroup>
    </Button>
  )
}
