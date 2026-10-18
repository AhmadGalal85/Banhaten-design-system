import type { FormEvent } from "react"
import { BellIcon } from "lucide-react"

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
          items={[{ label: "Recruiting", href: "#overview" }, { label: "Overview" }]}
          size="sm"
        />
      </AppHeaderStart>
      <AppHeaderEnd>
        <AppHeaderSearch onSubmit={(event) => event.preventDefault()}>
          <Input
            aria-label="Search workspace"
            hasHelperText={false}
            hasLabel={false}
            placeholder="Search workspace"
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

const textActionCode = `<AppHeader>
  <AppHeaderStart>
    <Breadcrumbs
      aria-label="Breadcrumb"
      items={[{ label: "People & Culture", href: "#people" }, { label: "Overview" }]}
      size="sm"
    />
  </AppHeaderStart>
  <AppHeaderEnd>
    <AppHeaderAction>Workspace help</AppHeaderAction>
  </AppHeaderEnd>
</AppHeader>`

const actionsCode = `<AppHeaderEnd>
  <AppHeaderAction aria-label="Notifications" icon={<BellIcon />} />
  <AppHeaderAction>Workspace help</AppHeaderAction>
  <AppHeaderAction aria-label="EN, switch language to Arabic" size="sm">
    EN
  </AppHeaderAction>
  <AppHeaderAction aria-label="ع، تغيير اللغة إلى الإنجليزية" size="sm">
    ع
  </AppHeaderAction>
</AppHeaderEnd>`

const shellCode = `<SidebarProvider className="flex" size="comfortable">
  <Sidebar>
    <SidebarHeader>
      <SidebarHeaderBrand
        brand="ATS360"
        collapseAction={false}
        logo={false}
        searchAction={false}
        subtitle="Recruiting"
      />
    </SidebarHeader>
    <SidebarBody>…</SidebarBody>
  </Sidebar>
  <SidebarInset>
    <AppHeader>…</AppHeader>
    <main>…</main>
  </SidebarInset>
</SidebarProvider>`

const rtlCode = `<div dir="rtl">
  <AppHeader>
    <AppHeaderStart>
      <Breadcrumbs
        aria-label="المسار"
        items={[{ label: "التوظيف", href: "#overview" }, { label: "نظرة عامة" }]}
        size="sm"
      />
    </AppHeaderStart>
    <AppHeaderEnd>
      <AppHeaderSearch onSubmit={(event) => event.preventDefault()}>
        <Input
          aria-label="البحث في مساحة العمل"
          hasHelperText={false}
          hasLabel={false}
          placeholder="البحث في مساحة العمل"
          type="search"
        />
      </AppHeaderSearch>
      <AppHeaderAction aria-label="الإشعارات" icon={<BellIcon />} />
      <AppHeaderAction aria-label="ع، تغيير اللغة إلى الإنجليزية" size="sm">
        ع
      </AppHeaderAction>
    </AppHeaderEnd>
  </AppHeader>
</div>`

function preventSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault()
}

function WorkspaceBar({ layout = "tools" }: { layout?: "tools" | "text" }) {
  if (layout === "text") {
    return (
      <AppHeader>
        <AppHeaderStart>
          <Breadcrumbs
            aria-label="Breadcrumb"
            items={[{ label: "People & Culture", href: "#" }, { label: "Overview" }]}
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
          items={[{ label: "Recruiting", href: "#" }, { label: "Overview" }]}
          size="sm"
        />
      </AppHeaderStart>
      <AppHeaderEnd>
        <AppHeaderSearch onSubmit={preventSubmit}>
          <Input
            aria-label="Search workspace"
            hasHelperText={false}
            hasLabel={false}
            placeholder="Search workspace"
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
        description:
          "The location trail fills the start; search, a notification icon, and a language code sit on the end edge, 24px apart.",
      }}
      componentId="app-header"
      description="The workspace bar above page content in a sidebar shell: the reader's location at the start and workspace tools at the end, with flush actions that keep a 40px target."
      title="App Header"
    />
  )
}

const alternatives: DocAlternative[] = [
  {
    id: "text-action",
    title: "Text action",
    description:
      "A single text action ends exactly on the content edge, because flush actions add no visible padding at rest.",
    code: textActionCode,
    children: <WorkspaceBar layout="text" />,
  },
  {
    id: "actions",
    title: "Action sizes",
    description:
      "Icon actions take 24px, md labels use body-md, and sm labels reserve 32px at the end edge so EN and ع swap without moving earlier controls. Hover shows the 40px target.",
    code: actionsCode,
    children: (
      <AppHeader>
        <AppHeaderStart />
        <AppHeaderEnd>
          <AppHeaderAction aria-label="Notifications" icon={<BellIcon />} />
          <AppHeaderAction>Workspace help</AppHeaderAction>
          <AppHeaderAction aria-label="EN, switch language to Arabic" size="sm">
            EN
          </AppHeaderAction>
          <AppHeaderAction aria-label="ع، تغيير اللغة إلى الإنجليزية" size="sm">
            ع
          </AppHeaderAction>
        </AppHeaderEnd>
      </AppHeader>
    ),
  },
  {
    id: "shell",
    title: "In a sidebar shell",
    description:
      "Place App Header first in SidebarInset. Its 72px height and bottom border line up with the comfortable Sidebar brand block.",
    code: shellCode,
    children: (
      <div className="h-[var(--bh-space-19xl-384)] overflow-hidden rounded-[var(--bh-radius-lg-8)] border border-[var(--bh-border-subtle)]">
        <SidebarProvider className="flex h-full min-h-0" size="comfortable">
          <Sidebar>
            <SidebarHeader>
              <SidebarHeaderBrand
                brand="ATS360"
                collapseAction={false}
                logo={false}
                searchAction={false}
                subtitle="Recruiting"
              />
            </SidebarHeader>
            <SidebarBody>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton active>Overview</SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton>Requisitions</SidebarMenuButton>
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
    title: "RTL",
    description:
      "The trail, the end group, and the reserved width of the language code mirror from the inherited direction.",
    code: rtlCode,
    children: (
      <div dir="rtl">
        <AppHeader>
          <AppHeaderStart>
            <Breadcrumbs
              aria-label="المسار"
              items={[{ label: "التوظيف", href: "#" }, { label: "نظرة عامة" }]}
              size="sm"
            />
          </AppHeaderStart>
          <AppHeaderEnd>
            <AppHeaderSearch onSubmit={preventSubmit}>
              <Input
                aria-label="البحث في مساحة العمل"
                hasHelperText={false}
                hasLabel={false}
                placeholder="البحث في مساحة العمل"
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
