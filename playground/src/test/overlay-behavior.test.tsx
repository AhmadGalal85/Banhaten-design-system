import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { expect, it, vi } from "vitest"

import {
  Menu,
  MenuContent,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from "@/components/ui/menu"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

it("dismisses popovers on Escape and restores focus to the trigger", async () => {
  render(
    <Popover>
      <PopoverTrigger>Open details</PopoverTrigger>
      <PopoverContent>
        <button type="button">Inside action</button>
      </PopoverContent>
    </Popover>
  )

  const trigger = screen.getByRole("button", { name: "Open details" })
  fireEvent.click(trigger)
  expect(screen.getByRole("dialog")).toBeInTheDocument()

  fireEvent.keyDown(document, { key: "Escape" })

  await waitFor(() => {
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })
})

it("dismisses popovers on an outside pointer interaction", async () => {
  render(
    <>
      <button type="button">Outside target</button>
      <Popover>
        <PopoverTrigger>Open options</PopoverTrigger>
        <PopoverContent>Options</PopoverContent>
      </Popover>
    </>
  )

  fireEvent.click(screen.getByRole("button", { name: "Open options" }))
  await waitFor(() => {
    expect(screen.getByRole("dialog")).toBeInTheDocument()
  })
  await new Promise((resolve) => setTimeout(resolve, 0))
  const outsideTarget = screen.getByRole("button", { name: "Outside target" })
  outsideTarget.focus()
  fireEvent.focusIn(outsideTarget)

  await waitFor(() => {
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })
})

it("keeps portalled overlays in an inherited RTL direction", async () => {
  render(
    <div dir="rtl">
      <Popover defaultOpen>
        <PopoverTrigger>RTL options</PopoverTrigger>
        <PopoverContent>RTL content</PopoverContent>
      </Popover>
    </div>
  )

  await waitFor(() => {
    expect(screen.getByRole("dialog")).toHaveAttribute("dir", "rtl")
  })
})

it("uses the canonical interactive menu for keyboard selection", async () => {
  const onSelect = vi.fn()

  render(
    <Menu>
      <MenuTrigger asChild>
        <button type="button">Open menu</button>
      </MenuTrigger>
      <MenuContent>
        <MenuItem onSelect={onSelect}>First action</MenuItem>
      </MenuContent>
    </Menu>
  )

  const trigger = screen.getByRole("button", { name: "Open menu" })
  trigger.focus()
  fireEvent.keyDown(trigger, { key: "ArrowDown" })

  const item = await screen.findByRole("menuitem", { name: "First action" })
  expect(item).toHaveFocus()
  fireEvent.keyDown(item, { key: "Enter" })
  expect(onSelect).toHaveBeenCalledOnce()
})

it("keeps the menu open only when item selection is prevented", async () => {
  const onKeepOpen = vi.fn()

  render(
    <Menu defaultOpen>
      <MenuTrigger asChild>
        <button type="button">Open persistent menu</button>
      </MenuTrigger>
      <MenuContent>
        <MenuItem
          onSelect={(event: Event) => {
            onKeepOpen(event)
            event.preventDefault()
          }}
        >
          Keep menu open
        </MenuItem>
        <MenuItem>Close menu</MenuItem>
      </MenuContent>
    </Menu>
  )

  expect(await screen.findByRole("menu")).toBeInTheDocument()

  fireEvent.click(screen.getByRole("menuitem", { name: "Keep menu open" }))

  expect(onKeepOpen).toHaveBeenCalledOnce()
  expect(screen.getByRole("menu")).toBeInTheDocument()

  fireEvent.click(screen.getByRole("menuitem", { name: "Close menu" }))

  await waitFor(() => {
    expect(screen.queryByRole("menu")).not.toBeInTheDocument()
  })
})

it("chooses one radio menu item by click and reports its value", async () => {
  const onValueChange = vi.fn()

  render(
    <Menu defaultOpen>
      <MenuTrigger asChild>
        <button type="button">Time zone</button>
      </MenuTrigger>
      <MenuContent>
        <MenuRadioGroup value="Asia/Riyadh" onValueChange={onValueChange}>
          <MenuRadioItem value="Asia/Riyadh">Riyadh · UTC+3</MenuRadioItem>
          <MenuRadioItem value="Asia/Dubai">Dubai · UTC+4</MenuRadioItem>
        </MenuRadioGroup>
      </MenuContent>
    </Menu>
  )

  const riyadh = await screen.findByRole("menuitemradio", { name: "Riyadh · UTC+3" })
  const dubai = screen.getByRole("menuitemradio", { name: "Dubai · UTC+4" })
  expect(riyadh).toHaveAttribute("aria-checked", "true")
  expect(dubai).toHaveAttribute("aria-checked", "false")
  expect(riyadh.querySelector('[data-slot="menu-radio-item-indicator"]')).toBeInTheDocument()
  expect(dubai.querySelector('[data-slot="menu-radio-item-indicator"]')).not.toBeInTheDocument()

  fireEvent.click(dubai)
  expect(onValueChange).toHaveBeenCalledWith("Asia/Dubai")
  await waitFor(() => {
    expect(screen.queryByRole("menu")).not.toBeInTheDocument()
  })
})

it("selects a radio menu item with Enter", async () => {
  const onValueChange = vi.fn()

  render(
    <Menu defaultOpen>
      <MenuTrigger asChild>
        <button type="button">Time zone</button>
      </MenuTrigger>
      <MenuContent>
        <MenuRadioGroup value="Asia/Riyadh" onValueChange={onValueChange}>
          <MenuRadioItem value="Asia/Riyadh">Riyadh · UTC+3</MenuRadioItem>
          <MenuRadioItem value="Asia/Dubai">Dubai · UTC+4</MenuRadioItem>
        </MenuRadioGroup>
      </MenuContent>
    </Menu>
  )

  const dubai = await screen.findByRole("menuitemradio", { name: "Dubai · UTC+4" })
  dubai.focus()
  fireEvent.keyDown(dubai, { key: "Enter" })
  expect(onValueChange).toHaveBeenCalledWith("Asia/Dubai")
})
