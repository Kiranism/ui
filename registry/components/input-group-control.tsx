"use client"

import type { ComponentProps } from "react"
import { InputGroup as Group } from "@ui-sdk/react/input"
import {
  InputGroup as StyledGroup,
  InputGroupAddon as StyledAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"

// Keep the shadcn slots and styling. The SDK group handles presses on
// surrounding text and leaves interactive children and their focus alone.
function InputGroup(props: ComponentProps<typeof StyledGroup>) {
  return <Group render={<StyledGroup {...props} />} />
}

function InputGroupAddon(props: ComponentProps<typeof StyledAddon>) {
  return <StyledAddon onClick={undefined} {...props} />
}

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
}
