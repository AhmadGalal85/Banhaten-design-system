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
  { label: "Home" },
  { label: "Design system" },
  { label: "Components", current: true },
]

const rtlBreadcrumbs: PageHeaderProps["breadcrumbs"] = [
  { label: "الرئيسية" },
  { label: "النظام" },
  { label: "المكونات", current: true },
]

const billTabItems = [
  "All",
  "Draft 13",
  "Awaiting approval 1",
  "Awaiting payment 6",
  "Paid",
  "Repeating",
]

const rtlBillTabItems = [
  "الكل",
  "مسودة 13",
  "في انتظار الموافقة 1",
  "في انتظار الدفع 6",
  "مدفوع",
  "متكرر",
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
      ? [{ label: "الرئيسية", href: "#" }, { label: "المكونات", current: true }]
      : [{ label: "Home", href: "#" }, { label: "Components", current: true }],
    description: rtl ? "وصف القسم" : "Section description",
    dir: rtl ? "rtl" : "ltr",
    headingLevel: 4,
    icon: false,
    metaInfo: rtl ? "معلومات" : "Meta info",
    tabs: {
      ariaLabel: rtl ? "أقسام الصفحة" : "Page sections",
      items: rtl ? ["نظرة", "تفاصيل"] : ["Overview", "Details"],
    },
    title: rtl ? "عنوان القسم" : "Section title",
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
      actions={[{ label: "Export" }, { label: "Share" }]}
      breadcrumbLabel="Page Header base breadcrumb"
      breadcrumbs={[
        { label: "Home" },
        { label: "Design system" },
        { label: "Components", current: true },
      ]}
      description="Section description"
      dir="ltr"
      metaInfo="Meta info"
      tabs={{
        ariaLabel: "Page sections",
        items: ["Overview", "Details", "Settings"],
      }}
      title="Section Title"
    />
  )
}`

const tabOverflowCode = `const billTabItems = [
  "All",
  "Draft 13",
  "Awaiting approval 1",
  "Awaiting payment 6",
  "Paid",
  "Repeating",
]

const rtlBillTabItems = [
  "الكل",
  "مسودة 13",
  "في انتظار الموافقة 1",
  "في انتظار الدفع 6",
  "مدفوع",
  "متكرر",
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
      tabs={{ ariaLabel: "Bills status", items: billTabItems }}
      title="Full width"
    />
  </div>
  <div className="w-full" style={tabOverflowStyle}>
    <PageHeader
      actions={false}
      breadcrumbs={false}
      icon={false}
      tabs={{
        ariaLabel: "Bills status content width",
        fullWidth: false,
        items: billTabItems,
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
      tabs={{ ariaLabel: "حالات الفواتير", items: rtlBillTabItems }}
      title="عرض كامل"
    />
  </div>
</div>`

const compactCode = `<PageHeader
  actions={[{ label: "Export" }, { label: "Share" }]}
  breadcrumbLabel="Compact header breadcrumb"
  breadcrumbs={[
    { label: "Home" },
    { label: "Design system" },
    { label: "Components", current: true },
  ]}
  description="Section description"
  dir="ltr"
  metaInfo="12 members"
  tabs={false}
  title="Workspace"
/>`

const comfortableCode = `<PageHeader
  size="comfortable"
  title="Requisitions"
  description="Track headcount requests, budget checks, and approval ownership."
  actions={<>
    <Button variant="outline">Budgets</Button>
    <Button>Create request</Button>
  </>}
/>

<PageHeader
  size="comfortable"
  headingLevel={2}
  title="Review requisition"
  description="REQ-12525 · Pending approval · FY 2026"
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
    title="Design tokens"
  />
  <PageHeader
    actions={false}
    breadcrumbs={false}
    dir="ltr"
    icon={false}
    metaInfo="No icon"
    tabs={false}
    title="Design tokens"
  />
</div>`

const minimalCode = `<PageHeader
  actions={false}
  breadcrumbs={false}
  description="Only the title and description survive; every other region is opt-out."
  dir="ltr"
  icon={false}
  tabs={false}
  title="Section Title"
/>`

const rtlCode = `<PageHeader
  actions={[{ label: "تصدير" }, { label: "مشاركة" }]}
  breadcrumbLabel="مسار التنقل"
  breadcrumbs={[
    { label: "الرئيسية" },
    { label: "النظام" },
    { label: "المكونات", current: true },
  ]}
  description="Every completed transaction across Retail, Online and Wholesale."
  dir="rtl"
  metaInfo="معلومات"
  tabs={{
    ariaLabel: "أقسام الصفحة",
    items: ["نظرة", "تفاصيل", "إعدادات"],
  }}
  title="Purchases overview"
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
            actions={[{ label: "Export" }, { label: "Share" }]}
            breadcrumbLabel="Page Header base breadcrumb"
            breadcrumbs={ltrBreadcrumbs}
            description="Section description"
            dir="ltr"
            headingLevel={4}
            metaInfo="Meta info"
            tabs={{
              ariaLabel: "Page sections",
              items: ["Overview", "Details", "Settings"],
            }}
            title="Section Title"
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
            tabs={{ ariaLabel: "Bills status", items: billTabItems }}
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
              ariaLabel: "Bills status content width",
              fullWidth: false,
              items: billTabItems,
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
            tabs={{ ariaLabel: "حالات الفواتير", items: rtlBillTabItems }}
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
        actions={[{ label: "Export" }, { label: "Share" }]}
        breadcrumbLabel="Compact header breadcrumb"
        breadcrumbs={ltrBreadcrumbs}
        description="Section description"
        dir="ltr"
        headingLevel={4}
        metaInfo="12 members"
        tabs={false}
        title="Workspace"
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
              <Button variant="outline">Budgets</Button>
              <Button>Create request</Button>
            </>
          }
          description="Track headcount requests, budget checks, and approval ownership."
          dir="ltr"
          headingLevel={4}
          size="comfortable"
          title="Requisitions"
        />
        <PageHeader
          actions={<Button variant="outline">All requests</Button>}
          description="REQ-12525 · Pending approval · FY 2026"
          dir="ltr"
          headingLevel={4}
          size="comfortable"
          title="Review requisition"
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
          title="Design tokens"
        />
        <PageHeader
          actions={false}
          breadcrumbs={false}
          dir="ltr"
          headingLevel={4}
          icon={false}
          metaInfo="No icon"
          tabs={false}
          title="Design tokens"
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
        description="Only the title and description survive; every other region is opt-out."
        dir="ltr"
        headingLevel={4}
        icon={false}
        tabs={false}
        title="Section Title"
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
        actions={[{ label: "تصدير" }, { label: "مشاركة" }]}
        breadcrumbLabel="مسار التنقل"
        breadcrumbs={rtlBreadcrumbs}
        description="Every completed transaction across Retail, Online and Wholesale."
        dir="rtl"
        headingLevel={4}
        metaInfo="معلومات"
        tabs={{
          ariaLabel: "أقسام الصفحة",
          items: ["نظرة", "تفاصيل", "إعدادات"],
        }}
        title="Purchases overview"
      />
    ),
  },
]
