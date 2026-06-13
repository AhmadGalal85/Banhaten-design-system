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
import {
  ComponentInspector,
  ComponentPageHeader,
  ControlGroup,
  InspectorPropertyRows,
  PropertySection,
  SectionHeader,
  SummaryChip,
  ZoomControl,
  ZoomStage,
  type Direction,
} from "./shared/inspector"
import {
  ApiTable,
  DocsAnchorNav,
  DocsCodePanel,
  DocsExampleCard,
  DocsSection,
  type DocsAnchorNavItem,
} from "./shared/docs"
import { RegistryComponentRtlApi } from "./shared/registry-docs"
import {
  attributeDensities,
  attributeExamples,
  attributeLayouts,
  attributeTokenNames,
} from "./shared/specs"

const attributeDocNavItems = [
  { label: "Preview", href: "#attribute-preview" },
  { label: "Installation", href: "#attribute-installation" },
  { label: "Usage", href: "#attribute-usage" },
  { label: "Examples", href: "#attribute-examples" },
  { label: "Composition", href: "#attribute-composition" },
  { label: "API Reference", href: "#attribute-api" },
  { label: "Inspector", href: "#attribute-inspector" },
  { label: "Visual Reference", href: "#attribute-matrix" },
] satisfies DocsAnchorNavItem[]

const attributeInstallCode = `npx banhaten add attribute`

const attributeImportCode = `import {
  AttributeCard,
  AttributeHeader,
  AttributeItem,
  AttributeList,
} from "@/components/ui/attribute"`

const attributeUsageCode = `import {
  AttributeCard,
  AttributeHeader,
  AttributeItem,
  AttributeList,
} from "@/components/ui/attribute"

export function Example() {
  return (
    <AttributeCard>
      <AttributeHeader
        title="Company profile"
        description="Key-value information in a scannable card."
      />
      <AttributeList>
        <AttributeItem label="Name">Acme Corporation</AttributeItem>
        <AttributeItem label="Type">Business</AttributeItem>
        <AttributeItem label="Industry">Software</AttributeItem>
      </AttributeList>
    </AttributeCard>
  )
}`

const attributePreviewCode = `<AttributeCard className="max-w-xl">
  <AttributeHeader
    title="Company profile"
    description="Key-value information in a scannable card."
  />
  <AttributeList>
    <AttributeItem label="Name">Banhaten</AttributeItem>
    <AttributeItem label="Location">Remote</AttributeItem>
    <AttributeItem label="Website">
      <a href="https://banhaten.com">banhaten.com</a>
    </AttributeItem>
    <AttributeItem label="Industry">
      <Badge>Design</Badge>
    </AttributeItem>
  </AttributeList>
</AttributeCard>`

const attributeLayoutsCode = `<div className="grid gap-4 lg:grid-cols-2">
  <AttributeCard>
    <AttributeList layout="inline">
      <AttributeItem label="Name">Acme Corporation</AttributeItem>
      <AttributeItem label="Founded">May 14, 2012</AttributeItem>
    </AttributeList>
  </AttributeCard>
  <AttributeCard>
    <AttributeList layout="end">
      <AttributeItem label="Name">Acme Corporation</AttributeItem>
      <AttributeItem label="Founded">May 14, 2012</AttributeItem>
    </AttributeList>
  </AttributeCard>
  <AttributeCard>
    <AttributeList layout="stacked">
      <AttributeItem label="Name">Acme Corporation</AttributeItem>
      <AttributeItem label="Founded">May 14, 2012</AttributeItem>
    </AttributeList>
  </AttributeCard>
  <AttributeCard>
    <AttributeList layout="two-column">
      <AttributeItem label="Name">Acme Corporation</AttributeItem>
      <AttributeItem label="Founded">May 14, 2012</AttributeItem>
    </AttributeList>
  </AttributeCard>
</div>`

