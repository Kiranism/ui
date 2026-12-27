/**
 * @title Input group with an inner label
 * @description Place a clickable email label and help within the group.
 * @tags form, controls
 */
"use client"

import { useId } from "react"
import { InfoIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/components/input-group-control"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export default function Particle() {
  const id = useId()
  return (
    <InputGroup>
      <InputGroupInput id={id} placeholder="team@example.com" type="email" />
      <InputGroupAddon align="block-start">
        <Label className="text-foreground" htmlFor={id}>
          Email
        </Label>
        <Popover openOnHover>
          <PopoverTrigger
            aria-label="Email information"
            className="ml-auto"
            render={<Button className="-m-1" size="icon-xs" variant="ghost" />}
          >
            <InfoIcon />
          </PopoverTrigger>
          <PopoverContent aria-label="Email information" side="top">
            <p>We&apos;ll use this to send you notifications</p>
          </PopoverContent>
        </Popover>
      </InputGroupAddon>
    </InputGroup>
  )
}
