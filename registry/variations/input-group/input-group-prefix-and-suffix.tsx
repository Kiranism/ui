/**
 * @title Input group with prefix and suffix
 * @description Keep the protocol and domain extension visible around an editable domain name.
 * @tags form, controls
 */
"use client"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/registry/components/input-group-control"

export default function SiteAddress() {
  return (
    <InputGroup>
      <InputGroupAddon align="inline-start">
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput
        aria-label="Site name"
        autoCapitalize="none"
        spellCheck={false}
        placeholder="portfolio"
      />
      <InputGroupAddon align="inline-end">
        <InputGroupText>.pages.dev</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  )
}
