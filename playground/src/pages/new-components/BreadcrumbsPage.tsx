import {
  BreadcrumbFolderIcon,
  BreadcrumbHomeIcon,
  Breadcrumbs,
  type BreadcrumbItem,
  type BreadcrumbStyle,
} from "@/banban-components/Breadcrumbs"

import {
  ComponentDocPage,
  type DocAlternative,
} from "../shared/component-doc-page"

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
  {
    label: "Maximiliano Alessandro Fernández de la Vega y Santibáñez",
    current: true,
  },
]

/** Label-only trails keep the measured `ol` box free of nested icon boxes. */
const anatomyItems: BreadcrumbItem[] = [
  { label: "Home", href: "#" },
  { label: "Components", href: "#" },
  { label: "Badge", current: true },
]

const anatomyRtlItems: BreadcrumbItem[] = [
  { label: "الرئيسية", href: "#" },
  { label: "المكونات", href: "#" },
  { label: "الشارة", current: true },
]

const baseCode = `import {
  BreadcrumbFolderIcon,
  BreadcrumbHomeIcon,
  Breadcrumbs,
  type BreadcrumbItem,
} from "@/components/ui/expanded/Breadcrumbs"

const items: BreadcrumbItem[] = [
  { label: "Home", href: "#", icon: <BreadcrumbHomeIcon /> },
  { label: "Design system", href: "#", icon: <BreadcrumbFolderIcon /> },
  { label: "Components", href: "#" },
  { label: "Playground", current: true },
]

export function BreadcrumbsBase() {
  return <Breadcrumbs aria-label="Breadcrumb" items={items} overflowLabel="More" />
}`

const separatorsCode = `<div className="grid gap-4">
  <Breadcrumbs aria-label="Breadcrumb" items={items} overflowLabel="More" />
  <Breadcrumbs
    aria-label="Breadcrumb"
    items={items}
    overflowLabel="More"
    separator="chevron"
  />
</div>`

const stylesCode = `<div className="grid gap-4">
  <Breadcrumbs
    aria-label="Breadcrumb"
    items={items}
    overflowLabel="More"
    separator="chevron"
  />
  <Breadcrumbs
    aria-label="Breadcrumb"
    items={items}
    overflowLabel="More"
    separator="chevron"
    style="raised"
  />
</div>`

const sizeItems: BreadcrumbItem[] = [
  { label: "Recruiting", href: "#" },
  { label: "Requisitions", href: "#" },
  { label: "REQ-12525", current: true },
]

const sizesCode = `const items: BreadcrumbItem[] = [
  { label: "Recruiting", href: "#" },
  { label: "Requisitions", href: "#" },
  { label: "REQ-12525", current: true },
]

<div className="grid gap-4">
  <Breadcrumbs aria-label="Breadcrumb" items={items} overflowLabel="More" />
  <Breadcrumbs aria-label="Breadcrumb" items={items} overflowLabel="More" size="sm" />
</div>`

const iconOnlyCode = `<div className="grid gap-4">
  <Breadcrumbs
    aria-label="Breadcrumb"
    iconOnly
    items={items}
    overflowLabel="More"
    separator="chevron"
    style="raised"
  />
  <Breadcrumbs aria-label="Breadcrumb" iconOnly items={items} overflowLabel="More" />
</div>`

const overflowCode = `<div className="grid gap-4">
  <Breadcrumbs
    aria-label="Breadcrumb"
    items={longItems}
    maxItems={4}
    overflowLabel="More"
    separator="chevron"
    style="raised"
  />
  <Breadcrumbs
    aria-label="Breadcrumb"
    items={longItems}
    maxItems={3}
    overflowLabel="More"
    separator="chevron"
  />
</div>`

const rtlCode = `const rtlItems: BreadcrumbItem[] = [
  { label: "الرئيسية", href: "#", icon: <BreadcrumbHomeIcon /> },
  { label: "النظام", href: "#", icon: <BreadcrumbFolderIcon /> },
  {
    label: "Maximiliano Alessandro Fernández de la Vega y Santibáñez",
    current: true,
  },
]

<div className="grid gap-4">
  <Breadcrumbs
    aria-label="المسار"
    dir="rtl"
    items={rtlItems}
    overflowLabel="المزيد"
    separator="chevron"
    style="raised"
  />
  <Breadcrumbs
    aria-label="المسار"
    dir="rtl"
    items={rtlItems}
    overflowLabel="المزيد"
  />
</div>`

