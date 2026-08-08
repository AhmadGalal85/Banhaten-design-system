import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { KbdShortcut } from "@/components/ui/kbd"

it("renders platform-aware shortcut chords as separate keycaps", () => {
  const { container, rerender } = render(
    <KbdShortcut keys={["Mod", "F"]} platform="mac" />
  )

  expect(
    screen.getByRole("group", { name: "Command plus F" })
  ).toHaveAttribute("data-platform", "mac")
  expect(container.querySelectorAll('[data-slot="kbd"]')).toHaveLength(2)
  expect(container.querySelectorAll('[data-slot="kbd"]')[0]).toHaveTextContent("⌘")

  rerender(<KbdShortcut keys={["Mod", "F"]} platform="windows" />)
  expect(
    screen.getByRole("group", { name: "Ctrl plus F" })
  ).toHaveAttribute("data-platform", "windows")
  expect(container.querySelectorAll('[data-slot="kbd"]')[0]).toHaveTextContent("Ctrl")
})
