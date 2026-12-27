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

export default function MenuLinksExample() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Browse resources
      </DropdownMenuTrigger>
      <DropdownMenuContent className="min-w-44">
        {[
          ["Docs", "/docs"],
          ["Component guides", "/docs/components/input"],
          ["Variations", "/variations"],
        ].map(([label, href]) => (
          <DropdownMenuItem key={href} render={<Link href={href} />}>
            {label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