export default function BreadcrumbsPage() {
  return (
    <ComponentDocPage
      componentId="breadcrumbs"
      title="Breadcrumbs"
      description="Hierarchical trail navigation: slash and chevron separators, default and raised surfaces, icon-only labels, overflow collapsing, and mirrored RTL layout."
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
    description:
      "A slash separator is the default; the chevron separator reads as forward motion and flips with direction.",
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
    description:
      "The default style sits directly on the page; the raised style adds the card surface, border, radius, and padding.",
    code: stylesCode,
    children: (
      <div className="grid gap-4">
        <Breadcrumbs
          aria-label="Breadcrumb"
          items={breadcrumbItems}
          overflowLabel="More"
          separator="chevron"
        />
        <Breadcrumbs
          aria-label="Breadcrumb"
          items={breadcrumbItems}
          overflowLabel="More"
          separator="chevron"
          style="raised"
        />
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    description:
      "`md` is the 15/24 default. `sm` sets a 14/20 trail with a 12px separator for dense bars such as App Header.",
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
    description:
      "`iconOnly` hides the labels visually while keeping them in the accessibility tree for screen readers.",
    code: iconOnlyCode,
    children: (
      <div className="grid gap-4">
        <Breadcrumbs
          aria-label="Breadcrumb"
          iconOnly
          items={breadcrumbItems}
          overflowLabel="More"
          separator="chevron"
          style="raised"
        />
        <Breadcrumbs
          aria-label="Breadcrumb"
          iconOnly
          items={breadcrumbItems}
          overflowLabel="More"
        />
      </div>
    ),
  },
  {
    id: "avatar",
    title: "Avatar item",
    description:
      "`avatar` on an item puts a round 20px avatar before the label, as in the Figma Avatar breadcrumb item.",
    code: `<Breadcrumbs
  aria-label="Breadcrumb"
  items={[
    { label: "People", href: "#" },
    { label: "Sara Ahmed", href: "#", avatar: <img alt="" src={saraAvatar} /> },
    { label: "Profile", current: true },
  ]}
/>`,
    children: (
      <Breadcrumbs
        aria-label="Breadcrumb"
        items={[
          { label: "People", href: "#" },
          {
            label: "Sara Ahmed",
            href: "#",
            avatar: (
              <svg aria-hidden="true" viewBox="0 0 20 20">
                <rect fill="var(--bh-bg-brand-subtle)" height="20" width="20" />
                <text dominantBaseline="central" fill="var(--bh-content-brand-default)" fontSize="9" fontWeight="600" textAnchor="middle" x="10" y="10">SA</text>
              </svg>
            ),
          },
          { label: "Profile", current: true },
        ]}
      />
    ),
  },
  {
    id: "overflow",
    title: "Overflow",
    description:
      "`maxItems` collapses the middle of a long trail into a 24x20 \"...\" chip while the first and last crumbs stay visible. `overflowLabel` names the collapsed crumbs for screen readers.",
    code: overflowCode,
    children: (
      <div className="grid gap-4">
        <Breadcrumbs
          aria-label="Breadcrumb"
          items={longBreadcrumbItems}
          maxItems={4}
          overflowLabel="More"
          separator="chevron"
          style="raised"
        />
        <Breadcrumbs
          aria-label="Breadcrumb"
          items={longBreadcrumbItems}
          maxItems={3}
          overflowLabel="More"
          separator="chevron"
        />
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "The trail mirrors from `dir`, while each Arabic or Latin label resolves its own content direction and truncates at its actual end.",
    code: rtlCode,
    children: (
      <div className="grid gap-4">
        <Breadcrumbs
          aria-label="المسار"
          dir="rtl"
          items={rtlBreadcrumbItems}
          overflowLabel="المزيد"
          separator="chevron"
          style="raised"
        />
        <Breadcrumbs
          aria-label="المسار"
          dir="rtl"
          items={rtlBreadcrumbItems}
          overflowLabel="المزيد"
        />
      </div>
    ),
  },
]
