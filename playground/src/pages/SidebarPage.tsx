import * as React from "react"
import {
  Add as AddIcon,
  BarChart as BarChartIcon,
  BugReport as BugReportIcon,
  Build as BuildIcon,
  CreditCard as CreditCardIcon,
  Draft as DraftIcon,
  Experiment as ExperimentIcon,
  Folder as FolderIcon,
  GridView as GridViewIcon,
  Group as GroupIcon,
  Image as ImageIcon,
  Inbox as InboxIcon,
  Logout as LogoutIcon,
  MoreHoriz as MoreHorizIcon,
  Palette as PaletteIcon,
  Person as PersonIcon,
  Search as SearchIcon,
  Settings as SettingsIcon,
  StarsTwo as StarsTwoIcon,
  Tune as TuneIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { castPortrait, castPortraitPath } from "../lib/portraits"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  MenuContent,
  MenuItem,
  MenuItemIcon,
  MenuItemText,
  MenuItemTitle,
  MenuPortal,
  MenuRoot,
  MenuSeparator,
  MenuTrigger,
} from "@/components/ui/menu"
import {
  Sidebar,
  SidebarBody,
  SidebarFooter,
  SidebarFooterUser,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarHeaderBrand,
  SidebarHeaderWorkspaceSwitch,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuTreeItem,
  SidebarProvider,
  SidebarTreeGroup,
} from "@/components/ui/sidebar"

type MenuVariant = "default" | "avatar" | "level2" | "level2-line"
type MenuState = "default" | "hover" | "active" | "focus"

/* ------------------------------------------------------------------ */
/* Shared pieces                                                       */
/* ------------------------------------------------------------------ */

const shellClassName =
  "shrink-0 border-y border-s border-[var(--bh-sidebar-border)]"
const shellProviderClassName = "h-[var(--bh-sidebar-min-height)] shrink-0"

/** Indents every line of a code fragment so it nests inside a parent snippet. */
function indent(code: string, spaces: number) {
  const pad = " ".repeat(spaces)
  return code
    .split("\n")
    .map((line) => (line ? pad + line : line))
    .join("\n")
}

/** The frame every preview draws around the sidebar's open edges. */
function shellCode(inner: string) {
  return `<div className="${shellClassName}">
${indent(inner, 2)}
</div>`
}

function Shell({ children }: { children: React.ReactNode }) {
  return <div className={shellClassName}>{children}</div>
}

function Row({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex w-full flex-wrap items-start justify-center gap-[var(--bh-space-4xl-20)]">
      {children}
    </div>
  )
}

const rowCode = (inner: string) => `<div className="flex w-full flex-wrap items-start justify-center gap-[var(--bh-space-4xl-20)]">
${indent(inner, 2)}
</div>`

function initialsOf(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase()
}

function UserAvatar({ name }: { name: string }) {
  return (
    <Avatar aria-hidden="true" className="size-full" size="sm">
      <AvatarImage alt="" src={castPortrait(name)} />
      <AvatarFallback size="sm">{initialsOf(name)}</AvatarFallback>
    </Avatar>
  )
}

function userAvatarCode(name: string) {
  return `<Avatar aria-hidden="true" className="size-full" size="sm">
  <AvatarImage alt="" src="${castPortraitPath(name)}" />
  <AvatarFallback size="sm">${initialsOf(name)}</AvatarFallback>
</Avatar>`
}

function WorkspaceImage() {
  return <img alt="" src="/sidebar/workspace.png" />
}

function BrandLogo() {
  return <img alt="" src="/sidebar/brand-mark.svg" />
}

/* ------------------------------------------------------------------ */
/* Workspace navigation: the base example and its collapsed rail       */
/* ------------------------------------------------------------------ */

const accountMenuItems = [
  { icon: <PersonIcon />, iconName: "PersonIcon", label: "View profile" },
  { icon: <SettingsIcon />, iconName: "SettingsIcon", label: "Account settings" },
  { icon: <PaletteIcon />, iconName: "PaletteIcon", label: "Appearance" },
]

function WorkspaceNavigationSidebar({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <Shell>
      <SidebarProvider className={shellProviderClassName} defaultCollapsed={collapsed}>
        <Sidebar>
          <SidebarHeader>
            <SidebarHeaderWorkspaceSwitch image={<WorkspaceImage />} label="Atrib Labs" />
          </SidebarHeader>
          <SidebarBody>
            <SidebarGroup>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton icon={<GridViewIcon />} tooltip="Overview">
                    Overview
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton icon={<BarChartIcon />} tooltip="Reports">
                    Reports
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton icon={<CreditCardIcon />} supportText="⌘2">
                    Payroll
                  </SidebarMenuButton>
                  <SidebarMenuSub>
                    <SidebarMenuItem>
                      <SidebarMenuSubButton showLine>Payslips</SidebarMenuSubButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuSubButton active showLine>
                        Bonuses
                      </SidebarMenuSubButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuSubButton showLine>Deductions</SidebarMenuSubButton>
                    </SidebarMenuItem>
                  </SidebarMenuSub>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton icon={<GroupIcon />} tooltip="Clients">
                    Clients
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    badge={<SidebarMenuBadge>8</SidebarMenuBadge>}
                    icon={<InboxIcon />}
                    tooltip="Inbox"
                  >
                    Inbox
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton icon={<TuneIcon />} tooltip="Settings">
                    Settings
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarBody>
          <SidebarFooter>
            <MenuRoot>
              <MenuTrigger asChild>
                <SidebarFooterUser
                  avatar={<UserAvatar name="Menna Hassan" />}
                  name="Menna Hassan"
                  supportText="menna@banhaten.com"
                  trailingIcon={<MoreHorizIcon />}
                />
              </MenuTrigger>
              <MenuPortal>
                <MenuContent
                  align="end"
                  aria-label="Account menu for Menna Hassan"
                  side="right"
                  sideOffset={8}
                  width="default"
                >
                  {accountMenuItems.map((item) => (
                    <MenuItem key={item.label}>
                      <MenuItemIcon>{item.icon}</MenuItemIcon>
                      <MenuItemText>
                        <MenuItemTitle>{item.label}</MenuItemTitle>
                      </MenuItemText>
                    </MenuItem>
                  ))}
                  <MenuSeparator />
                  <MenuItem>
                    <MenuItemIcon>
                      <LogoutIcon />
                    </MenuItemIcon>
                    <MenuItemText>
                      <MenuItemTitle>Sign out</MenuItemTitle>
                    </MenuItemText>
                  </MenuItem>
                </MenuContent>
              </MenuPortal>
            </MenuRoot>
          </SidebarFooter>
        </Sidebar>
      </SidebarProvider>
    </Shell>
  )
}

