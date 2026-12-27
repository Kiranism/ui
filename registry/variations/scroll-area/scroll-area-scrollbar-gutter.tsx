/**
 * @title Horizontal scroll area with a gutter
 * @description Reserve space below the cards so the scrollbar never overlays them.
 * @tags layout, scrolling
 */
"use client"

import {
  ScrollArea,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from "@ui-sdk/react/scroll-area"

const quarters = ["Jan–Mar", "Apr–Jun", "Jul–Sep", "Oct–Dec"]

export default function ReportStrip() {
  return (
    <ScrollArea
      className="relative w-full max-w-sm min-w-0 overflow-hidden rounded-lg border"
      type="auto"
    >
      <ScrollAreaViewport
        tabIndex={0}
        aria-label="Quarterly reports"
        className="w-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      >
        <ul className="flex w-max gap-3 p-3 pb-6">
          {quarters.map((period) => (
            <li
              key={period}
              className="w-32 rounded-lg border bg-muted/50 p-3 text-sm"
            >
              <span className="block font-medium">{period}</span>
              <span className="text-muted-foreground">Report period</span>
            </li>
          ))}
        </ul>
      </ScrollAreaViewport>
      <ScrollAreaScrollbar
        orientation="horizontal"
        className="absolute inset-x-1 bottom-0 flex h-2.5 touch-none p-0.5 opacity-0 data-[visible]:opacity-100"
      >
        <ScrollAreaThumb className="flex-1 rounded-full bg-border" />
      </ScrollAreaScrollbar>
    </ScrollArea>
  )
}
