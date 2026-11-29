import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AttributeItem, AttributeList } from "@/components/ui/attribute"
import {
  Avatar,
  AvatarAction,
  AvatarFallback,
  AvatarStatus,
} from "@/components/ui/avatar"
import {
  Sidebar,
  SidebarBody,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { HorizontalStepItem, Steps } from "@/banban-components/Steps"

describe("Sidebar rail item radius", () => {
  it("uses the 6px active radius on the collapsed rail, like Figma", () => {
    const { container } = render(
      <SidebarProvider defaultCollapsed>
        <Sidebar>
          <SidebarBody>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton active>Home</SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>Inbox</SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarBody>
        </Sidebar>
      </SidebarProvider>
    )
    const [active, rest] = container.querySelectorAll('[data-slot="sidebar-menu-button"]')
    expect(active).toHaveAttribute("data-collapsed", "true")
    // The 8px state radius is set only on the expanded comfortable sidebar, so the rail falls back to 6px.
    expect(active.className).toContain("rounded-[var(--sidebar-item-state-radius,var(--bh-radius-md-6))]")
    expect(active.className).toContain(
      "group-data-[size=comfortable]/sidebar:group-data-[collapsed=false]/sidebar:[--sidebar-item-state-radius:var(--bh-radius-lg-8)]"
    )
    expect(active.className).not.toContain(" rounded-[var(--bh-radius-lg-8)]")
    expect(rest.className).toContain("rounded-[var(--bh-radius-lg-8)]")
  })
})

describe("AvatarStatus and AvatarAction follow the avatar size", () => {
  it.each([
    ["2xs", "tiny", "tiny"],
    ["sm", "small", "small"],
    ["md", "medium", "medium"],
    ["xl", "large", "large"],
    ["2xl", "large", "xlarge"],
    ["4xl", "xlarge", "2xl"],
  ] as const)("pairs a %s avatar with %s status and %s action", (size, status, action) => {
    const { container } = render(
      <Avatar size={size}>
        <AvatarFallback>AG</AvatarFallback>
        <AvatarStatus status="available" />
        <AvatarAction type="edit" />
      </Avatar>
    )
    expect(container.querySelector('[data-slot="avatar-status"]')).toHaveAttribute("data-size", status)
    expect(container.querySelector('[data-slot="avatar-action"]')).toHaveAttribute("data-size", action)
  })

  it("keeps an explicit size and defaults to medium outside an avatar", () => {
    const { container } = render(
      <>
        <Avatar size="4xl">
          <AvatarStatus size="tiny" status="busy" />
        </Avatar>
        <AvatarStatus status="away" />
      </>
    )
    const [inside, outside] = container.querySelectorAll('[data-slot="avatar-status"]')
    expect(inside).toHaveAttribute("data-size", "tiny")
    expect(inside.className).toContain("[--bh-avatar-status-size:var(--bh-avatar-status-size-tiny)]")
    expect(outside).toHaveAttribute("data-size", "medium")
  })

  // The ring width and ring color are both border utilities; without the
  // length hint tailwind-merge kept only the color and the ring disappeared.
  it("keeps the status ring width next to its color", () => {
    const { container } = render(
      <Avatar size="xl" shape="rounded">
        <AvatarStatus status="available" />
      </Avatar>
    )
    const status = container.querySelector('[data-slot="avatar-status"]')!
    expect(status.className).toContain("border-[length:var(--bh-avatar-status-ring)]")
    expect(status.className).toContain("border-[var(--bh-bg-default)]")
    expect(status.className).toContain("[--bh-avatar-status-ring:var(--bh-avatar-status-ring-large)]")
    expect(container.querySelector('[data-slot="avatar"]')!.className).toContain(
      "[--bh-avatar-status-x:var(--bh-avatar-status-x-rounded)]"
    )
  })

  it("gives the call to action the same ring and Figma's edit color", () => {
    const { container } = render(
      <Avatar size="2xl">
        <AvatarAction type="edit" />
        <AvatarAction type="verified" />
      </Avatar>
    )
    const [edit, verified] = container.querySelectorAll('[data-slot="avatar-action"]')
    expect(edit.className).toContain("border-[length:var(--bh-avatar-action-ring)]")
    expect(edit.className).toContain("[--bh-avatar-action-ring:var(--bh-avatar-action-ring-xlarge)]")
    expect(edit.className).toContain("bg-[var(--bh-bg-accent-blue-default)]")
    expect(edit.className).not.toContain("translate-x-1/4")
    // The verified badge draws its own outline, so it keeps no ring.
    expect(verified.className).toContain("border-0")
    expect(verified.className).not.toContain("border-[length:var(--bh-avatar-action-ring)]")
  })
})

describe("Attribute label column", () => {
  it("leaves the 220px token alone by default instead of setting it to itself", () => {
    const { container } = render(
      <AttributeList>
        <AttributeItem label="Name">Atrib Labs</AttributeItem>
      </AttributeList>
    )
    const list = container.querySelector('[data-slot="attribute-list"]') as HTMLElement
    expect(list.style.getPropertyValue("--bh-attribute-label-width")).toBe("")
  })

  it("still sets a custom label width", () => {
    const { container } = render(
      <AttributeList labelWidth="112px">
        <AttributeItem label="Name">Atrib Labs</AttributeItem>
      </AttributeList>
    )
    const list = container.querySelector('[data-slot="attribute-list"]') as HTMLElement
    expect(list.style.getPropertyValue("--bh-attribute-label-width")).toBe("112px")
  })
})

describe("Attribute end layout", () => {
  it("puts values at the inline end by default and lets an item opt out", () => {
    const { container } = render(
      <AttributeList layout="end">
        <AttributeItem label="Name">Atrib Labs</AttributeItem>
        <AttributeItem label="Plan" valueAlign="start">Pro</AttributeItem>
      </AttributeList>
    )
    const [first, second] = container.querySelectorAll('[data-slot="attribute-value"]')
    expect(container.querySelector('[data-slot="attribute-list"]')).toHaveAttribute("data-layout", "end")
    // The value fills its column; its content sits at the inline end.
    expect(first.className).toContain("justify-end")
    expect(first.className).toContain("text-end")
    expect(second.className).toContain("justify-start")
    expect(second.className).not.toContain("justify-end")
  })
})

describe("Steps marker colors and dots", () => {
  it("renders the Figma marker colors on number markers", () => {
    const { container } = render(
      <Steps
        color="green"
        indicator="number"
        items={[{ label: "One" }, { label: "Two", color: "default" }]}
      />
    )
    const markers = container.querySelectorAll('[data-slot="step-marker"]')
    expect(markers[0]).toHaveAttribute("data-color", "green")
    expect(markers[1]).toHaveAttribute("data-color", "default")
  })

  it("defaults to the inverted marker", () => {
    const { container } = render(<HorizontalStepItem indicator="number" label="One" />)
    expect(container.querySelector('[data-slot="step-marker"]')).toHaveAttribute("data-color", "inverted")
  })

  it.each(["dot-sm", "dot-lg"] as const)("renders an empty %s marker", (indicator) => {
    const { container } = render(<Steps indicator={indicator} items={[{ label: "One" }]} />)
    const marker = container.querySelector('[data-slot="step-marker"]') as HTMLElement
    expect(marker).toHaveAttribute("data-indicator", indicator)
    expect(marker).toHaveClass("ds-step-marker--dot", `ds-step-marker--${indicator}`)
    expect(marker).toBeEmptyDOMElement()
  })
})
