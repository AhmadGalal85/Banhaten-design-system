import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import {
  Menubar,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/components/ui/menubar"

function renderMenubar() {
  return render(
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarGroup>
            <MenubarItem>
              New
              <MenubarShortcut>⌘N</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>Open</MenubarItem>
          </MenubarGroup>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>Open recent</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>Launch plan</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarItem>Export</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger disabled>Publish</MenubarTrigger>
      </MenubarMenu>
    </Menubar>
  )
}

const trigger = () => screen.getByRole("menuitem", { name: "File" })

function openMenu() {
  fireEvent.keyDown(trigger(), { key: "Enter" })
  return document.querySelector<HTMLElement>("[data-slot=menubar-content]")!
}

describe("Menubar", () => {
  it("draws the bar's edge as an inset outline with the control shadow, not a border", () => {
    renderMenubar()
    const bar = screen.getByRole("menubar")
    const classes = bar.className.split(/\s+/)

    expect(classes).toEqual(
      expect.arrayContaining([
        "outline-solid",
        "outline-offset-[calc(var(--bh-border-width-default)*-1)]",
        "outline-[color:var(--bh-border-subtle)]",
        "shadow-[var(--elevation-component-default)]",
      ])
    )
    expect(classes).not.toContain("border")
    // Radix's roving focus group writes an inline outline: none; Menubar clears it so the edge shows.
    expect(bar.style.outline).toBe("")
  })

  it("gives triggers the system focus ring and a disabled look", () => {
    renderMenubar()

    // Focus must not look like hover: a 1px line plus the button halo.
    expect(trigger().className.split(/\s+/)).toEqual(
      expect.arrayContaining([
        "focus-visible:outline-solid",
        "focus-visible:outline-[color:var(--bh-border-brand-strong)]",
        "focus-visible:shadow-[var(--elevation-button-focus)]",
      ])
    )

    const disabled = screen.getByRole("menuitem", { name: "Publish" })
    expect(disabled).toBeDisabled()
    expect(disabled.className).toContain("data-[disabled]:text-[var(--bh-content-disabled)]")
  })

  it("opens the menu on the Menu surface: menu elevation, inset and row gap", () => {
    renderMenubar()
    const content = openMenu()

    expect(content).not.toBeNull()
    expect(trigger()).toHaveAttribute("data-state", "open")

    const classes = content.className.split(/\s+/)
    expect(classes).toEqual(
      expect.arrayContaining([
        "shadow-[var(--elevation-menu-shadow)]",
        "bh-surface-ring",
        "[--bh-surface-ring:var(--elevation-menu-ring)]",
        "bh-shadow-behind",
        "rounded-[var(--bh-menu-radius)]",
        "bg-[var(--bh-menu-bg)]",
        "px-[var(--bh-menu-item-padding-x)]",
        "py-[var(--bh-menu-padding-y)]",
        "flex-col",
        "gap-[var(--bh-menu-gap)]",
        // Rows inside a group are not direct children, so groups repeat the gap.
        "[&_[role=group]]:gap-[var(--bh-menu-gap)]",
      ])
    )
    // The elevation draws the edge; a border would double it.
    expect(classes.some((name) => name === "border" || name.startsWith("border-"))).toBe(false)
  })

  it("spaces rows, separators and shortcuts like Menu", () => {
    renderMenubar()
    const content = openMenu()

    const item = screen.getByRole("menuitem", { name: "Open" })
    expect(item.className).toContain("px-[var(--bh-menu-item-content-padding)]")
    expect(item.className).toContain("rounded-[var(--bh-menu-item-radius)]")
    expect(item.closest("[role=group]")).not.toBeNull()

    const separator = content.querySelector("[data-slot=menubar-separator]")!
    expect(separator.className).toContain("my-[var(--bh-menu-divider-padding-y)]")

    const shortcut = content.querySelector("[data-slot=menubar-shortcut]")!
    expect(shortcut.className).toContain("text-[length:var(--bh-text-body-2xs-regular-font-size)]")
    expect(shortcut.className).toContain("text-[var(--bh-content-subtle)]")
  })

  it("opens a submenu from its trigger row, on the same surface and outside the menu", () => {
    renderMenubar()
    const content = openMenu()

    const subTrigger = screen.getByRole("menuitem", { name: "Open recent" })
    expect(subTrigger).toHaveAttribute("aria-haspopup", "menu")
    expect(subTrigger).toHaveAttribute("data-state", "closed")
    expect(subTrigger.className).toContain("px-[var(--bh-menu-item-content-padding)]")
    // The chevron is decoration and mirrors in right to left.
    const chevron = subTrigger.querySelector("svg")!
    expect(chevron).toHaveAttribute("aria-hidden", "true")
    expect(chevron.getAttribute("class")).toContain("rtl:-scale-x-100")

    fireEvent.keyDown(subTrigger, { key: "ArrowRight" })

    expect(subTrigger).toHaveAttribute("data-state", "open")
    const sub = document.querySelector<HTMLElement>("[data-slot=menubar-sub-content]")!
    expect(sub).not.toBeNull()
    expect(screen.getByRole("menuitem", { name: "Launch plan" })).toBeInTheDocument()
    // Portalled, so the parent menu's overflow clip can't cut it off.
    expect(content.contains(sub)).toBe(false)
    expect(sub.className).toContain("shadow-[var(--elevation-menu-shadow)]")
    expect(sub.className).toContain("bh-surface-ring")
    expect(sub.className).toContain("gap-[var(--bh-menu-gap)]")
  })
})
