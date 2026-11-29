import { fireEvent, render, screen, within } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { MenuItem } from "@/components/ui/menu"
import { ModelSelector } from "@/components/ui/model-selector"

const models = [
  { hint: "Fastest", id: "mini", name: "Atlas 2 Mini" },
  { hint: "Everyday", id: "atlas", name: "Atlas 2" },
  { disabled: true, hint: "Smartest", id: "pro", name: "Atlas 2 Pro" },
]

async function open(trigger: HTMLElement) {
  trigger.focus()
  fireEvent.keyDown(trigger, { key: "ArrowDown" })
  return screen.findByRole("menu")
}

describe("ModelSelector", () => {
  it("names the trigger by the model in use and falls back to the first model", () => {
    const { rerender } = render(<ModelSelector models={models} />)
    expect(screen.getByRole("button", { name: "Model: Atlas 2 Mini" })).toHaveTextContent("Atlas 2 Mini")

    rerender(<ModelSelector label="النموذج" models={models} value="atlas" />)
    expect(screen.getByRole("button", { name: "النموذج: Atlas 2" })).toBeInTheDocument()
  })

  it("lists models as radio items with hints and checks the chosen one", async () => {
    render(<ModelSelector defaultValue="atlas" models={models} />)

    const menu = await open(screen.getByRole("button", { name: "Model: Atlas 2" }))
    const items = within(menu).getAllByRole("menuitemradio")
    expect(items.map((item) => item.getAttribute("aria-checked"))).toEqual(["false", "true", "false"])
    expect(items[0]).toHaveTextContent("Atlas 2 Mini")
    expect(items[0]).toHaveTextContent("Fastest")
    expect(items[2]).toHaveAttribute("aria-disabled", "true")
  })

  it("picks a model when uncontrolled and updates the trigger", async () => {
    const onValueChange = vi.fn()
    render(<ModelSelector defaultValue="atlas" models={models} onValueChange={onValueChange} />)

    const menu = await open(screen.getByRole("button", { name: "Model: Atlas 2" }))
    fireEvent.click(within(menu).getByRole("menuitemradio", { name: /Atlas 2 Mini/ }))

    expect(onValueChange).toHaveBeenCalledWith("mini")
    expect(screen.getByRole("button", { name: "Model: Atlas 2 Mini" })).toBeInTheDocument()
  })

  it("reports a pick without applying it while the host controls the value", async () => {
    const onValueChange = vi.fn()
    render(<ModelSelector models={models} onValueChange={onValueChange} value="atlas" />)

    const menu = await open(screen.getByRole("button", { name: "Model: Atlas 2" }))
    fireEvent.click(within(menu).getByRole("menuitemradio", { name: /Atlas 2 Mini/ }))

    expect(onValueChange).toHaveBeenCalledWith("mini")
    expect(screen.getByRole("button", { name: "Model: Atlas 2" })).toBeInTheDocument()
  })

  it("renders extra items under the list, after a separator", async () => {
    render(
      <ModelSelector models={models}>
        <MenuItem>More models</MenuItem>
      </ModelSelector>
    )

    const menu = await open(screen.getByRole("button", { name: /^Model/ }))
    expect(within(menu).getByRole("menuitem", { name: "More models" })).toBeInTheDocument()
    expect(within(menu).getByRole("separator")).toBeInTheDocument()
  })

  it("disables the trigger", () => {
    render(<ModelSelector disabled models={models} />)
    expect(screen.getByRole("button", { name: /^Model/ })).toBeDisabled()
  })
})
