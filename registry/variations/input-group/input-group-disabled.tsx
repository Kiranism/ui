/**
 * @title Disabled input group
 * @description Disable the field and its adjoining action.
 * @tags form, controls
 */
"use client"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/components/input-group-control"
import { LockKeyhole } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function LockedInvitation() {
  return (
    <InputGroup>
      <InputGroupAddon>
        <LockKeyhole aria-hidden="true" />
      </InputGroupAddon>
      <InputGroupInput
        disabled
        type="email"
        aria-label="Invitation recipient"
        placeholder="Invitations paused"
      />
      <InputGroupAddon align="inline-end">
        <Button size="xs" disabled>
          Invite
        </Button>
      </InputGroupAddon>
    </InputGroup>
  )
}
