import { LayersIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  PageHeader,
  type PageHeaderProps,
} from "@/banban-components/PageHeader"

import {
  ComponentDocPage,
  type DocAlternative,
} from "../shared/component-doc-page"

const ltrBreadcrumbs: PageHeaderProps["breadcrumbs"] = [
  { label: "Atrib Labs" },
  { label: "People" },
  { label: "Team members", current: true },
]

const rtlBreadcrumbs: PageHeaderProps["breadcrumbs"] = [
  { label: "أتريب لابز" },
  { label: "الموظفون" },
  { label: "أعضاء الفريق", current: true },
]

const shipmentTabItems = [
  "All",
  "Booked 13",
  "Awaiting pickup 1",
  "Out for delivery 6",
  "Delivered",
  "Returned",
]

const rtlShipmentTabItems = [
  "الكل",
  "محجوزة 13",
  "في انتظار الاستلام 1",
  "خرجت للتوصيل 6",
  "تم التسليم",
  "مرتجعة",
]

const tabOverflowStyle = {
  maxWidth: "var(--bh-space-19xl-384)",
}

/**
 * Anatomy measures the header root, whose only full-width child is the section
 * wrapper. The leading icon lives inside that wrapper, so it is dropped here to
 * keep the wrapper from being reported as an icon box; the `icon` alternative
 * below documents it instead.
 */
function anatomyHeaderProps(layout: string, direction: string): PageHeaderProps {
  const rtl = direction === "rtl"

  const full: PageHeaderProps = {
    actions: rtl ? [{ label: "تصدير" }] : [{ label: "Export" }],
    breadcrumbLabel: rtl ? "مسار تنقل معاينة البنية" : "Page Header anatomy breadcrumb",
    breadcrumbs: rtl
      ? [{ label: "الموظفون", href: "#" }, { label: "أعضاء الفريق", current: true }]
      : [{ label: "People", href: "#" }, { label: "Team members", current: true }],
    description: rtl ? "24 شخصًا في الاستوديو." : "24 people in the studio.",
    dir: rtl ? "rtl" : "ltr",
    headingLevel: 4,
    icon: false,
    metaInfo: rtl ? "حُدّث 09:30" : "Updated 09:30",
    tabs: {
      ariaLabel: rtl ? "أقسام الصفحة" : "Page sections",
      items: rtl ? ["الكل", "التصميم"] : ["All", "Design"],
    },
    title: rtl ? "أعضاء الفريق" : "Team members",
  }

  if (layout === "compact") {
    return { ...full, tabs: false }
  }

  if (layout === "minimal") {
    return {
      ...full,
      actions: false,
      breadcrumbs: false,
      description: undefined,
      metaInfo: undefined,
      tabs: false,
    }
  }

  return full
}

const baseCode = `import { PageHeader } from "@/components/ui/expanded/PageHeader"

export function PageHeaderBase() {
  return (
    <PageHeader
      actions={[{ label: "Export" }, { label: "Invite people" }]}
      breadcrumbLabel="Page Header base breadcrumb"
      breadcrumbs={[
        { label: "Atrib Labs" },
        { label: "People" },
        { label: "Team members", current: true },
      ]}
      description="24 people at our studio on Farid Nada Street, Banha. Invite people or change their roles here."
      dir="ltr"
      metaInfo="Updated today at 09:30"
      tabs={{
        ariaLabel: "Page sections",
        items: ["All", "Design", "Engineering"],
      }}
      title="Team members"
    />
  )
}`

