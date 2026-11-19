import {
  BreadcrumbFolderIcon,
  BreadcrumbHomeIcon,
  Breadcrumbs,
  type BreadcrumbItem,
  type BreadcrumbStyle,
} from "@/banban-components/Breadcrumbs"

import { castPortrait } from "../../lib/portraits"
import {
  ComponentDocPage,
  type DocAlternative,
} from "../shared/component-doc-page"

const breadcrumbItems: BreadcrumbItem[] = [
  { label: "Home", href: "#", icon: <BreadcrumbHomeIcon /> },
  { label: "Projects", href: "#", icon: <BreadcrumbFolderIcon /> },
  { label: "Clinic booking app", href: "#" },
  { label: "Booking flow", current: true },
]

const longBreadcrumbItems: BreadcrumbItem[] = [
  { label: "Home", href: "#", icon: <BreadcrumbHomeIcon /> },
  { label: "Atrib Labs", href: "#", icon: <BreadcrumbFolderIcon /> },
  { label: "Finance", href: "#" },
  { label: "Payroll", href: "#" },
  { label: "Main office", href: "#" },
  { label: "November payroll", current: true },
]

const rtlBreadcrumbItems: BreadcrumbItem[] = [
  { label: "الرئيسية", href: "#", icon: <BreadcrumbHomeIcon /> },
  { label: "الموظفون", href: "#", icon: <BreadcrumbFolderIcon /> },
  {
    label: "Wesam Tarek Abdelrahman Abdelaziz El-Sayed Abdelghany",
    current: true,
  },
]

/** Label-only trails keep the measured `ol` box free of nested icon boxes. */
const anatomyItems: BreadcrumbItem[] = [
  { label: "Home", href: "#" },
  { label: "Projects", href: "#" },
  { label: "Clinic booking app", current: true },
]

const anatomyRtlItems: BreadcrumbItem[] = [
  { label: "الرئيسية", href: "#" },
  { label: "المشاريع", href: "#" },
  { label: "تطبيق حجز العيادة", current: true },
]

const baseCode = `import {
  BreadcrumbFolderIcon,
  BreadcrumbHomeIcon,
  Breadcrumbs,
  type BreadcrumbItem,
} from "@/components/ui/expanded/Breadcrumbs"

const items: BreadcrumbItem[] = [
  { label: "Home", href: "#", icon: <BreadcrumbHomeIcon /> },
  { label: "Projects", href: "#", icon: <BreadcrumbFolderIcon /> },
  { label: "Clinic booking app", href: "#" },
  { label: "Booking flow", current: true },
]

export function BreadcrumbsBase() {
  return <Breadcrumbs aria-label="Breadcrumb" items={items} overflowLabel="More" />
}`

const itemsCode = `const items: BreadcrumbItem[] = [
  { label: "Home", href: "#", icon: <BreadcrumbHomeIcon /> },
  { label: "Projects", href: "#", icon: <BreadcrumbFolderIcon /> },
  { label: "Clinic booking app", href: "#" },
  { label: "Booking flow", current: true },
]

`

const separatorsCode = `${itemsCode}<div className="grid gap-4">
  <Breadcrumbs aria-label="Breadcrumb" items={items} overflowLabel="More" />
  <Breadcrumbs
    aria-label="Breadcrumb"
    items={items}
    overflowLabel="More"
    separator="chevron"
  />
</div>`

const stylesCode = `${itemsCode}<div className="grid gap-4">
  <Breadcrumbs aria-label="Breadcrumb" items={items} overflowLabel="More" />
  <Breadcrumbs
    aria-label="Breadcrumb"
    items={items}
    overflowLabel="More"
    style="raised"
  />
</div>`

const sizeItems: BreadcrumbItem[] = [
  { label: "Warehouse", href: "#" },
  { label: "Shipments", href: "#" },
  { label: "NS-2071", current: true },
]

const sizesCode = `const items: BreadcrumbItem[] = [
  { label: "Warehouse", href: "#" },
  { label: "Shipments", href: "#" },
  { label: "NS-2071", current: true },
]

<div className="grid gap-4">
  <Breadcrumbs aria-label="Breadcrumb" items={items} overflowLabel="More" />
  <Breadcrumbs aria-label="Breadcrumb" items={items} overflowLabel="More" size="sm" />
</div>`

const iconOnlyCode = `${itemsCode}<Breadcrumbs aria-label="Breadcrumb" iconOnly items={items} overflowLabel="More" />`

const avatarCode = `<Breadcrumbs
  aria-label="Breadcrumb"
  items={[
    { label: "People", href: "#" },
    {
      label: "Menna Hassan",
      href: "#",
      avatar: <img alt="" src="/avatars/avatar-02.jpg" />,
    },
    { label: "Profile", current: true },
  ]}
/>`

