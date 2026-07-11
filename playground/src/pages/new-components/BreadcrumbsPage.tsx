import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  BreadcrumbFolderIcon,
  BreadcrumbHomeIcon,
  Breadcrumbs,
  type BreadcrumbItem,
  type BreadcrumbSeparator,
  type BreadcrumbStyle,
} from "@/banban-components/Breadcrumbs"
import {
  PropertySection,
  SectionHeader,
} from "../../playground/shared"
import { DemoCard } from "./shared"

const breadcrumbItems: BreadcrumbItem[] = [
  { label: "Home", href: "#", icon: <BreadcrumbHomeIcon /> },
  { label: "Design system", href: "#", icon: <BreadcrumbFolderIcon /> },
  { label: "Components", href: "#" },
  { label: "Playground", current: true },
]

const longBreadcrumbItems: BreadcrumbItem[] = [
  { label: "Home", href: "#", icon: <BreadcrumbHomeIcon /> },
  { label: "Workspace", href: "#", icon: <BreadcrumbFolderIcon /> },
  { label: "Design System", href: "#" },
  { label: "Components", href: "#" },
  { label: "Navigation", href: "#" },
  { label: "Breadcrumbs", current: true },
]

const rtlBreadcrumbItems: BreadcrumbItem[] = [
  { label: "الرئيسية", href: "#", icon: <BreadcrumbHomeIcon /> },
  { label: "النظام", href: "#", icon: <BreadcrumbFolderIcon /> },
  { label: "المكونات", current: true },
]

const separators: BreadcrumbSeparator[] = ["slash", "chevron"]
const styles: BreadcrumbStyle[] = ["default", "raised"]

export default function BreadcrumbsPage() {
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-8">
      
      <section>
        <SectionHeader
          title="Breadcrumbs Matrix"
          description="Default, raised, overflow, icon-only, separator, and RTL breadcrumb variants."
        />
        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          <DemoCard title="Default">
            <div className="grid gap-4">
              <Breadcrumbs aria-label="Breadcrumb" items={breadcrumbItems} overflowLabel="More" />
              <Breadcrumbs aria-label="Breadcrumb" items={breadcrumbItems} overflowLabel="More" separator="chevron" />
            </div>
          </DemoCard>
          <DemoCard title="Raised">
            <div className="grid gap-4">
              <Breadcrumbs aria-label="Breadcrumb" items={breadcrumbItems} overflowLabel="More" separator="chevron" style="raised" />
              <Breadcrumbs aria-label="Breadcrumb" iconOnly items={breadcrumbItems} overflowLabel="More" separator="chevron" style="raised" />
            </div>
          </DemoCard>
          <DemoCard title="Overflow">
            <Breadcrumbs aria-label="Breadcrumb" maxItems={4} items={longBreadcrumbItems} overflowLabel="More" separator="chevron" style="raised" />
          </DemoCard>
          <DemoCard title="RTL">
            <Breadcrumbs aria-label={"\u0627\u0644\u0645\u0633\u0627\u0631"} dir="rtl" items={rtlBreadcrumbItems} overflowLabel={"\u0627\u0644\u0645\u0632\u064a\u062f"} separator="chevron" style="raised" />
          </DemoCard>
        </div>
      </section>
    </div>
  )
}
