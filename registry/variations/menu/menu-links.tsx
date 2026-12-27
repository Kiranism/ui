/**
 * @title Menu with links
 * @description Navigate to documentation or the variations gallery from a menu item.
 * @tags menu, navigation, controls
 */
"use client"

import Link from "next/link"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function Particle() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Open menu
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem render={<Link href="/docs" />}>Docs</DropdownMenuItem>
        <DropdownMenuItem render={<Link href="/variations" />}>
          Variations
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
