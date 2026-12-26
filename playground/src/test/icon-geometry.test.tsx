import { render } from "@testing-library/react"
import { AddIcon, InfoIcon, SearchIcon } from "@/components/ui/icons"
import { expect, it } from "vitest"

import { Alert } from "@/components/ui/alert"
import { AttributeHeader } from "@/components/ui/attribute"
import { Avatar, AvatarIcon } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { DatePickerTrigger } from "@/components/ui/date-picker"
import {
  MenuItem,
  MenuItemIcon,
  MenuPreview,
} from "@/components/ui/menu"
import { OnboardingStepListItem } from "@/banban-components/OnboardingStepListItem"
import { Pagination } from "@/components/ui/pagination"
import { RadioCard } from "@/components/ui/radio-card"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { TagIcon } from "@/components/ui/tag"

function expectClassToken(element: Element | null, token: string) {
  expect(element).not.toBeNull()
  expect(element?.getAttribute("class")).toContain(token)
}

it("keeps default button glyphs at 18px with a 20px margin box", () => {
  const { container } = render(
    <Button aria-label="Add" size="icon-md">
      <AddIcon />
    </Button>
  )

  const button = container.querySelector('[data-slot="button"]')
  expectClassToken(button, "--bh-button-icon-size")
  expectClassToken(button, "--bh-button-icon-slot-size")
})

it("renders component-owned default glyph slots without changing compact exceptions", () => {
  const { container } = render(
    <div>
      <Alert onClose={() => undefined} title="Saved" />
      <Avatar size="md">
        <AvatarIcon size="md" />
      </Avatar>
      <DatePickerTrigger placeholder="Choose date" />
      <MenuPreview>
        <MenuItem>
          <MenuItemIcon>
            <AddIcon />
          </MenuItemIcon>
          Add item
        </MenuItem>
      </MenuPreview>
      <Pagination type="simple" />
      <RadioCard label="Option" type="with-icon" />
      <AttributeHeader icon={<AddIcon />} title="Details" />
      <TagIcon>
        <AddIcon />
      </TagIcon>
      <OnboardingStepListItem label="Done" state="finished" />
    </div>
  )

  expectClassToken(
    container.querySelector('[data-slot="alert-icon"]'),
    "--bh-alert-icon-slot-size"
  )
  expectClassToken(
    container.querySelector('[data-slot="alert-icon"] svg'),
    "--bh-alert-icon-size"
  )
  expectClassToken(
    container.querySelector('[data-slot="avatar-icon-slot"]'),
    "--bh-avatar-icon-slot-size"
  )
  expectClassToken(
    container.querySelector('[data-slot="date-picker-trigger-icon"]'),
    "--bh-date-trigger-icon-slot-size"
  )
  expectClassToken(
    container.querySelector('[data-slot="menu-item-icon"]'),
    "--bh-menu-leading-icon-slot-size"
  )
  expectClassToken(
    container.querySelector('[data-slot="pagination-icon"]'),
    "--bh-pagination-icon-slot-size"
  )
  expectClassToken(
    container.querySelector('[data-slot="radio-card-icon"]'),
    "--bh-icon-slot-size-default"
  )
  expectClassToken(
    container.querySelector('[data-slot="attribute-header-icon-slot"]'),
    "--bh-icon-slot-size-default"
  )
  expectClassToken(
    container.querySelector('[data-slot="tag-icon"]'),
    "--bh-tag-media-size"
  )
  expect(container.querySelector(".ds-onboarding-step__check-slot")).not.toBeNull()

  const closeIcon = container.querySelector('[data-slot="alert-close"] svg')
  expectClassToken(closeIcon, "--bh-space-3xl-16")
})

it("uses the same 18px glyph and 20px slot in the collapsed sidebar rail", () => {
  const { container } = render(
    <SidebarProvider defaultCollapsed>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton icon={<AddIcon />}>Add item</SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarProvider>
  )

  const iconSlot = container.querySelector('[data-slot="sidebar-menu-icon"]')
  expectClassToken(iconSlot, "--bh-sidebar-icon-slot-size")
  expectClassToken(iconSlot, "--bh-sidebar-icon-size-collapsed")
})

it("keeps outline icons hollow when a parent sets a fill", () => {
  const { container } = render(
    <>
      <SearchIcon style={{ fill: "currentColor" }} />
      <InfoIcon className="fill-current" />
    </>
  )

  const lines = [...container.querySelectorAll("path[stroke]")]
  expect(lines.length).toBeGreaterThanOrEqual(2)
  lines.forEach((line) => expect(line).toHaveAttribute("fill", "none"))
})