function workspaceNavigationCode(collapsed: boolean) {
  const menuItemCode = (icon: string, label: string) => `<SidebarMenuItem>
  <SidebarMenuButton icon={<${icon} />} tooltip="${label}">
    ${label}
  </SidebarMenuButton>
</SidebarMenuItem>`
  const accountItemCode = (icon: string, label: string) => `<MenuItem>
  <MenuItemIcon>
    <${icon} />
  </MenuItemIcon>
  <MenuItemText>
    <MenuItemTitle>${label}</MenuItemTitle>
  </MenuItemText>
</MenuItem>`

  return shellCode(`<SidebarProvider
  className="${shellProviderClassName}"${collapsed ? "\n  defaultCollapsed" : ""}
>
  <Sidebar>
    <SidebarHeader>
      <SidebarHeaderWorkspaceSwitch
        image={<img alt="" src="/sidebar/workspace.png" />}
        label="Atrib Labs"
      />
    </SidebarHeader>
    <SidebarBody>
      <SidebarGroup>
        <SidebarMenu>
${indent(menuItemCode("GridViewIcon", "Overview"), 10)}
${indent(menuItemCode("BarChartIcon", "Reports"), 10)}
          <SidebarMenuItem>
            <SidebarMenuButton icon={<CreditCardIcon />} supportText="⌘2">
              Payroll
            </SidebarMenuButton>
            <SidebarMenuSub>
              <SidebarMenuItem>
                <SidebarMenuSubButton showLine>Payslips</SidebarMenuSubButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuSubButton active showLine>
                  Bonuses
                </SidebarMenuSubButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuSubButton showLine>Deductions</SidebarMenuSubButton>
              </SidebarMenuItem>
            </SidebarMenuSub>
          </SidebarMenuItem>
${indent(menuItemCode("GroupIcon", "Clients"), 10)}
          <SidebarMenuItem>
            <SidebarMenuButton
              badge={<SidebarMenuBadge>8</SidebarMenuBadge>}
              icon={<InboxIcon />}
              tooltip="Inbox"
            >
              Inbox
            </SidebarMenuButton>
          </SidebarMenuItem>
${indent(menuItemCode("TuneIcon", "Settings"), 10)}
        </SidebarMenu>
      </SidebarGroup>
    </SidebarBody>
    <SidebarFooter>
      <MenuRoot>
        <MenuTrigger asChild>
          <SidebarFooterUser
            avatar={
${indent(userAvatarCode("Menna Hassan"), 14)}
            }
            name="Menna Hassan"
            supportText="menna@banhaten.com"
            trailingIcon={<MoreHorizIcon />}
          />
        </MenuTrigger>
        <MenuPortal>
          <MenuContent
            align="end"
            aria-label="Account menu for Menna Hassan"
            side="right"
            sideOffset={8}
            width="default"
          >
${accountMenuItems.map((item) => indent(accountItemCode(item.iconName, item.label), 12)).join("\n")}
            <MenuSeparator />
${indent(accountItemCode("LogoutIcon", "Sign out"), 12)}
          </MenuContent>
        </MenuPortal>
      </MenuRoot>
    </SidebarFooter>
  </Sidebar>
</SidebarProvider>`)
}

const baseCode = `import {
  BarChart as BarChartIcon,
  CreditCard as CreditCardIcon,
  GridView as GridViewIcon,
  Group as GroupIcon,
  Inbox as InboxIcon,
  Logout as LogoutIcon,
  MoreHoriz as MoreHorizIcon,
  Palette as PaletteIcon,
  Person as PersonIcon,
  Settings as SettingsIcon,
  Tune as TuneIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  MenuContent,
  MenuItem,
  MenuItemIcon,
  MenuItemText,
  MenuItemTitle,
  MenuPortal,
  MenuRoot,
  MenuSeparator,
  MenuTrigger,
} from "@/components/ui/menu"
import {
  Sidebar,
  SidebarBody,
  SidebarFooter,
  SidebarFooterUser,
  SidebarGroup,
  SidebarHeader,
  SidebarHeaderWorkspaceSwitch,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarProvider,
} from "@/components/ui/sidebar"

export function WorkspaceSidebar() {
  return (
${indent(workspaceNavigationCode(false), 4)}
  )
}`

/* ------------------------------------------------------------------ */
/* Full-height shells                                                  */
/* ------------------------------------------------------------------ */

const comfortableItems = [
  { icon: <GridViewIcon />, iconName: "GridViewIcon", label: "Overview" },
  { icon: <DraftIcon />, iconName: "DraftIcon", label: "Requisitions" },
  { icon: <FolderIcon />, iconName: "FolderIcon", label: "Jobs" },
  { icon: <GroupIcon />, iconName: "GroupIcon", label: "Candidates" },
  { icon: <InboxIcon />, iconName: "InboxIcon", label: "Interviews" },
  { icon: <TuneIcon />, iconName: "TuneIcon", label: "Settings" },
]

