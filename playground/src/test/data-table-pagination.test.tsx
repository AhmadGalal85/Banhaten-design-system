import { fireEvent, render, screen, within } from "@testing-library/react"
import { expect, test } from "vitest"

import {
  DataTable,
  type TableColumn,
  type TableRowBase,
} from "@/banban-components/Table"
import { arabicPaginationMessages } from "@/components/ui/pagination"

type ResultRow = TableRowBase & {
  name: string
}

const rows: ResultRow[] = [
  { id: "first", name: "First result" },
  { id: "second", name: "Second result" },
  { id: "third", name: "Third result" },
]

const columns: TableColumn<ResultRow>[] = [
  {
    id: "name",
    header: "Name",
    item: (row) => ({ type: "text", value: row.name }),
    width: "fill",
  },
]

test("uses the measured DataTable range for an enabled Pagination caption", () => {
  const { container, rerender } = render(
    <DataTable
      columns={columns}
      pagination={{ pageSize: 3, showCaption: true, totalRows: 3 }}
      rows={rows}
      search={false}
    />
  )

  const footer = container.querySelector(".ds-data-table__footer")
  const toolbarSummary = footer?.querySelector('[data-slot="toolbar-text"]')
  const paginationCaption = footer?.querySelector(
    '[data-slot="pagination-caption"]'
  )

  expect(toolbarSummary).toHaveTextContent("Showing 1 to 3 of 3 rows")
  expect(paginationCaption).toHaveTextContent("Showing 1 to 3 of 3 rows")
  expect(footer).not.toHaveTextContent("Showing 1 to 10 of 20 results")

  rerender(
    <DataTable
      columns={columns}
      labels={{
        resultsSummary: ({ from, to, total }) =>
          `Measured ${from}-${to} of ${total}`,
      }}
      pagination={{ pageSize: 3, showCaption: true, totalRows: 3 }}
      rows={rows}
      search={false}
    />
  )

  expect(toolbarSummary).toHaveTextContent("Measured 1-3 of 3")
  expect(paginationCaption).toHaveTextContent("Measured 1-3 of 3")
})

test("keeps RTL direction separate from default English Pagination messages", () => {
  const { container } = render(
    <DataTable
      columns={columns}
      dir="rtl"
      pagination={{ pageSize: 2, showCaption: true, type: "simple" }}
      rows={rows}
      search={false}
    />
  )

  const pagination = screen.getByRole("navigation", {
    name: "Table pagination",
  })
  const controls = within(pagination)

  expect(pagination).toHaveAttribute("dir", "rtl")
  expect(
    controls.getByRole("button", { name: "Previous page" })
  ).toHaveTextContent("Previous")
  expect(
    controls.getByRole("button", { name: "Next page" })
  ).toHaveTextContent("Next")
  expect(
    container.querySelector('[data-slot="pagination-caption"]')
  ).toHaveTextContent("Showing 1 to 2 of 3 rows")
  expect(container.textContent).not.toMatch(/[\u0600-\u06ff]/)
})

test("forwards an explicit Arabic message catalog and keeps its range measured", () => {
  const { container } = render(
    <DataTable
      columns={columns}
      dir="rtl"
      labels={{
        resultsSummary: ({ from, to, total }) =>
          `عرض ${from} إلى ${to} من ${total} صفوف`,
      }}
      pagination={{
        messages: arabicPaginationMessages,
        pageSize: 2,
        showCaption: true,
        type: "simple",
      }}
      rows={rows}
      search={false}
    />
  )

  const footer = container.querySelector(".ds-data-table__footer")
  const toolbarSummary = footer?.querySelector('[data-slot="toolbar-text"]')
  const paginationCaption = footer?.querySelector(
    '[data-slot="pagination-caption"]'
  )
  const pagination = screen.getByRole("navigation", { name: "الترقيم" })
  const controls = within(pagination)
  const previous = controls.getByRole("button", {
    name: "الصفحة السابقة",
  })
  const next = controls.getByRole("button", { name: "الصفحة التالية" })

  expect(pagination).toHaveAttribute("dir", "rtl")
  expect(previous).toHaveTextContent("السابق")
  expect(previous).toBeDisabled()
  expect(next).toHaveTextContent("التالي")
  expect(toolbarSummary).toHaveTextContent("عرض 1 إلى 2 من 3 صفوف")
  expect(paginationCaption).toHaveTextContent("عرض 1 إلى 2 من 3 صفوف")
  expect(footer).not.toHaveTextContent("عرض 1 إلى 10 من 20 نتيجة")
  expect(pagination).not.toHaveTextContent("Previous")
  expect(pagination).not.toHaveTextContent("Next")

  fireEvent.click(next)

  expect(toolbarSummary).toHaveTextContent("عرض 3 إلى 3 من 3 صفوف")
  expect(paginationCaption).toHaveTextContent("عرض 3 إلى 3 من 3 صفوف")
  expect(footer).not.toHaveTextContent("عرض 1 إلى 10 من 20 نتيجة")
  expect(previous).toBeEnabled()
  expect(next).toBeDisabled()
})

test("lets an explicit DataTable pagination ariaLabel override the catalog", () => {
  render(
    <DataTable
      columns={columns}
      pagination={{
        ariaLabel: "Project result pages",
        messages: arabicPaginationMessages,
        pageSize: 2,
        type: "simple",
      }}
      rows={rows}
      search={false}
    />
  )

  const pagination = screen.getByRole("navigation", {
    name: "Project result pages",
  })

  expect(
    screen.queryByRole("navigation", { name: "الترقيم" })
  ).not.toBeInTheDocument()
  expect(
    within(pagination).getByRole("button", { name: "الصفحة التالية" })
  ).toHaveTextContent("التالي")
})
