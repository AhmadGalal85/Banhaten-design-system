import { fireEvent, render, screen } from "@testing-library/react"
import { FolderIcon, HomeIcon, InboxIcon, MoreHorizontalIcon } from "lucide-react"
import { describe, expect, it, vi } from "vitest"

import {
  Sidebar,
  SidebarBody,
  SidebarFooter,
  SidebarFooterUser,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarHeaderAction,
  SidebarHeaderBrand,
  SidebarHeaderWorkspaceSwitch,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuTreeItem,
  SidebarProvider,
  SidebarRail,
  SidebarTreeGroup,
} from "@/components/ui/sidebar"

describe("Sidebar", () => {
  it("moves the complete composition between expanded and collapsed modes", () => {
    const { container } = render(
      <SidebarProvider>
        <Sidebar>
          <SidebarHeader>
            <SidebarHeaderBrand brand="Banhaten" />
          </SidebarHeader>
          <SidebarBody>
            <SidebarGroup>
              <SidebarGroupLabel>Workspace</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton active icon={<HomeIcon />}>
                    Overview
                  </SidebarMenuButton>
                  <SidebarMenuSub>
                    <SidebarMenuItem>
                      <SidebarMenuSubButton showLine>
                        Nested route
                      </SidebarMenuSubButton>
                    </SidebarMenuItem>
                  </SidebarMenuSub>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarBody>
          <SidebarFooter>
            <SidebarFooterUser name="Olivia Rhye" supportText="olivia@acme.com" />
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>
      </SidebarProvider>
    )

    const sidebar = container.querySelector('[data-slot="sidebar"]')
    expect(sidebar).toHaveAttribute("data-collapsed", "false")
    expect(screen.getByText("Banhaten")).toBeInTheDocument()
    expect(screen.getByText("Workspace")).toBeInTheDocument()
    expect(screen.getByText("Nested route")).toBeInTheDocument()
    expect(screen.getByText("olivia@acme.com")).toBeInTheDocument()

    fireEvent.click(screen.getByRole("button", { name: "Collapse sidebar" }))

    expect(sidebar).toHaveAttribute("data-collapsed", "true")
    expect(screen.queryByText("Banhaten")).not.toBeInTheDocument()
    expect(screen.queryByText("Workspace")).not.toBeInTheDocument()
    expect(screen.queryByText("Nested route")).not.toBeInTheDocument()
    expect(screen.queryByText("olivia@acme.com")).not.toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Overview" })).toHaveAttribute(
      "data-collapsed",
      "true"
    )
    expect(screen.getByRole("button", { name: "Olivia Rhye" })).toHaveAttribute(
      "data-collapsed",
      "true"
    )

    fireEvent.click(screen.getByRole("button", { name: "Toggle sidebar" }))
    expect(sidebar).toHaveAttribute("data-collapsed", "false")
    expect(screen.getByText("Nested route")).toBeInTheDocument()
  })

  it("renders every menu variant and every optional row slot", () => {
    const { container } = render(
      <SidebarProvider>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              active
              badge={<SidebarMenuBadge>12</SidebarMenuBadge>}
              icon={<InboxIcon />}
              state="active"
              supportText="⌘I"
              trailingIcon={<MoreHorizontalIcon />}
            >
              Inbox
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton icon={<span>AG</span>} variant="avatar">
              People
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuSubButton state="hover">Plain child</SidebarMenuSubButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuSubButton active showLine state="focus">
              Guided child
            </SidebarMenuSubButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarProvider>
    )

    const buttons = Array.from(
      container.querySelectorAll<HTMLElement>('[data-slot="sidebar-menu-button"]')
    )
    expect(buttons.map((button) => button.dataset.variant)).toEqual([
      "default",
      "avatar",
      "level2",
      "level2-line",
    ])
    expect(buttons.map((button) => button.dataset.state)).toEqual([
      "active",
      "default",
      "hover",
      "focus",
    ])
    expect(screen.getByRole("button", { name: "Inbox" })).toHaveAttribute(
      "aria-current",
      "page"
    )
    expect(container.querySelector('[data-slot="sidebar-menu-support"]')).toHaveTextContent(
      "⌘I"
    )
    expect(container.querySelector('[data-slot="sidebar-menu-badge"]')).toHaveTextContent(
      "12"
    )
    expect(container.querySelector('[data-slot="sidebar-menu-trailing"]')).toBeInTheDocument()
    expect(container.querySelector('[data-slot="sidebar-menu-guide"]')).toBeInTheDocument()
  })

  it("covers brand, workspace, group-action, and footer treatments", () => {
    const { container } = render(
      <div>
        <SidebarProvider>
          <Sidebar>
            <SidebarHeader>
              <SidebarHeaderBrand
                brand="Banhaten"
                searchAction={<SidebarHeaderAction label="Find">S</SidebarHeaderAction>}
              />
              <SidebarHeaderWorkspaceSwitch
                label="Acme Inc"
                supportText="Pro plan"
                variant="card"
                workspaceLabel="Switch Acme workspace"
              />
            </SidebarHeader>
            <SidebarBody>
              <SidebarGroup>
                <SidebarGroupLabel
                  actions={<SidebarGroupAction label="Add project">+</SidebarGroupAction>}
                  expandable
                >
                  Projects
                </SidebarGroupLabel>
              </SidebarGroup>
            </SidebarBody>
            <SidebarFooter>
              <SidebarFooterUser
                name="Olivia Rhye"
                supportText="olivia@acme.com"
                variant="supporting-text"
              />
            </SidebarFooter>
          </Sidebar>
        </SidebarProvider>
        <SidebarProvider defaultCollapsed>
          <Sidebar>
            <SidebarHeader>
              <SidebarHeaderWorkspaceSwitch
                label="Rail workspace"
                variant="actions"
                workspaceLabel="Switch rail workspace"
              />
            </SidebarHeader>
            <SidebarFooter>
              <SidebarFooterUser name="Rail user" variant="default" />
            </SidebarFooter>
          </Sidebar>
        </SidebarProvider>
      </div>
    )

    expect(screen.getByRole("button", { name: "Find" })).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: "Switch Acme workspace" })
    ).toHaveTextContent("Acme Inc")
    expect(screen.getByText("Pro plan")).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Add project" })).toBeInTheDocument()
    expect(container.querySelector('[data-slot="sidebar-group-label-expand"]')).toBeInTheDocument()
    expect(
      container.querySelector('[data-slot="sidebar-footer-user"][data-variant="supporting-text"]')
    ).toBeInTheDocument()
    expect(
      container.querySelector('[data-slot="sidebar-footer-user"][data-variant="default"]')
    ).toHaveAttribute("data-collapsed", "true")
    expect(screen.queryByText("Rail workspace")).not.toBeInTheDocument()
  })

  it("exposes tree levels, expansion, leaf, and active semantics", () => {
    const { container } = render(
      <SidebarProvider>
        <SidebarTreeGroup expandable label="Project files">
          <SidebarMenuTreeItem expanded icon={<FolderIcon />} level={1}>
            components
          </SidebarMenuTreeItem>
          <SidebarMenuTreeItem icon={<FolderIcon />} level={2}>
            navigation
          </SidebarMenuTreeItem>
          <SidebarMenuTreeItem
            active
            icon={<InboxIcon />}
            level={3}
            showChevron={false}
          >
            sidebar.tsx
          </SidebarMenuTreeItem>
        </SidebarTreeGroup>
      </SidebarProvider>
    )

    const treeItems = Array.from(
      container.querySelectorAll<HTMLElement>('[data-slot="sidebar-menu-tree-item"]')
    )
    expect(treeItems.map((item) => item.dataset.level)).toEqual(["1", "2", "3"])
    expect(container.querySelector('[data-slot="sidebar-group-label-expand"]')).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "components" })).toHaveAttribute(
      "aria-expanded",
      "true"
    )
    expect(screen.getByRole("button", { name: "navigation" })).toHaveAttribute(
      "aria-expanded",
      "false"
    )
    expect(screen.getByRole("button", { name: "sidebar.tsx" })).not.toHaveAttribute(
      "aria-expanded"
    )
    expect(screen.getByRole("button", { name: "sidebar.tsx" })).toHaveAttribute(
      "aria-current",
      "page"
    )
  })

  it("removes tree navigation from the collapsed icon rail", () => {
    render(
      <SidebarProvider defaultCollapsed>
        <SidebarTreeGroup expandable label="Project files">
          <SidebarMenuTreeItem expanded level={1}>
            components
          </SidebarMenuTreeItem>
        </SidebarTreeGroup>
        <SidebarMenuTreeItem level={1}>standalone tree item</SidebarMenuTreeItem>
      </SidebarProvider>
    )

    expect(screen.queryByText("Project files")).not.toBeInTheDocument()
    expect(screen.queryByText("components")).not.toBeInTheDocument()
    expect(screen.queryByText("standalone tree item")).not.toBeInTheDocument()
  })

  it("renders navigation rows through asChild without losing sidebar content", () => {
    render(
      <SidebarProvider>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild icon={<HomeIcon />}>
              <a href="/overview">Overview link</a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <SidebarMenuTreeItem asChild icon={<FolderIcon />} level={2}>
          <a href="/components">Components link</a>
        </SidebarMenuTreeItem>
      </SidebarProvider>
    )

    expect(screen.getByRole("link", { name: "Overview link" })).toHaveAttribute(
      "href",
      "/overview"
    )
    expect(screen.getByRole("link", { name: "Components link" })).toHaveAttribute(
      "data-level",
      "2"
    )
  })

  it("reports controlled changes without mutating the controlled value", () => {
    const onCollapsedChange = vi.fn()
    render(
      <SidebarProvider collapsed={false} onCollapsedChange={onCollapsedChange}>
        <SidebarHeaderBrand brand="Controlled" />
      </SidebarProvider>
    )

    fireEvent.click(screen.getByRole("button", { name: "Collapse sidebar" }))
    expect(onCollapsedChange).toHaveBeenCalledWith(true)
    expect(screen.getByText("Controlled")).toBeInTheDocument()
  })
})
