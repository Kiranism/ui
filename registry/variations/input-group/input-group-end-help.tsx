/**
 * @title Input group with end help
 * @description Show password requirements from an inline help trigger.
 * @tags form, controls
 */
"use client"

import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
} from "@/registry/components/input-group-control"

export default function PassphraseHelp() {
  return (
    <InputGroup>
      <InputGroupInput
        type="password"
        aria-label="New password"
        minLength={12}
        autoComplete="new-password"
        data-agent-secret
        placeholder="New password"
      />
      <InputGroupAddon align="inline-end">
        <Popover>
          <PopoverTrigger render={<Button variant="ghost" size="xs" />}>
            Requirements
          </PopoverTrigger>
          <PopoverContent
            aria-label="Password requirements"
            className="w-60 text-sm"
          >
            <p>
              Use 12 or more characters. Try a phrase with several unrelated
              words.
            </p>
          </PopoverContent>
        </Popover>
      </InputGroupAddon>
    </InputGroup>
  )
}
