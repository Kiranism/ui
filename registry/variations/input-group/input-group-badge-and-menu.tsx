/**
 * @title Input group with a badge and a menu
 * @description Show a primary address badge beside its management menu.
 * @tags form, controls
 */
"use client"

import { useState } from "react"
import { EllipsisIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/components/input-group-control"
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function Particle() {
  const [email, setEmail] = useState("hello@example.com")
  const [status, setStatus] = useState("")
  return (
    <div className="grid w-full max-w-sm gap-2">
      <InputGroup>
        <InputGroupInput
          aria-label="Primary email"
          value={email}
          onChange={(event) => {
            setEmail(event.currentTarget.value)
            setStatus("")
          }}
          placeholder="Enter email"
          type="email"
        />
        <InputGroupAddon align="inline-end">
          {email && <Badge variant="secondary">Primary</Badge>}
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  aria-label="Email actions"
                  size="icon-xs"
                  variant="ghost"
                />
              }
            >
              <EllipsisIcon />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" alignOffset={-4} sideOffset={8}>
              <DropdownMenuItem disabled>Make Primary</DropdownMenuItem>
              <DropdownMenuItem
                variant="destructive"
                onClick={() => {
                  setEmail("")
                  setStatus("Primary email removed from the draft.")
                }}
              >
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </InputGroupAddon>
      </InputGroup>
      <output className="text-sm text-muted-foreground">{status}</output>
    </div>
  )
}
