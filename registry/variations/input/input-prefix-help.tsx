/**
 * @title Input with a prefix and help
 * @description Keep a protocol prefix visible and explain the domain field in a help popover.
 * @tags form, help
 */
"use client"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/components/input-group-control"

import { InfoIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

export default function DomainInputWithHelp() {
  return (
    <InputGroup className="w-full max-w-xs">
      <InputGroupInput
        aria-label="Website domain"
        placeholder="example.com"
        className="ps-0.5"
      />
      <InputGroupAddon aria-hidden="true">https://</InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <Popover openOnHover>
          <PopoverTrigger
            render={
              <Button
                size="icon-xs"
                variant="ghost"
                aria-label="Website domain help"
              />
            }
          >
            <InfoIcon aria-hidden="true" />
          </PopoverTrigger>
          <PopoverContent side="top" className="w-56 max-w-(--available-width)">
            <PopoverTitle>Enter only the domain</PopoverTitle>
            <p>You can omit the protocol and any page path.</p>
          </PopoverContent>
        </Popover>
      </InputGroupAddon>
    </InputGroup>
  )
}
