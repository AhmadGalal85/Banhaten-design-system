import * as React from "react"
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu"

function renderMenu(props: React.ComponentProps<typeof NavigationMenu> = {}) {
  return render(
    // The overflow-hidden wrapper stands in for a card or header that clips.
    <div data-testid="clipper" style={{ overflow: "hidden" }}>
      <NavigationMenu {...props}>
        <NavigationMenuList>
          <NavigationMenuItem value="products">
            <NavigationMenuTrigger>Products</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="#invoices">Invoices</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink active href="#pricing">
              Pricing
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
        <NavigationMenuViewport />
      </NavigationMenu>
    </div>
  )
}

const trigger = () => screen.getByRole("button", { name: "Products" })
const isOpen = () => trigger().getAttribute("data-state") === "open"

describe("NavigationMenu", () => {
  it("opens on click and portals the dropdown out of clipping parents", () => {
    renderMenu()
    fireEvent.click(trigger())

    expect(isOpen()).toBe(true)
    const link = screen.getByRole("link", { name: "Invoices" })
    expect(screen.getByTestId("clipper").contains(link)).toBe(false)
    expect(link.closest("[data-slot=navigation-menu-viewport-position]")?.parentElement).toBe(
      document.body
    )

    fireEvent.click(trigger())
    expect(isOpen()).toBe(false)
  })

  it("keeps a menu that opened without a click open when it is clicked", () => {
    // Hover opens a menu the same way: by changing the value, not by a click.
    const onValueChange = vi.fn()
    renderMenu({ defaultValue: "products", onValueChange })
    expect(isOpen()).toBe(true)

    fireEvent.click(trigger())
    expect(isOpen()).toBe(true)
    expect(onValueChange).not.toHaveBeenCalled()

    fireEvent.click(trigger())
    expect(isOpen()).toBe(false)
    expect(onValueChange).toHaveBeenLastCalledWith("")
  })

  it("reports changes in controlled mode", () => {
    function Controlled() {
      const [value, setValue] = React.useState("")
      return (
        <>
          <NavigationMenu value={value} onValueChange={setValue}>
            <NavigationMenuList>
              <NavigationMenuItem value="products">
                <NavigationMenuTrigger>Products</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <NavigationMenuLink href="#invoices">Invoices</NavigationMenuLink>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
            <NavigationMenuViewport />
          </NavigationMenu>
          <output>{value || "none"}</output>
        </>
      )
    }
    render(<Controlled />)
    fireEvent.click(trigger())
    expect(screen.getByRole("status")).toHaveTextContent("products")
    fireEvent.click(trigger())
    expect(screen.getByRole("status")).toHaveTextContent("none")
  })

  it("marks the active link for styling and assistive tech", () => {
    renderMenu()
    const pricing = screen.getByRole("link", { name: "Pricing" })
    expect(pricing).toHaveAttribute("aria-current", "page")
    expect(pricing).toHaveAttribute("data-active")
  })
})
