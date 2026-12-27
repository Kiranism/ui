"use client"

import { useSyncExternalStore } from "react"

const query = "(max-width: 767px)"

function subscribe(onChange: () => void) {
  const match = window.matchMedia?.(query)
  match?.addEventListener("change", onChange)
  return () => match?.removeEventListener("change", onChange)
}

function narrow() {
  return window.matchMedia?.(query).matches ?? false
}

const desktop = () => false

export function useNarrowViewport() {
  return useSyncExternalStore(subscribe, narrow, desktop)
}
