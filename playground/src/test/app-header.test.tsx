import type { FormEvent } from "react"
import { fireEvent, render, screen } from "@testing-library/react"
import { expect, it, vi } from "vitest"

import { Breadcrumbs } from "@/banban-components/Breadcrumbs"
import {
  AppHeader,
  AppHeaderAction,
  AppHeaderEnd,
  AppHeaderSearch,
  AppHeaderStart,
} from "@/components/ui/app-header"
import { Input } from "@/components/ui/input"

it("renders a header with a location trail, a search landmark, and flush actions", () => {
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
