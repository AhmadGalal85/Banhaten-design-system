import {
  BreadcrumbFolderIcon,
  BreadcrumbHomeIcon,
  Breadcrumbs,
  type BreadcrumbItem,
} from "@/components/ui/expanded/Breadcrumbs"

const breadcrumbItems: BreadcrumbItem[] = [
  { label: "Home", href: "#", icon: <BreadcrumbHomeIcon /> },
  { label: "Projects", href: "#", icon: <BreadcrumbFolderIcon /> },
  { label: "Atrib Clinics app", href: "#" },
  { label: "Booking flow", current: true },
]

const longBreadcrumbItems: BreadcrumbItem[] = [
  { label: "Home", href: "#", icon: <BreadcrumbHomeIcon /> },
  { label: "Atrib Labs", href: "#", icon: <BreadcrumbFolderIcon /> },
  { label: "Finance", href: "#" },
  { label: "Payroll", href: "#" },
  { label: "Banha office", href: "#" },
  { label: "November payroll", current: true },
]

const rtlBreadcrumbItems: BreadcrumbItem[] = [
  { label: "الرئيسية", href: "#", icon: <BreadcrumbHomeIcon /> },
  { label: "المشاريع", href: "#", icon: <BreadcrumbFolderIcon /> },
  { label: "عيادات أتريب", current: true },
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
        aria-label={"المسار"}
        dir="rtl"
        items={rtlBreadcrumbItems}
        overflowLabel={"المزيد"}
        separator="chevron"
        style="raised"
      />
    </div>
  )
}
