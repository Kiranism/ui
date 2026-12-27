/**
 * @title URL bar with a favorite toggle
 * @description Compose a protocol prefix, information popover, and favorite action around a URL field.
 * @tags form, navigation
 */
"use client"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/components/input-group-control"

import * as React from "react"
import { InfoIcon, StarIcon } from "lucide-react"

import { Toggle } from "@ui-sdk/react/toggle"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

export default function UrlBarInput() {
  const [favorite, setFavorite] = React.useState(false)

  return (
    <InputGroup className="w-full max-w-sm rounded-full">
      <InputGroupInput
        aria-label="Page address"
        defaultValue="reports.example"
        className="ps-0.5"
      />
      <InputGroupAddon className="gap-1.5">
        <Popover>
          <PopoverTrigger
            render={
              <Button
                size="icon-xs"
                variant="secondary"
                aria-label="Page address information"
              />
            }
          >
            <InfoIcon aria-hidden="true" />
          </PopoverTrigger>
          <PopoverContent
            align="start"
            className="w-60 max-w-(--available-width)"
          >
            <PopoverTitle>Page address</PopoverTitle>
            <PopoverDescription>
              The protocol is supplied by the address bar.
            </PopoverDescription>
          </PopoverContent>
        </Popover>
        <span aria-hidden="true">https://</span>
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <Toggle
          className={buttonVariants({
            size: "icon-xs",
            variant: "ghost",
          })}
          aria-label="Favorite page"
          pressed={favorite}
          onPressedChange={setFavorite}
        >
          <StarIcon
            aria-hidden="true"
            className={favorite ? "fill-current text-primary" : undefined}
          />
        </Toggle>
      </InputGroupAddon>
    </InputGroup>
  )
}
