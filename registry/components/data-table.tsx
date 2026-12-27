"use client"

import { useId, type ReactNode } from "react"
import {
  createCellRange,
  createChange,
  createGridFocus,
  createSelection,
  definePrimitive,
  type CellRange,
  type GridCell,
} from "@ui-sdk/core"
import { createParts } from "@ui-sdk/react/primitive"
import {
  Pagination,
  PaginationPrevious,
  PaginationNext,
} from "@ui-sdk/react/pagination"
import { ChevronDownIcon, ChevronUpIcon, Columns3Icon } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type Sort = { column: string; direction: "asc" | "desc" }
type Row = { id: string }
export type DataColumn<T extends Row> = {
  key: keyof T & string
  header: string
  size?: number
  align?: "right"
  cell?: (row: T) => ReactNode
}

type Options = {
  columnIds: string[]
  pageSize: number
  rowCount: number
  initialSort?: Sort
  rowsFor: (
    sort: Sort | null,
    page: number
  ) => { value: string; label: string }[]
}

const resetFocus = { active: null, range: null }
const why = { reason: "imperative" } as const

// Each variant advertises only the actions its visible controls can perform.
function tableParts(selectable: boolean, paged: boolean) {
  const table = definePrimitive({
    name: "data-table",
    options: {
      columnIds: "list",
      pageSize: "number",
      rowCount: "number",
      initialSort: "value",
      rowsFor: "value",
    },
    controlled: ["page", "pageCount", "sort", "selected", "columns", "hidden"],
    state: (options: Options) => ({
      page: 1,
      pageCount: Math.max(1, Math.ceil(options.rowCount / options.pageSize)),
      sort: options.initialSort ?? null,
      selected: [] as string[],
      columns: options.columnIds,
      hidden: [] as string[],
      active: null as GridCell | null,
      range: null as CellRange | null,
    }),
    api: (context) => {
      const change = createChange(context)
      const { store, options } = context
      const items = () => options().rowsFor(store.get().sort, store.get().page)
      const order = () => items().map((item) => item.value)
      const selection = createSelection(context, {
        key: "selected",
        multiple: () => true,
        order,
        set: (value, details) => change("selected", value, details),
      })
      const rows = () =>
        Math.min(
          options().pageSize,
          options().rowCount - (store.get().page - 1) * options().pageSize
        )
      const cols = () => options().columnIds.length - store.get().hidden.length
      const grid = createGridFocus(context, { key: "active", rows, cols })
      const range = createCellRange(context, { key: "range", grid, rows, cols })
      function resetCells() {
        store.set(resetFocus)
      }
      return {
        grid,
        range,
        items,
        sortBy(column: string, direction?: Sort["direction"]) {
          const { sort, hidden, columns } = store.get()
          if (!columns.includes(column) || hidden.includes(column))
            throw new Error("Choose a visible column.")
          if (
            direction !== undefined &&
            direction !== "asc" &&
            direction !== "desc"
          )
            throw new Error("Direction must be asc or desc.")
          const next =
            direction ??
            (sort?.column === column && sort.direction === "asc"
              ? "desc"
              : "asc")
          change("sort", { column, direction: next }, why)
          change("page", 1, why)
          resetCells()
        },
        selectRow(id: string, checked = true) {
          if (
            !selectable ||
            !order().includes(id) ||
            typeof checked !== "boolean"
          )
            throw new Error("Choose a row ID on this page and a boolean.")
          if (store.get().selected.includes(id) !== checked)
            selection.toggle(id, why)
        },
        selectAll(checked = true) {
          if (!selectable || typeof checked !== "boolean")
            throw new Error("Expected a boolean for page selection.")
          const ids = order()
          const selected = store.get().selected
          if (
            checked
              ? ids.some((id) => !selected.includes(id))
              : ids.some((id) => selected.includes(id))
          ) {
            if (checked || ids.every((id) => selected.includes(id)))
              selection.toggleAll(why)
            else
              for (const id of ids)
                if (selected.includes(id)) selection.toggle(id, why)
          }
        },
        goToPage(page: number) {
          if (
            !Number.isInteger(page) ||
            page < 1 ||
            page > store.get().pageCount
          )
            throw new Error("Page is out of range.")
          change("page", page, why)
          resetCells()
        },
        toggleColumn(column: string) {
          const { hidden, columns, sort } = store.get()
          if (!columns.slice(1).includes(column))
            throw new Error("Choose a column other than the row label.")
          const show = hidden.includes(column)
          change(
            "hidden",
            show ? hidden.filter((key) => key !== column) : [...hidden, column],
            why
          )
          if (!show && sort?.column === column) change("sort", null, why)
          resetCells()
        },
      }
    },
    agent: {
      actions: [
        "sortBy",
        ...(selectable ? ["selectRow", "selectAll"] : []),
        ...(paged ? ["goToPage"] : []),
        "toggleColumn",
      ],
      items: (api) => api.items(),
    },
    slots: (slot) => ({
      root: slot({
        role: "group",
        state: ({ page, sort, hidden, selected }, { api }) => ({
          page,
          sort,
          hidden,
          selected,
          api,
        }),
      }),
      cell: slot<{ id: string; row: number; col: number }>({
        props: { id: "string", row: "number", col: "number" },
        focus: "roving",
        attrs: (state, { api, props }) => ({
          tabindex: api.grid.tabIndex(state, props),
          ...api.range.cellAttrs(state, props),
        }),
        on: {
          keydown: (event, { api, el }) => {
            if (event.target === el) api.range.keydown(event as KeyboardEvent)
          },
          pointerdown: (event, { api, props }) => {
            if (
              !(event.target as Element).closest(
                "button,a,input,textarea,select,[contenteditable]"
              )
            )
              api.range.pointerdown(event as PointerEvent, props)
          },
        },
        bind: (el, { api, props }) => api.range.bind(el, props),
      }),
    }),
  })
  return createParts(table, { root: "div", cell: "td" })
}

