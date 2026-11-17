import * as React from "react"
import {
  BriefcaseBusinessIcon,
  CopyIcon,
  ExternalLinkIcon,
  FileTextIcon,
  GlobeIcon,
  MapPinIcon,
  PaperclipIcon,
} from "lucide-react"

import {
  AttributeCard,
  AttributeHeader,
  AttributeItem,
  AttributeList,
  type AttributeDensity,
  type AttributeLayout,
} from "@/components/ui/attribute"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { type Direction } from "./shared/inspector"
import { attributeDensities, attributeLayouts } from "./shared/specs"

const baseCode = `import {
  AttributeCard,
  AttributeHeader,
  AttributeItem,
  AttributeList,
} from "@/components/ui/attribute"
import { Badge } from "@/components/ui/badge"

export function AttributeBase() {
  return (
    <AttributeCard>
      <AttributeHeader
        title="Shipment NS-2048"
        description="Nile Shipping · Toukh to Banha"
        icon={<BriefcaseBusinessIcon aria-hidden="true" />}
      />
      <AttributeList>
        <AttributeItem label="Item">Mango crate</AttributeItem>
        <AttributeItem label="From">Toukh</AttributeItem>
        <AttributeItem label="Tracking">
          <a href="https://banhaten.com">Track parcel</a>
        </AttributeItem>
        <AttributeItem label="Service">
          <Badge>Express</Badge>
        </AttributeItem>
      </AttributeList>
    </AttributeCard>
  )
}`

const sampleRowsCode = `const rows = [
  ["Item", "Mango crate"],
  ["From", "Toukh"],
  ["To", "Naguib Fawzy"],
  ["Weight", "20 kg"],
  ["Shipped", "Aug 18, 2026"],
]`

const layoutsCode = `${sampleRowsCode}

<div className="grid gap-4 lg:grid-cols-2">
  {(["inline", "end", "stacked", "two-column"] as const).map((layout) => (
    <AttributeCard key={layout}>
      <AttributeList labelWidth="112px" layout={layout}>
        {rows.map(([label, value]) => (
          <AttributeItem key={label} label={label}>
            {value}
          </AttributeItem>
        ))}
        <AttributeItem label="Tracking" fullSpan={layout === "two-column"}>
          <a href="#attribute">Track parcel</a>
        </AttributeItem>
      </AttributeList>
    </AttributeCard>
  ))}
</div>`

const densityCode = `${sampleRowsCode}

<div className="grid gap-4 lg:grid-cols-2">
  {(["compact", "default", "comfortable"] as const).map((density) => (
    <AttributeCard key={density}>
      <AttributeList density={density} layout="inline">
        {rows.map(([label, value]) => (
          <AttributeItem key={label} label={label}>
            {value}
          </AttributeItem>
        ))}
      </AttributeList>
    </AttributeCard>
  ))}
</div>`

const framingCode = `<div className="grid gap-4 lg:grid-cols-2">
  <AttributeCard>
    <AttributeList dividers>
      <AttributeItem label="Item">Mango crate</AttributeItem>
      <AttributeItem label="From">Toukh</AttributeItem>
      <AttributeItem label="To">Naguib Fawzy</AttributeItem>
    </AttributeList>
  </AttributeCard>

  <AttributeCard>
    <AttributeList bordered>
      <AttributeItem label="Item">Mango crate</AttributeItem>
      <AttributeItem label="From">Toukh</AttributeItem>
      <AttributeItem label="To">Naguib Fawzy</AttributeItem>
    </AttributeList>
  </AttributeCard>
</div>`

const richValuesCode = `<AttributeList>
  <AttributeItem label="Subscription">
    <Badge color="green" type="dot">Active</Badge>
  </AttributeItem>
  <AttributeItem label="Plan">Pro</AttributeItem>
  <AttributeItem label="Storage">
    72 GB / 100 GB
    <span className="size-[var(--bh-space-md-8)] rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-accent-blue-default)]" />
  </AttributeItem>
  <AttributeItem label="Seats">
    8 / 10
    <span className="size-[var(--bh-space-md-8)] rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-warning-default)]" />
  </AttributeItem>
</AttributeList>`

