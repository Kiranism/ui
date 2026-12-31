/**
 * @title Numbered pagination
 * @description Jump to a numbered page or move one page at a time.
 * @tags table, navigation
 */
"use client"

import { useState } from "react"
import { buttonVariants } from "@/components/ui/button"
import {
  Pagination,
  PaginationNext,
  PaginationPrevious,
  PaginationList,
  PaginationItem,
  PaginationLink,
  PaginationEllipsis,
} from "@ui-sdk/react/pagination"
const step = buttonVariants({
  variant: "outline",
  size: "sm",
  className: "aria-disabled:opacity-50",
})
const link = buttonVariants({
  variant: "ghost",
  size: "icon-sm",
  className: "aria-[current=page]:bg-muted",
})
export default function NumberedPagination() {
  const lastPage = 12
  const [page, setPage] = useState(2)
  return (
    <div className="grid gap-2">
      <Pagination
        pageCount={lastPage}
        page={page}
        onPageChange={setPage}
        aria-label="Report pages"
        className="flex flex-wrap items-center justify-center gap-2"
      >
        <PaginationPrevious className={step}>Previous</PaginationPrevious>
        <PaginationList className="flex items-center gap-0.5">
          {({ items }) =>
            items.map((item) => (
              <PaginationItem key={item}>
                {typeof item === "number" ? (
                  <PaginationLink
                    page={item}
                    aria-label={`Page ${item}`}
                    className={link}
                  />
                ) : (
                  <PaginationEllipsis className="px-1" />
                )}
              </PaginationItem>
            ))
          }
        </PaginationList>
        <PaginationNext className={step}>Next</PaginationNext>
      </Pagination>
      <p role="status" className="text-center text-xs text-muted-foreground">
        Page {page} of {lastPage}
      </p>
    </div>
  )
}