const plain = tableParts(false, false)
const selectableParts = tableParts(true, false)
const pagedParts = tableParts(false, true)
const full = tableParts(true, true)
const compare = new Intl.Collator("en", { numeric: true, sensitivity: "base" })
const stepStyle = buttonVariants({
  size: "sm",
  variant: "outline",
  className: "aria-disabled:opacity-50",
})

type DataTableProps<T extends Row> = {
  label: string
  rows: readonly T[]
  columns: readonly DataColumn<T>[]
  rowLabel: (row: T) => string
  selectAllLabel?: string
  pageSize?: number
  initialSort?: Sort
  caption?: string
  className?: string
  footer?: (visible: DataColumn<T>[], columnCount: number) => ReactNode
  paginationFooter?: (controls: ReactNode) => ReactNode
}

export function DataTable<T extends Row>({
  label,
  rows,
  columns,
  rowLabel,
  selectAllLabel,
  pageSize = Math.max(1, rows.length),
  initialSort,
  caption,
  className,
  footer,
  paginationFooter,
}: DataTableProps<T>) {
  const id = useId()
  if (!Number.isSafeInteger(pageSize) || pageSize < 1)
    throw new Error("DataTable requires a positive integer page size.")
  if (!columns.length)
    throw new Error("DataTable requires at least one column.")
  const paged = rows.length > pageSize
  const parts = selectAllLabel
    ? paged
      ? full
      : selectableParts
    : paged
      ? pagedParts
      : plain
  const columnIds = columns.map((c) => c.key)
  const rowIds = rows.map((row) => row.id)
  if (
    new Set(rowIds).size !== rows.length ||
    new Set(columnIds).size !== columns.length
  )
    throw new Error("DataTable requires unique row IDs and column keys.")
  const pageCount = Math.ceil(rows.length / pageSize)
  const pages = Array.from({ length: pageCount }, (_, i) => ({
    value: i + 1,
    label: `${i * pageSize + 1}-${Math.min((i + 1) * pageSize, rows.length)}`,
  }))
  function pageRows(sort: Sort | null, page: number) {
    const key = columns.find((column) => column.key === sort?.column)?.key
    const ordered =
      sort && key
        ? rows.toSorted((a, b) => {
            const x = a[key],
              y = b[key]
            const result =
              typeof x === "number" && typeof y === "number"
                ? x - y
                : compare.compare(String(x), String(y))
            return sort.direction === "asc" ? result : -result
          })
        : rows
    return ordered.slice((page - 1) * pageSize, page * pageSize)
  }
  return (
    <parts.Root
      key={JSON.stringify([columnIds, rowIds, pageSize])}
      aria-label={label}
      className="w-full min-w-0"
      columnIds={columnIds}
      pageSize={pageSize}
      rowCount={rows.length}
      initialSort={initialSort}
      rowsFor={(sort, page) =>
        pageRows(sort, page).map((row) => ({
          value: row.id,
          label: rowLabel(row),
        }))
      }
    >
      {({ api, page, sort, selected, hidden }) => {
        const visible = columns.filter((column) => !hidden.includes(column.key))
        const count = visible.length + Number(Boolean(selectAllLabel))
        const current = pageRows(sort, page)
        const checked = current.filter((row) =>
          selected.includes(row.id)
        ).length
        const controls = paged && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Select
                items={pages}
                value={page}
                onValueChange={(value) => {
                  if (value !== null) api.goToPage(value)
                }}
              >
                <SelectTrigger
                  aria-label="Select result range"
                  size="sm"
                  className="w-fit"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {pages.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <span className="text-sm text-muted-foreground">
                of <strong>{rows.length}</strong>
              </span>
            </div>
            <Pagination
              aria-label={`${label} pages`}
              page={page}
              pageCount={pageCount}
              onPageChange={api.goToPage}
              className="flex gap-1"
            >
              <PaginationPrevious className={stepStyle}>
                Previous
              </PaginationPrevious>
              <PaginationNext className={stepStyle}>Next</PaginationNext>
            </Pagination>
          </div>
        )
        return (
          <>
            <div className="flex items-center justify-end gap-3 pb-2">
              {selected.length > 0 && (
                <span className="text-xs text-muted-foreground" role="status">
                  {selected.length} selected
                </span>
              )}
              {columns.length > 1 && (
                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={<Button variant="outline" size="sm" />}
                  >
                    <Columns3Icon aria-hidden="true" />
                    Columns
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    {columns.slice(1).map((column) => (
                      <DropdownMenuCheckboxItem
                        key={column.key}
                        value={column.key}
                        checked={!hidden.includes(column.key)}
                        onCheckedChange={() => api.toggleColumn(column.key)}
                      >
                        {column.header}
                      </DropdownMenuCheckboxItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>
            <Table
              className={className}
              aria-label={caption ? undefined : label}
            >
              {caption && <TableCaption>{caption}</TableCaption>}
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  {selectAllLabel && (
                    <TableHead scope="col" className="w-9">
                      <Checkbox
                        aria-label={selectAllLabel}
                        disabled={!current.length}
                        checked={
                          checked === 0
                            ? false
                            : checked === current.length
                              ? true
                              : "indeterminate"
                        }
                        onCheckedChange={(value) =>
                          api.selectAll(value === true)
                        }
                      />
                    </TableHead>
                  )}
                  {visible.map((column) => {
                    const direction =
                      sort?.column === column.key ? sort.direction : undefined
                    const Icon =
                      direction === "asc" ? ChevronUpIcon : ChevronDownIcon
                    return (
                      <TableHead
                        scope="col"
                        key={column.key}
                        style={{ width: column.size }}
                        aria-sort={
                          direction === "asc"
                            ? "ascending"
                            : direction === "desc"
                              ? "descending"
                              : undefined
                        }
                      >
                        <Button
                          variant="ghost"
                          className={
                            column.align === "right"
                              ? "h-8 w-full justify-end px-0"
                              : "h-8 w-full justify-between px-0"
                          }
                          onClick={() => api.sortBy(column.key)}
                        >
                          {column.header}
                          {direction && <Icon aria-hidden="true" />}
                        </Button>
                      </TableHead>
                    )
                  })}
                </TableRow>
              </TableHeader>
              <TableBody>
                {current.map((row, r) => (
                  <TableRow
                    key={row.id}
                    data-state={
                      selected.includes(row.id) ? "selected" : undefined
                    }
                  >
                    {selectAllLabel && (
                      <TableCell>
                        <Checkbox
                          checked={selected.includes(row.id)}
                          aria-label={`Select ${rowLabel(row)}`}
                          onCheckedChange={(value) =>
                            api.selectRow(row.id, value === true)
                          }
                        />
                      </TableCell>
                    )}
                    {visible.map((column, c) => (
                      <parts.Cell
                        key={column.key}
                        id={`${id}-${r}-${c}`}
                        row={r}
                        col={c}
                        render={<TableCell />}
                        className="select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring data-[selected]:bg-accent!"
                      >
                        {column.cell
                          ? column.cell(row)
                          : String(row[column.key] ?? "")}
                      </parts.Cell>
                    ))}
                  </TableRow>
                ))}
                {!current.length && (
                  <TableRow>
                    <TableCell className="h-24 text-center" colSpan={count}>
                      No results.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
              {footer && (
                <TableFooter>
                  <TableRow>{footer(visible, count)}</TableRow>
                </TableFooter>
              )}
            </Table>
            {controls &&
              (paginationFooter ? paginationFooter(controls) : controls)}
          </>
        )
      }}
    </parts.Root>
  )
}

export const cardTableClass =
  "border-separate border-spacing-0 [&_thead_tr]:border-0 [&_tbody_tr]:border-0 [&_tbody_td]:border-b [&_tbody_td]:bg-card [&_tbody_td:first-child]:border-s [&_tbody_td:last-child]:border-e [&_tbody_tr:first-child_td]:border-t [&_tbody_tr:first-child_td:first-child]:rounded-ss-xl [&_tbody_tr:first-child_td:last-child]:rounded-se-xl [&_tbody_tr:last-child_td:first-child]:rounded-es-xl [&_tbody_tr:last-child_td:last-child]:rounded-ee-xl [&_tbody_tr:hover_td]:bg-muted/50 [&_tbody_tr[data-state=selected]_td]:bg-muted [&_tfoot]:border-0 [&_tfoot]:bg-transparent"
