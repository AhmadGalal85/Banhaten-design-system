import { fireEvent, render, screen } from "@testing-library/react"
import { expect, test, vi } from "vitest"

import { Button } from "@/components/ui/button"
import { PageHeader } from "@/banban-components/PageHeader"

test("delegates Page Header actions to the default-density secondary Button contract", () => {
  const onDisabledLink = vi.fn()
  const onDisabledPublish = vi.fn()
  const onExport = vi.fn()
  const onShare = vi.fn()

  render(
    <>
      <PageHeader
        actions={[
          { href: "#exports", label: "Export", onClick: onExport },
          {
            ariaLabel: "Share this workspace",
            label: "Share",
            onClick: onShare,
          },
          {
            disabled: true,
            href: "#archive",
            label: "Archive",
            onClick: onDisabledLink,
          },
          {
            disabled: true,
            label: "Publish",
            onClick: onDisabledPublish,
          },
        ]}
        breadcrumbs={false}
        icon={false}
        tabs={false}
        title="Actions"
      />
      <Button density="default" variant="secondary">
        Control
      </Button>
    </>
  )

  const control = screen.getByRole("button", { name: "Control" })
  const controlLabel = screen.getByText("Control")
  const link = screen.getByRole("link", { name: "Export" })
  const share = screen.getByRole("button", { name: "Share this workspace" })
  const disabledLink = screen.getByText("Archive").closest("a")
  const disabled = screen.getByRole("button", { name: "Publish" })

  expect(disabledLink).not.toBeNull()

  for (const action of [link, share, disabledLink!, disabled]) {
    expect(action).toHaveAttribute("data-size", "sm")
    expect(action).toHaveAttribute("data-density", "default")
    expect(action).toHaveAttribute("data-slot", "button")
    expect(action).toHaveAttribute("class", control.getAttribute("class"))
    expect(action).not.toHaveClass("ds-page-header__action")
  }

  for (const label of ["Export", "Share", "Archive", "Publish"].map((name) =>
    screen.getByText(name)
  )) {
    expect(label).toHaveAttribute("data-slot", "button-label")
    expect(label).toHaveAttribute("dir", "auto")
    expect(label).toHaveAttribute("class", controlLabel.getAttribute("class"))
  }

  expect(link).toHaveAttribute("href", "#exports")
  expect(share).toHaveAttribute("type", "button")
  expect(disabledLink).toHaveAttribute("aria-disabled", "true")
  expect(disabledLink).not.toHaveAttribute("href")
  expect(disabledLink).toHaveAttribute("tabindex", "-1")
  expect(disabled).toBeDisabled()

  fireEvent.click(link)
  fireEvent.click(share)
  fireEvent.click(disabledLink!)
  fireEvent.click(disabled)

  expect(onExport).toHaveBeenCalledOnce()
  expect(onShare).toHaveBeenCalledOnce()
  expect(onDisabledLink).not.toHaveBeenCalled()
  expect(onDisabledPublish).not.toHaveBeenCalled()
})
