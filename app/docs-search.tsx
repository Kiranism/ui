"use client"

import { useEffect, useRef } from "react"
import { useDocsSearch } from "fumadocs-core/search/client"
import { staticClient } from "fumadocs-core/search/client/orama-static"
import {
  SearchDialog,
  SearchDialogClose,
  SearchDialogContent,
  SearchDialogFooter,
  SearchDialogHeader,
  SearchDialogIcon,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogOverlay,
} from "fumadocs-ui/components/dialog/search"
import type { SharedProps } from "fumadocs-ui/contexts/search"
import {
  beginSearch,
  reportSearch,
  selectSearchResult,
  usage,
} from "@/lib/usage"

// Use Fumadocs' result data and shared selection callback for both mouse
// and keyboard navigation, including results with a heading fragment.
export default function DocsSearch(props: SharedProps) {
  const { search, setSearch, query } = useDocsSearch({ client: staticClient() })
  const started = useRef(false)
  const items = query.data === "empty" ? null : query.data
  useEffect(() => {
    if (!props.open) {
      started.current = false
      return
    }
    if (!search.trim() || query.isLoading || query.error || !items) return
    const timer = window.setTimeout(
      () => reportSearch("docs", items.length > 0),
      500
    )
    return () => window.clearTimeout(timer)
  }, [props.open, search, query.isLoading, query.error, items])

  return (
    <SearchDialog
      {...props}
      search={search}
      isLoading={query.isLoading}
      onSearchChange={(value) => {
        if (!started.current && value.trim()) {
          started.current = true
          usage("docs_search")
        }
        beginSearch("docs", value)
        setSearch(value)
      }}
      onSelect={(item) => {
        if (item.type !== "action") selectSearchResult("docs", item.url)
      }}
    >
      <SearchDialogOverlay />
      <SearchDialogContent>
        <SearchDialogHeader>
          <SearchDialogIcon />
          <SearchDialogInput />
          <SearchDialogClose />
        </SearchDialogHeader>
        <SearchDialogList items={items} />
      </SearchDialogContent>
      <SearchDialogFooter />
    </SearchDialog>
  )
}
