import { createRef, type FormEvent } from "react"
import { fireEvent, render, screen, within } from "@testing-library/react"
import { expect, it, vi } from "vitest"

import { Breadcrumbs } from "@/banban-components/Breadcrumbs"
import {
  AppHeader,
  AppHeaderAction,
  AppHeaderBrand,
  AppHeaderEnd,
  AppHeaderMenuButton,
  AppHeaderNav,
  AppHeaderNavItem,
  AppHeaderNavMore,
  AppHeaderSearch,
  AppHeaderStart,
} from "@/components/ui/app-header"
import { Input } from "@/components/ui/input"

it("forwards the navigation element to object and callback refs and clears them", () => {
  const navRef = createRef<HTMLElement>()
  const callback = vi.fn((_node: HTMLElement | null) => {})
  const { rerender, unmount } = render(<AppHeaderNav ref={navRef} />)
  const nav = screen.getByRole("navigation")
  expect(navRef.current).toBe(nav)

  rerender(<AppHeaderNav ref={callback} />)
  expect(navRef.current).toBeNull()
  expect(callback).toHaveBeenLastCalledWith(nav)

  unmount()
  expect(callback).toHaveBeenLastCalledWith(null)
})

it("renders the brand, the sections with the current one marked, and the tools", () => {
  const onMenu = vi.fn()
  const onNotify = vi.fn()
  render(
    <AppHeader>
      <AppHeaderStart>
        <AppHeaderMenuButton aria-label="Open menu" onClick={onMenu} />
        <AppHeaderBrand asChild>
          <a aria-label="Banhaten home" href="#home">
            <svg />
          </a>
        </AppHeaderBrand>
        <AppHeaderNav aria-label="Sections">
          <AppHeaderNavItem current href="#overview">
            Overview
          </AppHeaderNavItem>
          <AppHeaderNavItem count={3} href="#time-off">
            Time off
          </AppHeaderNavItem>
          <AppHeaderNavItem collapse href="#reports" icon={<svg data-testid="reports-icon" />}>
            Reports
          </AppHeaderNavItem>
          <AppHeaderNavMore>
            <button type="button">More</button>
          </AppHeaderNavMore>
        </AppHeaderNav>
      </AppHeaderStart>
      <AppHeaderEnd>
        <AppHeaderAction
          aria-label="Notifications, 3 unread"
          count={3}
          icon={<svg />}
          onClick={onNotify}
        />
      </AppHeaderEnd>
    </AppHeader>
  )

  const header = screen.getByRole("banner")
  expect(header).toHaveAttribute("data-slot", "app-header")
  expect(header).toHaveClass("@container/app-header")

  const brand = screen.getByRole("link", { name: "Banhaten home" })
  expect(brand).toHaveAttribute("data-slot", "app-header-brand")
  expect(brand).toHaveAttribute("href", "#home")

  const nav = screen.getByRole("navigation", { name: "Sections" })
  expect(nav).toHaveAttribute("data-slot", "app-header-nav")

  const overview = within(nav).getByRole("link", { name: "Overview" })
  expect(overview).toHaveAttribute("aria-current", "page")
  expect(overview).toHaveAttribute("data-slot", "app-header-nav-item")

  const timeOff = within(nav).getByRole("link", { name: /Time off/ })
  expect(timeOff).not.toHaveAttribute("aria-current")
  expect(timeOff.querySelector('[data-slot="app-header-nav-item-count"]')).toHaveTextContent("3")

  const reports = within(nav).getByRole("link", { name: "Reports" })
  expect(reports).toHaveAttribute("data-collapse", "true")
  expect(within(reports).getByTestId("reports-icon")).toBeInTheDocument()
  expect(timeOff).not.toHaveAttribute("data-collapse")

  expect(within(nav).getByRole("button", { name: "More" }).parentElement).toHaveAttribute(
    "data-slot",
    "app-header-nav-more"
  )

  const menu = screen.getByRole("button", { name: "Open menu" })
  expect(menu).toHaveAttribute("data-slot", "app-header-menu-button")
  expect(menu).toHaveAttribute("type", "button")
  expect(menu.querySelector("svg")).toBeInTheDocument()
  fireEvent.click(menu)
  expect(onMenu).toHaveBeenCalledTimes(1)

  const notify = screen.getByRole("button", { name: "Notifications, 3 unread" })
  expect(notify).toHaveAttribute("data-icon-only", "true")
  const count = notify.querySelector('[data-slot="app-header-action-count"]')
  expect(count).toHaveTextContent("3")
  expect(count).toHaveAttribute("aria-hidden", "true")
  fireEvent.click(notify)
  expect(onNotify).toHaveBeenCalledTimes(1)
})