const tabOverflowCode = `const shipmentTabItems = [
  "All",
  "Booked 13",
  "Awaiting pickup 1",
  "Out for delivery 6",
  "Delivered",
  "Returned",
]

const rtlShipmentTabItems = [
  "الكل",
  "محجوزة 13",
  "في انتظار الاستلام 1",
  "خرجت للتوصيل 6",
  "تم التسليم",
  "مرتجعة",
]

const tabOverflowStyle = {
  maxWidth: "var(--bh-space-19xl-384)",
}

<div className="grid gap-6">
  <div className="w-full" style={tabOverflowStyle}>
    <PageHeader
      actions={false}
      breadcrumbs={false}
      icon={false}
      tabs={{ ariaLabel: "Shipment status", items: shipmentTabItems }}
      title="Full width"
    />
  </div>
  <div className="w-full" style={tabOverflowStyle}>
    <PageHeader
      actions={false}
      breadcrumbs={false}
      icon={false}
      tabs={{
        ariaLabel: "Shipment status content width",
        fullWidth: false,
        items: shipmentTabItems,
      }}
      title="Content width"
    />
  </div>
  <div className="w-full" style={tabOverflowStyle}>
    <PageHeader
      actions={false}
      breadcrumbs={false}
      dir="rtl"
      icon={false}
      tabs={{ ariaLabel: "حالات الشحنات", items: rtlShipmentTabItems }}
      title="عرض كامل"
    />
  </div>
</div>`

const compactCode = `<PageHeader
  actions={[{ label: "Export" }, { label: "Invite people" }]}
  breadcrumbLabel="Compact header breadcrumb"
  breadcrumbs={[
    { label: "Atrib Labs" },
    { label: "People" },
    { label: "Team members", current: true },
  ]}
  description="Invite people or change their roles here."
  dir="ltr"
  metaInfo="24 members"
  tabs={false}
  title="Team members"
/>`

const comfortableCode = `<PageHeader
  size="comfortable"
  title="Leave requests"
  description="Track leave requests, balances, and who approves each one."
  actions={<>
    <Button variant="outline">Balances</Button>
    <Button>New request</Button>
  </>}
/>

<PageHeader
  size="comfortable"
  headingLevel={2}
  title="Review leave request"
  description="LV-2611 · Malek Adel · Pending approval"
  actions={<Button variant="outline">All requests</Button>}
>
  <Badge color="amber" size="lg">Your approval</Badge>
</PageHeader>`

const actionsCode = `<PageHeader
  actions={[
    { label: "Export", href: "#page-header" },
    { label: "Share", ariaLabel: "Share this workspace" },
    { disabled: true, label: "Publish" },
  ]}
  breadcrumbs={false}
  description="Actions reuse the default-density secondary Button contract, render as links when given an href, and stay in the flow when disabled."
  dir="ltr"
  tabs={false}
  title="Actions"
/>`

const iconCode = `<div className="grid w-full gap-4">
  <PageHeader
    actions={false}
    breadcrumbs={false}
    dir="ltr"
    icon={<LayersIcon aria-hidden="true" strokeWidth="var(--bh-icon-stroke-190)" />}
    metaInfo="Custom icon"
    tabs={false}
    title="Shipments"
  />
  <PageHeader
    actions={false}
    breadcrumbs={false}
    dir="ltr"
    icon={false}
    metaInfo="No icon"
    tabs={false}
    title="Shipments"
  />
</div>`

const minimalCode = `<PageHeader
  actions={false}
  breadcrumbs={false}
  description="Every parcel through the Nile Shipping hub in Banha."
  dir="ltr"
  icon={false}
  tabs={false}
  title="Shipments"
/>`

const rtlCode = `<PageHeader
  actions={[{ label: "تصدير" }, { label: "دعوة أشخاص" }]}
  breadcrumbLabel="مسار التنقل"
  breadcrumbs={[
    { label: "أتريب لابز" },
    { label: "الموظفون" },
    { label: "أعضاء الفريق", current: true },
  ]}
  description="24 people at our studio on Farid Nada Street, Banha. Invite people or change their roles here."
  dir="rtl"
  metaInfo="حُدّث اليوم 09:30"
  tabs={{
    ariaLabel: "أقسام الصفحة",
    items: ["الكل", "التصميم", "الهندسة"],
  }}
  title="Team members"
/>`

