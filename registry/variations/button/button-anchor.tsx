/**
 * @title Link rendered as a button
 * @description Follow a native link while keeping the appearance of a primary button.
 * @tags controls, navigation
 */
"use client"

import { Button } from "@/components/ui/button"

export default function DocumentationLinkButton() {
  return (
    <Button render={<a href="https://ui-sdk.dev/docs" />}>
      Read documentation
    </Button>
  )
}
