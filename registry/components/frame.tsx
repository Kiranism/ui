import type { ComponentProps } from "react"
import { cn } from "@/lib/utils"

function Frame({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="frame"
      className={cn(
        "flex min-w-0 flex-col rounded-2xl bg-muted/70 p-1 [&>[data-slot=frame-panel]+[data-slot=frame-panel]]:mt-1",
        className
      )}
      {...props}
    />
  )
}

function FrameHeader({ className, ...props }: ComponentProps<"header">) {
  return (
    <header
      data-slot="frame-header"
      className={cn("flex flex-col gap-1 px-4 py-3", className)}
      {...props}
    />
  )
}

function FrameTitle({ className, ...props }: ComponentProps<"h2">) {
  return (
    <h2
      data-slot="frame-title"
      className={cn("text-sm font-semibold", className)}
      {...props}
    />
  )
}

function FrameDescription({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      data-slot="frame-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

function FramePanel({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="frame-panel"
      className={cn(
        "grid gap-1 rounded-xl border bg-background p-4 shadow-xs",
        className
      )}
      {...props}
    />
  )
}

function FrameFooter({ className, ...props }: ComponentProps<"footer">) {
  return (
    <footer
      data-slot="frame-footer"
      className={cn("px-4 py-3 text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

function CardFrame({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card-frame"
      className={cn(
        "flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-muted/50 shadow-xs [&>[data-slot=card]]:m-0 [&>[data-slot=card]]:shadow-none [&>[data-slot=card]]:ring-0 [&>[data-slot=card]:not(:first-child)]:border-t [&>[data-slot=card]:not(:last-child)]:border-b",
        className
      )}
      {...props}
    />
  )
}

function CardFrameHeader({ className, ...props }: ComponentProps<"header">) {
  return (
    <header
      data-slot="card-frame-header"
      className={cn(
        "grid auto-rows-min gap-1 px-4 py-3 has-[>[data-slot=card-frame-action]]:grid-cols-[minmax(0,1fr)_auto]",
        className
      )}
      {...props}
    />
  )
}

function CardFrameAction({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card-frame-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-center justify-self-end",
        className
      )}
      {...props}
    />
  )
}

function CardFrameFooter({ className, ...props }: ComponentProps<"footer">) {
  return (
    <footer
      data-slot="card-frame-footer"
      className={cn("px-4 py-3 text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  CardFrame,
  CardFrameAction,
  CardFrameFooter,
  CardFrameHeader,
  Frame,
  FrameDescription,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
}