export default function PageHeaderPage() {
  return (
    <ComponentDocPage
      componentId="page-header"
      title="Page Header"
      description="Page hierarchy in one block: breadcrumbs, title with icon and metadata, description copy, action groups, optional local tabs, and mirrored RTL layout."
      base={{
        children: (
          <PageHeader
            actions={[{ label: "Export" }, { label: "Invite people" }]}
            breadcrumbLabel="Page Header base breadcrumb"
            breadcrumbs={ltrBreadcrumbs}
            description="24 people at our studio on Farid Nada Street, Banha. Invite people or change their roles here."
            dir="ltr"
            headingLevel={4}
            metaInfo="Updated today at 09:30"
            tabs={{
              ariaLabel: "Page sections",
              items: ["All", "Design", "Engineering"],
            }}
            title="Team members"
          />
        ),
        code: baseCode,
        description:
          "The full header with every region present. Each alternative below removes or replaces exactly one of them.",
      }}
      anatomy={{
        description:
          "The header is a block-direction stack, so height and block padding are the measured axes. Width is pinned to a token so the reading stays stable.",
        measureSelector: ".ds-page-header",
        options: [
          {
            id: "layout",
            label: "Layout",
            values: [
              { id: "full", label: "full" },
              { id: "compact", label: "compact" },
              { id: "minimal", label: "minimal" },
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
          <div style={{ width: "var(--bh-space-19xl-384)" }}>
            <PageHeader
              {...anatomyHeaderProps(selection.layout, selection.direction)}
            />
          </div>
        ),
      }}
      alternatives={pageHeaderAlternatives}
    />
  )
}

const pageHeaderAlternatives: DocAlternative[] = [
  {
    id: "tab-overflow",
    title: "Long tab labels",
    description:
      "Equal-share tabs preserve their intrinsic label widths and scroll when needed. `tabs.fullWidth: false` switches to content-width triggers with the same non-overlap guarantee; RTL uses the same local overflow contract.",
    code: tabOverflowCode,
    children: (
      <div className="grid w-full gap-6">
        <div
          className="w-full"
          data-page-header-tab-overflow="full-ltr"
          style={tabOverflowStyle}
        >
          <PageHeader
            actions={false}
            breadcrumbs={false}
            dir="ltr"
            headingLevel={4}
            icon={false}
            tabs={{ ariaLabel: "Shipment status", items: shipmentTabItems }}
            title="Full width"
          />
        </div>
        <div
          className="w-full"
          data-page-header-tab-overflow="hug-ltr"
          style={tabOverflowStyle}
        >
          <PageHeader
            actions={false}
            breadcrumbs={false}
            dir="ltr"
            headingLevel={4}
            icon={false}
            tabs={{
              ariaLabel: "Shipment status content width",
              fullWidth: false,
              items: shipmentTabItems,
            }}
            title="Content width"
          />
        </div>
        <div
          className="w-full"
          data-page-header-tab-overflow="full-rtl"
          style={tabOverflowStyle}
        >
          <PageHeader
            actions={false}
            breadcrumbs={false}
            dir="rtl"
            headingLevel={4}
            icon={false}
            tabs={{ ariaLabel: "حالات الشحنات", items: rtlShipmentTabItems }}
            title="عرض كامل"
          />
        </div>
      </div>
    ),
  },
  {
    id: "compact",
    title: "Compact without tabs",
    description:
      "`tabs={false}` drops the local navigation row, leaving the header at its shortest full-content height.",
    code: compactCode,
    children: (
      <PageHeader
        actions={[{ label: "Export" }, { label: "Invite people" }]}
        breadcrumbLabel="Compact header breadcrumb"
        breadcrumbs={ltrBreadcrumbs}
        description="Invite people or change their roles here."
        dir="ltr"
        headingLevel={4}
        metaInfo="24 members"
        tabs={false}
        title="Team members"
      />
    ),
  },
  {
    id: "comfortable",
    title: "Comfortable size",
    description:
      "`size=\"comfortable\"` is the page heading inside an app shell whose header carries the breadcrumbs. It has no block padding, 8px between title and description, 24px between copy and actions, 12px between actions, and no icon or tabs unless passed. Pass your own nodes as `actions` for primary buttons, and supporting content such as a status badge as children.",
    code: comfortableCode,
    children: (
      <div className="grid w-full gap-8">
        <PageHeader
          actions={
            <>
              <Button variant="outline">Balances</Button>
              <Button>New request</Button>
            </>
          }
          description="Track leave requests, balances, and who approves each one."
          dir="ltr"
          headingLevel={4}
          size="comfortable"
          title="Leave requests"
        />
        <PageHeader
          actions={<Button variant="outline">All requests</Button>}
          description="LV-2611 · Malek Adel · Pending approval"
          dir="ltr"
          headingLevel={4}
          size="comfortable"
          title="Review leave request"
        >
          <Badge color="amber" size="lg">Your approval</Badge>
        </PageHeader>
      </div>
    ),
  },
  {
    id: "actions",
    title: "Actions",
    description:
      "Every action uses Button's default-density `secondary` visual contract. Actions accept an `href` to render as links, an `ariaLabel` for icon-thin labels, and `disabled` for unavailable operations.",
    code: actionsCode,
    children: (
      <PageHeader
        actions={[
          { label: "Export", href: "#page-header" },
          { label: "Share", ariaLabel: "Share this workspace" },
          { disabled: true, label: "Publish" },
        ]}
        breadcrumbs={false}
        description="Actions reuse the default-density secondary Button contract, render as links when given an href, and stay in the flow when disabled."
        dir="ltr"
        headingLevel={4}
        tabs={false}
        title="Actions"
      />
    ),
  },
  {
    id: "icon",
    title: "Icon",
    description:
      "The leading icon defaults to a home glyph, accepts any node, and is removed entirely with `icon={false}`.",
    code: iconCode,
    children: (
      <div className="grid w-full gap-4">
        <PageHeader
          actions={false}
          breadcrumbs={false}
          dir="ltr"
          headingLevel={4}
          icon={
            <LayersIcon
              aria-hidden="true"
              strokeWidth="var(--bh-icon-stroke-190)"
            />
          }
          metaInfo="Custom icon"
          tabs={false}
          title="Shipments"
        />
        <PageHeader
          actions={false}
          breadcrumbs={false}
          dir="ltr"
          headingLevel={4}
          icon={false}
          metaInfo="No icon"
          tabs={false}
          title="Shipments"
        />
      </div>
    ),
  },
  {
    id: "minimal",
    title: "Minimal",
    description:
      "Every region is optional, so a title and description alone still keep the header's spacing contract.",
    code: minimalCode,
    children: (
      <PageHeader
        actions={false}
        breadcrumbs={false}
        description="Every parcel through the Nile Shipping hub in Banha."
        dir="ltr"
        headingLevel={4}
        icon={false}
        tabs={false}
        title="Shipments"
      />
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "The layout mirrors from `dir`, while the Latin title and description resolve their own direction so terminal punctuation stays at the content end.",
    code: rtlCode,
    children: (
      <PageHeader
        actions={[{ label: "تصدير" }, { label: "دعوة أشخاص" }]}
        breadcrumbLabel="مسار التنقل"
        breadcrumbs={rtlBreadcrumbs}
        description="24 people at our studio on Farid Nada Street, Banha. Invite people or change their roles here."
        dir="rtl"
        headingLevel={4}
        metaInfo="حُدّث اليوم 09:30"
        tabs={{
          ariaLabel: "أقسام الصفحة",
          items: ["الكل", "التصميم", "الهندسة"],
        }}
        title="Team members"
      />
    ),
  },
]
