"use client"

import { useSyncExternalStore, type ReactNode } from "react"

const subscribe = () => () => {}
const clientSnapshot = () => true
const serverSnapshot = () => false

/** Browsers and autofill tools can annotate form controls before React hydrates. */
export function ClientPreview({
  children,
  fallback = null,
}: {
  children: ReactNode
  fallback?: ReactNode
}) {
  const ready = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot)
  return ready ? children : fallback
}
