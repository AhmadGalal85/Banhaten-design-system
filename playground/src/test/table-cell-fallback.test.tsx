import { render, screen, within } from "@testing-library/react"
import { expect, test } from "vitest"

import {
  Table,
  type TableColumn,
  type TableRowBase,
} from "@/banban-components/Table"

type InvoiceRow = TableRowBase & {
  actions: string
  amount: number
  itemValue: string
  metadata: { source: string }
  missing?: string
  optOut: string
  reference: string
  rendered: string
  selection: string
}

const row: InvoiceRow = {
  actions: "Raw actions value",
  amount: 0,
  id: "invoice-1042",
  itemValue: "Raw item value",
  metadata: { source: "billing" },
  optOut: "Raw opt-out value",
  reference: "INV-1042",
  rendered: "Raw rendered value",
  selection: "Raw selection value",
}

test("falls back to safe keyed values without leaking special or unsafe fields", () => {
  const columns: TableColumn<InvoiceRow>[] = [
    { id: "selection", kind: "selection", width: 42 },
    { id: "reference", header: "Reference" },
    { id: "amount", header: "Amount" },
    { id: "metadata", header: "Metadata" },
    { id: "missing", header: "Missing" },
    { id: "actions", header: "Actions", kind: "actions" },
  ]

  render(<Table columns={columns} rows={[row]} />)

  const bodyRow = screen.getAllByRole("row")[1]
  const cells = within(bodyRow).getAllByRole("cell")

  expect(cells).toHaveLength(6)
  expect(
    within(cells[0]).getByRole("checkbox", {
      name: "Select row invoice-1042",
    })
  ).toBeInTheDocument()
  expect(cells[0]).not.toHaveTextContent("Raw selection value")
  expect(cells[1]).toHaveTextContent("INV-1042")
  expect(cells[2]).toHaveTextContent("0")
  expect(cells[3]).toBeEmptyDOMElement()
  expect(cells[4]).toBeEmptyDOMElement()
  expect(cells[5]).toBeEmptyDOMElement()
  expect(cells[5]).not.toHaveTextContent("Raw actions value")
})

test("keeps explicit cell renderers ahead of the keyed-value fallback", () => {
  const columns: TableColumn<InvoiceRow>[] = [
    {
      id: "rendered",
      header: "Rendered",
      item: () => ({ type: "text", value: "Item value" }),
      renderCell: () => "Custom rendered value",
    },
    {
      id: "itemValue",
      header: "Item",
      item: () => ({ type: "text", value: "Formatted item value" }),
    },
    {
      id: "optOut",
      header: "Opt out",
      renderCell: () => null,
    },
  ]

  render(<Table columns={columns} rows={[row]} />)

  const bodyRow = screen.getAllByRole("row")[1]
  const cells = within(bodyRow).getAllByRole("cell")

  expect(cells[0]).toHaveTextContent("Custom rendered value")
  expect(cells[0]).not.toHaveTextContent("Item value")
  expect(cells[0]).not.toHaveTextContent("Raw rendered value")
  expect(cells[1]).toHaveTextContent("Formatted item value")
  expect(cells[1]).not.toHaveTextContent("Raw item value")
  expect(cells[2]).toBeEmptyDOMElement()
  expect(cells[2]).not.toHaveTextContent("Raw opt-out value")
})
