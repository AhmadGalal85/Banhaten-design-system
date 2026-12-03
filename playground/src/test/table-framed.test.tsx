import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { DataTable, Table } from "@/banban-components/Table"

const columns = [{ id: "request", header: "Request", width: "fill" as const }]
const rows = [{ id: "r1", request: "Frontend Engineer" }]

describe("Table framed", () => {
  it("draws its own frame by default", () => {
    const { container } = render(<Table columns={columns} rows={rows} />)

    const wrap = container.querySelector(".ds-table-wrap")
    expect(wrap).not.toBeNull()
    expect(wrap).not.toHaveClass("ds-table-wrap--flush")
    expect(screen.getByText("Frontend Engineer")).toBeInTheDocument()
  })

  it("adds the flush class when framed is false", () => {
    const { container } = render(<Table columns={columns} framed={false} rows={rows} />)

    expect(container.querySelector(".ds-table-wrap")).toHaveClass("ds-table-wrap--flush")
  })

  it("passes framed through DataTable", () => {
    const { container } = render(
      <DataTable columns={columns} framed={false} pagination={false} rows={rows} search={false} />
    )

    expect(container.querySelector(".ds-table-wrap")).toHaveClass("ds-table-wrap--flush")
  })
})
