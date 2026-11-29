import * as React from "react"
import { fireEvent, render, screen } from "@testing-library/react"
import { expect, test, vi } from "vitest"

import { Input } from "@/components/ui/input"

test("search Input shows a clear button once the user types and clears an uncontrolled value", () => {
  const onChange = vi.fn()
  const onClear = vi.fn()
  render(<Input aria-label="Search" type="search" onChange={(event) => onChange(event.currentTarget.value)} onClear={onClear} />)
  const input = screen.getByRole("searchbox", { name: "Search" })

  expect(screen.queryByRole("button", { name: "Clear" })).toBeNull()

  fireEvent.change(input, { target: { value: "pay" } })
  const clear = screen.getByRole("button", { name: "Clear" })

  fireEvent.click(clear)
  expect(input).toHaveValue("")
  expect(onChange).toHaveBeenLastCalledWith("")
  expect(onClear).toHaveBeenCalledTimes(1)
  expect(input).toHaveFocus()
  expect(screen.queryByRole("button", { name: "Clear" })).toBeNull()
})

test("clear button empties a controlled search Input through onChange", () => {
  function Controlled() {
    const [query, setQuery] = React.useState("button")
    return (
      <Input
        aria-label="Search docs"
        clearButtonLabel="Clear search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.currentTarget.value)}
      />
    )
  }
  render(<Controlled />)
  const input = screen.getByRole("searchbox", { name: "Search docs" })

  fireEvent.click(screen.getByRole("button", { name: "Clear search" }))
  expect(input).toHaveValue("")
  expect(screen.queryByRole("button", { name: "Clear search" })).toBeNull()
})

test("clear button is hidden when disabled, read-only, opted out, or not a search field", () => {
  const { rerender } = render(<Input aria-label="Search" type="search" defaultValue="pay" disabled />)
  expect(screen.queryByRole("button", { name: "Clear" })).toBeNull()

  rerender(<Input aria-label="Search" type="search" value="pay" readOnly />)
  expect(screen.queryByRole("button", { name: "Clear" })).toBeNull()

  rerender(<Input aria-label="Search" type="search" defaultValue="pay" clearable={false} />)
  expect(screen.queryByRole("button", { name: "Clear" })).toBeNull()

  rerender(<Input aria-label="Name" defaultValue="Salma" />)
  expect(screen.queryByRole("button", { name: "Clear" })).toBeNull()
})

test("clearable opts any Input into the clear button", () => {
  render(<Input aria-label="Name" defaultValue="Salma" clearable />)
  fireEvent.click(screen.getByRole("button", { name: "Clear" }))
  expect(screen.getByRole("textbox", { name: "Name" })).toHaveValue("")
})
