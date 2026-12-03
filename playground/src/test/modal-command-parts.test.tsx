import { render, screen } from "@testing-library/react"
import {
  KeyboardReturn as KeyboardReturnIcon,
  SwapVert as SwapVertIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import { describe, expect, it } from "vitest"

import {
  Command,
  CommandEmpty,
  CommandFooter,
  CommandFooterHint,
  CommandInput,
  CommandList,
} from "@/components/ui/command"
import {
  ConfirmModal,
  Modal,
  ModalActionButton,
  ModalActions,
  ModalFeaturedIcon,
  ModalFooter,
  ModalHeader,
  ModalSurface,
} from "@/components/ui/modal"

describe("Modal featured icon header", () => {
  it("keeps the inline header and shows no icon by default", () => {
    render(<Modal description="Body" open showFooter={false} title="Title" />)

    const header = document.querySelector('[data-slot="modal-header"]')
    expect(header).toHaveAttribute("data-layout", "inline")
    expect(header?.querySelector('[data-slot="modal-header-icon"]')).toBeNull()
    expect(document.querySelector('[data-slot="modal-featured-icon"]')).toBeNull()
  })

  it("puts the icon above the title, never beside it, when showIcon is set", () => {
    render(<Modal description="Body" open showFooter={false} showIcon title="Title" />)

    const header = document.querySelector('[data-slot="modal-header"]')
    expect(header).toHaveAttribute("data-layout", "stacked")
    expect(header?.querySelector('[data-slot="modal-header-icon"]')).toBeNull()
    const icon = header?.querySelector('[data-slot="modal-featured-icon"]')
    expect(icon).not.toBeNull()
    expect(header?.firstElementChild).toBe(icon)
  })

  it("renders a 48px status-tinted featured icon above the title when stacked", () => {
    render(
      <Modal
        description="Body"
        headerLayout="stacked"
        iconTone="success"
        open
        showFooter={false}
        showIcon
        title="Workspace updated"
      />
    )

    const header = document.querySelector('[data-slot="modal-header"]')
    expect(header).toHaveAttribute("data-layout", "stacked")
    expect(header?.className).toContain("flex-col")
    const icon = header?.querySelector('[data-slot="modal-featured-icon"]')
    expect(icon).toHaveAttribute("data-tone", "success")
    expect(icon).toHaveAttribute("aria-hidden", "true")
    expect(icon?.className).toContain("size-[var(--bh-space-8xl-48)]")
    expect(icon?.className).toContain("bg-[var(--bh-bg-success-subtle)]")
    expect(icon?.className).toContain("text-[var(--bh-content-success-default)]")
    expect(icon?.querySelector("svg")).not.toBeNull()
    // The featured icon comes before the title in DOM order.
    expect(header?.firstElementChild).toBe(icon)
    expect(screen.getByRole("dialog")).toHaveAccessibleName("Workspace updated")
  })

  it("centers the header and takes the tone from ConfirmModal intent", () => {
    render(
      <ConfirmModal
        description="This cannot be undone."
        headerLayout="centered"
        intent="danger"
        open
        showIcon
        title="Delete project"
      />
    )

    const dialog = screen.getByRole("alertdialog")
    expect(dialog).toHaveAttribute("data-align", "center")
    const header = document.querySelector('[data-slot="alert-dialog-header"]')
    expect(header?.className).toContain("group-data-[align=center]/alert-dialog:items-center")
    const icon = header?.querySelector('[data-slot="modal-featured-icon"]')
    expect(icon).toHaveAttribute("data-tone", "danger")
    expect(header?.firstElementChild).toBe(icon)
  })

  it("matches the Alert Dialog: no icon by default, tinted footer, Outline Cancel next to Soft Danger", () => {
    render(<ConfirmModal confirmLabel="Delete project" open title="Delete project?" />)

    expect(screen.getByRole("alertdialog")).toHaveAttribute("data-align", "start")
    expect(document.querySelector('[data-slot="modal-featured-icon"]')).toBeNull()
    const footer = document.querySelector('[data-slot="alert-dialog-footer"]')
    expect(footer).toHaveAttribute("data-appearance", "tinted")
    expect(footer?.className).toContain("flex-col-reverse")
    expect(screen.getByRole("button", { name: "Cancel" }).className).toContain(
      "bg-[var(--bh-interactive-outlined-default)]"
    )
    expect(screen.getByRole("button", { name: "Delete project" }).className).toContain(
      "bg-[var(--bh-interactive-danger-soft-default)]"
    )
  })

  it("uses a Soft Cancel on the plain footer", () => {
    render(
      <ConfirmModal confirmLabel="Sign out" footerAppearance="plain" intent="default" open title="Sign out?" />
    )

    const footer = document.querySelector('[data-slot="alert-dialog-footer"]')
    expect(footer).toHaveAttribute("data-appearance", "plain")
    expect(footer?.className).not.toContain("bg-[var(--bh-bg-raised-subtle)]")
    expect(screen.getByRole("button", { name: "Cancel" }).className).toContain(
      "bg-[var(--bh-interactive-soft-default)]"
    )
  })

  it("composes ModalFeaturedIcon and footer layouts from parts", () => {
    render(
      <ModalSurface>
        <ModalHeader layout="stacked">
          <ModalFeaturedIcon tone="info" />
          <h2>Title</h2>
        </ModalHeader>
        <ModalFooter layout="stretch">
          <ModalActions>
            <ModalActionButton variant="soft">Cancel</ModalActionButton>
            <ModalActionButton>Save</ModalActionButton>
          </ModalActions>
        </ModalFooter>
      </ModalSurface>
    )

    expect(
      document.querySelector('[data-slot="modal-featured-icon"]')
    ).toHaveAttribute("data-tone", "info")
    const footer = document.querySelector('[data-slot="modal-footer"]')
    expect(footer).toHaveAttribute("data-layout", "stretch")
    expect(footer?.className).toContain("[&>[data-slot=modal-actions]]:auto-cols-fr")
  })

  it("defaults the footer to the basic end-aligned layout", () => {
    render(
      <ModalSurface>
        <ModalFooter>
          <ModalActions>
            <ModalActionButton>Save</ModalActionButton>
          </ModalActions>
        </ModalFooter>
      </ModalSurface>
    )

    const footer = document.querySelector('[data-slot="modal-footer"]')
    expect(footer).toHaveAttribute("data-layout", "basic")
    expect(footer?.className).toContain("justify-end")
  })
})

describe("Command footer and empty state", () => {
  it("renders the footer bar with icon hints", () => {
    render(
      <Command>
        <CommandInput />
        <CommandList />
        <CommandFooter>
          <CommandFooterHint icon={<SwapVertIcon />}>Navigate</CommandFooterHint>
          <CommandFooterHint icon={<KeyboardReturnIcon />}>Open</CommandFooterHint>
        </CommandFooter>
      </Command>
    )

    const footer = document.querySelector('[data-slot="command-footer"]')
    expect(footer).not.toBeNull()
    expect(footer?.className).toContain("p-[var(--bh-space-xl-12)]")
    expect(footer?.className).toContain("var(--bh-border-subtle)")
    const hints = footer?.querySelectorAll('[data-slot="command-footer-hint"]')
    expect(hints).toHaveLength(2)
    expect(hints?.[0]).toHaveTextContent("Navigate")
    expect(
      hints?.[0].querySelector('[data-slot="command-footer-hint-icon"]')
    ).toHaveAttribute("aria-hidden", "true")
  })

  it("renders the structured empty state with icon, title and description", async () => {
    render(
      <Command>
        <CommandInput value="zzz" />
        <CommandList>
          <CommandEmpty
            description="Try using different keywords"
            icon
            title="No results found"
          />
        </CommandList>
      </Command>
    )

    const empty = await screen.findByText("No results found")
    const root = empty.closest('[data-slot="command-empty"]')
    expect(root).not.toBeNull()
    expect(root?.querySelector('[data-slot="command-empty-icon"] svg')).not.toBeNull()
    expect(root?.querySelector('[data-slot="command-empty-description"]')).toHaveTextContent(
      "Try using different keywords"
    )
    expect(root?.className).toContain("py-[calc(var(--bh-space-10xl-80)-var(--bh-space-md-8))]")
  })

  it("still renders plain CommandEmpty children", async () => {
    render(
      <Command>
        <CommandInput value="zzz" />
        <CommandList>
          <CommandEmpty>No results</CommandEmpty>
        </CommandList>
      </Command>
    )

    const empty = await screen.findByText("No results")
    expect(empty).toHaveAttribute("data-slot", "command-empty")
    expect(empty.querySelector('[data-slot="command-empty-icon"]')).toBeNull()
  })
})
