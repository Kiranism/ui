/**
 * @title Previous and next pagination
 * @description Move between pages with two buttons and preserve the first and last page boundaries.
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

const lastPage = 6

export default function PreviousNextPagination() {
  const [page, setPage] = React.useState(1)

  return (
    <div className="space-y-2">
      <Pagination aria-label="Invoice pages">
        <PaginationContent>
          <PaginationItem>
            <Button
              size="sm"
              variant="outline"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              Previous
            </Button>
          </PaginationItem>
          <PaginationItem>
            <Button
              size="sm"
              variant="outline"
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
