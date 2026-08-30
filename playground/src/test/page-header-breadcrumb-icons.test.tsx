import { render, screen } from "@testing-library/react"
import { expect, test } from "vitest"

import { BreadcrumbHomeIcon } from "@/banban-components/Breadcrumbs"
import { PageHeader } from "@/banban-components/PageHeader"

test("preserves Breadcrumbs icon-slot visibility inside Page Header", () => {
  const { container } = render(
    <PageHeader
      actions={false}
      breadcrumbLabel="Page Header breadcrumb icons"
      breadcrumbs={[
        { href: "#home", icon: <BreadcrumbHomeIcon />, label: "Home" },
        { href: "#design-system", label: "Design system" },
        { current: true, label: "Components" },
      ]}
      icon={false}
      tabs={false}
      title="Components"
    />
  )

  const breadcrumb = screen.getByRole("navigation", {
    name: "Page Header breadcrumb icons",
  })
  const slots = Array.from(
    breadcrumb.querySelectorAll<HTMLElement>(".ds-breadcrumbs__icon")
  )

  expect(slots).toHaveLength(3)
  expect(slots[0]).toContainElement(container.querySelector("svg"))
  expect(getComputedStyle(slots[0]!).display).toBe("inline-grid")

  for (const slot of slots.slice(1)) {
    expect(slot).toBeEmptyDOMElement()
    expect(getComputedStyle(slot).display).toBe("none")
  }
})
