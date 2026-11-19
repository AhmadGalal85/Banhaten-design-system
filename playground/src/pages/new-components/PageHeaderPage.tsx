import * as React from "react"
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
      description="24 people in our Banha studio. Invite people or change their roles."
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

<div className="grid w-full gap-6">
  <div className="w-full" style={tabOverflowStyle}>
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
  <div className="w-full" style={tabOverflowStyle}>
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
  <div className="w-full" style={tabOverflowStyle}>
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
</div>`

const controlledTabsCode = `const sections = ["All", "Design", "Engineering"]
const [activeIndex, setActiveIndex] = React.useState(1)

return (
  <div className="grid w-full gap-3">
    <PageHeader
      actions={false}
      breadcrumbs={false}
      dir="ltr"
      headingLevel={4}
      tabs={{
        activeIndex,
        ariaLabel: "Team sections",
        items: sections,
        onActiveIndexChange: setActiveIndex,
      }}
      title="Team members"
    />
    <p className="text-sm text-[var(--bh-content-subtle)]">
      Showing {sections[activeIndex]}.
    </p>
  </div>
)`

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
  headingLevel={4}
  metaInfo="24 members"
  tabs={false}
  title="Team members"
/>`

const comfortableCode = `<PageHeader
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
/>`

const childrenCode = `<PageHeader
  actions={<Button variant="outline">All requests</Button>}
  description="LV-2611 · Malek Adel · Pending approval"
  dir="ltr"
  headingLevel={4}
  size="comfortable"
  title="Review leave request"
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
  description="Export or share this workspace. Publishing opens next week."
  dir="ltr"
  headingLevel={4}
  tabs={false}
  title="Actions"
/>`

const customIconCode = `<PageHeader
  actions={false}
  breadcrumbs={false}
  dir="ltr"
  headingLevel={4}
  icon={<LayersIcon aria-hidden="true" strokeWidth="var(--bh-icon-stroke-190)" />}
  metaInfo="12 in transit"
  tabs={false}
  title="Shipments"
/>`

const withoutIconCode = `<PageHeader
  actions={false}
  breadcrumbs={false}
  dir="ltr"
  headingLevel={4}
  icon={false}
  metaInfo="12 in transit"
  tabs={false}
  title="Shipments"
/>`

const minimalCode = `<PageHeader
  actions={false}
  breadcrumbs={false}
  description="Track every parcel from pickup to delivery."
  dir="ltr"
  headingLevel={4}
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
  description="24 people in our Banha studio. Invite people or change their roles."
  dir="rtl"
  headingLevel={4}
  metaInfo="حُدّث اليوم 09:30"
  tabs={{
    ariaLabel: "أقسام الصفحة",
    items: ["الكل", "التصميم", "الهندسة"],
  }}
  title="Team members"
/>`

const teamSections = ["All", "Design", "Engineering"]

function ControlledTabsExample() {
  const [activeIndex, setActiveIndex] = React.useState(1)

  return (
    <div className="grid w-full gap-3">
      <PageHeader
        actions={false}
        breadcrumbs={false}
        dir="ltr"
        headingLevel={4}
        tabs={{
          activeIndex,
          ariaLabel: "Team sections",
          items: teamSections,
          onActiveIndexChange: setActiveIndex,
        }}
        title="Team members"
      />
      <p className="text-sm text-[var(--bh-content-subtle)]">
        Showing {teamSections[activeIndex]}.
      </p>
    </div>
  )
}

export default function PageHeaderPage() {
  return (
    <ComponentDocPage
      componentId="page-header"
      title="Page Header"
      description="The top of a page: its title, breadcrumbs, description and main actions."
      base={{
        children: (
          <PageHeader
            actions={[{ label: "Export" }, { label: "Invite people" }]}
            breadcrumbLabel="Page Header base breadcrumb"
            breadcrumbs={ltrBreadcrumbs}
            description="24 people in our Banha studio. Invite people or change their roles."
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
    id: "controlled-tabs",
    title: "Controlled tabs",
    code: controlledTabsCode,
    children: <ControlledTabsExample />,
  },
  {
    id: "compact",
    title: "Without tabs",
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
    title: "Comfortable",
    code: comfortableCode,
    children: (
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
    ),
  },
  {
    id: "children",
    title: "With status badge",
    code: childrenCode,
    children: (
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
    ),
  },
  {
    id: "actions",
    title: "Actions",
    code: actionsCode,
    children: (
      <PageHeader
        actions={[
          { label: "Export", href: "#page-header" },
          { label: "Share", ariaLabel: "Share this workspace" },
          { disabled: true, label: "Publish" },
        ]}
        breadcrumbs={false}
        description="Export or share this workspace. Publishing opens next week."
        dir="ltr"
        headingLevel={4}
        tabs={false}
        title="Actions"
      />
    ),
  },
  {
    id: "icon",
    title: "Custom icon",
    code: customIconCode,
    children: (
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
        metaInfo="12 in transit"
        tabs={false}
        title="Shipments"
      />
    ),
  },
  {
    id: "without-icon",
    title: "Without icon",
    code: withoutIconCode,
    children: (
      <PageHeader
        actions={false}
        breadcrumbs={false}
        dir="ltr"
        headingLevel={4}
        icon={false}
        metaInfo="12 in transit"
        tabs={false}
        title="Shipments"
      />
    ),
  },
  {
    id: "minimal",
    title: "Minimal",
    code: minimalCode,
    children: (
      <PageHeader
        actions={false}
        breadcrumbs={false}
        description="Track every parcel from pickup to delivery."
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
    title: "Right to left",
    code: rtlCode,
    children: (
      <PageHeader
        actions={[{ label: "تصدير" }, { label: "دعوة أشخاص" }]}
        breadcrumbLabel="مسار التنقل"
        breadcrumbs={rtlBreadcrumbs}
        description="24 people in our Banha studio. Invite people or change their roles."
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
