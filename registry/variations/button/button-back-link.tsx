/**
 * @title Back link button
 * @description Pair a link-style button with a backward chevron.
 * @tags controls, navigation
 */
"use client"

import { Button } from "@/components/ui/button"

import { ChevronLeftIcon } from "lucide-react"

export default function BackLinkButton() {
  return (
    <Button variant="link" render={<a href="https://ui-sdk.dev/docs" />}>
      <ChevronLeftIcon aria-hidden="true" className="rtl:rotate-180" />
      Back to docs
    </Button>
  )
}
