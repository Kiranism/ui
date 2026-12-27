"use client"

import * as React from "react"
import { ArrowUpRightIcon, InfoIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Infobar,
  InfobarContent,
  InfobarHeader,
  InfobarRail,
  InfobarTrigger,
  useInfobar,
  type InfobarData,
} from "@/registry/components/infobar"

const fallback: InfobarData = {
  title: "Help",
  sections: [
    {
      title: "Nothing here yet",
      description:
        "Pages can describe themselves here. Add an info button next to a page title to fill this panel.",
    },
  ],
}

/** The panel that renders the current page's help sections. */
function HelpPanel(props: React.ComponentProps<typeof Infobar>) {
  const { data } = useInfobar()
  const { title, sections } = data ?? fallback

  return (
    <Infobar {...props}>
      <InfobarHeader className="sticky top-0 z-10 flex-row items-center justify-between gap-2 border-b bg-sidebar px-4 py-3">
        <h2 className="min-w-0 flex-1 text-base font-semibold wrap-break-word">
          {title}
        </h2>
        <InfobarTrigger />
      </InfobarHeader>
      <InfobarContent>
        <div className="flex flex-col gap-6 p-4">
          {sections.map((section) => (
            <section key={section.title} className="flex flex-col gap-3">
              <h3 className="text-sm font-semibold text-foreground">
                {section.title}
              </h3>
              {section.description && (
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {section.description}
                </p>
              )}
              {section.links && section.links.length > 0 && (
                <div className="flex flex-col gap-2">
                  <h4 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                    Learn more
                  </h4>
                  <ul className="flex flex-col gap-1.5">
                    {section.links.map((link) => (
                      <li key={link.url}>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-sm text-primary underline-offset-4 hover:underline"
                        >
                          {link.title}
                          <ArrowUpRightIcon className="size-3.5" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          ))}
        </div>
      </InfobarContent>
      <InfobarRail />
    </Infobar>
  )
}

/**
 * Registers a page's help content and opens the panel on click. The content is
 * registered on mount, so ⌘I works even before the button is pressed.
 */
function InfoButton({
  content,
  className,
  onClick,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "content"> & {
  content: InfobarData
}) {
  const { setData, setOpen, setOpenMobile, isMobile } = useInfobar()

  const contentRef = React.useRef(content)
  React.useEffect(() => {
    contentRef.current = content
  })
  React.useEffect(() => {
    setData(contentRef.current)
  }, [setData])

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      className={cn("shrink-0 text-muted-foreground", className)}
      aria-label="Show help for this page"
      onClick={(event, details) => {
        onClick?.(event, details)
        setData(content)
        if (isMobile) setOpenMobile(true)
        else setOpen(true)
      }}
      {...props}
    >
      <InfoIcon />
    </Button>
  )
}

/** Page title with an optional info button and actions on the right. */
function PageHeader({
  title,
  description,
  info,
  actions,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  description?: React.ReactNode
  info?: InfobarData
  actions?: React.ReactNode
}) {
  return (
    <div
      data-slot="page-header"
      className={cn("flex items-start justify-between gap-4", className)}
      {...props}
    >
      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex items-center gap-1">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {title}
          </h1>
          {info && <InfoButton content={info} />}
        </div>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {actions && <div className="flex shrink-0 gap-2">{actions}</div>}
    </div>
  )
}

export { HelpPanel, InfoButton, PageHeader }
