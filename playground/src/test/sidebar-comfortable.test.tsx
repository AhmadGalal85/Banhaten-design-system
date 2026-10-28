import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { Sidebar, SidebarBody, SidebarProvider } from "@/components/ui/sidebar"

it("draws the expanded comfortable rail's stroke inside on all four sides instead of an end border", () => {
  const { rerender } = render(
    <SidebarProvider size="comfortable">
      <Sidebar aria-label="Workspace navigation">
        <SidebarBody />
      </Sidebar>
    </SidebarProvider>
  )

  const rail = screen.getByRole("complementary", { name: "Workspace navigation" })
  expect(rail).toHaveAttribute("data-size", "comfortable")
  expect(rail).toHaveClass(
    "data-[collapsed=false]:border-0",
    "data-[collapsed=false]:[outline:var(--bh-border-width-default)_solid_var(--bh-sidebar-border)]",
    "data-[collapsed=false]:[outline-offset:calc(var(--bh-border-width-default)*-1)]"
  )
  expect(rail).toHaveAttribute("data-collapsed", "false")

  rerender(
    <SidebarProvider>
      <Sidebar aria-label="Workspace navigation">
        <SidebarBody />
      </Sidebar>
    </SidebarProvider>
  )

  expect(rail).toHaveAttribute("data-size", "default")
  expect(rail).toHaveClass("border-e")
  expect(rail).not.toHaveClass("data-[collapsed=false]:border-0")
})
