import { BellIcon, CircleHelpIcon } from "lucide-react"

import { Breadcrumbs } from "@/banban-components/Breadcrumbs"
import {
  AppHeader,
  AppHeaderAction,
  AppHeaderEnd,
  AppHeaderSearch,
  AppHeaderStart,
} from "@/components/ui/app-header"
import { Input } from "@/components/ui/input"
import {
  Sidebar,
  SidebarBody,
  SidebarHeader,
  SidebarHeaderBrand,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar"
import {
  ComponentDocPage,
  type DocAlternative,
} from "./shared/component-doc-page"

const baseCode = `import { BellIcon } from "lucide-react"

import {
  AppHeader,
  AppHeaderAction,
  AppHeaderEnd,
  AppHeaderSearch,
  AppHeaderStart,
} from "@/components/ui/app-header"
import { Breadcrumbs } from "@/components/ui/expanded/Breadcrumbs"
import { Input } from "@/components/ui/input"

export function WorkspaceBar() {
  return (
    <AppHeader>
      <AppHeaderStart>
        <Breadcrumbs
          aria-label="Breadcrumb"
          items={[{ label: "Payroll", href: "#" }, { label: "Overview" }]}
          size="sm"
        />
      </AppHeaderStart>
      <AppHeaderEnd>
        <AppHeaderSearch onSubmit={(event) => event.preventDefault()}>
          <Input
            aria-label="Search"
            hasHelperText={false}
            hasLabel={false}
            placeholder="Search"
            type="search"
          />
        </AppHeaderSearch>
        <AppHeaderAction aria-label="Notifications" icon={<BellIcon />} />
        <AppHeaderAction aria-label="EN, switch language to Arabic" size="sm">
          EN
        </AppHeaderAction>
      </AppHeaderEnd>
    </AppHeader>
  )
}`

function WorkspaceBar({ layout = "tools" }: { layout?: "tools" | "text" }) {
  if (layout === "text") {
    return (
      <AppHeader>
        <AppHeaderStart>
          <Breadcrumbs
            aria-label="Breadcrumb"
            items={[{ label: "People & HR", href: "#" }, { label: "Holidays 2027" }]}
            size="sm"
          />
        </AppHeaderStart>
        <AppHeaderEnd>
          <AppHeaderAction>Workspace help</AppHeaderAction>
        </AppHeaderEnd>
      </AppHeader>
    )
  }

  return (
    <AppHeader>
      <AppHeaderStart>
        <Breadcrumbs
          aria-label="Breadcrumb"
          items={[{ label: "Payroll", href: "#" }, { label: "Overview" }]}
          size="sm"
        />
      </AppHeaderStart>
      <AppHeaderEnd>
        <AppHeaderSearch onSubmit={(event) => event.preventDefault()}>
          <Input
            aria-label="Search"
            hasHelperText={false}
            hasLabel={false}
            placeholder="Search"
            type="search"
          />
        </AppHeaderSearch>
        <AppHeaderAction aria-label="Notifications" icon={<BellIcon />} />
        <AppHeaderAction aria-label="EN, switch language to Arabic" size="sm">
          EN
        </AppHeaderAction>
      </AppHeaderEnd>
    </AppHeader>
  )
}

export function AppHeaderPage() {
  return (
    <ComponentDocPage
      alternatives={alternatives}
      anatomy={{
        options: [
          {
            id: "layout",
            label: "Layout",
            values: [
              { id: "tools", label: "Search and actions" },
              { id: "text", label: "Text action" },
            ],
          },
        ],
        render: (selection) => (
          <WorkspaceBar layout={selection.layout as "tools" | "text"} />
        ),
      }}
      base={{
        children: <WorkspaceBar />,
        code: baseCode,
      }}
      componentId="app-header"
      description="The bar across the top of an app, with the brand, search and account actions."
      title="App Header"
    />
  )
}

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const alternatives: DocAlternative[] = [
  {
    id: "text-action",
    title: "Text action",
    code: `<AppHeader>
  <AppHeaderStart>
    <Breadcrumbs
      aria-label="Breadcrumb"
      items={[{ label: "People & HR", href: "#" }, { label: "Holidays 2027" }]}
      size="sm"
    />
  </AppHeaderStart>
  <AppHeaderEnd>
    <AppHeaderAction>Workspace help</AppHeaderAction>
  </AppHeaderEnd>
</AppHeader>`,
    children: <WorkspaceBar layout="text" />,
  },
  {
    id: "icon-action",
    title: "Icon action",
    code: `import { BellIcon } from "lucide-react"

<AppHeader>
  <AppHeaderStart>
    <Breadcrumbs
      aria-label="Breadcrumb"
      items={[{ label: "Orders", href: "#" }, { label: "Today" }]}
      size="sm"
    />
  </AppHeaderStart>
  <AppHeaderEnd>
    <AppHeaderAction aria-label="Notifications" icon={<BellIcon />} />
  </AppHeaderEnd>
</AppHeader>`,
    children: (
      <AppHeader>
        <AppHeaderStart>
          <Breadcrumbs
            aria-label="Breadcrumb"
            items={[{ label: "Orders", href: "#" }, { label: "Today" }]}
            size="sm"
          />
        </AppHeaderStart>
        <AppHeaderEnd>
          <AppHeaderAction aria-label="Notifications" icon={<BellIcon />} />
        </AppHeaderEnd>
      </AppHeader>
    ),
  },
  {
    id: "icon-and-label",
    title: "Icon and label",
    code: `import { CircleHelpIcon } from "lucide-react"

<AppHeader>
  <AppHeaderStart>
    <Breadcrumbs
      aria-label="Breadcrumb"
      items={[{ label: "Settings", href: "#" }, { label: "Billing" }]}
      size="sm"
    />
  </AppHeaderStart>
  <AppHeaderEnd>
    <AppHeaderAction icon={<CircleHelpIcon />}>Help</AppHeaderAction>
  </AppHeaderEnd>
</AppHeader>`,
    children: (
      <AppHeader>
        <AppHeaderStart>
          <Breadcrumbs
            aria-label="Breadcrumb"
            items={[{ label: "Settings", href: "#" }, { label: "Billing" }]}
            size="sm"
          />
        </AppHeaderStart>
        <AppHeaderEnd>
          <AppHeaderAction icon={<CircleHelpIcon />}>Help</AppHeaderAction>
        </AppHeaderEnd>
      </AppHeader>
    ),
  },
  {
    id: "actions",
    title: "Action sizes",
    code: `<AppHeader>
  <AppHeaderStart />
  <AppHeaderEnd>
    <AppHeaderAction>Workspace help</AppHeaderAction>
    <AppHeaderAction aria-label="EN, switch language to Arabic" size="sm">
      EN
    </AppHeaderAction>
  </AppHeaderEnd>
</AppHeader>`,
    children: (
      <AppHeader>
        <AppHeaderStart />
        <AppHeaderEnd>
          <AppHeaderAction>Workspace help</AppHeaderAction>
          <AppHeaderAction aria-label="EN, switch language to Arabic" size="sm">
            EN
          </AppHeaderAction>
        </AppHeaderEnd>
      </AppHeader>
    ),
  },
  {
    id: "disabled-action",
    title: "Disabled action",
    code: `import { BellIcon } from "lucide-react"

<AppHeader>
  <AppHeaderStart />
  <AppHeaderEnd>
    <AppHeaderAction aria-label="Notifications" disabled icon={<BellIcon />} />
    <AppHeaderAction disabled>Workspace help</AppHeaderAction>
  </AppHeaderEnd>
</AppHeader>`,
    children: (
      <AppHeader>
        <AppHeaderStart />
        <AppHeaderEnd>
          <AppHeaderAction aria-label="Notifications" disabled icon={<BellIcon />} />
          <AppHeaderAction disabled>Workspace help</AppHeaderAction>
        </AppHeaderEnd>
      </AppHeader>
    ),
  },
  {
    id: "search",
    title: "With search",
    code: `<AppHeader>
  <AppHeaderStart>
    <Breadcrumbs
      aria-label="Breadcrumb"
      items={[{ label: "People & HR", href: "#" }, { label: "Team" }]}
      size="sm"
    />
  </AppHeaderStart>
  <AppHeaderEnd>
    <AppHeaderSearch onSubmit={(event) => event.preventDefault()}>
      <Input
        aria-label="Search people"
        hasHelperText={false}
        hasLabel={false}
        placeholder="Search people"
        type="search"
      />
    </AppHeaderSearch>
  </AppHeaderEnd>
</AppHeader>`,
    children: (
      <AppHeader>
        <AppHeaderStart>
          <Breadcrumbs
            aria-label="Breadcrumb"
            items={[{ label: "People & HR", href: "#" }, { label: "Team" }]}
            size="sm"
          />
        </AppHeaderStart>
        <AppHeaderEnd>
          <AppHeaderSearch onSubmit={(event) => event.preventDefault()}>
            <Input
              aria-label="Search people"
              hasHelperText={false}
              hasLabel={false}
              placeholder="Search people"
              type="search"
            />
          </AppHeaderSearch>
        </AppHeaderEnd>
      </AppHeader>
    ),
  },
  {
    id: "shell",
    title: "In a sidebar shell",
    code: `import { BellIcon } from "lucide-react"

<div className="h-[var(--bh-space-19xl-384)] overflow-hidden">
  <SidebarProvider className="flex h-full min-h-0" size="comfortable">
    <Sidebar>
      <SidebarHeader>
        <SidebarHeaderBrand
          brand="Atrib Labs"
          collapseAction={false}
          logo={false}
          searchAction={false}
          subtitle="Payroll"
        />
      </SidebarHeader>
      <SidebarBody>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton active>Overview</SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton>Payslips</SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarBody>
    </Sidebar>
    <SidebarInset className="bg-[var(--bh-bg-subtle)]">
      <AppHeader>
        <AppHeaderStart>
          <Breadcrumbs
            aria-label="Breadcrumb"
            items={[{ label: "Payroll", href: "#" }, { label: "Overview" }]}
            size="sm"
          />
        </AppHeaderStart>
        <AppHeaderEnd>
          <AppHeaderSearch onSubmit={(event) => event.preventDefault()}>
            <Input
              aria-label="Search"
              hasHelperText={false}
              hasLabel={false}
              placeholder="Search"
              type="search"
            />
          </AppHeaderSearch>
          <AppHeaderAction aria-label="Notifications" icon={<BellIcon />} />
          <AppHeaderAction aria-label="EN, switch language to Arabic" size="sm">
            EN
          </AppHeaderAction>
        </AppHeaderEnd>
      </AppHeader>
    </SidebarInset>
  </SidebarProvider>
</div>`,
    children: (
      <div className="h-[var(--bh-space-19xl-384)] overflow-hidden">
        <SidebarProvider className="flex h-full min-h-0" size="comfortable">
          <Sidebar>
            <SidebarHeader>
              <SidebarHeaderBrand
                brand="Atrib Labs"
                collapseAction={false}
                logo={false}
                searchAction={false}
                subtitle="Payroll"
              />
            </SidebarHeader>
            <SidebarBody>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton active>Overview</SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton>Payslips</SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarBody>
          </Sidebar>
          <SidebarInset className="bg-[var(--bh-bg-subtle)]">
            <WorkspaceBar />
          </SidebarInset>
        </SidebarProvider>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `import { BellIcon } from "lucide-react"

<div dir="rtl">
  <AppHeader>
    <AppHeaderStart>
      <Breadcrumbs
        aria-label="المسار"
        items={[{ label: "الرواتب", href: "#" }, { label: "نظرة عامة" }]}
        size="sm"
      />
    </AppHeaderStart>
    <AppHeaderEnd>
      <AppHeaderSearch onSubmit={(event) => event.preventDefault()}>
        <Input
          aria-label="بحث"
          hasHelperText={false}
          hasLabel={false}
          placeholder="بحث"
          type="search"
        />
      </AppHeaderSearch>
      <AppHeaderAction aria-label="الإشعارات" icon={<BellIcon />} />
      <AppHeaderAction aria-label="ع، تغيير اللغة إلى الإنجليزية" size="sm">
        ع
      </AppHeaderAction>
    </AppHeaderEnd>
  </AppHeader>
</div>`,
    children: (
      <div dir="rtl">
        <AppHeader>
          <AppHeaderStart>
            <Breadcrumbs
              aria-label="المسار"
              items={[{ label: "الرواتب", href: "#" }, { label: "نظرة عامة" }]}
              size="sm"
            />
          </AppHeaderStart>
          <AppHeaderEnd>
            <AppHeaderSearch onSubmit={(event) => event.preventDefault()}>
              <Input
                aria-label="بحث"
                hasHelperText={false}
                hasLabel={false}
                placeholder="بحث"
                type="search"
              />
            </AppHeaderSearch>
            <AppHeaderAction aria-label="الإشعارات" icon={<BellIcon />} />
            <AppHeaderAction aria-label="ع، تغيير اللغة إلى الإنجليزية" size="sm">
              ع
            </AppHeaderAction>
          </AppHeaderEnd>
        </AppHeader>
      </div>
    ),
  },
]
