/**
 * @title Numbered pagination
 * @description Jump to a numbered page or move one page at a time.
 * @tags table, navigation
 */
"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@/components/ui/pagination"

import { PaginationEllipsis } from "@/components/ui/pagination"

const lastPage = 12

export default function NumberedPagination() {
  const [page, setPage] = React.useState(2)
  const middle = Math.min(Math.max(page, 2), lastPage - 1)
  const pages = [
    1,
    ...new Set(
      [middle - 1, middle, middle + 1].filter((n) => n > 1 && n < lastPage)
    ),
    lastPage,
  ]

  return (
    <div className="space-y-2">
      <Pagination aria-label="Report pages">
        <PaginationContent className="flex-wrap justify-center">
          <PaginationItem>
            <Button
              size="sm"
              variant="ghost"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              Previous
            </Button>
          </PaginationItem>
          {pages.map((number, index) => (
            <React.Fragment key={number}>
              {index > 0 && number - pages[index - 1]! > 1 && (
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
              )}
              <PaginationItem>
                <Button
                  size="icon-sm"
                  variant={page === number ? "outline" : "ghost"}
                  aria-current={page === number ? "page" : undefined}
                  aria-label={`Page ${number}`}
                  onClick={() => setPage(number)}
                >
                  {number}
                </Button>
              </PaginationItem>
            </React.Fragment>
          ))}
          <PaginationItem>
            <Button
              size="sm"
              variant="ghost"
              disabled={page === lastPage}
              onClick={() => setPage(page + 1)}
            >
              Next
            </Button>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
      <p role="status" className="text-center text-xs text-muted-foreground">
        Page {page} of {lastPage}
      </p>
    </div>
  )
}
