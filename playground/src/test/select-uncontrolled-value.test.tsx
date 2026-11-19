import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { Select, SelectMenuItem } from "@/components/ui/select"

const branches = [
  { label: "Banha", value: "banha" },
  { label: "Tanta", value: "tanta" },
  { label: "Cairo", value: "cairo" },
]

function BranchItems() {
  return (
    <>
      {branches.map((branch) => (
        <SelectMenuItem key={branch.value} label={branch.label} value={branch.value} />
      ))}
    </>
  )
}

function triggerText() {
  return document.querySelector('[data-slot="select-value"]')?.textContent
}

describe("Select without a value display node", () => {
  it("shows the label of the default value", () => {
    render(
      <Select defaultSelectValue="tanta" label="Branch" placeholder="Pick a branch">
        <BranchItems />
      </Select>
    )

    expect(triggerText()).toBe("Tanta")
  })

  it("shows the placeholder when nothing is picked", () => {
    render(
      <Select label="Branch" placeholder="Pick a branch">
        <BranchItems />
      </Select>
    )

    expect(triggerText()).toBe("Pick a branch")
  })

  it("shows the controlled value's label", () => {
    render(
      <Select label="Branch" placeholder="Pick a branch" selectValue="cairo">
        <BranchItems />
      </Select>
    )

    expect(triggerText()).toBe("Cairo")
  })

  it("updates the trigger when an item is picked", () => {
    const onValueChange = vi.fn()
    render(
      <Select
        defaultSelectValue="banha"
        label="Branch"
        onValueChange={onValueChange}
        open
        placeholder="Pick a branch"
      >
        <BranchItems />
      </Select>
    )

    fireEvent.click(screen.getByRole("option", { name: "Cairo" }))

    expect(onValueChange).toHaveBeenCalledWith("cairo")
    expect(triggerText()).toBe("Cairo")
  })

  it("keeps a value display node when one is passed", () => {
    render(
      <Select defaultSelectValue="tanta" label="Branch" value="Tanta branch, 3 staff">
        <BranchItems />
      </Select>
    )

    expect(triggerText()).toBe("Tanta branch, 3 staff")
  })
})