const copyableCode = `<AttributeList labelWidth="116px">
  {[
    ["API Key", "sk_live_************1234"],
    ["User ID", "usr_8f3a9c2b1d"],
    ["Order ID", "ord_3H9kLm2nPq"],
    ["Invoice #", "INV-2026-00123"],
  ].map(([label, value]) => (
    <AttributeItem key={label} label={label} truncate>
      {value}
      <Button aria-label={\`Copy \${label}\`} size="icon-sm" variant="outline">
        <CopyIcon />
      </Button>
    </AttributeItem>
  ))}
</AttributeList>`

const emptyAndLoadingCode = `{/* Empty values keep the row rhythm and mute the placeholder. */}
<AttributeList>
  {["Middle name", "Phone number", "Fax"].map((label) => (
    <AttributeItem
      key={label}
      label={label}
      valueClassName="text-[var(--bh-content-muted)]"
    >
      -
    </AttributeItem>
  ))}
</AttributeList>

{/* Loading values swap the value slot for a token-colored bar. */}
<AttributeList>
  {["Item", "From", "To"].map((label) => (
    <AttributeItem key={label} label={label}>
      <span className="h-[var(--bh-space-md-8)] w-32 rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-muted)]" />
    </AttributeItem>
  ))}
</AttributeList>`

const truncationCode = `<AttributeList labelWidth="112px">
  <AttributeItem label="Description" truncate>
    Live parcel tracking for Nile Shipping, from Toukh farms to Banha homes.
  </AttributeItem>
  <AttributeItem label="File path" truncate>
    /Users/menna/Documents/Projects/Atrib/nile-shipping-tracker
  </AttributeItem>
  <AttributeItem label="URL" truncate>
    https://app.atriblabs.com/projects/nile-shipping-tracker/details
  </AttributeItem>
</AttributeList>`

const iconsCode = `<AttributeList labelWidth="132px">
  <AttributeItem
    label={
      <span className="inline-flex items-center gap-[var(--bh-space-md-8)]">
        <MapPinIcon className="m-[var(--bh-icon-slot-inset-default)] size-[var(--bh-icon-size-default)]" />
        Location
      </span>
    }
  >
    Farid Nada Street, Banha
  </AttributeItem>
  <AttributeItem
    label={
      <span className="inline-flex items-center gap-[var(--bh-space-md-8)]">
        <GlobeIcon className="m-[var(--bh-icon-slot-inset-default)] size-[var(--bh-icon-size-default)]" />
        Website
      </span>
    }
  >
    <a href="#attribute">atriblabs.com</a>
  </AttributeItem>
</AttributeList>`

const attachmentsCode = `<AttributeCard>
  <AttributeHeader title="Attachments" description="Papers for shipment NS-2048." />
  <AttributeList layout="stacked">
    <AttributeItem label="Files" valueAlign="stretch">
      <div className="w-full overflow-hidden rounded-[var(--bh-radius-lg-8)] border border-[var(--bh-border-subtle)]">
        <div className="flex items-center justify-between gap-[var(--bh-space-xl-12)] px-[var(--bh-space-lg-10)] py-[var(--bh-space-md-8)]">
          <span className="flex min-w-0 items-center gap-[var(--bh-space-md-8)]">
            <PaperclipIcon aria-hidden="true" className="m-[var(--bh-icon-slot-inset-default)] size-[var(--bh-icon-size-default)] shrink-0" />
            <span className="min-w-0 truncate">Waybill.pdf</span>
          </span>
          <a href="#attribute">Download</a>
        </div>
      </div>
    </AttributeItem>
  </AttributeList>
</AttributeCard>`

const detailCardCode = `function ProjectDetails() {
  return (
    <AttributeCard>
      <AttributeList bordered labelWidth="112px">
        <AttributeItem label="Project">Nile Shipping tracker</AttributeItem>
        <AttributeItem label="Owner">Menna Hassan</AttributeItem>
        <AttributeItem label="Status">
          <Badge color="green" type="dot">In progress</Badge>
        </AttributeItem>
        <AttributeItem label="Due date">Dec 17, 2026</AttributeItem>
        <AttributeItem label="Priority">
          <Badge color="amber">Medium</Badge>
        </AttributeItem>
        <AttributeItem label="Progress" valueAlign="stretch">
          <div className="flex w-full items-center gap-[var(--bh-space-xl-12)]">
            <span className="h-[var(--bh-space-sm-6)] min-w-0 flex-1 overflow-hidden rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-muted)]">
              <span className="block h-full w-[65%] rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-success-default)]" />
            </span>
            <span className="shrink-0">65%</span>
          </div>
        </AttributeItem>
      </AttributeList>
    </AttributeCard>
  )
}`

