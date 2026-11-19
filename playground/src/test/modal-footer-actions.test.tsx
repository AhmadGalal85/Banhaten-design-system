import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { Modal } from "@/components/ui/modal"

function renderModal(props: Partial<React.ComponentProps<typeof Modal>> = {}) {
  return render(
    <Modal
      defaultOpen
      description="Your changes stay on this device until you save them."
      primaryActionLabel="Save"
      secondaryActionLabel="Cancel"
      showCheckbox={false}
      title="Save changes"
      {...props}
    />
  )
}

describe("Modal built-in footer actions", () => {
  it("runs the primary action and closes", () => {
    const onPrimaryAction = vi.fn()
    renderModal({ onPrimaryAction })

    fireEvent.click(screen.getByRole("button", { name: "Save" }))

    expect(onPrimaryAction).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole("dialog")).toBeNull()
  })

  it("runs the secondary action and closes", () => {
    const onSecondaryAction = vi.fn()
    renderModal({ onSecondaryAction })

    fireEvent.click(screen.getByRole("button", { name: "Cancel" }))

    expect(onSecondaryAction).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole("dialog")).toBeNull()
  })

  it("stays open when the handler prevents the default", () => {
    renderModal({ onPrimaryAction: (event) => event.preventDefault() })

    fireEvent.click(screen.getByRole("button", { name: "Save" }))

    expect(screen.getByRole("dialog")).toBeTruthy()
  })

  it("stays open when closeOnPrimaryAction is false", () => {
    const onPrimaryAction = vi.fn()
    renderModal({ closeOnPrimaryAction: false, onPrimaryAction })

    fireEvent.click(screen.getByRole("button", { name: "Save" }))

    expect(onPrimaryAction).toHaveBeenCalledTimes(1)
    expect(screen.getByRole("dialog")).toBeTruthy()
  })

  it("passes button props through and keeps their own click handler", () => {
    const onClick = vi.fn()
    renderModal({ primaryActionProps: { disabled: true, onClick } })

    const save = screen.getByRole("button", { name: "Save" })
    expect(save).toHaveProperty("disabled", true)

    fireEvent.click(save)
    expect(onClick).not.toHaveBeenCalled()
    expect(screen.getByRole("dialog")).toBeTruthy()
  })

  it("reports the close through onOpenChange when controlled", () => {
    const onOpenChange = vi.fn()
    renderModal({ defaultOpen: undefined, onOpenChange, open: true })

    fireEvent.click(screen.getByRole("button", { name: "Save" }))

    expect(onOpenChange).toHaveBeenCalledWith(false)
  })
})
