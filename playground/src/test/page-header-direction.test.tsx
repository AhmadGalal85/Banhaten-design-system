import { render, screen } from "@testing-library/react"
import { expect, test } from "vitest"

import { PageHeader } from "@/banban-components/PageHeader"

const title = "Purchases overview"
const description =
  "Every completed transaction across Retail, Online and Wholesale."

test("resolves Page Header title and description from their own content in RTL", () => {
  const { container } = render(
    <PageHeader
      actions={false}
      breadcrumbs={false}
      description={description}
      dir="rtl"
      icon={false}
      tabs={false}
      title={title}
    />
  )

  expect(screen.getByRole("heading", { name: title })).toHaveAttribute(
    "dir",
    "auto"
  )
  expect(screen.getByText(description)).toHaveAttribute("dir", "auto")
  expect(container.querySelector(".ds-page-header")).toHaveAttribute(
    "dir",
    "rtl"
  )
})