const rtlCode = `<AttributeCard dir="rtl">
  <AttributeList>
    <AttributeItem label="الصنف">صندوق مانجو</AttributeItem>
    <AttributeItem label="من">طوخ</AttributeItem>
    <AttributeItem label="إلى">نجيب فوزي</AttributeItem>
    <AttributeItem label="الوزن">20 كجم</AttributeItem>
    <AttributeItem label="تاريخ الشحن">18 أغسطس 2026</AttributeItem>
  </AttributeList>
</AttributeCard>`

const sampleRows = [
  ["Item", "Mango crate"],
  ["From", "Toukh"],
  ["To", "Naguib Fawzy"],
  ["Weight", "20 kg"],
  ["Shipped", "Aug 18, 2026"],
] as const

export function AttributePage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <ComponentDocPage
      componentId="attribute"
      title="Attribute"
      description="Token-built description-list component for key-value rows, detail cards, metadata panels, RTL layouts, copyable values, loading states, and compact two-column summaries."
      tokens={tokens}
      base={{
        children: <BasicAttributeCard className="w-full max-w-xl" />,
        code: baseCode,
        description:
          "A Figma-matched card surface with a heading and tokenized key-value rows. Everything below varies one axis of this composition.",
      }}
      anatomy={{
        description:
          "Measured from a single AttributeItem row inside a list. Row block padding comes from the list density; the label column, gap, and value column come from the inline layout grid.",
        measureSelector: "[data-slot=attribute-item]",
        options: [
          {
            id: "density",
            label: "Density",
            values: attributeDensities.map((density) => ({
              id: density.id,
              label: density.id,
            })),
          },
          {
            id: "layout",
            label: "Layout",
            values: attributeLayouts.map((layout) => ({
              id: layout.id,
              label: layout.id,
            })),
          },
        ],
        render: (selection) => (
          <div className="w-72">
            <AttributeList
              density={selection.density as AttributeDensity}
              labelWidth="112px"
              layout={selection.layout as AttributeLayout}
            >
              <AttributeItem label="Item" valueAlign="stretch">
                Mango crate
              </AttributeItem>
            </AttributeList>
          </div>
        ),
      }}
      alternatives={attributeAlternatives}
    />
  )
}

function BasicAttributeCard({ className }: { className?: string }) {
  return (
    <AttributeCard className={className}>
      <AttributeHeader
        title="Shipment NS-2048"
        description="Nile Shipping · Toukh to Banha"
        icon={<BriefcaseBusinessIcon aria-hidden="true" />}
      />
      <AttributeList>
        <AttributeItem label="Item">Mango crate</AttributeItem>
        <AttributeItem label="From">Toukh</AttributeItem>
        <AttributeItem label="Tracking">
          <AttributeLink href="https://banhaten.com">Track parcel</AttributeLink>
        </AttributeItem>
        <AttributeItem label="Service">
          <Badge>Express</Badge>
        </AttributeItem>
      </AttributeList>
    </AttributeCard>
  )
}

function CompactAttributeCard({
  bordered = false,
  density = "default",
  dividers = false,
  layout,
  title,
}: {
  bordered?: boolean
  density?: AttributeDensity
  dividers?: boolean
  layout: AttributeLayout
  title: string
}) {
  return (
    <AttributeCard>
      <h3 className="mb-2 text-sm font-semibold text-[var(--bh-content-default)]">
        {title}
      </h3>
      <AttributeList
        bordered={bordered}
        density={density}
        dividers={dividers}
        labelWidth={density === "comfortable" ? undefined : "112px"}
        layout={layout}
      >
        {sampleRows.map(([label, value]) => (
          <AttributeItem key={label} label={label}>
            {value}
          </AttributeItem>
        ))}
        <AttributeItem label="Tracking" fullSpan={layout === "two-column"}>
          <AttributeLink href="#attribute">Track parcel</AttributeLink>
        </AttributeItem>
      </AttributeList>
    </AttributeCard>
  )
}

