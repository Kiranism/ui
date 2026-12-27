"use client"

import type { ComponentProps } from "react"

import { XIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DrawerClose, DrawerContent } from "@/components/ui/drawer"
import { cn } from "@/lib/utils"

function DrawerSurface({
  className,
  children,
  inset = false,
  closeButton = false,
  ...props
}: ComponentProps<typeof DrawerContent> & {
  inset?: boolean
  closeButton?: boolean
}) {
  return (
    <DrawerContent
      className={cn(
        "data-[swipe-axis=x]:w-[min(88vw,26rem)] data-[swipe-axis=x]:sm:max-w-md",
        inset &&
          "bg-transparent data-[swipe-direction=down]:border-t-0 data-[swipe-direction=left]:border-r-0 data-[swipe-direction=right]:border-l-0 data-[swipe-direction=up]:border-b-0",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "relative flex min-h-0 flex-1 flex-col overflow-hidden",
          inset && "m-2 rounded-xl border bg-popover shadow-lg sm:m-3"
        )}
      >
        {children}
        {closeButton && (
          <DrawerClose
            render={
              <Button
                aria-label="Close drawer"
                title="Close"
                size="icon-sm"
                variant="ghost"
                className="absolute end-2 top-2"
              />
            }
          >
            <XIcon aria-hidden="true" />
          </DrawerClose>
        )}
      </div>
    </DrawerContent>
  )
}

function DrawerBody({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-3",
        className
      )}
      {...props}
    />
  )
}

export { DrawerBody, DrawerSurface }