const attributeContentCode = `<AttributeList layout="end" dividers>
  <AttributeItem label="Subscription">
    <Badge color="green" type="dot">Active</Badge>
  </AttributeItem>
  <AttributeItem label="API key" truncate>
    sk_live_************1234
    <Button aria-label="Copy API key" size="icon-xs" variant="outline">
      <CopyIcon />
    </Button>
  </AttributeItem>
  <AttributeItem label="Attachment">
    <PaperclipIcon className="size-5 text-muted-foreground" />
    contract.pdf
  </AttributeItem>
</AttributeList>`

const attributeRtlCode = `<AttributeCard dir="rtl">
  <AttributeList layout="end" dividers>
    <AttributeItem label="الاسم">شركة أكمي</AttributeItem>
    <AttributeItem label="النوع">عمل تجاري</AttributeItem>
    <AttributeItem label="الصناعة">برمجيات</AttributeItem>
  </AttributeList>
</AttributeCard>`

const attributeCompositionCode = `function ProjectDetails() {
  return (
    <AttributeCard>
      <AttributeHeader title="Website redesign" description="Project detail card" />
      <AttributeList layout="end" dividers>
        <AttributeItem label="Owner">Jane Doe</AttributeItem>
        <AttributeItem label="Status">
          <Badge color="green" type="dot">In progress</Badge>
        </AttributeItem>
        <AttributeItem label="Priority">
          <Badge color="amber">Medium</Badge>
        </AttributeItem>
      </AttributeList>
    </AttributeCard>
  )
}`

const attributePropRows = [
  {
    name: "AttributeCard padding",
    type: '"default" | "compact"',
    defaultValue: "default",
    description: "Controls the card padding while preserving the tokenized surface, border, and radius.",
  },
  {
    name: "AttributeList layout",
    type: '"inline" | "end" | "stacked" | "two-column"',
    defaultValue: "inline",
    description: "Controls label and value arrangement for desktop, mobile, right-aligned, and paired layouts.",
  },
  {
    name: "AttributeList density",
    type: '"compact" | "default" | "comfortable"',
    defaultValue: "default",
    description: "Controls row block padding using Banhaten spacing tokens.",
  },
  {
    name: "AttributeList dividers",
    type: "boolean",
    defaultValue: "false",
    description: "Adds subtle tokenized separators between rows.",
  },
  {
    name: "AttributeList bordered",
    type: "boolean",
    defaultValue: "false",
    description: "Wraps rows in an inner border for the bordered description-list treatment.",
  },
  {
    name: "AttributeItem label",
    type: "ReactNode",
    defaultValue: "-",
    description: "Renders the dt label slot. Strings receive the body-md regular token style.",
  },
  {
    name: "AttributeItem value / children",
    type: "ReactNode",
    defaultValue: "-",
    description: "Renders the dd value slot. Compose text, links, badges, buttons, progress, skeletons, or custom content.",
  },
  {
    name: "AttributeItem truncate",
    type: "boolean",
    defaultValue: "false",
    description: "Keeps long value text inside the row while preserving adjacent actions.",
  },
]

const sampleRows = [
  ["Name", "Acme Corporation"],
  ["Type", "Business"],
  ["Industry", "Software"],
  ["Employees", "1,240"],
  ["Founded", "May 14, 2012"],
] as const

export function AttributePage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="attribute" className="pb-8">
      <ComponentPageHeader
        title="Attribute"
        description="Token-built description-list component for key-value rows, detail cards, metadata panels, RTL layouts, copyable values, loading states, and compact two-column summaries."
      />

      <div className="-mt-4 mb-8 flex flex-wrap gap-2">
        <SummaryChip label="Layouts" value={String(attributeLayouts.length)} />
        <SummaryChip label="Densities" value={String(attributeDensities.length)} />
        <SummaryChip label="Examples" value={String(attributeExamples.length)} />
        <SummaryChip label="RTL" value="Ready" tone="success" />
        <SummaryChip label="Tokens" value="Only" tone="neutral" />
      </div>

      <DocsAnchorNav items={attributeDocNavItems} />

      <AttributeDocsPreview />
      <AttributeInstallationDocs />
      <AttributeUsageDocs />
      <AttributeExamplesDocs />
      <AttributeCompositionDocs />
      <AttributeApiReference />
      <AttributeZoomInspector direction={direction} tokens={tokens} />
      <AttributeVisualReference />
    </section>
  )
}

