"use client"

import * as React from "react"

import { LoadingButton } from "@/registry/components/loading-button"

export default function LoadingButtonDemo() {
  const [loading, setLoading] = React.useState(false)

  return (
    <LoadingButton
      loading={loading}
      loadingLabel="Saving"
      onClick={() => {
        setLoading(true)
        setTimeout(() => setLoading(false), 1500)
      }}
    >
      Save changes
    </LoadingButton>
  )
}
