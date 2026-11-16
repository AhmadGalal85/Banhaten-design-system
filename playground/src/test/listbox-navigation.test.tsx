import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AgentInput } from "@/components/ui/agent-input"
import { Autocomplete } from "@/components/ui/autocomplete"

function activeOptionText(field: HTMLElement) {
  const id = field.getAttribute("aria-activedescendant")
  return id ? document.getElementById(id)?.textContent ?? null : null
}

describe("Autocomplete keyboard navigation", () => {
  const people = [
    { label: "Ahmed Galal", value: "ahmed" },
    { disabled: true, label: "Laila Mansour", value: "nora" },
    { label: "Farida Mostafa", value: "layla" },
  ]

  it("opens with the arrows, skips disabled options, and wraps", () => {
    render(<Autocomplete label="Owner" options={people} placeholder="Search people" />)
    const input = screen.getByRole("combobox", { name: "Owner" })

    fireEvent.keyDown(input, { key: "ArrowDown" })
    expect(input).toHaveAttribute("aria-expanded", "true")
    expect(activeOptionText(input)).toContain("Ahmed Galal")

    fireEvent.keyDown(input, { key: "ArrowDown" })
    expect(activeOptionText(input)).toContain("Farida Mostafa")

    fireEvent.keyDown(input, { key: "ArrowDown" })
    expect(activeOptionText(input)).toContain("Ahmed Galal")

    fireEvent.keyDown(input, { key: "ArrowUp" })
    expect(activeOptionText(input)).toContain("Farida Mostafa")
  })

  it("jumps with Home and End, selects with Enter, and closes with Escape", () => {
    render(<Autocomplete label="Owner" options={people} placeholder="Search people" />)
    const input = screen.getByRole("combobox", { name: "Owner" })

    fireEvent.keyDown(input, { key: "ArrowDown" })
    fireEvent.keyDown(input, { key: "End" })
    expect(activeOptionText(input)).toContain("Farida Mostafa")
    fireEvent.keyDown(input, { key: "Home" })
    expect(activeOptionText(input)).toContain("Ahmed Galal")

    fireEvent.keyDown(input, { key: "Enter" })
    expect(input).toHaveValue("Ahmed Galal")

    fireEvent.keyDown(input, { key: "ArrowDown" })
    expect(input).toHaveAttribute("aria-expanded", "true")
    fireEvent.keyDown(input, { key: "Escape" })
    expect(input).toHaveAttribute("aria-expanded", "false")
  })
})

describe("AgentInput slash palette", () => {
  const skills = [
    { id: "research", name: "Deep research" },
    { id: "review", name: "Code review" },
    { id: "search", name: "Web search" },
  ]

  it("describes the popup on the field without a live region on the list", () => {
    render(<AgentInput skills={skills} />)
    const field = screen.getByRole("textbox", { name: "Ask AI Agent" })
    expect(field).toHaveAttribute("aria-autocomplete", "list")
    expect(field).toHaveAttribute("aria-haspopup", "listbox")

    fireEvent.change(field, { target: { selectionStart: 1, value: "/" } })
    const palette = screen.getByRole("listbox", { name: "Skills" })
    expect(field).toHaveAttribute("aria-controls", palette.id)
    expect(palette).not.toHaveAttribute("aria-live")
  })

  it("moves through skills with wrapping arrows and inserts with Enter", () => {
    render(<AgentInput skills={skills} />)
    const field = screen.getByRole("textbox", { name: "Ask AI Agent" })

    fireEvent.change(field, { target: { selectionStart: 1, value: "/" } })
    expect(activeOptionText(field)).toBe("Deep research")

    fireEvent.keyDown(field, { key: "ArrowUp" })
    expect(activeOptionText(field)).toBe("Web search")
    fireEvent.keyDown(field, { key: "ArrowDown" })
    expect(activeOptionText(field)).toBe("Deep research")
    fireEvent.keyDown(field, { key: "ArrowDown" })
    expect(activeOptionText(field)).toBe("Code review")

    fireEvent.keyDown(field, { key: "Enter" })
    expect(screen.queryByRole("listbox")).toBeNull()
    expect(screen.getByRole("button", { name: "Remove Code review" })).toBeInTheDocument()
  })

  it("inserts the active skill with Tab", () => {
    render(<AgentInput skills={skills} />)
    const field = screen.getByRole("textbox", { name: "Ask AI Agent" })

    fireEvent.change(field, { target: { selectionStart: 1, value: "/" } })
    fireEvent.keyDown(field, { key: "ArrowDown" })
    fireEvent.keyDown(field, { key: "Tab" })

    expect(screen.queryByRole("listbox")).toBeNull()
    expect(screen.getByRole("button", { name: "Remove Code review" })).toBeInTheDocument()
  })

  it("starts from the first match again when the query changes", () => {
    render(<AgentInput skills={skills} />)
    const field = screen.getByRole("textbox", { name: "Ask AI Agent" })

    fireEvent.change(field, { target: { selectionStart: 1, value: "/" } })
    fireEvent.keyDown(field, { key: "ArrowDown" })
    fireEvent.keyDown(field, { key: "ArrowDown" })
    expect(activeOptionText(field)).toBe("Web search")

    fireEvent.change(field, { target: { selectionStart: 3, value: "/re" } })
    expect(activeOptionText(field)).toBe("Deep research")

    fireEvent.keyDown(field, { key: "Escape" })
    expect(screen.queryByRole("listbox")).toBeNull()
  })
})