function AttributeDocsPreview() {
  return (
    <DocsSection
      id="attribute-preview"
      title="Preview"
      description="The common Attribute composition is shown first, with header, simple rows, link value, and badge value."
    >
      <DocsExampleCard
        id="attribute-main-example"
        title="Company Profile"
        description="A Figma-matched card surface with a heading and tokenized key-value rows."
        code={attributePreviewCode}
        defaultView="preview"
      >
        <BasicAttributeCard className="w-full max-w-xl" />
      </DocsExampleCard>
    </DocsSection>
  )
}

function AttributeInstallationDocs() {
  return (
    <DocsSection
      id="attribute-installation"
      title="Installation"
      description="Install the registry item and import the component parts from your UI folder."
    >
      <div className="grid gap-4">
        <DocsCodePanel title="CLI" code={attributeInstallCode} language="bash" />
        <DocsCodePanel title="Imports" code={attributeImportCode} />
      </div>
    </DocsSection>
  )
}

function AttributeUsageDocs() {
  return (
    <DocsSection
      id="attribute-usage"
      title="Usage"
      description="Use semantic dl, dt, and dd slots through AttributeList and AttributeItem."
    >
      <DocsCodePanel title="Basic Usage" code={attributeUsageCode} />
    </DocsSection>
  )
}

function AttributeExamplesDocs() {
  return (
    <DocsSection
      id="attribute-examples"
      title="Examples"
      description="Use the same primitive for alignment variants, status values, copyable values, rich rows, and RTL."
    >
      <div className="grid gap-5">
        <DocsExampleCard
          id="attribute-example-layouts"
          title="Layouts"
          description="Inline, right-aligned, stacked, and two-column layouts map to the Figma Attribute Card variants."
          code={attributeLayoutsCode}
        >
          <div className="grid w-full gap-4 lg:grid-cols-2">
            <CompactAttributeCard title="Left align" layout="inline" />
            <CompactAttributeCard title="Right align" layout="end" />
            <CompactAttributeCard title="Stacked" layout="stacked" />
            <CompactAttributeCard title="Two column" layout="two-column" />
          </div>
        </DocsExampleCard>

        <DocsExampleCard
          id="attribute-example-content"
          title="Rich Values"
          description="Values are slots, so rows can hold badges, action buttons, file links, and custom progress content."
          code={attributeContentCode}
        >
          <StatusAttributeCard className="w-full max-w-xl" />
        </DocsExampleCard>

        <DocsExampleCard
          id="attribute-example-rtl"
          title="RTL"
          description="Direction is inherited, so the grid and text alignment mirror without physical left or right classes."
          code={attributeRtlCode}
        >
          <RtlAttributeCard className="w-full max-w-xl" />
        </DocsExampleCard>
      </div>
    </DocsSection>
  )
}

function AttributeCompositionDocs() {
  return (
    <DocsSection
      id="attribute-composition"
      title="Composition"
      description="Attribute keeps row content open-ended, so product detail cards can compose existing Banhaten primitives."
    >
      <div className="grid gap-5 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <DocsCodePanel title="Detail Card" code={attributeCompositionCode} />
        <DetailAttributeCard />
      </div>
    </DocsSection>
  )
}

