import { fireEvent, render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { Tabs } from "@/components/ui/tabs"

it("renders the comfortable underline size and keeps tab behaviour", () => {
  let active = -1
  render(
    <Tabs
      ariaLabel="Requisition views"
      items={["All requests", "Needs my approval", "Drafts"]}
      onActiveIndexChange={(index) => (active = index)}
      size="comfortable"
    />
  )

  const list = screen.getByRole("tablist", { name: "Requisition views" })
  expect(list).toHaveAttribute("data-size", "comfortable")
  expect(list).toHaveClass("ds-tabs--underline", "ds-tabs--comfortable", "ds-tabs--hug")
  expect(screen.getByRole("tab", { name: "All requests" })).toHaveAttribute("aria-selected", "true")

  const drafts = screen.getByRole("tab", { name: "Drafts" })
  fireEvent.mouseDown(drafts)
  fireEvent.click(drafts)
  expect(active).toBe(2)
})
