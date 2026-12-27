/**
 * @title Input with a trailing spinner
 * @description Show a progress indicator alongside an unavailable search field.
 * @tags form, loading
 */
"use client"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/components/input-group-control"

import { Spinner } from "@/components/ui/spinner"

export default function LoadingSearchField() {
  return (
    <InputGroup className="w-full max-w-xs">
      <InputGroupInput
        aria-label="Search reports"
        type="search"
        placeholder="Searching reports…"
        disabled
      />
      <InputGroupAddon align="inline-end">
        <Spinner
          aria-label="Searching reports"
          className="motion-reduce:animate-none"
        />
      </InputGroupAddon>
    </InputGroup>
  )
}