function AttributeApiReference() {
  return (
    <DocsSection
      id="attribute-api"
      title="API Reference"
      description="Attribute exposes small semantic parts, keeping layout variants on the list and content in row slots."
    >
      <div className="grid gap-8">
        <ApiTable rows={attributePropRows} />
        <RegistryComponentRtlApi componentId="attribute" />
      </div>
    </DocsSection>
  )
}

function AttributeZoomInspector({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  const [layout, setLayout] = React.useState<AttributeLayout>("inline")
  const [density, setDensity] = React.useState<AttributeDensity>("default")
  const [dividers, setDividers] = React.useState(true)
  const [bordered, setBordered] = React.useState(false)
  const [zoom, setZoom] = React.useState(1.5)
  const selectedLayout =
    attributeLayouts.find((item) => item.id === layout) || attributeLayouts[0]
  const selectedDensity =
    attributeDensities.find((item) => item.id === density) ||
    attributeDensities[1]

  return (
    <section id="attribute-inspector" className="border-b border-border py-8">
      <ComponentInspector
        id="attribute-inspector-panel"
        description="Inspect one Attribute card at a larger scale with layout, density, dividers, and bordered row treatment."
        canvasTitle="Attribute Canvas"
        canvasSummary={`${selectedLayout.label} / ${selectedDensity.label}`}
        selectedNode="Attribute"
        controls={
          <>
            <ControlGroup label="Layout">
              {attributeLayouts.map((item) => (
                <Button
                  key={item.id}
                  type="button"
                  variant={layout === item.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setLayout(item.id)}
                >
                  {item.label}
                </Button>
              ))}
            </ControlGroup>
            <ControlGroup label="Density">
              {attributeDensities.map((item) => (
                <Button
                  key={item.id}
                  type="button"
                  variant={density === item.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setDensity(item.id)}
                >
                  {item.label}
                </Button>
              ))}
            </ControlGroup>
            <ControlGroup label="Frame">
              <Button
                type="button"
                variant={dividers ? "default" : "outline"}
                size="sm"
                onClick={() => setDividers((value) => !value)}
              >
                Dividers
              </Button>
              <Button
                type="button"
                variant={bordered ? "default" : "outline"}
                size="sm"
                onClick={() => setBordered((value) => !value)}
              >
                Bordered
              </Button>
            </ControlGroup>
            <ZoomControl value={zoom} onChange={setZoom} />
          </>
        }
        properties={
          <>
            <PropertySection title="Component">
              <InspectorPropertyRows
                rows={[
                  ["Layout", selectedLayout.label],
                  ["Density", selectedDensity.label],
                  ["Direction", direction.toUpperCase()],
                  ["Dividers", dividers ? "true" : "false"],
                  ["Bordered", bordered ? "true" : "false"],
                ]}
              />
            </PropertySection>

            <PropertySection title="Tokens">
              <InspectorPropertyRows
                rows={[
                  ["Surface", tokens["--bh-bg-default"] || "-"],
                  ["Border", tokens["--bh-border-subtle"] || "-"],
                  ["Radius", tokens["--bh-radius-2xl-12"] || "-"],
                  ["Row padding", selectedDensity.rowPadding],
                  ["Label width", "220px"],
                ]}
              />
            </PropertySection>
          </>
        }
      >
        <ZoomStage zoom={zoom} baseWidth={520} baseHeight={420}>
          <div dir={direction} className="w-[520px]">
            <AttributeCard>
              <AttributeHeader
                title="Company profile"
                description="Inspectable description-list component."
                icon={<BriefcaseBusinessIcon aria-hidden="true" />}
              />
              <AttributeList
                bordered={bordered}
                density={density}
                dividers={dividers}
                layout={layout}
              >
                <AttributeItem label="Name">Acme Corporation</AttributeItem>
                <AttributeItem label="Type">Business</AttributeItem>
                <AttributeItem label="Website">
                  <AttributeLink href="#attribute">acme.com</AttributeLink>
                </AttributeItem>
                <AttributeItem label="Status">
                  <Badge color="green" type="dot">
                    Active
                  </Badge>
                </AttributeItem>
                <AttributeItem label="Founded" fullSpan={layout === "two-column"}>
                  May 14, 2012
                </AttributeItem>
              </AttributeList>
            </AttributeCard>
          </div>
        </ZoomStage>
      </ComponentInspector>
    </section>
  )
}

function AttributeVisualReference() {
  return (
    <section id="attribute-matrix" className="pt-8">
      <SectionHeader
        title="Visual Reference"
        description="Common description-list examples from the reference screen, built from the installed Attribute component and existing tokens."
      />
      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <CompactAttributeCard title="Default" layout="inline" />
        <CompactAttributeCard title="Right Align" layout="end" />
        <CompactAttributeCard title="Vertical" layout="stacked" />
        <CompactAttributeCard title="Two Column" layout="two-column" />
        <CompactAttributeCard title="Bordered" layout="inline" bordered />
        <CompactAttributeCard title="Compact Density" layout="inline" density="compact" />
        <StatusAttributeCard title="With Status Value" />
        <CopyableAttributeCard />
        <EmptyAttributeCard />
        <LoadingAttributeCard />
        <DetailAttributeCard />
        <TruncatedAttributeCard />
        <IconAttributeCard />
        <AttachmentAttributeCard />
        <RtlAttributeCard />
      </div>

      <div className="mt-8 rounded-md border border-border bg-card p-4">
        <h3 className="text-sm font-semibold">Token Coverage</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {attributeTokenNames.map((token) => (
            <span
              key={token}
              className="rounded-md border border-border bg-background px-2 py-1 text-xs text-muted-foreground"
            >
              {token}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

function BasicAttributeCard({ className }: { className?: string }) {
  return (
    <AttributeCard className={className}>
      <AttributeHeader
        title="Company profile"
        description="Key-value information in a scannable card."
        icon={<BriefcaseBusinessIcon aria-hidden="true" />}
      />
      <AttributeList>
        <AttributeItem label="Name">Banhaten</AttributeItem>
        <AttributeItem label="Location">Remote</AttributeItem>
        <AttributeItem label="Website">
          <AttributeLink href="https://banhaten.com">banhaten.com</AttributeLink>
        </AttributeItem>
        <AttributeItem label="Industry">
          <Badge>Design</Badge>
        </AttributeItem>
      </AttributeList>
    </AttributeCard>
  )
}

function CompactAttributeCard({
  bordered = false,
  density = "default",
  layout,
  title,
}: {
  bordered?: boolean
  density?: AttributeDensity
  layout: AttributeLayout
  title: string
}) {
  return (
    <AttributeCard>
      <h3 className="mb-2 text-sm font-semibold text-[var(--bh-content-default)]">
        {title}
      </h3>
      <AttributeList bordered={bordered} density={density} dividers layout={layout}>
        {sampleRows.map(([label, value]) => (
          <AttributeItem key={label} label={label}>
            {value}
          </AttributeItem>
        ))}
        <AttributeItem label="Website" fullSpan={layout === "two-column"}>
          <AttributeLink href="#attribute">acme.com</AttributeLink>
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
      <AttributeList layout="end" dividers>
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
      <AttributeList labelWidth="116px" dividers>
        {[
          ["API Key", "sk_live_************1234"],
          ["User ID", "usr_8f3a9c2b1d"],
          ["Order ID", "ord_3H9kLm2nPq"],
          ["Invoice #", "INV-2024-00123"],
        ].map(([label, value]) => (
          <AttributeItem key={label} label={label} truncate>
            {value}
            <Button aria-label={`Copy ${label}`} size="icon-xs" variant="outline">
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
      <AttributeList layout="end" dividers>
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
      <AttributeList layout="end" dividers>
        {["Name", "Type", "Industry", "Employees", "Founded"].map((label) => (
          <AttributeItem key={label} label={label} valueAlign="end">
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
      <AttributeList layout="end" bordered dividers labelWidth="112px">
        <AttributeItem label="Project">Website Redesign</AttributeItem>
        <AttributeItem label="Owner">Jane Doe</AttributeItem>
        <AttributeItem label="Status">
          <Badge color="green" type="dot">
            In progress
          </Badge>
        </AttributeItem>
        <AttributeItem label="Due date">Jun 30, 2024</AttributeItem>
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
      <AttributeList labelWidth="112px" dividers>
        <AttributeItem label="Description" truncate>
          This is a very long description that does not fit inside the row.
        </AttributeItem>
        <AttributeItem label="File path" truncate>
          /Users/janedoe/Documents/Projects/Acme/website-redesign
        </AttributeItem>
        <AttributeItem label="Token" truncate>
          eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9
        </AttributeItem>
        <AttributeItem label="URL" truncate>
          https://app.acme.com/projects/website-redesign/details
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
      <AttributeList layout="end" dividers>
        <AttributeItem label="الاسم">شركة أكمي</AttributeItem>
        <AttributeItem label="النوع">عمل تجاري</AttributeItem>
        <AttributeItem label="الصناعة">برمجيات</AttributeItem>
        <AttributeItem label="الموظفون">1,240</AttributeItem>
        <AttributeItem label="تاريخ التأسيس">May 14, 2012</AttributeItem>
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
      <AttributeList labelWidth="132px" dividers>
        <AttributeItem
          label={
            <span className="inline-flex items-center gap-[var(--bh-space-md-8)]">
              <MapPinIcon className="size-[var(--bh-space-4xl-20)]" />
              Location
            </span>
          }
        >
          San Francisco, CA
        </AttributeItem>
        <AttributeItem
          label={
            <span className="inline-flex items-center gap-[var(--bh-space-md-8)]">
              <GlobeIcon className="size-[var(--bh-space-4xl-20)]" />
              Website
            </span>
          }
        >
          <AttributeLink href="#attribute">acme.com</AttributeLink>
        </AttributeItem>
        <AttributeItem
          label={
            <span className="inline-flex items-center gap-[var(--bh-space-md-8)]">
              <FileTextIcon className="size-[var(--bh-space-4xl-20)]" />
              Support
            </span>
          }
        >
          support@acme.com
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
      className="inline-flex min-w-0 items-center gap-[var(--bh-space-xxs-2)] text-[var(--bh-content-link)] outline-none hover:text-[var(--bh-content-link-hover)] focus-visible:rounded-sm focus-visible:shadow-[var(--shadow-button-focus)]"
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
        className="size-[var(--bh-space-4xl-20)] shrink-0 text-[var(--bh-content-muted)]"
      />
      <span className="min-w-0 truncate">{name}</span>
    </span>
  )
}

function AttachmentAttributeCard() {
  return (
    <AttributeCard>
      <AttributeHeader title="Attachments" description="Files as rich values." />
      <AttributeList layout="stacked">
        <AttributeItem label="Files" valueAlign="stretch">
          <div className="w-full overflow-hidden rounded-[var(--bh-radius-lg-8)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)] shadow-[var(--shadow-component-default)]">
            <div className="flex items-center justify-between gap-[var(--bh-space-xl-12)] border-b border-[var(--bh-border-subtle)] px-[var(--bh-space-lg-10)] py-[var(--bh-space-md-8)]">
              <FileRow name="file-name.pdf" />
              <AttributeLink href="#attribute">Download</AttributeLink>
            </div>
            <div className="flex items-center justify-between gap-[var(--bh-space-xl-12)] px-[var(--bh-space-lg-10)] py-[var(--bh-space-md-8)]">
              <FileRow name="second-file-name.pdf" />
              <AttributeLink href="#attribute">Download</AttributeLink>
            </div>
          </div>
        </AttributeItem>
      </AttributeList>
    </AttributeCard>
  )
}
