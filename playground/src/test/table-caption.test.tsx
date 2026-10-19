import { fireEvent, render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { DataTable, Table } from "@/banban-components/Table"
import {
  TableBody,
  TableCell,
  TableCellLink,
  TableCellText,
  TableRoot,
  TableRowElement,
} from "@/components/ui/table-elements"

const rows = [
  { id: "req-1042", reference: "REQ-1042 · Product", request: "Senior Product Designer" },
  { id: "req-1038", reference: "REQ-1038 · Platform", request: "Frontend Engineer" },
]

it("stacks a caption under text and icon-label items", () => {
  const { container } = render(
    <Table
      columns={[
        {
          id: "request",
          header: "Request",
          width: "fill",
          item: (row) => ({ type: "text", caption: row.reference, value: row.request, weight: "medium" }),
        },
        {
          id: "vendor",
          header: "Vendor",
          width: 200,
          item: () => ({ type: "brandLogoText", caption: "Organization plan", label: "Figma" }),
        },
      ]}
      rows={rows.slice(0, 1)}
      size="lg"
    />
  )

  const stack = container.querySelector(".ds-table-item-text.ds-table-text-stack")
  expect(stack).not.toBeNull()
  const [label, caption] = Array.from(stack?.children ?? [])
  expect(label).toHaveTextContent("Senior Product Designer")
  expect(label).toHaveAttribute("dir", "auto")
  expect(caption).toHaveTextContent("REQ-1042 · Product")
  expect(caption).toHaveClass("ds-table-caption")

  const brandCaption = screen.getByText("Organization plan")
  expect(brandCaption).toHaveClass("ds-table-caption")
  expect(brandCaption.closest(".ds-table-icon-label")).not.toBeNull()
})

it("keeps uncaptioned text items on one line", () => {
  const { container } = render(
    <Table
      columns={[{ id: "request", header: "Request", width: "fill", item: (row) => ({ type: "text", value: row.request }) }]}
      rows={rows.slice(0, 1)}
    />
  )

  expect(container.querySelector(".ds-table-text-stack")).toBeNull()
  expect(container.querySelector(".ds-table-caption")).toBeNull()
})

it("matches captions in DataTable search", () => {
  render(
    <DataTable
      columns={[
        {
          id: "request",
          header: "Request",
          width: "fill",
          item: (row) => ({ type: "text", caption: row.reference, value: row.request }),
        },
      ]}
      pagination={false}
      rows={rows}
      search={{ label: "Search requests" }}
      title="Requests"
    />
  )

  fireEvent.change(screen.getByRole("searchbox", { name: "Search requests" }), { target: { value: "REQ-1038" } })
  expect(screen.getByText("Frontend Engineer")).toBeInTheDocument()
  expect(screen.queryByText("Senior Product Designer")).toBeNull()
})

it("renders TableCellText as a label with an optional caption and leading slot", () => {
  const { container, rerender } = render(
    <TableRoot aria-label="Requisitions" size="comfortable">
      <TableBody>
        <TableRowElement>
          <TableCell>
            <TableCellText caption="REQ-1042 · Product" leading={<svg aria-hidden="true" />} weight="medium">
              <a href="#/requisitions/1042">Senior Product Designer</a>
            </TableCellText>
          </TableCell>
        </TableRowElement>
      </TableBody>
    </TableRoot>
  )

  const text = container.querySelector('[data-slot="table-cell-text"]')
  expect(text).toHaveAttribute("data-weight", "medium")
  expect(text?.className).toContain("gap-[var(--bh-table-cell-text-gap)]")
  expect(container.querySelector('[data-slot="table-cell-text-leading"] svg')).not.toBeNull()

  const label = container.querySelector('[data-slot="table-cell-text-label"]')
  expect(label).toContainElement(screen.getByRole("link", { name: "Senior Product Designer" }))
  expect(label?.className).toContain("font-[var(--bh-font-weight-medium)]")

  const caption = container.querySelector('[data-slot="table-cell-text-caption"]')
  expect(caption).toHaveTextContent("REQ-1042 · Product")
  expect(caption).toHaveAttribute("dir", "auto")
  expect(caption?.className).toContain("text-[var(--bh-table-caption-content)]")

  rerender(
    <TableRoot aria-label="Requisitions" size="comfortable">
      <TableBody>
        <TableRowElement>
          <TableCell>
            <TableCellText tone="subtle">Digital</TableCellText>
          </TableCell>
        </TableRowElement>
      </TableBody>
    </TableRoot>
  )

  expect(container.querySelector('[data-slot="table-cell-text-caption"]')).toBeNull()
  expect(container.querySelector('[data-slot="table-cell-text-leading"]')).toBeNull()
  expect(container.querySelector('[data-slot="table-cell-text-label"]')?.className).toContain("text-[var(--bh-content-subtle)]")
})

it("renders TableCellLink as a flush button or as its child", () => {
  let opened = 0
  const { rerender } = render(
    <TableCellText caption="REQ-1042 · Product">
      <TableCellLink onClick={() => (opened += 1)}>Senior Product Designer</TableCellLink>
    </TableCellText>
  )

  const button = screen.getByRole("button", { name: "Senior Product Designer" })
  expect(button).toHaveAttribute("type", "button")
  expect(button).toHaveAttribute("data-slot", "table-cell-link")
  expect(button.className).toContain("p-[var(--bh-space-none)]")
  expect(button.className).toContain("[color:inherit]")
  fireEvent.click(button)
  expect(opened).toBe(1)

  rerender(
    <TableCellText caption="REQ-1038 · Platform">
      <TableCellLink asChild>
        <a href="#/requisitions/1038">Frontend Engineer</a>
      </TableCellLink>
    </TableCellText>
  )

  const link = screen.getByRole("link", { name: "Frontend Engineer" })
  expect(link).toHaveAttribute("data-slot", "table-cell-link")
  expect(link).not.toHaveAttribute("type")
  expect(link.className).toContain("hover:underline")
})
