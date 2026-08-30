import { render, screen, within } from "@testing-library/react"
import { expect, test } from "vitest"

import {
  Toolbar,
  ToolbarButton,
  ToolbarSearch,
  ToolbarSelect,
} from "@/components/ui/toolbar"

test("uses layout-group semantics with native tab stops by default", () => {
  const { rerender } = render(
    <Toolbar aria-label="Project filters">
      <ToolbarSearch aria-label="Search projects" />
      <ToolbarSelect value="Status" />
      <ToolbarButton>Create project</ToolbarButton>
    </Toolbar>
  )

  const group = screen.getByRole("group", { name: "Project filters" })
  const controls = within(group)

  expect(group).toHaveAttribute("data-slot", "toolbar")
  expect(group.tabIndex).toBe(-1)
  expect(screen.queryByRole("toolbar")).not.toBeInTheDocument()
  expect(
    controls.getByRole("searchbox", { name: "Search projects" }).tabIndex
  ).toBe(0)
  expect(controls.getByRole("button", { name: "Status" }).tabIndex).toBe(0)
  expect(
    controls.getByRole("button", { name: "Create project" }).tabIndex
  ).toBe(0)

  rerender(
    <Toolbar aria-label="Formatting controls" role="toolbar">
      <ToolbarButton>Bold</ToolbarButton>
    </Toolbar>
  )

  expect(
    screen.getByRole("toolbar", { name: "Formatting controls" })
  ).toHaveAttribute("data-slot", "toolbar")
  expect(
    screen.queryByRole("group", { name: "Formatting controls" })
  ).not.toBeInTheDocument()
})
