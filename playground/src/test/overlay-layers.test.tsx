import { act, fireEvent, render, screen, waitFor } from "@testing-library/react"
import * as React from "react"
import { beforeAll, describe, expect, test, vi } from "vitest"

import { AlertDialog, AlertDialogContent, AlertDialogTitle } from "@/components/ui/alert-dialog"
import { DatePicker } from "@/components/ui/date-picker"
import { Menu, MenuContent, MenuItem, MenuPortal, MenuTrigger } from "@/components/ui/menu"
import { ModalContent, ModalRoot, ModalTitle } from "@/components/ui/modal"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectMenuItem } from "@/components/ui/select"
import { Slideout, SlideoutContent, SlideoutTitle } from "@/components/ui/slideout"
import packageLock from "../../package-lock.json?raw"

// Every overlay stacks on one shared list of open layers. That list lives inside
// @radix-ui/react-dismissable-layer, so two installed versions mean two lists that
// cannot see each other: Escape then closes the layer underneath too, and the page
// can be left with pointer-events: none.

beforeAll(() => {
  Element.prototype.hasPointerCapture ??= () => false
  Element.prototype.setPointerCapture ??= () => {}
  Element.prototype.releasePointerCapture ??= () => {}
})

const inner = {
  Select: {
    node: (
      <Select aria-label="City" defaultSelectValue="cairo">
        <SelectMenuItem value="cairo">Cairo</SelectMenuItem>
        <SelectMenuItem value="giza">Giza</SelectMenuItem>
      </Select>
    ),
    trigger: () => screen.getByRole("combobox", { name: "City" }),
    layer: () => screen.queryByRole("listbox"),
  },
  "Select with several values": {
    node: (
      <Select aria-label="Stops" defaultValues={["cairo"]} multiple>
        <SelectMenuItem value="cairo">Cairo</SelectMenuItem>
        <SelectMenuItem value="giza">Giza</SelectMenuItem>
      </Select>
    ),
    trigger: () => screen.getByRole("combobox", { name: "Stops" }),
    layer: () => screen.queryByRole("listbox"),
  },
  Menu: {
    node: (
      <Menu>
        <MenuTrigger>Options</MenuTrigger>
        <MenuContent>
          <MenuItem>Rename</MenuItem>
        </MenuContent>
      </Menu>
    ),
    trigger: () => screen.getByRole("button", { name: "Options", hidden: true }),
    layer: () => screen.queryByRole("menu"),
  },
  Popover: {
    node: (
      <Popover>
        <PopoverTrigger>Details</PopoverTrigger>
        <PopoverContent>Opening hours</PopoverContent>
      </Popover>
    ),
    trigger: () => screen.getByRole("button", { name: "Details", hidden: true }),
    layer: () => screen.queryByText("Opening hours"),
  },
  "Date Picker": {
    node: <DatePicker triggerProps={{ "aria-label": "Date" }} />,
    trigger: () => screen.getByRole("button", { name: "Date", hidden: true }),
    layer: () => screen.queryByRole("grid"),
  },
}

const outer = {
  Modal: (children: React.ReactNode) => (
    <ModalRoot defaultOpen>
      <ModalContent aria-describedby={undefined}>
        <ModalTitle>Edit address</ModalTitle>
        {children}
      </ModalContent>
    </ModalRoot>
  ),
  "Alert Dialog": (children: React.ReactNode) => (
    <AlertDialog defaultOpen>
      <AlertDialogContent aria-describedby={undefined}>
        <AlertDialogTitle>Edit address</AlertDialogTitle>
        {children}
      </AlertDialogContent>
    </AlertDialog>
  ),
  Slideout: (children: React.ReactNode) => (
    <Slideout defaultOpen>
      <SlideoutContent aria-describedby={undefined}>
        <SlideoutTitle>Edit address</SlideoutTitle>
        {children}
      </SlideoutContent>
    </Slideout>
  ),
}

async function openLayer(name: keyof typeof inner) {
  const { layer, trigger } = inner[name]
  const opener = trigger()
  act(() => opener.focus())
  if (name === "Popover" || name === "Date Picker") fireEvent.click(opener)
  else fireEvent.keyDown(opener, { key: "Enter" })
  await waitFor(() => expect(layer()).toBeInTheDocument())
  return layer() as HTMLElement
}

