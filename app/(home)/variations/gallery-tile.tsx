"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import {
  ArrowUpRightIcon,
  BookmarkIcon,
  MonitorIcon,
  SmartphoneIcon,
} from "lucide-react"

import { VariationDemo } from "@/components/docs/variation-board"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Toggle } from "@/components/ui/toggle"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/components/segmented-control"
import { cn } from "@/lib/utils"
import { usage } from "@/lib/usage"
import type { Variation } from "@/registry/__index__"

const colors = [
  "bg-rose-50/80 dark:bg-rose-400/10",
  "bg-emerald-50 dark:bg-emerald-400/10",
  "bg-orange-50 dark:bg-orange-400/10",
  "bg-violet-50 dark:bg-violet-400/10",
  "bg-blue-50 dark:bg-blue-400/10",
  "bg-slate-100 dark:bg-slate-400/10",
]

function Thumbnail({ item }: { item: Variation }) {
  const frame = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)
  // Demos have different natural heights and can grow after their lazy
  // import resolves. Fit them without changing their internal breakpoints.
  useEffect(() => {
    const box = frame.current!
    const demo = content.current!
    const observer = new ResizeObserver(() => {
      const scale = Math.min(
        1,
        box.clientWidth / Math.max(demo.scrollWidth, 1),
        box.clientHeight / Math.max(demo.scrollHeight, 1)
      )
      demo.style.transform = `scale(${scale})`
    })
    observer.observe(box)
    observer.observe(demo)
    return () => observer.disconnect()
  }, [])
  return (
    <div
      ref={frame}
      inert
      aria-hidden="true"
      className="pointer-events-none absolute inset-[11%] flex items-center justify-center"
    >
      <div ref={content} className="w-72 shrink-0">
        <VariationDemo item={item} />
      </div>
    </div>
  )
}

export function GalleryTile({
  item,
  family,
  position,
  list,
  highlighted,
  saved,
  onSave,
}: {
  item: Variation
  family: string
  position: number
  list: boolean
  highlighted: boolean
  saved: boolean
  onSave: () => void
}) {
  const [open, setOpen] = useState(false)
  const [phone, setPhone] = useState(false)
  const href = `/variation-preview/${item.name}`
  return (
    <li
      id={item.name}
      className={cn(
        "min-w-0 scroll-mt-24 rounded-2xl target:ring-2 target:ring-ring target:ring-offset-4 target:ring-offset-background",
        list && "flex items-center gap-4 py-3 sm:gap-6",
        highlighted && "ring-2 ring-ring ring-offset-4 ring-offset-background"
      )}
    >
      <Dialog
        open={open}
        onOpenChange={(value) => {
          setOpen(value)
          if (value) {
            setPhone(false)
            usage("variation_open", { item: item.name })
          }
        }}
      >
        <div
          className={cn(
            "relative isolate overflow-hidden rounded-xl sm:rounded-2xl",
            colors[position % colors.length],
            list
              ? "h-20 w-28 shrink-0 sm:h-28 sm:w-48"
              : "h-36 min-[460px]:h-44 sm:h-56 lg:h-60"
          )}
        >
          <Thumbnail item={item} />
          <DialogTrigger
            aria-label={`Preview ${item.title}`}
            className="absolute inset-0 cursor-pointer rounded-[inherit] transition-colors duration-150 outline-none hover:bg-foreground/[0.035] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
          />
        </div>
        <DialogContent className="max-h-[94dvh] min-w-0 gap-3 overflow-y-auto overscroll-contain p-4 motion-reduce:animate-none sm:max-w-3xl sm:p-6">
          <div className="flex min-w-0 items-center justify-between gap-3 pe-7">
            <DialogTitle className="min-w-0 leading-snug text-balance">
              {item.title}
            </DialogTitle>
            <SegmentedControl
              aria-label="Preview width"
              className="hidden shrink-0 sm:flex"
              value={phone ? "phone" : "desktop"}
              onValueChange={(value) => setPhone(value === "phone")}
            >
              <SegmentedControlItem
                aria-label="Desktop preview"
                value="desktop"
              >
                <MonitorIcon aria-hidden />
              </SegmentedControlItem>
              <SegmentedControlItem aria-label="Phone preview" value="phone">
                <SmartphoneIcon aria-hidden />
              </SegmentedControlItem>
            </SegmentedControl>
          </div>
          <DialogDescription>{item.description}</DialogDescription>
          {open && (
            <iframe
              title={`${item.title} preview and code`}
              src={href + "?embed=1"}
              className={cn(
                "mx-auto h-[min(60dvh,35rem)] w-full rounded-lg",
                phone && "max-w-[390px] border"
              )}
            />
          )}
          <Link
            prefetch={false}
            href={href}
            className="inline-flex w-fit items-center gap-1 text-sm font-medium hover:underline"
          >
            Open full example{" "}
            <ArrowUpRightIcon aria-hidden className="size-4" />
          </Link>
        </DialogContent>
      </Dialog>
      <div
        className={cn(
          "flex min-w-0 flex-1 items-start justify-between gap-1",
          !list && "mt-3"
        )}
      >
        <div className="grid min-w-0 gap-1">
          <h2 className="text-[13px] leading-snug font-medium tracking-tight sm:text-[15px]">
            <Link
              data-component-family={item.component}
              prefetch={false}
              href={href}
              className="block rounded-sm hover:underline"
            >
              {item.title}
            </Link>
          </h2>
          <Link
            prefetch={false}
            href={`/variations?component=${item.component}${list ? "&view=list" : ""}`}
            className="w-fit text-xs text-muted-foreground hover:text-foreground hover:underline sm:text-[13px]"
          >
            {family}
          </Link>
          {list && (
            <p className="mt-0.5 hidden text-sm text-muted-foreground sm:block">
              {item.description}
            </p>
          )}
        </div>
        <Toggle
          aria-label={`Save ${item.title}`}
          pressed={saved}
          onPressedChange={onSave}
          className="-me-1.5 -mt-1.5 size-9 shrink-0 px-0 text-muted-foreground transition-colors aria-pressed:bg-transparent aria-pressed:text-foreground"
        >
          <BookmarkIcon
            aria-hidden
            className={cn("size-4", saved && "fill-current")}
          />
        </Toggle>
      </div>
    </li>
  )
}
