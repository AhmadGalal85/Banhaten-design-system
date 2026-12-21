import type * as React from "react"

import { Sidebar, SidebarHeader, SidebarHeaderWorkspaceSwitch } from "@/components/ui/sidebar"

const workspaceImage = new URL("../../../assets/images/art-19.jpg", import.meta.url).href

/** Navigation beside an inset white panel, on the same surface as the frame. */
export function WorkspaceSidebar({
  children,
  label,
  searchField,
  showSearch = false,
  whiteHeader = false,
}: {
  children: React.ReactNode
  label: string
  searchField?: React.ReactNode
  showSearch?: boolean
  whiteHeader?: boolean
}) {
  return (
    <Sidebar
      className="h-auto self-stretch border-e-0 [--bh-sidebar-bg:var(--bh-bg-subtle)] [--bh-sidebar-bg-collapsed:var(--bh-bg-subtle)] [--bh-sidebar-workspace-trigger-width:fit-content] [--bh-sidebar-workspace-trigger-max-width:calc(100%-76px)]"
    >
      <SidebarHeader className={`gap-[var(--bh-space-md-8)] ${whiteHeader ? "bg-[var(--bh-bg-default)]" : ""}`}>
        <SidebarHeaderWorkspaceSwitch
          image={<img alt="" className="object-cover" src={workspaceImage} />}
          label={label}
          searchAction={showSearch ? undefined : false}
        />
        {searchField && <div className="w-full group-data-[collapsed=true]/sidebar:hidden">{searchField}</div>}
      </SidebarHeader>
      {children}
    </Sidebar>
  )
}
