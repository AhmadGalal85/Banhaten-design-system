import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { Kbd, KbdShortcut, Shortcut } from "@/components/ui/kbd"

it("keeps bare physical shortcuts left-to-right inside RTL content", () => {
  const { container, rerender } = render(
    <div dir="rtl">
      <Kbd>⌘K</Kbd>
    </div>
  )

  const chord = container.querySelector('[data-slot="kbd"]')
  expect(chord).toHaveAttribute("dir", "ltr")
  // ⌘ is drawn as the Command icon, with "Command" kept for screen readers.
  expect(chord?.querySelector('[data-slot="kbd-command-icon"]')).not.toBeNull()
  expect(chord).toHaveTextContent("Command K")

  rerender(
    <div dir="rtl">
      <Kbd dir="auto">إدخال</Kbd>
    </div>
  )

  expect(container.querySelector('[data-slot="kbd"]')).toHaveAttribute(
    "dir",
    "auto"
  )
})

it("renders platform-aware shortcut chords as separate keycaps", () => {
  const { container, rerender } = render(
    <KbdShortcut keys={["Mod", "F"]} platform="mac" />
  )

  expect(
    screen.getByRole("group", { name: "Command plus F" })
  ).toHaveAttribute("data-platform", "mac")
  expect(container.querySelectorAll('[data-slot="kbd"]')).toHaveLength(2)
  expect(
    container.querySelectorAll('[data-slot="kbd"]')[0].querySelector('[data-slot="kbd-command-icon"]')
  ).not.toBeNull()

  rerender(<KbdShortcut keys={["Mod", "F"]} platform="windows" />)
  expect(
    screen.getByRole("group", { name: "Ctrl plus F" })
  ).toHaveAttribute("data-platform", "windows")
  expect(container.querySelectorAll('[data-slot="kbd"]')[0]).toHaveTextContent("Ctrl")
})

it("renders compact shortcuts as one platform-aware chip", () => {
  const { container, rerender } = render(
    <Shortcut keys={["Mod", "K"]} platform="mac" />
  )

  const shortcut = container.querySelector('[data-slot="shortcut"]')
  expect(shortcut).toHaveAttribute("aria-label", "Command plus K")
  expect(shortcut).toHaveAttribute("data-platform", "mac")
  expect(shortcut?.querySelector('[data-slot="kbd-command-icon"]')).not.toBeNull()
  expect(shortcut).toHaveTextContent("Command K")
  expect(container.querySelectorAll('[data-slot="shortcut"]')).toHaveLength(1)
  expect(container.querySelector('[data-slot="kbd"]')).toBeNull()

  rerender(<Shortcut keys={["Mod", "K"]} platform="windows" />)
  expect(container.querySelector('[data-slot="shortcut"]')).toHaveAttribute(
    "aria-label",
    "Ctrl plus K"
  )
  expect(container.querySelector('[data-slot="shortcut"]')).toHaveTextContent(
    "Ctrl K"
  )
})

it("marks disabled keys as inactive for assistive tech", () => {
  const { container } = render(
    <>
      <Kbd disabled>Esc</Kbd>
      <Shortcut disabled keys={["Mod", "K"]} platform="mac" />
      <KbdShortcut disabled keys={["Mod", "F"]} platform="mac" />
      <Kbd>Tab</Kbd>
    </>
  )

  expect(screen.getByText("Esc")).toHaveAttribute("aria-disabled", "true")
  expect(screen.getByLabelText("Command plus K")).toHaveAttribute(
    "aria-disabled",
    "true"
  )
  expect(
    screen.getByRole("group", { name: "Command plus F" })
  ).toHaveAttribute("aria-disabled", "true")
  expect(screen.getByText("Tab")).not.toHaveAttribute("aria-disabled")
  expect(container.querySelectorAll('[aria-disabled="true"]')).toHaveLength(5)
})
