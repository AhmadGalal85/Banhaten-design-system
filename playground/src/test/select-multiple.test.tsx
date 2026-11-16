import * as React from "react"
import { act, fireEvent, render, screen, within } from "@testing-library/react"
import { describe, expect, test, vi } from "vitest"

import {
  Select,
  SelectMenuItem,
  SelectMultiTrigger,
} from "@/components/ui/select"

const users = [
  { label: "Ahmed Galal", value: "ahmad" },
  { label: "Menna Hassan", value: "sara" },
  { label: "Naguib Fawzy", value: "omar" },
]

function UserItems() {
  return (
    <>
      {users.map((user) => (
        <SelectMenuItem key={user.value} label={user.label} value={user.value} />
      ))}
    </>
  )
}

function ControlledTags({
  onValuesChange,
}: {
  onValuesChange?: (values: string[]) => void
}) {
  const [values, setValues] = React.useState(["ahmad", "sara"])

  return (
    <Select
      label="Assignees"
      onValuesChange={(next) => {
        setValues(next)
        onValuesChange?.(next)
      }}
      placeholder="Select users"
      triggerType="tags"
      values={values}
    >
      <UserItems />
    </Select>
  )
}

describe("Select multiple", () => {
  test("multi-select trigger summarises the picked labels on one line", () => {
    render(
      <Select
        defaultValues={["ahmad", "omar"]}
        label="Reviewers"
        multiple
        placeholder="Select users"
      >
        {users.map((user) => (
          <SelectMenuItem key={user.value} label={user.label} value={user.value} />
        ))}
      </Select>
    )

    const trigger = screen.getByRole("combobox", { name: "Reviewers" })
    expect(trigger).toHaveAttribute("data-trigger-type", "multi-select")
    expect(trigger).toHaveAttribute("aria-expanded", "false")
    expect(trigger).toHaveAttribute("aria-haspopup", "listbox")
    expect(trigger).toHaveTextContent("Ahmed Galal, Naguib Fawzy")
  })

  test("resolves labels from items nested in wrapper components", () => {
    render(
      <Select defaultValues={["sara"]} label="Reviewers" multiple>
        <UserItems />
      </Select>
    )

    expect(screen.getByRole("combobox", { name: "Reviewers" })).toHaveTextContent(
      "Menna Hassan"
    )
  })

  test("shows the placeholder when nothing is picked", () => {
    render(
      <Select label="Reviewers" multiple placeholder="Select users">
        <UserItems />
      </Select>
    )

    expect(screen.getByRole("combobox", { name: "Reviewers" })).toHaveTextContent(
      "Select users"
    )
  })

  test("opens an aria-multiselectable listbox that stays open while picking", () => {
    const onValuesChange = vi.fn()
    render(
      <Select
        defaultValues={["sara"]}
        label="Reviewers"
        multiple
        onValuesChange={onValuesChange}
      >
        <UserItems />
      </Select>
    )

    const trigger = screen.getByRole("combobox", { name: "Reviewers" })
    act(() => trigger.focus())
    fireEvent.keyDown(trigger, { key: "ArrowDown" })

    const listbox = screen.getByRole("listbox", { name: "Reviewers" })
    expect(listbox).toHaveAttribute("aria-multiselectable", "true")
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    expect(trigger).toHaveAttribute("aria-controls", listbox.id)

    const sara = within(listbox).getByRole("option", { name: "Menna Hassan" })
    expect(sara).toHaveAttribute("aria-selected", "true")
    expect(sara).toHaveAttribute("data-selection-type", "checkbox")
    // Focus lands on the first picked option.
    expect(sara).toHaveFocus()

    fireEvent.click(within(listbox).getByRole("option", { name: "Naguib Fawzy" }))
    expect(onValuesChange).toHaveBeenLastCalledWith(["sara", "omar"])
    expect(screen.getByRole("listbox", { name: "Reviewers" })).toBeInTheDocument()
    expect(
      within(listbox).getByRole("option", { name: "Naguib Fawzy" })
    ).toHaveAttribute("aria-selected", "true")

    fireEvent.click(sara)
    expect(onValuesChange).toHaveBeenLastCalledWith(["omar"])
    expect(trigger).toHaveTextContent("Naguib Fawzy")
  })

  test("Escape closes the menu and returns focus to the trigger", () => {
    render(
      <Select label="Reviewers" multiple>
        <UserItems />
      </Select>
    )

    const trigger = screen.getByRole("combobox", { name: "Reviewers" })
    act(() => trigger.focus())
    fireEvent.keyDown(trigger, { key: "Enter" })
    const firstOption = screen.getByRole("option", { name: "Ahmed Galal" })
    expect(firstOption).toHaveFocus()

    fireEvent.keyDown(firstOption, { key: "Escape" })
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument()
    expect(trigger).toHaveAttribute("aria-expanded", "false")
    expect(trigger).toHaveFocus()
  })

  test("tags trigger renders xs tags with named remove buttons", () => {
    const onValuesChange = vi.fn()
    render(<ControlledTags onValuesChange={onValuesChange} />)

    const trigger = screen.getByRole("combobox", { name: "Assignees" })
    expect(trigger).toHaveAttribute("data-trigger-type", "tags")
    const tags = trigger.querySelectorAll('[data-slot="tag"]')
    expect(tags).toHaveLength(2)
    expect(tags[0]).toHaveAttribute("data-size", "xs")
    expect(tags[0]).toHaveTextContent("Ahmed Galal")

    fireEvent.click(screen.getByRole("button", { name: "Remove Ahmed Galal" }))
    expect(onValuesChange).toHaveBeenLastCalledWith(["sara"])
    // Removing a tag does not open the menu.
    expect(trigger).toHaveAttribute("aria-expanded", "false")
    expect(trigger).toHaveFocus()
    expect(trigger.querySelectorAll('[data-slot="tag"]')).toHaveLength(1)
  })

  test("Backspace on a tags trigger removes the last tag", () => {
    const onValuesChange = vi.fn()
    render(<ControlledTags onValuesChange={onValuesChange} />)

    const trigger = screen.getByRole("combobox", { name: "Assignees" })
    fireEvent.keyDown(trigger, { key: "Backspace" })
    expect(onValuesChange).toHaveBeenLastCalledWith(["ahmad"])
  })

  test("maxTags folds the remaining values into a count tag", () => {
    render(
      <Select
        defaultValues={["ahmad", "sara", "omar"]}
        label="Assignees"
        maxTags={1}
        triggerType="tags"
      >
        <UserItems />
      </Select>
    )

    const trigger = screen.getByRole("combobox", { name: "Assignees" })
    expect(trigger.querySelectorAll('[data-slot="tag"]')).toHaveLength(1)
    expect(
      trigger.querySelector('[data-slot="select-tags-overflow"]')
    ).toHaveTextContent("+2")
  })

  test("disabled multiple Select cannot open or remove tags", () => {
    render(
      <Select
        defaultValues={["ahmad"]}
        label="Assignees"
        state="disabled"
        triggerType="tags"
      >
        <UserItems />
      </Select>
    )

    const trigger = screen.getByRole("combobox", { name: "Assignees" })
    expect(trigger).toHaveAttribute("aria-disabled", "true")
    expect(trigger).toHaveAttribute("tabindex", "-1")
    expect(screen.queryByRole("button", { name: /Remove/ })).not.toBeInTheDocument()

    fireEvent.click(trigger)
    fireEvent.keyDown(trigger, { key: "ArrowDown" })
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument()
  })

  test("submits one hidden input per value when named", () => {
    const { container } = render(
      <Select defaultValues={["ahmad", "omar"]} label="Reviewers" multiple name="reviewers">
        <UserItems />
      </Select>
    )

    const inputs = container.querySelectorAll('input[type="hidden"][name="reviewers"]')
    expect(Array.from(inputs, (input) => (input as HTMLInputElement).value)).toEqual([
      "ahmad",
      "omar",
    ])
  })

  test("SelectMultiTrigger shows a summary or the placeholder", () => {
    const { rerender } = render(
      <SelectMultiTrigger aria-label="People" placeholder="Pick people" />
    )
    expect(screen.getByRole("combobox", { name: "People" })).toHaveTextContent(
      "Pick people"
    )

    rerender(<SelectMultiTrigger aria-label="People" value="3 selected" />)
    expect(screen.getByRole("combobox", { name: "People" })).toHaveTextContent(
      "3 selected"
    )
  })

  test("single Select keeps its Radix trigger button", () => {
    render(
      <Select label="Owner" value="Ahmed Galal">
        <UserItems />
      </Select>
    )

    const trigger = screen.getByRole("combobox", { name: "Owner" })
    expect(trigger.tagName).toBe("BUTTON")
    expect(trigger).not.toHaveAttribute("data-trigger-type")
  })
})
