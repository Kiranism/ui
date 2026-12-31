/**
 * @title Previous and next pagination
 * @description Move between pages with two buttons and preserve the first and last page boundaries.
 * @tags table, navigation
 */
"use client"

import { useState } from "react"
import { buttonVariants } from "@/components/ui/button"
import {
  Pagination,
  PaginationNext,
  PaginationPrevious,
} from "@ui-sdk/react/pagination"
const step = buttonVariants({
  variant: "outline",
  size: "sm",
  className: "aria-disabled:opacity-50",
})
export default function PreviousNextPagination() {
  const lastPage = 6
  const [page, setPage] = useState(1)
  return (
    <div className="grid gap-2">
      <Pagination
        pageCount={lastPage}
        page={page}
        onPageChange={setPage}
        aria-label="Invoice pages"
        className="flex flex-wrap items-center justify-center gap-2"
      >
        <PaginationPrevious className={step}>Previous</PaginationPrevious>

        <PaginationNext className={step}>Next</PaginationNext>
      </Pagination>
      <p role="status" className="text-center text-xs text-muted-foreground">
        Page {page} of {lastPage}
      </p>
    </div>
  )
}