function StatusAttributeCard({
  className,
  title = "With Status Value",
}: {
  className?: string
  title?: string
}) {
  return (
    <AttributeCard className={className}>
      <h3 className="mb-2 text-sm font-semibold text-[var(--bh-content-default)]">
        {title}
      </h3>
      <AttributeList>
        <AttributeItem label="Subscription">
          <Badge color="green" type="dot">
            Active
          </Badge>
        </AttributeItem>
        <AttributeItem label="Plan">Pro</AttributeItem>
        <AttributeItem label="Storage">
          72 GB / 100 GB
          <span className="size-[var(--bh-space-md-8)] rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-accent-blue-default)]" />
        </AttributeItem>
        <AttributeItem label="Seats">
          8 / 10
          <span className="size-[var(--bh-space-md-8)] rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-warning-default)]" />
        </AttributeItem>
      </AttributeList>
    </AttributeCard>
  )
}

function CopyableAttributeCard() {
  return (
    <AttributeCard>
      <h3 className="mb-2 text-sm font-semibold text-[var(--bh-content-default)]">
        Copyable Values
      </h3>
      <AttributeList labelWidth="116px">
        {[
          ["API Key", "sk_live_************1234"],
          ["User ID", "usr_8f3a9c2b1d"],
          ["Order ID", "ord_3H9kLm2nPq"],
          ["Invoice #", "INV-2026-00123"],
        ].map(([label, value]) => (
          <AttributeItem key={label} label={label} truncate>
            {value}
            <Button aria-label={`Copy ${label}`} size="icon-sm" variant="outline">
              <CopyIcon />
            </Button>
          </AttributeItem>
        ))}
      </AttributeList>
    </AttributeCard>
  )
}

function EmptyAttributeCard() {
  return (
    <AttributeCard>
      <h3 className="mb-2 text-sm font-semibold text-[var(--bh-content-default)]">
        Empty Values
      </h3>
      <AttributeList>
        {["Middle name", "Phone number", "Fax", "Secondary email", "Notes"].map(
          (label) => (
            <AttributeItem
              key={label}
              label={label}
              valueClassName="text-[var(--bh-content-muted)]"
            >
              -
            </AttributeItem>
          )
        )}
      </AttributeList>
    </AttributeCard>
  )
}

function LoadingAttributeCard() {
  return (
    <AttributeCard>
      <h3 className="mb-2 text-sm font-semibold text-[var(--bh-content-default)]">
        Loading Values
      </h3>
      <AttributeList>
        {["Item", "From", "To", "Weight", "Shipped"].map((label) => (
          <AttributeItem key={label} label={label}>
            <span className="h-[var(--bh-space-md-8)] w-32 rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-muted)]" />
          </AttributeItem>
        ))}
      </AttributeList>
    </AttributeCard>
  )
}

function DetailAttributeCard() {
  return (
    <AttributeCard>
      <h3 className="mb-2 text-sm font-semibold text-[var(--bh-content-default)]">
        Detail Card
      </h3>
      <AttributeList bordered labelWidth="112px">
        <AttributeItem label="Project">Nile Shipping tracker</AttributeItem>
        <AttributeItem label="Owner">Menna Hassan</AttributeItem>
        <AttributeItem label="Status">
          <Badge color="green" type="dot">
            In progress
          </Badge>
        </AttributeItem>
        <AttributeItem label="Due date">Dec 17, 2026</AttributeItem>
        <AttributeItem label="Priority">
          <Badge color="amber">Medium</Badge>
        </AttributeItem>
        <AttributeItem label="Progress" valueAlign="stretch">
          <div className="flex w-full items-center gap-[var(--bh-space-xl-12)]">
            <span className="h-[var(--bh-space-sm-6)] min-w-0 flex-1 overflow-hidden rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-muted)]">
              <span className="block h-full w-[65%] rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-success-default)]" />
            </span>
            <span className="shrink-0">65%</span>
          </div>
        </AttributeItem>
      </AttributeList>
    </AttributeCard>
  )
}