function ComfortableSidebar() {
  return (
    <Shell>
      <SidebarProvider className={shellProviderClassName} size="comfortable">
        <Sidebar>
          <SidebarHeader>
            <SidebarHeaderBrand
              brand="Banhaten"
              collapseAction={false}
              logo={false}
              searchAction={false}
              subtitle="Recruiting"
            />
          </SidebarHeader>
          <SidebarBody>
            <SidebarMenu>
              {comfortableItems.map((item, index) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton active={index === 0} icon={item.icon}>
                    {item.label}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
            <SidebarGroup className="mt-auto">
              <SidebarGroupLabel>Workspace</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton>People & Culture</SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton>Campus hiring</SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarBody>
          <SidebarFooter divider={false}>
            <SidebarFooterUser name="Wesam Tarek" supportText="Sales lead" variant="card" />
          </SidebarFooter>
        </Sidebar>
      </SidebarProvider>
    </Shell>
  )
}

const comfortableCode = shellCode(`<SidebarProvider className="${shellProviderClassName}" size="comfortable">
  <Sidebar>
    <SidebarHeader>
      <SidebarHeaderBrand
        brand="Banhaten"
        collapseAction={false}
        logo={false}
        searchAction={false}
        subtitle="Recruiting"
      />
    </SidebarHeader>
    <SidebarBody>
      <SidebarMenu>
${comfortableItems
  .map(
    (item, index) => `        <SidebarMenuItem>
          <SidebarMenuButton${index === 0 ? " active" : ""} icon={<${item.iconName} />}>
            ${item.label}
          </SidebarMenuButton>
        </SidebarMenuItem>`
  )
  .join("\n")}
      </SidebarMenu>
      <SidebarGroup className="mt-auto">
        <SidebarGroupLabel>Workspace</SidebarGroupLabel>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton>People & Culture</SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton>Campus hiring</SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
    </SidebarBody>
    <SidebarFooter divider={false}>
      <SidebarFooterUser name="Wesam Tarek" supportText="Sales lead" variant="card" />
    </SidebarFooter>
  </Sidebar>
</SidebarProvider>`)

function RtlStartSidebar() {
  return (
    <div className={`mx-auto w-full max-w-[calc(var(--bh-sidebar-width)_+_var(--bh-sidebar-width))] ${shellClassName}`} dir="rtl">
      <SidebarProvider className="flex h-[var(--bh-sidebar-min-height)] w-full" dir="rtl">
        <Sidebar side="start">
          <SidebarHeader>
            <SidebarHeaderBrand brand="بنهاتن" logo={<BrandLogo />} searchAction={false} />
          </SidebarHeader>
          <SidebarBody>
            <SidebarGroup>
              <SidebarGroupLabel>مساحة العمل</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton icon={<GridViewIcon />} tooltip="نظرة عامة">
                    نظرة عامة
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton icon={<CreditCardIcon />}>الرواتب</SidebarMenuButton>
                  <SidebarMenuSub>
                    <SidebarMenuItem>
                      <SidebarMenuSubButton showLine>قسائم الرواتب</SidebarMenuSubButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuSubButton active showLine>
                        المكافآت
                      </SidebarMenuSubButton>
                    </SidebarMenuItem>
                  </SidebarMenuSub>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton icon={<GroupIcon />} tooltip="الأعضاء">
                    الأعضاء
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarBody>
          <SidebarFooter>
            <SidebarFooterUser
              avatar={<UserAvatar name="أحمد جلال" />}
              name="أحمد جلال"
              supportText="ahmed@ahmedgalal.com"
            />
          </SidebarFooter>
        </Sidebar>
        <SidebarInset className="grid min-h-0 place-items-center bg-[var(--bh-bg-subtle)] p-[var(--bh-space-4xl-20)] text-sm text-[var(--bh-content-subtle)]">
          مكافآت شهر نوفمبر
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}

const rtlCode = `<div
  className="mx-auto w-full max-w-[calc(var(--bh-sidebar-width)_+_var(--bh-sidebar-width))] ${shellClassName}"
  dir="rtl"
>
  <SidebarProvider className="flex h-[var(--bh-sidebar-min-height)] w-full" dir="rtl">
    <Sidebar side="start">
      <SidebarHeader>
        <SidebarHeaderBrand
          brand="بنهاتن"
          logo={<img alt="" src="/sidebar/brand-mark.svg" />}
          searchAction={false}
        />
      </SidebarHeader>
      <SidebarBody>
        <SidebarGroup>
          <SidebarGroupLabel>مساحة العمل</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton icon={<GridViewIcon />} tooltip="نظرة عامة">
                نظرة عامة
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton icon={<CreditCardIcon />}>الرواتب</SidebarMenuButton>
              <SidebarMenuSub>
                <SidebarMenuItem>
                  <SidebarMenuSubButton showLine>قسائم الرواتب</SidebarMenuSubButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuSubButton active showLine>
                    المكافآت
                  </SidebarMenuSubButton>
                </SidebarMenuItem>
              </SidebarMenuSub>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton icon={<GroupIcon />} tooltip="الأعضاء">
                الأعضاء
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarBody>
      <SidebarFooter>
        <SidebarFooterUser
          avatar={
${indent(userAvatarCode("أحمد جلال"), 12)}
          }
          name="أحمد جلال"
          supportText="ahmed@ahmedgalal.com"
        />
      </SidebarFooter>
    </Sidebar>
    <SidebarInset className="grid min-h-0 place-items-center bg-[var(--bh-bg-subtle)] p-[var(--bh-space-4xl-20)] text-sm text-[var(--bh-content-subtle)]">
      مكافآت شهر نوفمبر
    </SidebarInset>
  </SidebarProvider>
</div>`

/* ------------------------------------------------------------------ */
/* Compact sidebars: one part of the sidebar at its natural height     */
/* ------------------------------------------------------------------ */

function NestedExample({ showLine }: { showLine: boolean }) {
  return (
    <Shell>
      <SidebarProvider>
        <Sidebar className="min-h-0">
          <SidebarBody>
            <SidebarGroup>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton active icon={<CreditCardIcon />}>
                    Payroll
                  </SidebarMenuButton>
                  <SidebarMenuSub>
                    <SidebarMenuItem>
                      <SidebarMenuSubButton showLine={showLine}>Summary</SidebarMenuSubButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuSubButton active showLine={showLine}>
                        Payslips
                      </SidebarMenuSubButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuSubButton showLine={showLine}>Bonuses</SidebarMenuSubButton>
                    </SidebarMenuItem>
                  </SidebarMenuSub>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarBody>
        </Sidebar>
      </SidebarProvider>
    </Shell>
  )
}

function nestedCode(showLine: boolean) {
  const line = showLine ? " showLine" : ""
  return shellCode(`<SidebarProvider>
  <Sidebar className="min-h-0">
    <SidebarBody>
      <SidebarGroup>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton active icon={<CreditCardIcon />}>
              Payroll
            </SidebarMenuButton>
            <SidebarMenuSub>
              <SidebarMenuItem>
                <SidebarMenuSubButton${line}>Summary</SidebarMenuSubButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuSubButton active${line}>
                  Payslips
                </SidebarMenuSubButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuSubButton${line}>Bonuses</SidebarMenuSubButton>
              </SidebarMenuItem>
            </SidebarMenuSub>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
    </SidebarBody>
  </Sidebar>
</SidebarProvider>`)
}

/** A compact sidebar with one menu, for the menu-row examples. */
function CompactMenu({ children }: { children: React.ReactNode }) {
  return (
    <Shell>
      <SidebarProvider>
        <Sidebar className="min-h-0">
          <SidebarBody>
            <SidebarGroup>
              <SidebarMenu>{children}</SidebarMenu>
            </SidebarGroup>
          </SidebarBody>
        </Sidebar>
      </SidebarProvider>
    </Shell>
  )
}

function compactMenuCode(items: string) {
  return shellCode(`<SidebarProvider>
  <Sidebar className="min-h-0">
    <SidebarBody>
      <SidebarGroup>
        <SidebarMenu>
${indent(items, 10)}
        </SidebarMenu>
      </SidebarGroup>
    </SidebarBody>
  </Sidebar>
</SidebarProvider>`)
}

function WorkspaceAvatar({ initials }: { initials: string }) {
  return (
    <Avatar aria-hidden="true" className="size-full" shape="rounded" size="xs">
      <AvatarFallback
        className="bg-[var(--bh-bg-brand-subtle)] text-[var(--bh-content-brand-default)]"
        size="xs"
      >
        {initials}
      </AvatarFallback>
    </Avatar>
  )
}

const workspaceAvatarCode = (initials: string) => `<Avatar aria-hidden="true" className="size-full" shape="rounded" size="xs">
  <AvatarFallback
    className="bg-[var(--bh-bg-brand-subtle)] text-[var(--bh-content-brand-default)]"
    size="xs"
  >
    ${initials}
  </AvatarFallback>
</Avatar>`

/** Group label actions and the disclosure only show on hover; these previews pin them. */
const pinnedLabelClassName =
  "[&_[data-slot=sidebar-group-label-actions]]:opacity-100 [&_[data-slot=sidebar-group-label-expand]]:opacity-100"

function GroupLabelExample({ mode }: { mode: "actions" | "expandable" }) {
  return (
    <Shell>
      <SidebarProvider>
        <Sidebar className="min-h-0">
          <SidebarBody>
            <SidebarGroup>
              {mode === "actions" ? (
                <SidebarGroupLabel
                  actions={
                    <>
                      <SidebarGroupAction label="Add project">
                        <AddIcon />
                      </SidebarGroupAction>
                      <SidebarGroupAction label="More options">
                        <MoreHorizIcon />
                      </SidebarGroupAction>
                    </>
                  }
                  className={pinnedLabelClassName}
                >
                  Projects
                </SidebarGroupLabel>
              ) : (
                <SidebarGroupLabel className={pinnedLabelClassName} expandable>
                  Projects
                </SidebarGroupLabel>
              )}
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton active icon={<PaletteIcon />}>
                    Website redesign
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton icon={<ImageIcon />}>Spring campaign</SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarBody>
        </Sidebar>
      </SidebarProvider>
    </Shell>
  )
}

function groupLabelCode(mode: "actions" | "expandable") {
  const label =
    mode === "actions"
      ? `<SidebarGroupLabel
  actions={
    <>
      <SidebarGroupAction label="Add project">
        <AddIcon />
      </SidebarGroupAction>
      <SidebarGroupAction label="More options">
        <MoreHorizIcon />
      </SidebarGroupAction>
    </>
  }
  className="${pinnedLabelClassName}"
>
  Projects
</SidebarGroupLabel>`
      : `<SidebarGroupLabel
  className="${pinnedLabelClassName}"
  expandable
>
  Projects
</SidebarGroupLabel>`

  return shellCode(`<SidebarProvider>
  <Sidebar className="min-h-0">
    <SidebarBody>
      <SidebarGroup>
${indent(label, 8)}
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton active icon={<PaletteIcon />}>
              Website redesign
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton icon={<ImageIcon />}>Spring campaign</SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
    </SidebarBody>
  </Sidebar>
</SidebarProvider>`)
}

function TreeExample() {
  return (
    <Shell>
      <SidebarProvider>
        <Sidebar className="min-h-0">
          <SidebarBody>
            <SidebarTreeGroup expandable label="web-app">
              <SidebarMenuTreeItem expanded icon={<FolderIcon />} level={1}>
                components
              </SidebarMenuTreeItem>
              <SidebarMenuTreeItem expanded icon={<FolderIcon />} level={2}>
                tracking
              </SidebarMenuTreeItem>
              <SidebarMenuTreeItem active icon={<DraftIcon />} level={3} showChevron={false}>
                parcel.tsx
              </SidebarMenuTreeItem>
              <SidebarMenuTreeItem icon={<DraftIcon />} level={3} showChevron={false}>
                useTracking.ts
              </SidebarMenuTreeItem>
              <SidebarMenuTreeItem icon={<DraftIcon />} level={4} showChevron={false}>
                useTracking.test.ts
              </SidebarMenuTreeItem>
            </SidebarTreeGroup>
          </SidebarBody>
        </Sidebar>
      </SidebarProvider>
    </Shell>
  )
}

const treeCode = shellCode(`<SidebarProvider>
  <Sidebar className="min-h-0">
    <SidebarBody>
      <SidebarTreeGroup expandable label="web-app">
        <SidebarMenuTreeItem expanded icon={<FolderIcon />} level={1}>
          components
        </SidebarMenuTreeItem>
        <SidebarMenuTreeItem expanded icon={<FolderIcon />} level={2}>
          tracking
        </SidebarMenuTreeItem>
        <SidebarMenuTreeItem active icon={<DraftIcon />} level={3} showChevron={false}>
          parcel.tsx
        </SidebarMenuTreeItem>
        <SidebarMenuTreeItem icon={<DraftIcon />} level={3} showChevron={false}>
          useTracking.ts
        </SidebarMenuTreeItem>
        <SidebarMenuTreeItem icon={<DraftIcon />} level={4} showChevron={false}>
          useTracking.test.ts
        </SidebarMenuTreeItem>
      </SidebarTreeGroup>
    </SidebarBody>
  </Sidebar>
</SidebarProvider>`)

function SearchExample() {
  return (
    <Shell>
      <SidebarProvider>
        <Sidebar className="min-h-0">
          <SidebarHeader>
            <SidebarHeaderBrand brand="Banhaten" logo={<BrandLogo />} searchAction={false} />
            <Input
              aria-label="Search navigation"
              className="w-full [--bh-input-width:100%]"
              hasLabel={false}
              kind="shortcut"
              leadingIcon={<SearchIcon aria-hidden="true" />}
              placeholder="Search"
              shortcutKeys={["Mod", "K"]}
            />
          </SidebarHeader>
          <SidebarBody>
            <SidebarGroup>
              <SidebarGroupLabel>Build</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton active icon={<GridViewIcon />}>
                    Overview
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton icon={<BuildIcon />}>Components</SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarBody>
        </Sidebar>
      </SidebarProvider>
    </Shell>
  )
}

const searchCode = shellCode(`<SidebarProvider>
  <Sidebar className="min-h-0">
    <SidebarHeader>
      <SidebarHeaderBrand
        brand="Banhaten"
        logo={<img alt="" src="/sidebar/brand-mark.svg" />}
        searchAction={false}
      />
      <Input
        aria-label="Search navigation"
        className="w-full [--bh-input-width:100%]"
        hasLabel={false}
        kind="shortcut"
        leadingIcon={<SearchIcon aria-hidden="true" />}
        placeholder="Search"
        shortcutKeys={["Mod", "K"]}
      />
    </SidebarHeader>
    <SidebarBody>
      <SidebarGroup>
        <SidebarGroupLabel>Build</SidebarGroupLabel>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton active icon={<GridViewIcon />}>
              Overview
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton icon={<BuildIcon />}>Components</SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
    </SidebarBody>
  </Sidebar>
</SidebarProvider>`)

const workspaceHeaders = [
  { collapsed: true, variant: "actions" },
  { collapsed: true, variant: "card" },
  { collapsed: false, variant: "actions" },
  { collapsed: false, variant: "card" },
] as const

function WorkspaceHeaderExample() {
  return (
    // Collapsed rails come first: their user hover card opens toward the
    // inline end, so at the end of the row it would push past the example.
    <Row>
      {workspaceHeaders.map((header) => (
        <Shell key={`${header.variant}-${header.collapsed}`}>
          <SidebarProvider defaultCollapsed={header.collapsed}>
            <Sidebar className="min-h-0">
              <SidebarHeader>
                <SidebarHeaderWorkspaceSwitch
                  image={<WorkspaceImage />}
                  label="Atrib Labs"
                  supportText="Pro plan"
                  variant={header.variant}
                />
              </SidebarHeader>
              <SidebarBody>
                <SidebarGroup>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton active icon={<GridViewIcon />} tooltip="Overview">
                        Overview
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton icon={<GroupIcon />} tooltip="Members">
                        Members
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroup>
              </SidebarBody>
              <SidebarFooter>
                <SidebarFooterUser
                  avatar={<UserAvatar name="Menna Hassan" />}
                  name="Menna Hassan"
                  supportText="menna@banhaten.com"
                />
              </SidebarFooter>
            </Sidebar>
          </SidebarProvider>
        </Shell>
      ))}
    </Row>
  )
}

const workspaceHeaderCode = `// Collapsed rails first: their hover card opens toward the inline end.
${rowCode(`{([
  { collapsed: true, variant: "actions" },
  { collapsed: true, variant: "card" },
  { collapsed: false, variant: "actions" },
  { collapsed: false, variant: "card" },
] as const).map((header) => (
${indent(
  `<div
  key={\`\${header.variant}-\${header.collapsed}\`}
  className="${shellClassName}"
>
  <SidebarProvider defaultCollapsed={header.collapsed}>
    <Sidebar className="min-h-0">
      <SidebarHeader>
        <SidebarHeaderWorkspaceSwitch
          image={<img alt="" src="/sidebar/workspace.png" />}
          label="Atrib Labs"
          supportText="Pro plan"
          variant={header.variant}
        />
      </SidebarHeader>
      <SidebarBody>
        <SidebarGroup>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton active icon={<GridViewIcon />} tooltip="Overview">
                Overview
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton icon={<GroupIcon />} tooltip="Members">
                Members
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarBody>
      <SidebarFooter>
        <SidebarFooterUser
          avatar={
${indent(userAvatarCode("Menna Hassan"), 12)}
          }
          name="Menna Hassan"
          supportText="menna@banhaten.com"
        />
      </SidebarFooter>
    </Sidebar>
  </SidebarProvider>
</div>`,
  2
)}
))}`)}`

function FooterUserExample() {
  return (
    <Shell>
      <SidebarProvider>
        <Sidebar className="min-h-0">
          <SidebarFooter className="grid gap-[var(--bh-space-xl-12)]" divider={false}>
            <SidebarFooterUser
              avatar={<UserAvatar name="Menna Hassan" />}
              name="Menna Hassan"
              supportText="menna@banhaten.com"
              variant="supporting-text"
            />
            <SidebarFooterUser
              avatar={<UserAvatar name="Menna Hassan" />}
              name="Menna Hassan"
              variant="default"
            />
            <SidebarFooterUser name="Menna Hassan" supportText="Engineering manager" variant="card" />
          </SidebarFooter>
        </Sidebar>
      </SidebarProvider>
    </Shell>
  )
}

const footerUserCode = shellCode(`<SidebarProvider>
  <Sidebar className="min-h-0">
    <SidebarFooter className="grid gap-[var(--bh-space-xl-12)]" divider={false}>
      <SidebarFooterUser
        avatar={
${indent(userAvatarCode("Menna Hassan"), 10)}
        }
        name="Menna Hassan"
        supportText="menna@banhaten.com"
        variant="supporting-text"
      />
      <SidebarFooterUser
        avatar={
${indent(userAvatarCode("Menna Hassan"), 10)}
        }
        name="Menna Hassan"
        variant="default"
      />
      <SidebarFooterUser name="Menna Hassan" supportText="Engineering manager" variant="card" />
    </SidebarFooter>
  </Sidebar>
</SidebarProvider>`)

function ControlledExample() {
  const [collapsed, setCollapsed] = React.useState(false)

  return (
    <div className="grid w-full justify-items-center gap-[var(--bh-space-xl-12)]">
      <Button
        onClick={() => setCollapsed((value) => !value)}
        size="sm"
        type="button"
        variant="secondary"
      >
        {collapsed ? "Expand" : "Collapse"}
      </Button>
      <Shell>
        <SidebarProvider collapsed={collapsed} onCollapsedChange={setCollapsed}>
          <Sidebar className="min-h-0">
            <SidebarHeader>
              <SidebarHeaderBrand brand="Banhaten" logo={<BrandLogo />} searchAction={false} />
            </SidebarHeader>
            <SidebarBody>
              <SidebarGroup>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton active icon={<GridViewIcon />} tooltip="Overview">
                      Overview
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton icon={<GroupIcon />} tooltip="Members">
                      Members
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton icon={<SettingsIcon />} tooltip="Settings">
                      Settings
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroup>
            </SidebarBody>
          </Sidebar>
        </SidebarProvider>
      </Shell>
    </div>
  )
}

const controlledCode = `const [collapsed, setCollapsed] = React.useState(false)

return (
  <div className="grid w-full justify-items-center gap-[var(--bh-space-xl-12)]">
    <Button
      onClick={() => setCollapsed((value) => !value)}
      size="sm"
      type="button"
      variant="secondary"
    >
      {collapsed ? "Expand" : "Collapse"}
    </Button>
${indent(
  shellCode(`<SidebarProvider collapsed={collapsed} onCollapsedChange={setCollapsed}>
  <Sidebar className="min-h-0">
    <SidebarHeader>
      <SidebarHeaderBrand
        brand="Banhaten"
        logo={<img alt="" src="/sidebar/brand-mark.svg" />}
        searchAction={false}
      />
    </SidebarHeader>
    <SidebarBody>
      <SidebarGroup>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton active icon={<GridViewIcon />} tooltip="Overview">
              Overview
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton icon={<GroupIcon />} tooltip="Members">
              Members
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton icon={<SettingsIcon />} tooltip="Settings">
              Settings
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
    </SidebarBody>
  </Sidebar>
</SidebarProvider>`),
  4
)}
  </div>
)`

function EndPlacementExample() {
  return (
    <div className={`w-full ${shellClassName} border-e`}>
      <SidebarProvider className="flex h-80 w-full">
        <SidebarInset className="grid min-h-0 place-items-center bg-[var(--bh-bg-subtle)] p-[var(--bh-space-4xl-20)] text-sm text-[var(--bh-content-subtle)]">
          November bonuses
        </SidebarInset>
        <Sidebar className="min-h-0" side="end">
          <SidebarBody>
            <SidebarGroup>
              <SidebarGroupLabel>Details</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton active icon={<InboxIcon />}>
                    Activity
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton icon={<GroupIcon />}>People</SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarBody>
        </Sidebar>
      </SidebarProvider>
    </div>
  )
}

const endPlacementCode = `<div className="w-full ${shellClassName} border-e">
  <SidebarProvider className="flex h-80 w-full">
    <SidebarInset className="grid min-h-0 place-items-center bg-[var(--bh-bg-subtle)] p-[var(--bh-space-4xl-20)] text-sm text-[var(--bh-content-subtle)]">
      November bonuses
    </SidebarInset>
    <Sidebar className="min-h-0" side="end">
      <SidebarBody>
        <SidebarGroup>
          <SidebarGroupLabel>Details</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton active icon={<InboxIcon />}>
                Activity
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton icon={<GroupIcon />}>People</SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarBody>
    </Sidebar>
  </SidebarProvider>
</div>`

/* ------------------------------------------------------------------ */
/* State matrix                                                        */
/* ------------------------------------------------------------------ */

function MatrixLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center text-xs font-medium capitalize text-[var(--bh-content-subtle)]">
      {children}
    </div>
  )
}

function MenuVariantStateMatrix() {
  const variants: Array<{ id: MenuVariant; label: string }> = [
    { id: "default", label: "Default" },
    { id: "avatar", label: "Avatar" },
    { id: "level2", label: "Level 2" },
    { id: "level2-line", label: "Level 2 · line" },
  ]
  const states: MenuState[] = ["default", "hover", "active", "focus"]

  return (
    <div className="w-full overflow-auto">
      <div className="grid grid-cols-[96px_repeat(4,minmax(0,1fr))] gap-[var(--bh-space-md-8)]">
        <div />
        {states.map((state) => (
          <MatrixLabel key={state}>{state}</MatrixLabel>
        ))}
        {variants.flatMap((variant) => [
          <MatrixLabel key={`${variant.id}-label`}>{variant.label}</MatrixLabel>,
          ...states.map((state) => (
            <CardSurface
              className="block w-full p-[var(--bh-space-md-8)]"
              key={`${variant.id}-${state}`}
              size="comfortable"
            >
              <SidebarProvider>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      active={state === "active"}
                      badge={
                        variant.id === "default" ? (
                          <SidebarMenuBadge>8</SidebarMenuBadge>
                        ) : undefined
                      }
                      icon={
                        variant.id === "avatar" ? (
                          <UserAvatar name="Ahmed Galal" />
                        ) : (
                          <InboxIcon />
                        )
                      }
                      state={state}
                      trailingIcon={
                        variant.id === "avatar" ? <MoreHorizIcon /> : undefined
                      }
                      variant={variant.id}
                    >
                      Inbox
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarProvider>
            </CardSurface>
          )),
        ])}
      </div>
    </div>
  )
}

const statesCode = `<SidebarMenuButton state="default">Default</SidebarMenuButton>
<SidebarMenuButton state="hover">Hover</SidebarMenuButton>
<SidebarMenuButton active state="active">Active</SidebarMenuButton>
<SidebarMenuButton state="focus">Focus</SidebarMenuButton>

// The same state matrix is supported by default, avatar, level2,
// level2-line, and tree rows. state is documentation-only; real products
// receive hover and focus from pointer and keyboard interaction.`

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function SidebarPage() {
  return (
    <ComponentDocPage
      componentId="sidebar"
      title="Sidebar"
      description="The side navigation of an app, with menus, search and the account."
      base={{
        children: <WorkspaceNavigationSidebar />,
        code: baseCode,
      }}
      anatomy={{
        description:
          "Inspect every menu-row shape against the Figma interaction states. Default and avatar rows use the 32/36px expanded heights; nested rows reserve the Level 2 indent and optional guide.",
        measureSelector: "[data-slot=sidebar-menu-button]",
        options: [
          {
            id: "variant",
            label: "Variant",
            values: [
              { id: "default", label: "default" },
              { id: "avatar", label: "avatar" },
              { id: "level2", label: "level2" },
              { id: "level2-line", label: "level2-line" },
            ],
          },
          {
            id: "state",
            label: "State",
            values: [
              { id: "default", label: "default" },
              { id: "hover", label: "hover" },
              { id: "active", label: "active" },
              { id: "focus", label: "focus" },
            ],
          },
          {
            id: "slots",
            label: "Slots",
            values: [
              { id: "label", label: "label" },
              { id: "all", label: "all slots" },
            ],
          },
        ],
        render: (selection) => {
          const variant = selection.variant as MenuVariant
          const state = selection.state as MenuState
          return (
            <div style={{ width: 256 }}>
              <SidebarProvider>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      active={state === "active"}
                      badge={
                        selection.slots === "all" ? (
                          <SidebarMenuBadge>12</SidebarMenuBadge>
                        ) : undefined
                      }
                      icon={
                        variant === "avatar" ? <UserAvatar name="Ahmed Galal" /> : <InboxIcon />
                      }
                      state={state}
                      supportText={selection.slots === "all" ? "⌘I" : undefined}
                      trailingIcon={
                        selection.slots === "all" ? <MoreHorizIcon /> : undefined
                      }
                      variant={variant}
                    >
                      Inbox
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarProvider>
            </div>
          )
        },
      }}
      alternatives={sidebarAlternatives}
    />
  )
}

const sidebarAlternatives: DocAlternative[] = [
  {
    id: "collapsed",
    title: "Collapsed",
    code: workspaceNavigationCode(true),
    children: <WorkspaceNavigationSidebar collapsed />,
  },
  {
    id: "controlled",
    title: "Controlled",
    code: controlledCode,
    children: <ControlledExample />,
  },
  {
    id: "comfortable",
    title: "Comfortable size",
    code: comfortableCode,
    children: <ComfortableSidebar />,
  },
  {
    id: "workspace",
    title: "Workspace switcher",
    code: workspaceHeaderCode,
    children: <WorkspaceHeaderExample />,
  },
  {
    id: "brand-search",
    title: "With search",
    code: searchCode,
    children: <SearchExample />,
  },
  {
    id: "footer-user",
    title: "User footer",
    code: footerUserCode,
    children: <FooterUserExample />,
  },
  {
    id: "menu-slots",
    title: "Shortcuts",
    code: compactMenuCode(`<SidebarMenuItem>
  <SidebarMenuButton icon={<SearchIcon />} supportText="⌘K">
    Search
  </SidebarMenuButton>
</SidebarMenuItem>
<SidebarMenuItem>
  <SidebarMenuButton icon={<InboxIcon />} supportText="⌘I">
    Inbox
  </SidebarMenuButton>
</SidebarMenuItem>`),
    children: (
      <CompactMenu>
        <SidebarMenuItem>
          <SidebarMenuButton icon={<SearchIcon />} supportText="⌘K">
            Search
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton icon={<InboxIcon />} supportText="⌘I">
            Inbox
          </SidebarMenuButton>
        </SidebarMenuItem>
      </CompactMenu>
    ),
  },
  {
    id: "badges",
    title: "Badges",
    code: compactMenuCode(`<SidebarMenuItem>
  <SidebarMenuButton badge={<SidebarMenuBadge>12</SidebarMenuBadge>} icon={<InboxIcon />}>
    Inbox
  </SidebarMenuButton>
</SidebarMenuItem>
<SidebarMenuItem>
  <SidebarMenuButton
    badge={<Badge color="purple" size="xs">New</Badge>}
    icon={<StarsTwoIcon />}
  >
    AI Assistant
  </SidebarMenuButton>
</SidebarMenuItem>
<SidebarMenuItem>
  <SidebarMenuButton
    badge={<Badge color="sky" size="xs">Beta</Badge>}
    icon={<ExperimentIcon />}
  >
    Playground
  </SidebarMenuButton>
</SidebarMenuItem>`),
    children: (
      <CompactMenu>
        <SidebarMenuItem>
          <SidebarMenuButton badge={<SidebarMenuBadge>12</SidebarMenuBadge>} icon={<InboxIcon />}>
            Inbox
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton
            badge={<Badge color="purple" size="xs">New</Badge>}
            icon={<StarsTwoIcon />}
          >
            AI Assistant
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton
            badge={<Badge color="sky" size="xs">Beta</Badge>}
            icon={<ExperimentIcon />}
          >
            Playground
          </SidebarMenuButton>
        </SidebarMenuItem>
      </CompactMenu>
    ),
  },
  {
    id: "trailing-icon",
    title: "Trailing icon",
    code: compactMenuCode(`<SidebarMenuItem>
  <SidebarMenuButton icon={<BugReportIcon />} trailingIcon={<MoreHorizIcon />}>
    Bug reports
  </SidebarMenuButton>
</SidebarMenuItem>
<SidebarMenuItem>
  <SidebarMenuButton icon={<FolderIcon />} trailingIcon={<AddIcon />}>
    Files
  </SidebarMenuButton>
</SidebarMenuItem>`),
    children: (
      <CompactMenu>
        <SidebarMenuItem>
          <SidebarMenuButton icon={<BugReportIcon />} trailingIcon={<MoreHorizIcon />}>
            Bug reports
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton icon={<FolderIcon />} trailingIcon={<AddIcon />}>
            Files
          </SidebarMenuButton>
        </SidebarMenuItem>
      </CompactMenu>
    ),
  },
  {
    id: "avatar-rows",
    title: "Avatar rows",
    code: compactMenuCode(`<SidebarMenuItem>
  <SidebarMenuButton
    active
    icon={
${indent(userAvatarCode("Ahmed Galal"), 6)}
    }
    variant="avatar"
  >
    Ahmed Galal
  </SidebarMenuButton>
</SidebarMenuItem>
<SidebarMenuItem>
  <SidebarMenuButton
    icon={
${indent(workspaceAvatarCode("M"), 6)}
    }
    variant="avatar"
  >
    Marketing
  </SidebarMenuButton>
</SidebarMenuItem>
<SidebarMenuItem>
  <SidebarMenuButton
    icon={
${indent(workspaceAvatarCode("D"), 6)}
    }
    variant="avatar"
  >
    Design
  </SidebarMenuButton>
</SidebarMenuItem>`),
    children: (
      <CompactMenu>
        <SidebarMenuItem>
          <SidebarMenuButton active icon={<UserAvatar name="Ahmed Galal" />} variant="avatar">
            Ahmed Galal
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton icon={<WorkspaceAvatar initials="M" />} variant="avatar">
            Marketing
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton icon={<WorkspaceAvatar initials="D" />} variant="avatar">
            Design
          </SidebarMenuButton>
        </SidebarMenuItem>
      </CompactMenu>
    ),
  },
  {
    id: "nested",
    title: "Submenu",
    code: nestedCode(false),
    children: <NestedExample showLine={false} />,
  },
  {
    id: "nested-line",
    title: "Submenu with guide line",
    code: nestedCode(true),
    children: <NestedExample showLine />,
  },
  {
    id: "groups",
    title: "Group actions",
    code: groupLabelCode("actions"),
    children: <GroupLabelExample mode="actions" />,
  },
  {
    id: "expandable-group",
    title: "Expandable group",
    code: groupLabelCode("expandable"),
    children: <GroupLabelExample mode="expandable" />,
  },
  {
    id: "tree",
    title: "Tree navigation",
    code: treeCode,
    children: <TreeExample />,
  },
  {
    id: "end-placement",
    title: "End placement",
    code: endPlacementCode,
    children: <EndPlacementExample />,
  },
  {
    id: "rtl-start",
    title: "Right to left",
    code: rtlCode,
    children: <RtlStartSidebar />,
  },
  {
    id: "states",
    title: "All menu variants and interaction states",
    description:
      "A deterministic QA matrix for default, avatar, Level 2, and Level 2 line rows across default, hover, active, and focus. Product hover and focus remain native CSS interactions.",
    code: statesCode,
    children: <MenuVariantStateMatrix />,
  },
]
