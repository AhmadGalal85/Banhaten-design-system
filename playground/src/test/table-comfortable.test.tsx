import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { Table } from "@/banban-components/Table"
import {
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRoot,
  TableRowElement,
} from "@/components/ui/table-elements"

function OwnedTable({ size }: { size?: "comfortable" }) {
  return (
    <TableContainer>
      <TableRoot aria-label="Requisitions" size={size}>
        <TableHeader>
          <TableRowElement>
            <TableHead>Request</TableHead>
          </TableRowElement>
        </TableHeader>
        <TableBody>
          <TableRowElement>
            <TableCell>Senior Product Designer</TableCell>
          </TableRowElement>
        </TableBody>
      </TableRoot>
    </TableContainer>
  )
}

it("applies the comfortable spec to owned elements only when TableRoot has a size", () => {
  const { container, rerender } = render(<OwnedTable size="comfortable" />)

  const table = screen.getByRole("table", { name: "Requisitions" })
  expect(table).toHaveAttribute("data-size", "comfortable")
  expect(table.className).toContain("group/table")
  expect(screen.getByRole("columnheader", { name: "Request" }).className).toContain(
    "group-data-[size=comfortable]/table:h-[var(--bh-table-comfortable-header-height)]"
  )
  expect(screen.getByRole("cell", { name: "Senior Product Designer" }).className).toContain(
    "group-data-[size=comfortable]/table:h-[var(--bh-table-comfortable-row-height)]"
  )

  const frame = container.querySelector('[data-slot="table-container"]')
  expect(frame).not.toBeNull()
  expect(frame?.querySelector('[data-slot="table-scroll"] > table')).toBe(table)

  rerender(<OwnedTable />)
  expect(screen.getByRole("table", { name: "Requisitions" })).not.toHaveAttribute("data-size")
})

it("renders the data-driven Table at the comfortable size", () => {
  const { container } = render(
    <Table
      columns={[{ id: "request", header: "Request", width: "fill" }]}
      rows={[{ id: "r1", request: "Frontend Engineer" }]}
      size="comfortable"
    />
  )

  expect(container.querySelector(".ds-table-wrap--comfortable")).not.toBeNull()
  expect(screen.getByText("Frontend Engineer")).toBeInTheDocument()
})
