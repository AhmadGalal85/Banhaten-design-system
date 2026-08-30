import { render, screen } from "@testing-library/react"
import { expect, test } from "vitest"

import {
  Table,
  type TableColumn,
  type TableRowBase,
} from "@/banban-components/Table"

type PersonRow = TableRowBase & {
  caption: string
  name: string
}

const row: PersonRow = {
  id: "mixed-script-person",
  name: "Maximiliano Alessandro Fernández de la Vega y Santibáñez",
  caption: "maximiliano.alessandro.fernandez@enterprise-procurement.example.com",
}

const columns: TableColumn<PersonRow>[] = [
  {
    id: "person",
    header: "Person",
    item: ({ caption, name }) => ({ type: "avatarText", caption, name }),
    width: 220,
  },
]

test("resolves each truncated avatar label from its own content in RTL", () => {
  const { container } = render(<Table columns={columns} dir="rtl" rows={[row]} />)

  const name = screen.getByText(row.name)
  const caption = screen.getByText(row.caption)
  const avatarText = container.querySelector(".ds-table-avatar-text")

  expect(name.tagName).toBe("STRONG")
  expect(name).toHaveAttribute("dir", "auto")
  expect(caption.tagName).toBe("EM")
  expect(caption).toHaveAttribute("dir", "auto")
  expect(avatarText).not.toHaveAttribute("dir")
  expect(avatarText?.closest(".ds-table-wrap")).toHaveAttribute("dir", "rtl")
})
