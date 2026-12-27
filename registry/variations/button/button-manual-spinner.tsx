/**
 * @title Loading button with a manual spinner
 * @description Show a spinner alongside the label and disable repeated activation while loading.
 * @tags controls, loading
 */
"use client"

import { Button } from "@/components/ui/button"

import { Spinner } from "@/components/ui/spinner"

export default function ManualLoadingButton() {
  return (
    <Button disabled aria-busy="true">
      <Spinner aria-hidden="true" className="motion-reduce:animate-none" />
      Saving changes
    </Button>
  )
}