it("renders section styles on a child with asChild and keeps its current state", () => {
  render(
    <AppHeader>
      <AppHeaderStart>
        <AppHeaderNav aria-label="Sections">
          <AppHeaderNavItem asChild current>
            <button type="button">Payroll</button>
          </AppHeaderNavItem>
        </AppHeaderNav>
      </AppHeaderStart>
    </AppHeader>
  )

  const item = screen.getByRole("button", { name: "Payroll" })
  expect(item).toHaveAttribute("data-slot", "app-header-nav-item")
  expect(item).toHaveAttribute("aria-current", "page")
})

it("renders a header with a location trail, a search landmark, and actions", () => {
  const onSubmit = vi.fn((event: FormEvent) => event.preventDefault())
  const onNotify = vi.fn()
  const { container } = render(
    <AppHeader>
      <AppHeaderStart>
        <Breadcrumbs
          aria-label="Breadcrumb"
          items={[{ label: "Recruiting", href: "#overview" }, { label: "Overview" }]}
          size="sm"
        />
      </AppHeaderStart>
      <AppHeaderEnd>
        <AppHeaderSearch onSubmit={onSubmit}>
          <Input
            aria-label="Search workspace"
            hasHelperText={false}
            hasLabel={false}
            placeholder="Search workspace"
          />
        </AppHeaderSearch>
        <AppHeaderAction aria-label="Notifications" icon={<svg />} onClick={onNotify} />
        <AppHeaderAction aria-label="EN, switch language to Arabic" size="sm">
          EN
        </AppHeaderAction>
      </AppHeaderEnd>
    </AppHeader>
  )

  expect(screen.getByRole("banner")).toHaveAttribute("data-slot", "app-header")
  expect(screen.getByRole("navigation", { name: "Breadcrumb" })).toHaveClass("ds-breadcrumbs--sm")
  expect(screen.getByRole("link", { name: "Recruiting" })).toHaveAttribute("href", "#overview")

  const search = screen.getByRole("search")
  expect(search).toHaveAttribute("data-slot", "app-header-search")
  fireEvent.submit(search)
  expect(onSubmit).toHaveBeenCalledTimes(1)

  const notify = screen.getByRole("button", { name: "Notifications" })
  expect(notify).toHaveAttribute("type", "button")
  expect(notify).toHaveAttribute("data-icon-only", "true")
  expect(notify.querySelector('[data-slot="app-header-action-count"]')).toBeNull()
  fireEvent.click(notify)
  expect(onNotify).toHaveBeenCalledTimes(1)

  const language = screen.getByRole("button", { name: "EN, switch language to Arabic" })
  expect(language).toHaveAttribute("data-size", "sm")
  expect(language).not.toHaveAttribute("data-icon-only")
  expect(container.querySelectorAll('[data-slot="app-header-action"]')).toHaveLength(2)
})

it("renders action styles on a link with asChild", () => {
  render(
    <AppHeader>
      <AppHeaderEnd>
        <AppHeaderAction asChild>
          <a href="#help">Workspace help</a>
        </AppHeaderAction>
      </AppHeaderEnd>
    </AppHeader>
  )

  const link = screen.getByRole("link", { name: "Workspace help" })
  expect(link).toHaveAttribute("data-slot", "app-header-action")
  expect(link).not.toHaveAttribute("type")
})
