/**
 * @title Bookmark toggle with feedback
 * @description Save or remove a bookmark with a tooltip and a success toast beside the toggle.
 * @tags controls, feedback
 */
"use client"

import * as React from "react"
import {
  Toast,
  ToastRegion,
  ToastTitle,
  createToaster,
} from "@ui-sdk/react/toast"
import { BookmarkIcon, CheckIcon } from "lucide-react"

import { Toggle } from "@/components/ui/toggle"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export default function BookmarkToggle() {
  const [notifications] = React.useState(() => createToaster())
  const [saved, setSaved] = React.useState(false)

  React.useEffect(
    () => () => {
      notifications.dismiss()
    },
    [notifications]
  )

  return (
    <div className="relative">
      <Tooltip type="label">
        <TooltipTrigger
          render={
            <Toggle
              aria-label={saved ? "Remove bookmark" : "Add bookmark"}
              pressed={saved}
              onPressedChange={(pressed) => {
                setSaved(pressed)
                if (pressed)
                  notifications.success("Bookmark saved", {
                    id: "bookmark",
                    duration: 2000,
                  })
                else notifications.dismiss("bookmark")
              }}
            />
          }
        >
          <BookmarkIcon
            aria-hidden="true"
            className={saved ? "fill-current" : undefined}
          />
        </TooltipTrigger>
        <TooltipContent>
          {saved ? "Remove bookmark" : "Add bookmark"}
        </TooltipContent>
      </Tooltip>
      <ToastRegion
        toaster={notifications}
        shortcut={null}
        maxVisible={1}
        className="pointer-events-none absolute start-1/2 top-full z-10 m-0 mt-2 w-max -translate-x-1/2 border-0 bg-transparent p-0"
      >
        {() => (
          <Toast className="flex items-center gap-1.5 rounded-md border bg-popover px-2.5 py-1.5 text-xs shadow-sm data-ending-style:opacity-0 motion-safe:transition-opacity">
            <CheckIcon aria-hidden="true" className="size-3.5" />
            <ToastTitle />
          </Toast>
        )}
      </ToastRegion>
    </div>
  )
}
