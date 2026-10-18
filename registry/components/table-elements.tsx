"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type TableElementsSize = "comfortable"
type TableRootProps = React.ComponentPropsWithoutRef<"table"> & {
  /** Applies the Table item 1.2 spec. Without a size the elements stay unstyled. */
  size?: TableElementsSize
}
type TableContainerProps = React.ComponentPropsWithoutRef<"div">
type TableSectionProps = React.ComponentPropsWithoutRef<"thead">
type TableBodyProps = React.ComponentPropsWithoutRef<"tbody">
type TableRowElementProps = React.ComponentPropsWithoutRef<"tr">
type TableHeadProps = React.ComponentPropsWithoutRef<"th">
type TableCellProps = React.ComponentPropsWithoutRef<"td">
type DataTableSurfaceProps = React.ComponentPropsWithoutRef<"div">

const DataTableSurface = React.forwardRef<
  HTMLDivElement,
  DataTableSurfaceProps
>(function DataTableSurface({ className, role = "table", ...props }, ref) {
  return (
    <div
      data-slot="data-table-surface"
      ref={ref}
      role={role}
      className={cn("min-w-0", className)}
      {...props}
    />
  )
})

/**
 * Rounded table frame. Its border is drawn over the content, like a Figma
 * inside stroke, so header fills reach the edge; the table scrolls inside it.
 */
const TableContainer = React.forwardRef<HTMLDivElement, TableContainerProps>(
  function TableContainer({ children, className, ...props }, ref) {
    return (
      <div
        data-slot="table-container"
        ref={ref}
        className={cn(
          "relative min-w-0 max-w-full overflow-hidden rounded-[var(--bh-table-container-radius)] bg-[var(--bh-table-container-bg)]",
          "after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:shadow-[inset_0_0_0_var(--bh-border-width-default)_var(--bh-table-container-border)] after:content-['']",
          className
        )}
        {...props}
      >
        <div data-slot="table-scroll" className="max-w-full overflow-x-auto">
          {children}
        </div>
      </div>
    )
  }
)

const TableRoot = React.forwardRef<HTMLTableElement, TableRootProps>(
  function TableRoot({ className, size, ...props }, ref) {
    return (
      <table
        data-size={size}
        data-slot="table-root"
        ref={ref}
        className={cn(
          "group/table w-full border-collapse text-start",
          size === "comfortable" &&
            "min-w-[var(--bh-table-comfortable-min-width)] text-[var(--bh-table-comfortable-cell-content)]",
          className
        )}
        {...props}
      />
    )
  }
)

const TableHeader = React.forwardRef<
  HTMLTableSectionElement,
  TableSectionProps
>(function TableHeader({ className, ...props }, ref) {
  return (
    <thead
      data-slot="table-header"
      ref={ref}
      className={cn("text-start", className)}
      {...props}
    />
  )
})

const TableBody = React.forwardRef<HTMLTableSectionElement, TableBodyProps>(
  function TableBody({ className, ...props }, ref) {
    return (
      <tbody
        data-slot="table-body"
        ref={ref}
        className={className}
        {...props}
      />
    )
  }
)

const TableRowElement = React.forwardRef<
  HTMLTableRowElement,
  TableRowElementProps
>(function TableRowElement({ className, ...props }, ref) {
  return (
    <tr
      data-slot="table-row"
      ref={ref}
      className={className}
      {...props}
    />
  )
})

const TableHead = React.forwardRef<HTMLTableCellElement, TableHeadProps>(
  function TableHead({ className, scope = "col", ...props }, ref) {
    return (
      <th
        data-slot="table-head"
        ref={ref}
        className={cn(
          "text-start",
          "group-data-[size=comfortable]/table:h-[var(--bh-table-comfortable-header-height)] group-data-[size=comfortable]/table:bg-[var(--bh-table-comfortable-header-bg)] group-data-[size=comfortable]/table:px-[var(--bh-table-comfortable-cell-padding-x)] group-data-[size=comfortable]/table:py-[var(--bh-space-none)] group-data-[size=comfortable]/table:align-middle",
          "group-data-[size=comfortable]/table:text-[length:var(--bh-text-body-sm-medium-font-size)] group-data-[size=comfortable]/table:font-[var(--bh-text-body-sm-medium-font-weight)] group-data-[size=comfortable]/table:leading-[var(--bh-text-body-sm-medium-line-height)] group-data-[size=comfortable]/table:tracking-[var(--bh-text-body-sm-medium-letter-spacing)] group-data-[size=comfortable]/table:text-[var(--bh-table-comfortable-header-content)]",
          className
        )}
        scope={scope}
        {...props}
      />
    )
  }
)

const TableCell = React.forwardRef<HTMLTableCellElement, TableCellProps>(
  function TableCell({ className, ...props }, ref) {
    return (
      <td
        data-slot="table-cell"
        ref={ref}
        className={cn(
          "group-data-[size=comfortable]/table:h-[var(--bh-table-comfortable-row-height)] group-data-[size=comfortable]/table:px-[var(--bh-table-comfortable-cell-padding-x)] group-data-[size=comfortable]/table:py-[var(--bh-space-none)] group-data-[size=comfortable]/table:text-start group-data-[size=comfortable]/table:align-middle",
          "group-data-[size=comfortable]/table:text-[length:var(--bh-text-body-md-regular-font-size)] group-data-[size=comfortable]/table:font-[var(--bh-text-body-md-regular-font-weight)] group-data-[size=comfortable]/table:leading-[var(--bh-text-body-md-regular-line-height)] group-data-[size=comfortable]/table:tracking-[var(--bh-text-body-md-regular-letter-spacing)]",
          className
        )}
        {...props}
      />
    )
  }
)

export {
  DataTableSurface,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRoot,
  TableRowElement,
}
export type {
  DataTableSurfaceProps,
  TableBodyProps,
  TableCellProps,
  TableContainerProps,
  TableElementsSize,
  TableHeadProps,
  TableRootProps,
  TableRowElementProps,
  TableSectionProps,
}
