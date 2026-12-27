/**
 * @title Input group with a badge and a menu
 * @description Show a primary address badge beside its management menu.
 * @tags form, controls
 */
"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
} from "@/registry/components/input-group-control"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const contacts = ["billing@studio.test", "accounts@studio.test"]
export default function PrimaryContact() {
  const [active, setActive] = useState(contacts[0])
  return (
    <InputGroup>
      <InputGroupInput
        aria-label="Primary email"
        readOnly
        value={active}
        type="email"
      />
      <InputGroupAddon align="inline-end">
        <Badge variant="secondary">Primary</Badge>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                size="icon-xs"
                variant="ghost"
                aria-label="Change primary email"
              />
            }
          >
            <ChevronDown aria-hidden="true" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuRadioGroup value={active} onValueChange={setActive}>
              {contacts.map((email) => (
                <DropdownMenuRadioItem key={email} value={email}>
                  {email}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </InputGroupAddon>
    </InputGroup>
  )
}
