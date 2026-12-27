"use client"

import { useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { position } from "@ui-sdk/core"
import {
  Toast,
  ToastDescription,
  ToastRegion,
  ToastTitle,
  type Toaster,
} from "@ui-sdk/react/toast"

import { cn } from "@/lib/utils"

function ShakeOnRepeat({
  revision,
  children,
}: {
  revision?: number
  children: ReactNode
}) {
  const content = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (
      !revision ||
      revision < 2 ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    )
      return
    const animation = content.current?.animate?.(
      [
        { transform: "translateX(0)" },
        { transform: "translateX(-4px)" },
        { transform: "translateX(4px)" },
        { transform: "translateX(0)" },
      ],
      { duration: 220, easing: "ease-out" }
    )
    return () => animation?.cancel()
  }, [revision])
  return <div ref={content}>{children}</div>
}

function AnchoredToast({
  anchor,
  compact,
  error,
  revision,
}: {
  anchor: HTMLElement
  compact: boolean
  error: boolean
  revision?: number
}) {
  const [element, setElement] = useState<HTMLElement | null>(null)
  useLayoutEffect(() => {
    if (element)
      return position(anchor, element, {
        side: "top",
        align: "center",
        sideOffset: 6,
      })
  }, [anchor, element])

  return (
    <Toast
      ref={setElement}
      className="pointer-events-none z-50 w-max max-w-[min(18rem,calc(100vw-1.5rem))]"
    >
      <ShakeOnRepeat revision={error ? revision : undefined}>
        <div
          className={cn(
            "grid gap-1 rounded-lg border bg-popover px-3 py-2 text-sm text-popover-foreground shadow-md",
            compact && "px-2 py-1 text-xs",
            error && "border-destructive/40 text-destructive"
          )}
        >
          <ToastTitle className="font-medium" />
          {!compact && (
            <ToastDescription className="text-xs text-muted-foreground" />
          )}
        </div>
      </ShakeOnRepeat>
    </Toast>
  )
}

function AnchoredToaster({
  anchor,
  toaster,
  compact = false,
}: {
  anchor: HTMLElement | null
  toaster: Toaster<ReactNode>
  compact?: boolean
}) {
  return (
    <ToastRegion
      toaster={toaster}
      maxVisible={1}
      shortcut={null}
      aria-label="Button notifications"
      className="pointer-events-none fixed inset-0 z-50 m-0 h-full max-h-none w-full max-w-none overflow-visible border-0 bg-transparent p-0"
    >
      {(item) =>
        anchor ? (
          <AnchoredToast
            anchor={anchor}
            compact={compact}
            error={item.type === "error"}
            revision={typeof item.data === "number" ? item.data : undefined}
          />
        ) : null
      }
    </ToastRegion>
  )
}

export { AnchoredToaster, ShakeOnRepeat }