const overflowCode = `const longItems: BreadcrumbItem[] = [
  { label: "Home", href: "#", icon: <BreadcrumbHomeIcon /> },
  { label: "Atrib Labs", href: "#", icon: <BreadcrumbFolderIcon /> },
  { label: "Finance", href: "#" },
  { label: "Payroll", href: "#" },
  { label: "Main office", href: "#" },
  { label: "November payroll", current: true },
]

<div className="grid gap-4">
  <Breadcrumbs
    aria-label="Breadcrumb"
    items={longItems}
    maxItems={4}
    overflowLabel="More"
  />
  <Breadcrumbs
    aria-label="Breadcrumb"
    items={longItems}
    maxItems={3}
    overflowLabel="More"
  />
</div>`

const rtlCode = `const rtlItems: BreadcrumbItem[] = [
  { label: "الرئيسية", href: "#", icon: <BreadcrumbHomeIcon /> },
  { label: "الموظفون", href: "#", icon: <BreadcrumbFolderIcon /> },
  {
    label: "Wesam Tarek Abdelrahman Abdelaziz El-Sayed Abdelghany",
    current: true,
  },
]

<Breadcrumbs
  aria-label="المسار"
  dir="rtl"
  items={rtlItems}
  overflowLabel="المزيد"
  separator="chevron"
  style="raised"
/>`

export default function BreadcrumbsPage() {
  return (
    <ComponentDocPage
      componentId="breadcrumbs"
      title="Breadcrumbs"
      description="Shows where the current page sits and links back to the pages above it."
      base={{
        children: (
          <Breadcrumbs
            aria-label="Breadcrumb"
            items={breadcrumbItems}
            overflowLabel="More"
          />
        ),
        code: baseCode,
        description:
          "A default trail with slash separators and no surface. Every alternative below changes one axis of this component.",
      }}
      anatomy={{
        description:
          "The list box carries the surface, so the raised style is where padding, radius, and border become measurable. Values are read from the rendered list.",
        measureSelector: "ol",
        options: [
          {
            id: "style",
            label: "Style",
            values: [
              { id: "default", label: "default" },
              { id: "raised", label: "raised" },
            ],
          },
          {
            id: "direction",
            label: "Direction",
            values: [
              { id: "ltr", label: "ltr" },
              { id: "rtl", label: "rtl" },
            ],
          },
        ],
        render: (selection) => (
          <Breadcrumbs
            aria-label={selection.direction === "rtl" ? "المسار" : "Breadcrumb"}
            dir={selection.direction as "ltr" | "rtl"}
            items={
              selection.direction === "rtl" ? anatomyRtlItems : anatomyItems
            }
            style={selection.style as BreadcrumbStyle}
          />
        ),
      }}
      alternatives={breadcrumbsAlternatives}
    />
  )
}

const breadcrumbsAlternatives: DocAlternative[] = [
  {
    id: "separators",
    title: "Separators",
    code: separatorsCode,
    children: (
      <div className="grid gap-4">
        <Breadcrumbs
          aria-label="Breadcrumb"
          items={breadcrumbItems}
          overflowLabel="More"
        />
        <Breadcrumbs
          aria-label="Breadcrumb"
          items={breadcrumbItems}
          overflowLabel="More"
          separator="chevron"
        />
      </div>
    ),
  },
  {
    id: "styles",
    title: "Styles",
    code: stylesCode,
    children: (
      <div className="grid gap-4">
        <Breadcrumbs
          aria-label="Breadcrumb"
          items={breadcrumbItems}
          overflowLabel="More"
        />
        <Breadcrumbs
          aria-label="Breadcrumb"
          items={breadcrumbItems}
          overflowLabel="More"
          style="raised"
        />
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    code: sizesCode,
    children: (
      <div className="grid gap-4">
        <Breadcrumbs
          aria-label="Breadcrumb"
          items={sizeItems}
          overflowLabel="More"
        />
        <Breadcrumbs
          aria-label="Breadcrumb"
          items={sizeItems}
          overflowLabel="More"
          size="sm"
        />
      </div>
    ),
  },
  {
    id: "icon-only",
    title: "Icon only",
    code: iconOnlyCode,
    children: (
      <Breadcrumbs
        aria-label="Breadcrumb"
        iconOnly
        items={breadcrumbItems}
        overflowLabel="More"
      />
    ),
  },
  {
    id: "avatar",
    title: "With avatar",
    code: avatarCode,
    children: (
      <Breadcrumbs
        aria-label="Breadcrumb"
        items={[
          { label: "People", href: "#" },
          {
            label: "Menna Hassan",
            href: "#",
            avatar: <img alt="" src={castPortrait("Menna Hassan")} />,
          },
          { label: "Profile", current: true },
        ]}
      />
    ),
  },
  {
    id: "overflow",
    title: "Collapsed items",
    code: overflowCode,
    children: (
      <div className="grid gap-4">
        <Breadcrumbs
          aria-label="Breadcrumb"
          items={longBreadcrumbItems}
          maxItems={4}
          overflowLabel="More"
        />
        <Breadcrumbs
          aria-label="Breadcrumb"
          items={longBreadcrumbItems}
          maxItems={3}
          overflowLabel="More"
        />
      </div>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: rtlCode,
    children: (
      <Breadcrumbs
        aria-label="المسار"
        dir="rtl"
        items={rtlBreadcrumbItems}
        overflowLabel="المزيد"
        separator="chevron"
        style="raised"
      />
    ),
  },
]