function TruncatedAttributeCard() {
  return (
    <AttributeCard>
      <h3 className="mb-2 text-sm font-semibold text-[var(--bh-content-default)]">
        Truncated Values
      </h3>
      <AttributeList labelWidth="112px">
        <AttributeItem label="Description" truncate>
          Live parcel tracking for Nile Shipping, from Toukh farms to Banha homes.
        </AttributeItem>
        <AttributeItem label="File path" truncate>
          /Users/menna/Documents/Projects/Atrib/nile-shipping-tracker
        </AttributeItem>
        <AttributeItem label="Token" truncate>
          eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9
        </AttributeItem>
        <AttributeItem label="URL" truncate>
          https://app.atriblabs.com/projects/nile-shipping-tracker/details
        </AttributeItem>
      </AttributeList>
    </AttributeCard>
  )
}

function RtlAttributeCard({ className }: { className?: string }) {
  return (
    <AttributeCard className={className} dir="rtl">
      <h3 className="mb-2 text-sm font-semibold text-[var(--bh-content-default)]">
        RTL
      </h3>
      <AttributeList>
        <AttributeItem label="الصنف">صندوق مانجو</AttributeItem>
        <AttributeItem label="من">طوخ</AttributeItem>
        <AttributeItem label="إلى">نجيب فوزي</AttributeItem>
        <AttributeItem label="الوزن">20 كجم</AttributeItem>
        <AttributeItem label="تاريخ الشحن">18 أغسطس 2026</AttributeItem>
      </AttributeList>
    </AttributeCard>
  )
}

function IconAttributeCard() {
  return (
    <AttributeCard>
      <h3 className="mb-2 text-sm font-semibold text-[var(--bh-content-default)]">
        With Icons
      </h3>
      <AttributeList labelWidth="132px">
        <AttributeItem
          label={
            <span className="inline-flex items-center gap-[var(--bh-space-md-8)]">
              <MapPinIcon className="m-[var(--bh-icon-slot-inset-default)] size-[var(--bh-icon-size-default)]" />
              Location
            </span>
          }
        >
          Farid Nada Street, Banha
        </AttributeItem>
        <AttributeItem
          label={
            <span className="inline-flex items-center gap-[var(--bh-space-md-8)]">
              <GlobeIcon className="m-[var(--bh-icon-slot-inset-default)] size-[var(--bh-icon-size-default)]" />
              Website
            </span>
          }
        >
          <AttributeLink href="#attribute">atriblabs.com</AttributeLink>
        </AttributeItem>
        <AttributeItem
          label={
            <span className="inline-flex items-center gap-[var(--bh-space-md-8)]">
              <FileTextIcon className="m-[var(--bh-icon-slot-inset-default)] size-[var(--bh-icon-size-default)]" />
              Support
            </span>
          }
        >
          support@atriblabs.com
        </AttributeItem>
      </AttributeList>
    </AttributeCard>
  )
}

function AttributeLink({
  children,
  href,
}: {
  children: React.ReactNode
  href: string
}) {
  return (
    <a
      className="inline-flex min-w-0 items-center gap-[var(--bh-space-xxs-2)] text-[var(--bh-content-link)] outline-none hover:text-[var(--bh-content-link-hover)] focus-visible:rounded-sm focus-visible:shadow-[var(--elevation-button-focus)]"
      href={href}
    >
      <span className="truncate">{children}</span>
      <ExternalLinkIcon
        aria-hidden="true"
        className="size-[var(--bh-space-3xl-16)] shrink-0"
      />
    </a>
  )
}

function FileRow({ name }: { name: string }) {
  return (
    <span className="flex min-w-0 items-center gap-[var(--bh-space-md-8)]">
      <PaperclipIcon
        aria-hidden="true"
        className="m-[var(--bh-icon-slot-inset-default)] size-[var(--bh-icon-size-default)] shrink-0 text-[var(--bh-content-muted)]"
      />
      <span className="min-w-0 truncate">{name}</span>
    </span>
  )
}

function AttachmentAttributeCard() {
  return (
    <AttributeCard>
      <AttributeHeader title="Attachments" description="Papers for shipment NS-2048." />
      <AttributeList layout="stacked">
        <AttributeItem label="Files" valueAlign="stretch">
          <div className="w-full overflow-hidden rounded-[var(--bh-radius-lg-8)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)] shadow-[var(--elevation-component-default)]">
            <div className="flex items-center justify-between gap-[var(--bh-space-xl-12)] px-[var(--bh-space-lg-10)] py-[var(--bh-space-md-8)]">
              <FileRow name="Waybill.pdf" />
              <AttributeLink href="#attribute">Download</AttributeLink>
            </div>
            <div className="flex items-center justify-between gap-[var(--bh-space-xl-12)] px-[var(--bh-space-lg-10)] py-[var(--bh-space-md-8)]">
              <FileRow name="Delivery note.pdf" />
              <AttributeLink href="#attribute">Download</AttributeLink>
            </div>
          </div>
        </AttributeItem>
      </AttributeList>
    </AttributeCard>
  )
}

