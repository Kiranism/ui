/**
 * @title Popover with close controls
 * @description Dismiss an informational popover from a labeled icon or a footer button.
 * @tags overlay, feedback
 */
"use client"

import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

import { PopoverClose } from "@ui-sdk/react/popover"
import { XIcon } from "lucide-react"

export default function CloseablePopover() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        Recent notifications
      </PopoverTrigger>
      <PopoverContent className="max-w-(--available-width)">
        <PopoverClose
          render={
            <Button
              variant="ghost"
              size="icon-xs"
              className="absolute end-2 top-2"
              aria-label="Dismiss notification panel"
            />
          }
        >
          <XIcon aria-hidden="true" />
        </PopoverClose>
        <PopoverTitle className="pe-7">Notifications</PopoverTitle>
        <PopoverDescription>
          You are caught up on workspace updates.
        </PopoverDescription>
        <PopoverClose
          render={<Button variant="outline" size="sm" className="self-end" />}
        >
          Close notifications
        </PopoverClose>
      </PopoverContent>
    </Popover>
  )
}
