import { render, screen } from "@testing-library/react"
import { expect, test } from "vitest"

import { Select } from "@/components/ui/select"

test("forwards a stable top-level Select name to the trigger", () => {
  const { container, rerender } = render(
    <Select aria-label="Filter field" value="Stock" />
  )

  const root = container.querySelector('[data-slot="select-root"]')
  const trigger = screen.getByRole("combobox", { name: "Filter field" })

  expect(root).not.toHaveAttribute("aria-label")
  expect(trigger).toHaveAttribute("aria-label", "Filter field")
  expect(trigger).toHaveTextContent("Stock")

  rerender(<Select aria-label="Filter field" value="Price" />)

  expect(screen.getByRole("combobox", { name: "Filter field" })).toHaveTextContent(
    "Price"
  )
  expect(
    screen.queryByRole("combobox", { name: "Price" })
  ).not.toBeInTheDocument()
})

test("forwards aria-labelledby to the Select trigger instead of its root", () => {
  const { container } = render(
    <>
      <span id="rows-per-page-label">Rows per page</span>
      <Select aria-labelledby="rows-per-page-label" value="50" />
    </>
  )

  const root = container.querySelector('[data-slot="select-root"]')
  const trigger = screen.getByRole("combobox", { name: "Rows per page" })

  expect(root).not.toHaveAttribute("aria-labelledby")
  expect(trigger).toHaveAttribute("aria-labelledby", "rows-per-page-label")
})

test("uses hidden or external Select labels without copying the value", () => {
  const { container, rerender } = render(
    <Select hasLabel={false} label="Filter operator" value="Equals" />
  )

  let trigger = screen.getByRole("combobox", { name: "Filter operator" })
  expect(trigger).toHaveAttribute("aria-label", "Filter operator")

  rerender(
    <>
      <label htmlFor="external-select">Sort order</label>
      <Select triggerId="external-select" value="Newest" />
    </>
  )

  trigger = screen.getByRole("combobox", { name: "Sort order" })
  expect(trigger).not.toHaveAttribute("aria-label")
  expect(container.querySelector('[data-slot="select-root"]')).not.toHaveAttribute(
    "aria-label"
  )
})

test("keeps triggerProps as the highest-precedence Select naming escape hatch", () => {
  const { container } = render(
    <Select
      aria-label="Generic pagination control"
      triggerProps={{ "aria-label": "Rows per page" }}
      value="50"
    />
  )

  expect(container.querySelector('[data-slot="select-root"]')).not.toHaveAttribute(
    "aria-label"
  )
  expect(screen.getByRole("combobox", { name: "Rows per page" })).toHaveAttribute(
    "aria-label",
    "Rows per page"
  )
})

test("does not synthesize a Select aria-label from its value or placeholder", () => {
  render(<Select placeholder="Choose field" value="Stock" />)

  const trigger = screen.getByRole("combobox")
  expect(trigger).not.toHaveAttribute("aria-label")
  expect(trigger).not.toHaveAttribute("aria-labelledby")
})
