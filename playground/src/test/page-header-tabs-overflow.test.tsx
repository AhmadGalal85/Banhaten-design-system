import { render, screen } from "@testing-library/react"
import { expect, test } from "vitest"

import { PageHeader } from "@/banban-components/PageHeader"

const items = [
  "All",
  "Draft 13",
  "Awaiting approval 1",
  "Awaiting payment 6",
  "Paid",
  "Repeating",
]

test("preserves full-width Page Header tabs by default and forwards its escape hatch", () => {
  const { rerender } = render(
    <PageHeader
      actions={false}
      breadcrumbs={false}
      icon={false}
      tabs={{ ariaLabel: "Bills status", items }}
      title="Bills"
    />
  )

  const tablist = screen.getByRole("tablist", { name: "Bills status" })

  expect(tablist).toHaveClass("ds-tabs--full")
  expect(tablist).not.toHaveClass("ds-tabs--hug")

  rerender(
    <PageHeader
      actions={false}
      breadcrumbs={false}
      icon={false}
      tabs={{ ariaLabel: "Bills status", fullWidth: false, items }}
      title="Bills"
    />
  )

  expect(tablist).toHaveClass("ds-tabs--hug")
  expect(tablist).not.toHaveClass("ds-tabs--full")

  rerender(
    <PageHeader
      actions={false}
      breadcrumbs={false}
      icon={false}
      tabs={{ ariaLabel: "Bills status", fullWidth: true, items }}
      title="Bills"
    />
  )

  expect(tablist).toHaveClass("ds-tabs--full")
  expect(tablist).not.toHaveClass("ds-tabs--hug")
})
