"use client"

import * as React from "react"
import { Button as RailButton } from "@ui-sdk/react/button"
import { useShortcut } from "@ui-sdk/react/shortcuts"
import { ChevronsRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet"
import {
  Drawer,
  DrawerContent,
  DrawerSwipeHandle,
  DrawerTitle,
} from "@/components/ui/drawer"

const INFOBAR_WIDTH = "22rem"
const INFOBAR_KEYBOARD_SHORTCUT = "mod+i"
const MOBILE_BREAKPOINT = 768
/** How much of a docked mobile drawer shows when it's down to its status bar. */
const DOCK_PEEK = "4.25rem"

/** Where a docked mobile drawer rests: just its status bar, or open beside the page. */
export type InfobarDock = "peek" | "expanded"

export type InfobarLink = { title: string; url: string }

export type InfobarSection = {
  title: string
  description?: string
  links?: InfobarLink[]
}

/** What the infobar explains: usually set per page via `setData`. */
export type InfobarData = {
  title: string
  sections: InfobarSection[]
}

type InfobarContextValue = {
  state: "expanded" | "collapsed"
  /** What the panel shows, like `"help"`, or another view the app adds. */
  view: string
  setView: (view: string) => void
  /** Shows `view`, or closes the panel when it's already showing it. */
  toggleView: (view: string) => void
  /** Whether the current view stays open across pages and beside the page on mobile. */
  persistent: boolean
  open: boolean
  setOpen: (open: boolean) => void
  openMobile: boolean
  setOpenMobile: (open: boolean) => void
  isMobile: boolean
  /** Where the docked mobile drawer of a persistent view rests. */
  dock: InfobarDock
  setDock: (dock: InfobarDock) => void
  toggleInfobar: () => void
  data: InfobarData | null
  setData: (data: InfobarData | null) => void
}

const InfobarContext = React.createContext<InfobarContextValue | null>(null)

function useInfobar() {
  const context = React.useContext(InfobarContext)
  if (!context) {
    throw new Error("useInfobar must be used within an InfobarProvider.")
  }
  return context
}

function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean>()

  React.useEffect(() => {
    const query = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const onChange = () => setIsMobile(query.matches)
    onChange()
    query.addEventListener("change", onChange)
    return () => query.removeEventListener("change", onChange)
  }, [])

  return isMobile
}

