/**
 * @title Pagination with a range selector
 * @description Jump to a range of records or move through ranges with previous and next buttons.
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

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const ranges = [
  { value: "1", label: "1–20" },
  { value: "2", label: "21–40" },
  { value: "3", label: "41–60" },
  { value: "4", label: "61–75" },
]

export default function SelectPagination() {
  const [page, setPage] = React.useState(1)

  return (
    <Pagination aria-label="Activity pages">
      <PaginationContent className="flex-wrap justify-center gap-2">
        <PaginationItem>
          <Button
            size="sm"
            variant="outline"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Previous range
          </Button>
        </PaginationItem>
        <PaginationItem>
          <Select
            value={String(page)}
            items={ranges}
            onValueChange={(value) => {
              if (value) setPage(Number(value))
            }}
          >
            <SelectTrigger aria-label="Record range">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {ranges.map(({ value, label }) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </PaginationItem>
        <PaginationItem>
          <Button
            size="sm"
            variant="outline"
            disabled={page === ranges.length}
            onClick={() => setPage(page + 1)}
          >
            Next range
          </Button>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
