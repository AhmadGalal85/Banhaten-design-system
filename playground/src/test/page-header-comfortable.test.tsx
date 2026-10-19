import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { Button } from "@/components/ui/button"
import { PageHeader } from "@/banban-components/PageHeader"

it("renders the comfortable heading without icon or tabs unless passed", () => {
  const { container } = render(
    <PageHeader
      description="Track headcount requests."
      size="comfortable"
      title="Requisitions"
    />
  )

  const header = container.querySelector(".ds-page-header")
  expect(header).toHaveClass("ds-page-header--comfortable")
  expect(header).toHaveAttribute("data-size", "comfortable")
  expect(screen.getByRole("heading", { level: 1, name: "Requisitions" })).toBeInTheDocument()
  expect(container.querySelector(".ds-page-header__icon")).toBeNull()
  expect(screen.queryByRole("tablist")).toBeNull()
})

it("keeps the default size's icon and accepts action data", () => {
  const { container } = render(
    <PageHeader actions={[{ label: "Export" }]} breadcrumbs={false} tabs={false} title="Workspace" />
  )

  expect(container.querySelector(".ds-page-header")).not.toHaveClass("ds-page-header--comfortable")
  expect(container.querySelector(".ds-page-header__icon")).not.toBeNull()
  expect(screen.getByRole("button", { name: "Export" })).toHaveAttribute("data-density", "default")
})

it("renders action data at comfortable density in the comfortable size", () => {
  render(<PageHeader actions={[{ label: "Export" }]} size="comfortable" title="Workspace" />)

  expect(screen.getByRole("button", { name: "Export" })).toHaveAttribute("data-density", "comfortable")
})

it("renders custom action nodes, rich descriptions and supporting content", () => {
  const { container } = render(
    <PageHeader
      actions={[
        <Button key="budgets" variant="outline">Budgets</Button>,
        <Button key="create">Create request</Button>,
      ]}
      description={<>REQ-12525 · <bdi>Pending</bdi></>}
      size="comfortable"
      title="Review requisition"
    >
      <span data-testid="status">Your approval</span>
    </PageHeader>
  )

  const actions = container.querySelector(".ds-page-header__actions")
  expect(actions).toContainElement(screen.getByRole("button", { name: "Budgets" }))
  expect(actions).toContainElement(screen.getByRole("button", { name: "Create request" }))
  expect(container.querySelector(".ds-page-header__description")).toHaveTextContent("REQ-12525 · Pending")
  expect(container.querySelector(".ds-page-header__supporting")).toContainElement(screen.getByTestId("status"))
})

it("exposes the Button variant so page actions can size primary and secondary Buttons", () => {
  render(
    <PageHeader
      actions={
        <>
          <Button variant="outline">Budgets</Button>
          <Button>Create request</Button>
        </>
      }
      size="comfortable"
      title="Requisitions"
    />
  )

  expect(screen.getByRole("button", { name: "Budgets" })).toHaveAttribute("data-variant", "outline")
  expect(screen.getByRole("button", { name: "Create request" })).toHaveAttribute("data-variant", "default")
})