function InfobarProvider({
  defaultOpen = false,
  open: openProp,
  onOpenChange,
  view: viewProp,
  onViewChange,
  persistentViews = [],
  shortcut = INFOBAR_KEYBOARD_SHORTCUT,
  resetKey,
  className,
  style,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
  /** What the panel shows: `"help"` (the default), or another view the app adds. */
  view?: string
  onViewChange?: (view: string) => void
  /**
   * Views that stay open when `resetKey` changes, and sit beside the page on
   * mobile instead of in a modal sheet, like an assistant that works on it.
   */
  persistentViews?: string[]
  /** Toggles the help view. `null` turns it off. */
  shortcut?: string | null
  /**
   * When this changes (e.g. the current pathname) the infobar clears its
   * data and, unless its view is persistent, closes, so help from one page
   * never lingers on the next.
   */
  resetKey?: string
}) {
  const measuredIsMobile = useIsMobile()
  const isMobile = measuredIsMobile ?? false
  const [openMobile, setOpenMobile] = React.useState(false)
  const [data, setData] = React.useState<InfobarData | null>(null)
  const [dock, setDock] = React.useState<InfobarDock>("expanded")

  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const open = openProp ?? internalOpen
  const setOpen = React.useCallback(
    (value: boolean) => {
      if (isMobile) setOpenMobile(value)
      if (onOpenChange) onOpenChange(value)
      else setInternalOpen(value)
    },
    [isMobile, onOpenChange]
  )

  const toggleInfobar = React.useCallback(() => {
    if (isMobile) setOpenMobile((value) => !value)
    else setOpen(!open)
  }, [isMobile, open, setOpen])

  const [internalView, setInternalView] = React.useState("help")
  const view = viewProp ?? internalView
  const setView = React.useCallback(
    (next: string) => {
      if (onViewChange) onViewChange(next)
      else setInternalView(next)
    },
    [onViewChange]
  )
  const persistent = persistentViews.includes(view)

  const isOpen = isMobile ? openMobile : open
  const toggleView = React.useCallback(
    (next: string) => {
      if (isOpen && view === next) {
        setOpen(false)
        return
      }
      setView(next)
      setOpen(true)
    },
    [isOpen, view, setOpen, setView]
  )

  // A parent that owns `open` can open the panel on mobile too.
  const [previousOpenProp, setPreviousOpenProp] = React.useState(openProp)
  if (openProp !== previousOpenProp) {
    setPreviousOpenProp(openProp)
    if (isMobile && openProp !== undefined) setOpenMobile(openProp)
  }

  // Carry the open state across the breakpoint, but never pop the mobile
  // sheet open on first load. Adjusted during render, not in an effect.
  const [previousIsMobile, setPreviousIsMobile] =
    React.useState(measuredIsMobile)
  if (measuredIsMobile !== previousIsMobile) {
    setPreviousIsMobile(measuredIsMobile)
    if (previousIsMobile !== undefined && measuredIsMobile !== undefined) {
      if (measuredIsMobile) setOpenMobile(open)
      else if (!onOpenChange) setInternalOpen(openMobile)
    }
  }

  useShortcut(shortcut, () => toggleView("help"), {
    description: "Toggle help panel",
  })

  // A new resetKey (e.g. pathname) clears the data and, unless the view is
  // persistent, closes the panel.
  const [previousResetKey, setPreviousResetKey] = React.useState(resetKey)
  if (resetKey !== previousResetKey) {
    setPreviousResetKey(resetKey)
    setData(null)
    if (!persistent) {
      setOpenMobile(false)
      if (!onOpenChange) setInternalOpen(false)
    }
  }
  // Controlled open state is owned by the parent: tell it to close.
  const lastResetKey = React.useRef(resetKey)
  const closeOnReset = React.useEffectEvent(() => {
    if (!persistent) onOpenChange?.(false)
  })
  React.useEffect(() => {
    if (lastResetKey.current === resetKey) return
    lastResetKey.current = resetKey
    closeOnReset()
  }, [resetKey])

  const value = React.useMemo<InfobarContextValue>(
    () => ({
      state: open ? "expanded" : "collapsed",
      view,
      setView,
      toggleView,
      persistent,
      open,
      setOpen,
      openMobile,
      setOpenMobile,
      isMobile,
      dock,
      setDock,
      toggleInfobar,
      data,
      setData,
    }),
    [
      view,
      setView,
      toggleView,
      persistent,
      open,
      setOpen,
      openMobile,
      isMobile,
      dock,
      toggleInfobar,
      data,
    ]
  )

  return (
    <InfobarContext.Provider value={value}>
      <div
        data-slot="infobar-wrapper"
        // A docked panel covers the bottom of the screen: room so the page can scroll above it.
        data-docked={isMobile && persistent && openMobile ? dock : undefined}
        style={
          {
            "--infobar-width": INFOBAR_WIDTH,
            ...style,
          } as React.CSSProperties
        }
        className={cn(
          "group/infobar-wrapper flex w-full flex-1 data-[docked=expanded]:pb-[60dvh] data-[docked=peek]:pb-[5rem]",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </InfobarContext.Provider>
  )
}

function Infobar({
  side = "right",
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { side?: "left" | "right" }) {
  const { isMobile, state, openMobile, setOpen, persistent, dock, setDock } =
    useInfobar()

  // A persistent view, like an assistant at work, docks in a drawer beside
  // the page instead of a modal sheet, so the page stays usable. It rests
  // open or down to a status bar (`dock`); swiping moves between the two.
  if (isMobile && persistent) {
    return (
      <Drawer
        open={openMobile}
        onOpenChange={(open) => setOpen(open)}
        modal={false}
        // The page stays usable at every snap point, so a person can tap it
        // to take over. Scroll snap would lay a full-screen scroller over it.
        modalAbove="content"
        driver="pointer"
        snapPoints={[DOCK_PEEK, "content"]}
        snapPoint={dock === "peek" ? DOCK_PEEK : "content"}
        onSnapPointChange={(point) =>
          setDock(point === DOCK_PEEK ? "peek" : "expanded")
        }
      >
        <DrawerContent
          data-infobar-dock={dock}
          data-agent-hidden
          // Opening it from the page keeps focus off the grip, which would ring.
          initialFocus="content"
          className="h-[60dvh] bg-sidebar text-sidebar-foreground shadow-lg"
        >
          <DrawerSwipeHandle className="outline-none after:bg-muted-foreground/30 focus-visible:after:bg-ring" />
          <DrawerTitle className="sr-only">Assistant</DrawerTitle>
          <div
            data-slot="infobar"
            data-mobile="true"
            className="flex min-h-0 flex-1 flex-col"
          >
            {children}
          </div>
        </DrawerContent>
      </Drawer>
    )
  }

  if (isMobile) {
    return (
      <Sheet open={openMobile} onOpenChange={(open) => setOpen(open)}>
        <SheetContent
          side={side}
          data-slot="infobar"
          data-mobile="true"
          className="max-w-[85vw] bg-sidebar text-sidebar-foreground data-[side=left]:w-(--infobar-width) data-[side=right]:w-(--infobar-width) sm:data-[side=left]:max-w-[85vw] sm:data-[side=right]:max-w-[85vw]"
        >
          <SheetTitle className="sr-only">Help</SheetTitle>
          <SheetDescription className="sr-only">
            Information about this page.
          </SheetDescription>
          <div className="flex h-full w-full flex-col">{children}</div>
        </SheetContent>
      </Sheet>
    )
  }

  return (
    <div
      data-slot="infobar"
      data-state={state}
      data-side={side}
      className="group peer relative hidden text-sidebar-foreground md:block"
    >
      <div
        data-slot="infobar-container"
        className={cn(
          "sticky top-(--infobar-top,0px) flex h-[calc(100svh-var(--infobar-top,0px))] w-(--infobar-width) shrink-0 overflow-hidden transition-[width,opacity] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]",
          "group-data-[side=right]:rounded-tl-xl group-data-[side=right]:border-t group-data-[side=right]:border-l",
          "group-data-[side=left]:rounded-tr-xl group-data-[side=left]:border-t group-data-[side=left]:border-r",
          "group-data-[state=collapsed]:w-0 group-data-[state=collapsed]:border-0 group-data-[state=collapsed]:opacity-0",
          className
        )}
        {...props}
      >
        <div
          data-slot="infobar-inner"
          className="flex h-full w-(--infobar-width) min-w-(--infobar-width) flex-col overflow-y-auto bg-sidebar"
        >
          {children}
        </div>
      </div>
    </div>
  )
}

function InfobarTrigger({
  className,
  onClick,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { toggleInfobar } = useInfobar()

  return (
    <Button
      data-slot="infobar-trigger"
      variant="ghost"
      size="icon-sm"
      aria-label="Close help panel"
      className={className}
      onClick={(event, details) => {
        onClick?.(event, details)
        toggleInfobar()
      }}
      {...props}
    >
      <ChevronsRightIcon />
    </Button>
  )
}

function InfobarRail({
  className,
  ...props
}: React.ComponentProps<typeof RailButton>) {
  const { toggleInfobar } = useInfobar()

  return (
    <RailButton
      data-slot="infobar-rail"
      aria-label="Toggle help panel"
      tabIndex={-1}
      onClick={toggleInfobar}
      title="Toggle help panel"
      className={cn(
        "absolute inset-y-0 z-20 hidden w-4 transition-all ease-linear after:absolute after:inset-y-0 after:left-1/2 after:w-0.5 hover:after:bg-sidebar-border sm:flex",
        "group-data-[side=right]:-left-2 group-data-[side=right]:cursor-e-resize",
        "group-data-[side=left]:-right-2 group-data-[side=left]:cursor-w-resize",
        "group-data-[state=collapsed]:hidden",
        className
      )}
      {...props}
    />
  )
}

function InfobarInset({ className, ...props }: React.ComponentProps<"main">) {
  return (
    <main
      data-slot="infobar-inset"
      className={cn(
        "relative flex w-full min-w-0 flex-1 flex-col bg-background",
        className
      )}
      {...props}
    />
  )
}

function InfobarHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="infobar-header"
      className={cn("flex flex-col gap-2 p-2", className)}
      {...props}
    />
  )
}

function InfobarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="infobar-footer"
      className={cn("mt-auto flex flex-col gap-2 p-2", className)}
      {...props}
    />
  )
}

function InfobarContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="infobar-content"
      className={cn(
        "flex min-h-0 flex-1 flex-col gap-2 overflow-auto",
        className
      )}
      {...props}
    />
  )
}

function InfobarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="infobar-group"
      className={cn("relative flex w-full min-w-0 flex-col p-2", className)}
      {...props}
    />
  )
}

function InfobarGroupLabel({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="infobar-group-label"
      className={cn(
        "flex h-8 shrink-0 items-center px-2 text-xs font-medium text-sidebar-foreground/70",
        className
      )}
      {...props}
    />
  )
}

function InfobarGroupContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="infobar-group-content"
      className={cn("w-full text-sm", className)}
      {...props}
    />
  )
}

function InfobarSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="infobar-separator"
      className={cn("mx-2 w-auto bg-sidebar-border", className)}
      {...props}
    />
  )
}

export {
  Infobar,
  InfobarContent,
  InfobarFooter,
  InfobarGroup,
  InfobarGroupContent,
  InfobarGroupLabel,
  InfobarHeader,
  InfobarInset,
  InfobarProvider,
  InfobarRail,
  InfobarSeparator,
  InfobarTrigger,
  useInfobar,
}
