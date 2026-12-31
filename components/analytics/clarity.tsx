"use client"

import Script from "next/script"
import { usePathname } from "next/navigation"
import { useEffect, useLayoutEffect, useRef, useState } from "react"

import { observeUsage, setUsageEnabled, trackPage } from "@/lib/usage"

function shouldTrack() {
  if (window.self !== window.top) return false
  try {
    // Honor explicit declines saved by the former sitewide prompt.
    return localStorage.getItem("kiranism:clarity-consent:v1") !== "no"
  } catch {
    return true
  }
}

// Mounted inside ClientPreview. Queue the storage settings before next/script
// loads the tag, then keep observing client-side route changes.
export function Clarity({ projectId }: { projectId: string }) {
  const [active] = useState(shouldTrack)
  const path = usePathname()
  const viewed = useRef<string | null>(null)
  useLayoutEffect(() => {
    if (!active) return
    setUsageEnabled(true)
    const stop = observeUsage()
    return () => {
      stop()
      setUsageEnabled(false)
      viewed.current = null
    }
  }, [active])
  useEffect(() => {
    if (active && viewed.current !== path) {
      viewed.current = path
      trackPage()
    }
  }, [active, path])

  if (!active) return null
  return (
    <Script
      id="kiranism-clarity"
      src={`https://www.clarity.ms/tag/${projectId}`}
    />
  )
}
