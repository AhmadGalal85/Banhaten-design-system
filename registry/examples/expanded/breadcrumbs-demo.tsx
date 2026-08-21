import {
  BreadcrumbFolderIcon,
  BreadcrumbHomeIcon,
  Breadcrumbs,
  type BreadcrumbItem,
} from "@/components/ui/expanded/Breadcrumbs"

const breadcrumbItems: BreadcrumbItem[] = [
  { label: "Home", href: "#", icon: <BreadcrumbHomeIcon /> },
  { label: "Design system", href: "#", icon: <BreadcrumbFolderIcon /> },
  { label: "Components", href: "#" },
  { label: "Breadcrumbs", current: true },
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
  { label: "\u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629", href: "#", icon: <BreadcrumbHomeIcon /> },
  { label: "\u0627\u0644\u0646\u0638\u0627\u0645", href: "#", icon: <BreadcrumbFolderIcon /> },
  { label: "\u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062a", current: true },
]

export function BreadcrumbsDemo() {
  return (
    <div className="grid gap-[var(--bh-space-3xl-16)]">
      <Breadcrumbs aria-label="Default breadcrumb" items={breadcrumbItems} overflowLabel="More" />
      <Breadcrumbs
        aria-label="Raised breadcrumb"
        items={breadcrumbItems}
        overflowLabel="More"
        separator="chevron"
        style="raised"
      />
      <Breadcrumbs
        aria-label="Collapsed breadcrumb"
        items={longBreadcrumbItems}
        maxItems={4}
        overflowLabel="More"
        separator="chevron"
        style="raised"
      />
      <Breadcrumbs
        aria-label={"\u0627\u0644\u0645\u0633\u0627\u0631"}
        dir="rtl"
        items={rtlBreadcrumbItems}
        overflowLabel={"\u0627\u0644\u0645\u0632\u064a\u062f"}
        separator="chevron"
        style="raised"
      />
    </div>
  )
}
