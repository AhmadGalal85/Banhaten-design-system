import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { Kbd, KbdGroup, KbdShortcut, Shortcut, ShortcutKeys } from "@/components/ui/kbd"

it("keeps bare physical shortcuts left-to-right inside RTL content", () => {
  const { container, rerender } = render(
    <div dir="rtl">
      <Kbd>⌘K</Kbd>
    </div>
  )

  const chord = container.querySelector('[data-slot="kbd"]')
  expect(chord).toHaveAttribute("dir", "ltr")
  // The symbol is drawn as an icon and stays as hidden text.
  expect(chord?.querySelectorAll("svg")).toHaveLength(1)
  expect(chord).toHaveTextContent("⌘K")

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
  expect(container.querySelectorAll('[data-slot="kbd"]')[0]).toHaveTextContent("⌘")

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
  expect(shortcut).toHaveAttribute("data-platform", "mac")
  expect(shortcut?.querySelector('[aria-hidden="true"]')).toHaveTextContent("⌘K")
  expect(screen.getByText("Command plus K")).toHaveClass("sr-only")
  expect(container.querySelectorAll('[data-slot="shortcut"]')).toHaveLength(1)
  expect(container.querySelector('[data-slot="kbd"]')).toBeNull()

  rerender(<Shortcut keys={["Mod", "K"]} platform="windows" />)
  expect(screen.getByText("Ctrl plus K")).toHaveClass("sr-only")
  expect(
    container.querySelector('[data-slot="shortcut"] [aria-hidden="true"]')
  ).toHaveTextContent("Ctrl K")
})

it("reads a labelled key from hidden text, not a prohibited aria-label", () => {
  const { container } = render(
    <>
      <Kbd aria-label="Command plus K">⌘K</Kbd>
      <Shortcut keys={["Mod", "K"]} platform="mac" />
      <Kbd>Esc</Kbd>
    </>
  )

  // A <kbd> has no role, so aria-label on it is prohibited and ignored.
  expect(container.querySelectorAll("kbd[aria-label]")).toHaveLength(0)
  const [labelled, , plain] = container.querySelectorAll("kbd")
  expect(labelled.querySelector('[aria-hidden="true"]')).toHaveTextContent("⌘K")
  expect(labelled.querySelector(":scope > .sr-only")).toHaveTextContent("Command plus K")
  // A key without a label keeps its text as is.
  expect(plain.children).toHaveLength(0)
  expect(plain).toHaveTextContent("Esc")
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
  expect(
    screen.getByText("Command plus K").closest('[data-slot="shortcut"]')
  ).toHaveAttribute("aria-disabled", "true")
  expect(
    screen.getByRole("group", { name: "Command plus F" })
  ).toHaveAttribute("aria-disabled", "true")
  expect(screen.getByText("Tab")).not.toHaveAttribute("aria-disabled")
  expect(container.querySelectorAll('[aria-disabled="true"]')).toHaveLength(5)
})

it("groups keys with KbdGroup, separators included", () => {
  const { container } = render(
    <div dir="rtl">
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <span>+</span>
        <Kbd>B</Kbd>
      </KbdGroup>
    </div>
  )

  const group = container.querySelector('[data-slot="kbd-group"]')
  expect(group?.tagName).toBe("KBD")
  expect(group).toHaveAttribute("dir", "ltr")
  expect(group?.querySelectorAll('[data-slot="kbd"]')).toHaveLength(2)
  expect(group).toHaveTextContent("Ctrl+B")
})

it("draws key symbols as icons and leaves other content alone", () => {
  const { container, rerender } = render(<ShortcutKeys>⌃⌥⇧⌘⌫</ShortcutKeys>)
  expect(container.querySelectorAll("svg")).toHaveLength(5)
  expect(container).toHaveTextContent("⌃⌥⇧⌘⌫")

  const key = "Enter"
  rerender(<ShortcutKeys>⌘{key}</ShortcutKeys>)
  expect(container.querySelectorAll("svg")).toHaveLength(1)
  expect(screen.getByText("Enter")).toBeVisible()

  for (const plain of ["Ctrl K", "146 files", <b key="b">⌘</b>]) {
    rerender(<ShortcutKeys>{plain}</ShortcutKeys>)
    expect(container.querySelector("svg")).toBeNull()
  }
})
