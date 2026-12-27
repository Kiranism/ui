"use client"

import * as React from "react"
import { InfoIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useInfobar, type InfobarData } from "@/registry/components/infobar"

type InfoButtonProps = Omit<React.ComponentProps<typeof Button>, "content"> & {
  /** What the infobar shows for this page. */
  content: InfobarData
}

/**
 * Opens the infobar with `content`. The content is also handed to the infobar
 * on mount, so the panel is ready if it's opened another way (e.g. ⌘I).
 */
function InfoButton({
  content,
  className,
  variant = "ghost",
  size = "icon",
  onClick,
  ...props
}: InfoButtonProps) {
  const { setData, setOpen, setView } = useInfobar()

  const onMount = React.useEffectEvent(() => setData(content))
  React.useEffect(() => {
    onMount()
  }, [])

  return (
    <Button
      variant={variant}
      size={size}
      className={cn("shrink-0", className)}
      aria-label="Show information"
      {...props}
      onClick={(event, details) => {
        setData(content)
        setView("help")
        setOpen(true)
        onClick?.(event, details)
      }}
    >
      <InfoIcon />
    </Button>
  )
}

export { InfoButton, type InfoButtonProps }