const pressEscape = () =>
  act(async () => {
    fireEvent.keyDown(document.activeElement ?? document.body, { key: "Escape" })
  })

describe.each(Object.keys(outer) as (keyof typeof outer)[])("inside %s", (outside) => {
  test.each(Object.keys(inner) as (keyof typeof inner)[])(
    "Escape closes an open %s first, then the window, and leaves the page clickable",
    async (name) => {
      const { layer, node } = inner[name]
      render(outer[outside](node))
      await openLayer(name)

      await pressEscape()
      await waitFor(() => expect(layer()).not.toBeInTheDocument())
      expect(screen.getByText("Edit address")).toBeInTheDocument()

      await pressEscape()
      await waitFor(() =>
        expect(screen.queryByText("Edit address")).not.toBeInTheDocument()
      )
      expect(document.body.style.pointerEvents).not.toBe("none")
    }
  )

  test.each(Object.keys(inner) as (keyof typeof inner)[])(
    "%s opens outside the window, so its edge cannot cut the list, and on the window's level",
    async (name) => {
      render(outer[outside](inner[name].node))
      const layer = await openLayer(name)

      const edge = document.querySelector(
        '[data-slot="modal-content"], [data-slot="alert-dialog-content"], [data-slot="slideout-content"]'
      )
      expect(edge).not.toBeNull()
      expect(edge).not.toContainElement(layer)
      // Same level as the window: the later layer wins. One level below, the
      // list would open behind the backdrop.
      expect(layer.closest('[class*="--bh-z-"]')?.className).toContain(
        "z-[var(--bh-z-overlay)]"
      )
    }
  )
})

test.each(["Select", "Select with several values", "Menu"] as const)(
  "on a page, %s still opens in place, inside any themed section around it",
  async (name) => {
    render(<section data-testid="section">{inner[name].node}</section>)
    const layer = await openLayer(name)
    expect(screen.getByTestId("section")).toContainElement(layer)
  }
)

test.each(["Select with several values", "Popover"] as const)(
  "the window's scroll lock leaves an open %s alone",
  async (name) => {
    const lock = vi.fn()
    document.addEventListener("wheel", lock)
    render(outer.Modal(inner[name].node))
    const layer = await openLayer(name)

    fireEvent.wheel(layer)
    expect(lock).not.toHaveBeenCalled()
    fireEvent.wheel(screen.getByText("Edit address"))
    expect(lock).toHaveBeenCalledTimes(1)
    document.removeEventListener("wheel", lock)
  }
)

test("lists in a Slideout follow its container, and MenuPortal keeps its own", async () => {
  const host = document.createElement("div")
  const own = document.createElement("div")
  document.body.append(host, own)

  const { unmount } = render(
    <Slideout defaultOpen>
      <SlideoutContent aria-describedby={undefined} container={host}>
        <SlideoutTitle>Edit address</SlideoutTitle>
        {inner.Select.node}
      </SlideoutContent>
    </Slideout>
  )
  expect(host).toContainElement(await openLayer("Select"))
  unmount()

  render(
    <Slideout defaultOpen>
      <SlideoutContent aria-describedby={undefined}>
        <SlideoutTitle>Edit address</SlideoutTitle>
        <Menu>
          <MenuTrigger>Options</MenuTrigger>
          <MenuPortal container={own}>
            <MenuContent>
              <MenuItem>Rename</MenuItem>
            </MenuContent>
          </MenuPortal>
        </Menu>
      </SlideoutContent>
    </Slideout>
  )
  // The window hides the rest of the page from assistive tech, so look past that.
  fireEvent.keyDown(inner.Menu.trigger(), { key: "Enter" })
  await waitFor(() => expect(own.querySelector('[role="menu"]')).not.toBeNull())

  host.remove()
  own.remove()
})

test("every overlay installs the same version of the shared layer list", () => {
  const lock = JSON.parse(packageLock) as {
    packages: Record<string, { version?: string }>
  }
  const versions = Object.entries(lock.packages)
    .filter(([path]) => path.endsWith("node_modules/@radix-ui/react-dismissable-layer"))
    .map(([, { version }]) => version)

  expect(new Set(versions).size).toBe(1)
})