const attributeAlternatives: DocAlternative[] = [
  {
    id: "layouts",
    title: "Layouts",
    description:
      "Inline keeps a label column beside the value, end does the same with values at the inline end (Figma Right Align), stacked puts the value under the label, and two-column pairs rows in a responsive grid.",
    code: layoutsCode,
    children: (
      <div className="grid w-full gap-4 lg:grid-cols-2">
        <CompactAttributeCard title="Inline" layout="inline" />
        <CompactAttributeCard title="Right align" layout="end" />
        <CompactAttributeCard title="Stacked" layout="stacked" />
        <CompactAttributeCard title="Two Column" layout="two-column" />
      </div>
    ),
  },
  {
    id: "density",
    title: "Density",
    description:
      "Row block padding comes from the density variant: 8px for compact, and 12px below sm and 16px from sm up for default. Comfortable is the app-shell detail row: no row padding, rows 16px apart, a 14/20 label in a 176px column, and 16px between label and value.",
    code: densityCode,
    children: (
      <div className="grid w-full gap-4 lg:grid-cols-2">
        {attributeDensities.map((density) => (
          <CompactAttributeCard
            key={density.id}
            density={density.id}
            layout="inline"
            title={`${density.label} (${density.rowPadding} rows)`}
          />
        ))}
      </div>
    ),
  },
  {
    id: "framing",
    title: "Separators and borders",
    description:
      "Dividers add a hairline between rows and bordered frames the whole list, both without changing label or value alignment.",
    code: framingCode,
    children: (
      <div className="grid w-full gap-4 lg:grid-cols-2">
        <CompactAttributeCard title="With Separators" layout="inline" dividers />
        <CompactAttributeCard title="Bordered" layout="inline" bordered />
      </div>
    ),
  },
  {
    id: "rich-values",
    title: "Rich values",
    description:
      "Values are slots, so rows can hold badges, numeric usage, status dots, and any other tokenized content.",
    code: richValuesCode,
    children: <StatusAttributeCard className="w-full max-w-xl" />,
  },
  {
    id: "copyable",
    title: "Copyable values",
    description:
      "Truncated secrets keep an adjacent icon button inside the row instead of pushing it out of the card.",
    code: copyableCode,
    children: <CopyableAttributeCard />,
  },
  {
    id: "empty-and-loading",
    title: "Empty and loading",
    description:
      "Missing values fall back to a muted placeholder; pending values swap in a token-colored bar while keeping the row rhythm.",
    code: emptyAndLoadingCode,
    children: (
      <div className="grid w-full gap-4 lg:grid-cols-2">
        <EmptyAttributeCard />
        <LoadingAttributeCard />
      </div>
    ),
  },
  {
    id: "truncation",
    title: "Truncated values",
    description:
      "`truncate` clips long text at the row boundary so paths, tokens, and URLs never widen the card.",
    code: truncationCode,
    children: <TruncatedAttributeCard />,
  },
  {
    id: "icons",
    title: "Labels with icons",
    description:
      "Labels accept nodes, so an icon can sit beside the label text while the value column stays aligned.",
    code: iconsCode,
    children: <IconAttributeCard />,
  },
  {
    id: "attachments",
    title: "Attachments",
    description:
      "A stretched value fills the row, which lets a stacked row host a full-width file list.",
    code: attachmentsCode,
    children: <AttachmentAttributeCard />,
  },
  {
    id: "detail-card",
    title: "Detail card",
    description:
      "Attribute keeps row content open-ended, so product detail cards can compose badges, dates, and a progress bar.",
    code: detailCardCode,
    children: <DetailAttributeCard />,
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Direction is inherited, so the grid, text alignment, and truncation mirror without physical left or right classes.",
    code: rtlCode,
    children: <RtlAttributeCard className="w-full max-w-xl" />,
  },
]
