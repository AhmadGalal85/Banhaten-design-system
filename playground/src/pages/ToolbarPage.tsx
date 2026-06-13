import * as React from "react"
import { DownloadIcon, FilterIcon, PlusIcon } from "lucide-react"

import {
  Toolbar,
  ToolbarBadge,
  ToolbarButton,
  ToolbarFilterButton,
  ToolbarMoreButton,
  ToolbarSearch,
  ToolbarSection,
  ToolbarSelect,
  ToolbarText,
} from "@/components/ui/toolbar"
import { cn } from "@/lib/utils"
import {
  ComponentInspector,
  ComponentPageHeader,
  InspectorSelect,
  PropertyRow,
  PropertySection,
  resolveTokenValue,
  SummaryChip,
  TokenReadout,
  ZoomControl,
  ZoomStage,
  type Direction,
} from "./shared/inspector"
import {
  ApiTable,
  DocsAnchorNav,
  DocsCodePanel,
  DocsDataTable,
  DocsExampleCard,
  DocsSection,
  InlineCode,
  type DocsAnchorNavItem,
} from "./shared/docs"
import {
  toolbarBreakpoints,
  toolbarButtonVariants as toolbarButtonVariantSpecs,
  toolbarControlWidths,
  toolbarDirections,
  toolbarParts,
  toolbarStyles,
  toolbarTokenNames,
  type ToolbarBreakpoint,
  type ToolbarDirection,
  type ToolbarStyleId,
} from "./shared/specs"

const toolbarDocNavItems = [
  { label: "Preview", href: "#toolbar-preview" },
  { label: "Installation", href: "#toolbar-installation" },
  { label: "Usage", href: "#toolbar-usage" },
  { label: "Examples", href: "#toolbar-examples" },
  { label: "Composition", href: "#toolbar-composition" },
  { label: "API Reference", href: "#toolbar-api" },
  { label: "Inspector", href: "#toolbar-inspector" },
  { label: "Visual Reference", href: "#toolbar-matrix" },
] satisfies DocsAnchorNavItem[]

const toolbarInstallCode = `npx banhaten add toolbar`

const toolbarUsageCode = `import {
  Toolbar,
  ToolbarButton,
  ToolbarFilterButton,
  ToolbarSearch,
  ToolbarSection,
  ToolbarSelect,
} from "@/components/ui/toolbar"

export function Example() {
  return (
    <Toolbar layout="split" wrap>
      <ToolbarSection grow wrap>
        <ToolbarSearch aria-label="Search objects" />
        <ToolbarSelect value="Status" />
        <ToolbarSelect value="Owner" />
        <ToolbarFilterButton />
      </ToolbarSection>
      <ToolbarSection align="end" wrap>
        <ToolbarButton variant="soft">Export</ToolbarButton>
        <ToolbarButton>Create Object</ToolbarButton>
      </ToolbarSection>
    </Toolbar>
  )
}`

const toolbarImportCode = `import {
  Toolbar,
  ToolbarBadge,
  ToolbarButton,
  ToolbarFilterButton,
  ToolbarIconButton,
  ToolbarMoreButton,
  ToolbarSearch,
  ToolbarSection,
  ToolbarSelect,
  ToolbarSpacer,
  ToolbarText,
} from "@/components/ui/toolbar"`

const toolbarPreviewCode = `import { DownloadIcon, PlusIcon } from "lucide-react"

import {
  Toolbar,
  ToolbarButton,
  ToolbarFilterButton,
  ToolbarMoreButton,
  ToolbarSearch,
  ToolbarSection,
  ToolbarSelect,
} from "@/components/ui/toolbar"

export function ToolbarPreview() {
  return (
    <Toolbar layout="split" wrap>
      <ToolbarSection grow wrap>
        <ToolbarSearch aria-label="Search objects" />
        <ToolbarSelect value="Status" />
        <ToolbarSelect value="Owner" />
        <ToolbarFilterButton />
      </ToolbarSection>
      <ToolbarSection align="end" wrap>
        <ToolbarMoreButton />
        <ToolbarButton variant="soft">
          <DownloadIcon data-icon="inline-start" />
          Export
        </ToolbarButton>
        <ToolbarButton>
          <PlusIcon data-icon="inline-start" />
          Create Object
        </ToolbarButton>
      </ToolbarSection>
    </Toolbar>
  )
}`

const toolbarSelectionExampleCode = `<Toolbar layout="split" wrap>
  <ToolbarSection grow wrap>
    <ToolbarSearch aria-label="Search selected rows" />
    <ToolbarButton variant="link">Clear filters</ToolbarButton>
    <ToolbarBadge>24 selected</ToolbarBadge>
  </ToolbarSection>
  <ToolbarSection align="end" wrap>
    <ToolbarMoreButton />
    <ToolbarButton variant="soft">Export selected</ToolbarButton>
    <ToolbarButton>Bulk Edit</ToolbarButton>
  </ToolbarSection>
</Toolbar>`

const toolbarChipExampleCode = `<Toolbar wrap>
  <ToolbarSection wrap>
    <ToolbarButton>Filter 1</ToolbarButton>
    <ToolbarButton variant="soft">Filter</ToolbarButton>
    <ToolbarButton variant="soft">Filter</ToolbarButton>
    <ToolbarButton variant="soft">
      <FilterIcon data-icon="inline-start" />
      Filters - 1
    </ToolbarButton>
    <ToolbarButton variant="link">Clear</ToolbarButton>
  </ToolbarSection>
</Toolbar>`

const toolbarSegmentExampleCode = `<Toolbar layout="split" wrap>
  <ToolbarSection wrap>
    <ToolbarText>Filter by</ToolbarText>
    <ToolbarSelect value="Label" />
    <ToolbarButton variant="soft">More filters</ToolbarButton>
    <ToolbarButton variant="ghost">Save segment</ToolbarButton>
  </ToolbarSection>
  <ToolbarSection align="end" grow>
    <ToolbarSearch aria-label="Search segment" />
  </ToolbarSection>
</Toolbar>`

const toolbarRtlExampleCode = `<Toolbar dir="rtl" layout="split" wrap>
  <ToolbarSection grow wrap>
    <ToolbarSearch aria-label="\\u0628\\u062d\\u062b" placeholder="\\u0628\\u062d\\u062b..." />
    <ToolbarSelect value="\\u0627\\u0644\\u062d\\u0627\\u0644\\u0629" />
    <ToolbarSelect value="\\u0627\\u0644\\u0645\\u0627\\u0644\\u0643" />
    <ToolbarFilterButton label="\\u0627\\u0644\\u0641\\u0644\\u0627\\u062a\\u0631" />
  </ToolbarSection>
  <ToolbarSection align="end" wrap>
    <ToolbarButton variant="soft">\\u062a\\u0635\\u062f\\u064a\\u0631</ToolbarButton>
    <ToolbarButton>\\u0625\\u0646\\u0634\\u0627\\u0621</ToolbarButton>
  </ToolbarSection>
</Toolbar>`

const toolbarCompositionCode = `type FilterField = {
  id: string
  label: string
  value: string
}

function DataToolbar({
  fields,
  selectedCount,
}: {
  fields: FilterField[]
  selectedCount: number
}) {
  return (
    <Toolbar layout="split" wrap>
      <ToolbarSection grow wrap>
        <ToolbarSearch aria-label="Search records" />
        {fields.map((field) => (
          <ToolbarSelect key={field.id} value={field.value || field.label} />
        ))}
        <ToolbarFilterButton />
      </ToolbarSection>
      <ToolbarSection align="end" wrap>
        {selectedCount > 0 && <ToolbarBadge>{selectedCount} selected</ToolbarBadge>}
        <ToolbarButton variant="soft">Export</ToolbarButton>
        <ToolbarButton>Create Object</ToolbarButton>
      </ToolbarSection>
    </Toolbar>
  )
}`

const toolbarApiRows = [
  {
    name: "Toolbar",
    type: 'React.ComponentProps<"div"> & { layout?: "inline" | "split" | "stack" | "wrap"; wrap?: boolean }',
    defaultValue: 'layout="inline", role="toolbar"',
    description:
      "Root layout surface. Use split for start/end groups, stack for mobile rows, and wrap when filters can move to the next line.",
  },
  {
    name: "ToolbarSection",
    type: 'React.ComponentProps<"div"> & { align?: "start" | "center" | "end" | "between"; grow?: boolean; stack?: boolean; wrap?: boolean }',
    defaultValue: 'align="start"',
    description:
      "Groups related toolbar children so search, fields, actions, and summaries keep Figma spacing.",
  },
  {
    name: "ToolbarSearch",
    type: 'Omit<React.ComponentProps<"input">, "size" | "width"> & { width?: "compact" | "default" | "full" | "auto"; icon?: React.ReactNode }',
    defaultValue: 'width="default"',
    description:
      "Tokenized search control with input height, radius, typography, placeholder color, and focus ring.",
  },
  {
    name: "ToolbarSelect",
    type: 'React.ComponentProps<"button"> & { width?: "compact" | "default" | "full" | "auto"; value?: React.ReactNode; placeholder?: React.ReactNode }',
    defaultValue: 'width="compact"',
    description:
      "Button-backed field trigger for toolbar filters. Wire it to a menu, popover, or native listbox in product code.",
  },
  {
    name: "ToolbarButton",
    type: 'React.ComponentProps<"button"> & { variant?: "default" | "soft" | "outline" | "ghost" | "link"; size?: "sm" | "default" | "icon-sm" | "icon"; asChild?: boolean }',
    defaultValue: 'variant="soft", size="default"',
    description:
      "Action primitive that follows Button construction, including Slot support and automatic text-label wrapping.",
  },
  {
    name: "ToolbarBadge",
    type: 'React.ComponentProps<"span"> & { variant?: "neutral" | "brand"; asChild?: boolean }',
    defaultValue: 'variant="neutral"',
    description:
      "Compact count or state badge for selected rows, applied filters, and saved segment metadata.",
  },
]

const toolbarRtlRows = [
  {
    name: "dir",
    type: '"ltr" | "rtl"',
    defaultValue: "inherited",
    description:
      "Toolbar, sections, search, selects, text, and buttons inherit document direction. Set dir on Toolbar for nested RTL islands.",
  },
  {
    name: "dir=auto labels",
    type: "string | number children",
    defaultValue: "enabled",
    description:
      "Text labels in buttons, badges, select values, and user-entered search text can choose their own text direction.",
  },
  {
    name: "data-rtl-flip",
    type: '"true"',
    defaultValue: "manual",
    description:
      "Directional icons inside ToolbarButton use the same icon-flip attribute as Button when a product action needs mirroring.",
  },
]

export function ToolbarPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <>
      <ComponentPageHeader
        title="Toolbar"
        description="Filter Toolbar from the Figma component set, built as a token-only compound primitive for search, fields, chips, summaries, and actions."
      />

      <div className="mb-8 flex flex-wrap gap-2">
        <SummaryChip label="Registry" value="Core" tone="success" />
        <SummaryChip label="Figma" value="Filter Toolbar / 8 styles" />
        <SummaryChip label="Breakpoints" value="Desktop + Mobile" />
        <SummaryChip label="Direction" value="LTR + RTL" />
      </div>

      <DocsAnchorNav items={toolbarDocNavItems} />

      <DocsSection
        id="toolbar-preview"
        title="Preview"
        description="The default preview maps the Style 02 desktop toolbar: search and fields at the start, overflow/export/create actions at the end."
      >
        <DocsExampleCard
          id="toolbar-preview-card"
          title="Filter toolbar with actions"
          description="A responsive split toolbar using search, select triggers, icon buttons, and action buttons."
          code={toolbarPreviewCode}
        >
          <div className="w-full">
            <ToolbarPattern
              breakpoint="desktop"
              direction={direction}
              styleId="style-02"
            />
          </div>
        </DocsExampleCard>
      </DocsSection>

      <DocsSection
        id="toolbar-installation"
        title="Installation"
        description="Install the Toolbar primitive from the registry. It does not install other Banhaten UI components."
      >
        <div className="grid gap-4">
          <DocsCodePanel code={toolbarInstallCode} language="bash" title="CLI" />
          <DocsCodePanel code={toolbarImportCode} title="Imports" />
        </div>
      </DocsSection>

      <DocsSection
        id="toolbar-usage"
        title="Usage"
        description="Compose the root with semantic sections, then add search, select triggers, icon buttons, summaries, and actions as needed."
      >
        <DocsCodePanel code={toolbarUsageCode} title="Basic usage" />
      </DocsSection>

      <DocsSection
        id="toolbar-examples"
        title="Examples"
        description="Common product toolbar states from the Figma set: selection actions, filter chips, saved segments, and RTL."
      >
        <div className="grid gap-4">
          <DocsExampleCard
            id="toolbar-selection-example"
            title="Selection actions"
            description="Clear link, selected-count badge, overflow, export selected, and bulk edit."
            code={toolbarSelectionExampleCode}
          >
            <ToolbarPattern
              breakpoint="desktop"
              direction={direction}
              styleId="style-03"
            />
          </DocsExampleCard>

          <DocsExampleCard
            id="toolbar-chip-example"
            title="Filter chips"
            description="Active quick filter, soft filter buttons, applied-filter count, and clear link."
            code={toolbarChipExampleCode}
          >
            <ToolbarPattern
              breakpoint="desktop"
              direction={direction}
              styleId="style-07"
            />
          </DocsExampleCard>

          <DocsExampleCard
            id="toolbar-segment-example"
            title="Saved segment"
            description="Filter-by label, active field, more filters, save segment, and trailing search."
            code={toolbarSegmentExampleCode}
          >
            <ToolbarPattern
              breakpoint="desktop"
              direction={direction}
              styleId="style-08"
            />
          </DocsExampleCard>

          <DocsExampleCard
            id="toolbar-rtl-example"
            title="RTL toolbar"
            description="The same construction mirrors by direction without alternate component APIs."
            code={toolbarRtlExampleCode}
          >
            <ToolbarPattern breakpoint="desktop" direction="rtl" styleId="style-02" />
          </DocsExampleCard>
        </div>
      </DocsSection>

      <DocsSection
        id="toolbar-composition"
        title="Composition"
        description="Keep domain state outside the primitive. Map filters, selected counts, and commands into the Toolbar slots."
      >
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.6fr)]">
          <DocsCodePanel code={toolbarCompositionCode} title="Composed data toolbar" />
          <div className="rounded-lg border border-border bg-background p-4">
            <h3 className="text-sm font-semibold">Parts</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {toolbarParts.map((part) => (
                <span
                  key={part}
                  className="rounded-md border border-border bg-muted px-2 py-1 text-xs font-medium"
                >
                  {part}
                </span>
              ))}
            </div>
          </div>
        </div>
      </DocsSection>

      <DocsSection
        id="toolbar-api"
        title="API Reference"
        description="Toolbar exposes layout primitives and field/action slots rather than product-specific filter logic."
      >
        <div className="grid gap-8">
          <div className="min-w-0">
            <h3 className="text-lg font-semibold tracking-normal">Components</h3>
            <ApiTable rows={toolbarApiRows} />
          </div>

          <div className="min-w-0">
            <h3 className="text-lg font-semibold tracking-normal">
              Button Variants
            </h3>
            <DocsDataTable
              columns={[
                {
                  id: "name",
                  header: "Name",
                  render: (variant) => <InlineCode>{variant.id}</InlineCode>,
                },
                {
                  id: "label",
                  header: "Label",
                  render: (variant) => variant.label,
                },
                {
                  id: "description",
                  header: "Description",
                  cellClassName: "text-muted-foreground",
                  render: (variant) => variant.description,
                },
              ]}
              getRowKey={(variant) => variant.id}
              minWidth="640px"
              rows={toolbarButtonVariantSpecs}
            />
          </div>

          <div className="min-w-0">
            <h3 className="text-lg font-semibold tracking-normal">
              Control Widths
            </h3>
            <DocsDataTable
              columns={[
                {
                  id: "name",
                  header: "Name",
                  render: (width) => <InlineCode>{width.id}</InlineCode>,
                },
                {
                  id: "label",
                  header: "Label",
                  render: (width) => width.label,
                },
                {
                  id: "token",
                  header: "Token",
                  cellClassName: "text-muted-foreground",
                  render: (width) => width.token,
                },
              ]}
              getRowKey={(width) => width.id}
              minWidth="560px"
              rows={toolbarControlWidths}
            />
          </div>

          <div className="min-w-0">
            <h3 id="toolbar-rtl-api" className="text-lg font-semibold tracking-normal">
              RTL And Direction
            </h3>
            <ApiTable rows={toolbarRtlRows} />
          </div>
        </div>
      </DocsSection>

      <ToolbarZoomInspector direction={direction} tokens={tokens} />

      <DocsSection
        id="toolbar-matrix"
        title="Visual Reference"
        description="All eight Figma toolbar styles are rendered from the same primitive parts across desktop and mobile."
      >
        <ToolbarVisualMatrix direction={direction} />
      </DocsSection>
    </>
  )
}

function ToolbarZoomInspector({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  const [styleId, setStyleId] = React.useState<ToolbarStyleId>("style-02")
  const [breakpoint, setBreakpoint] =
    React.useState<ToolbarBreakpoint>("desktop")
  const [previewDirection, setPreviewDirection] =
    React.useState<ToolbarDirection>(direction)
  const [zoom, setZoom] = React.useState(1.15)
  const [openSelect, setOpenSelect] = React.useState<string | null>(null)
  const selectedStyle =
    toolbarStyles.find((style) => style.id === styleId) || toolbarStyles[0]
  const selectedBreakpoint =
    toolbarBreakpoints.find((item) => item.id === breakpoint) ||
    toolbarBreakpoints[0]
  const baseWidth = breakpoint === "mobile" ? 390 : 960
  const baseHeight = breakpoint === "mobile" ? 276 : 148

  React.useEffect(() => {
    setPreviewDirection(direction)
  }, [direction])

  return (
    <ComponentInspector
      id="toolbar-inspector"
      title="Inspector"
      description="Zoom into each Figma style and inspect the token contract behind toolbar layout, controls, actions, and RTL."
      canvasTitle={selectedStyle.label}
      canvasSummary={`${selectedBreakpoint.label} / ${previewDirection.toUpperCase()} / ${selectedStyle.figmaNodes[breakpoint][previewDirection]}`}
      selectedNode="Toolbar"
      controls={
        <>
          <InspectorSelect
            label="Style"
            value={styleId}
            options={toolbarStyles.map((style) => ({
              value: style.id,
              label: style.label,
            }))}
            open={openSelect === "style"}
            onChange={(value) => setStyleId(value as ToolbarStyleId)}
            onOpenChange={(open) => setOpenSelect(open ? "style" : null)}
          />
          <InspectorSelect
            label="Breakpoint"
            value={breakpoint}
            options={toolbarBreakpoints.map((item) => ({
              value: item.id,
              label: item.label,
            }))}
            open={openSelect === "breakpoint"}
            onChange={(value) => setBreakpoint(value as ToolbarBreakpoint)}
            onOpenChange={(open) => setOpenSelect(open ? "breakpoint" : null)}
          />
          <InspectorSelect
            label="Direction"
            value={previewDirection}
            options={toolbarDirections.map((item) => ({
              value: item.id,
              label: item.label,
            }))}
            open={openSelect === "direction"}
            onChange={(value) => setPreviewDirection(value as ToolbarDirection)}
            onOpenChange={(open) => setOpenSelect(open ? "direction" : null)}
          />
          <ZoomControl value={zoom} onChange={setZoom} min={0.75} max={2.5} />
        </>
      }
      properties={
        <>
          <PropertySection title="Figma">
            <PropertyRow label="Component" value="Filter Toolbar" />
            <PropertyRow label="Style" value={selectedStyle.label} />
            <PropertyRow label="Node" value={selectedStyle.figmaNodes[breakpoint][previewDirection]} />
            <PropertyRow label="Breakpoint" value={selectedBreakpoint.label} />
          </PropertySection>
          <PropertySection title="Layout">
            <PropertyRow label="Gap" value="12px / 16px" token="--bh-space-xl-12 / --bh-space-3xl-16" />
            <PropertyRow label="Height" value="36px / 40px" token="--bh-input-lg-height / --bh-button-group-md-height" />
            <PropertyRow label="Radius" value={resolveTokenValue(tokens, "--bh-input-radius")} token="--bh-input-radius" />
          </PropertySection>
          <PropertySection title="Tokens">
            <TokenReadout
              rows={toolbarTokenNames.slice(0, 12).map((token) => [
                token.replace("--bh-", ""),
                resolveTokenValue(tokens, token),
              ])}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage
        baseHeight={baseHeight}
        baseWidth={baseWidth}
        direction={previewDirection}
        zoom={zoom}
      >
        <ToolbarPattern
          breakpoint={breakpoint}
          direction={previewDirection}
          styleId={styleId}
        />
      </ZoomStage>
    </ComponentInspector>
  )
}

function ToolbarVisualMatrix({ direction }: { direction: Direction }) {
  return (
    <div className="grid gap-4">
      {toolbarStyles.map((style) => (
        <article
          key={style.id}
          className="min-w-0 overflow-hidden rounded-lg border border-border bg-background"
        >
          <div className="border-b border-border px-4 py-4">
            <h3 className="text-sm font-semibold">{style.label}</h3>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              {style.summary}
            </p>
          </div>
          <div className="grid gap-4 p-4 xl:grid-cols-[minmax(0,1fr)_26rem]">
            <div className="min-w-0 overflow-auto rounded-md border border-border bg-muted/20 p-4">
              <ToolbarPattern
                breakpoint="desktop"
                direction={direction}
                styleId={style.id}
              />
            </div>
            <div className="min-w-0 overflow-auto rounded-md border border-border bg-muted/20 p-4">
              <ToolbarPattern
                breakpoint="mobile"
                direction={direction}
                styleId={style.id}
              />
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}

function ToolbarPattern({
  breakpoint,
  direction,
  styleId,
}: {
  breakpoint: ToolbarBreakpoint
  direction: ToolbarDirection
  styleId: ToolbarStyleId
}) {
  const isMobile = breakpoint === "mobile"
  const fieldWidth = isMobile ? "full" : "compact"
  const searchWidth = isMobile ? "full" : "default"
  const rootClassName = isMobile ? "w-[390px] max-w-full" : "w-full"
  const stackClassName = isMobile ? "w-full" : undefined
  const nestedRowClassName = isMobile ? "w-full" : undefined
  const flexFieldClassName = isMobile ? "flex-1" : undefined

  if (styleId === "style-01") {
    return (
      <Toolbar
        aria-label="Style 01 toolbar"
        dir={direction}
        layout={isMobile ? "stack" : "split"}
        wrap={!isMobile}
        className={rootClassName}
      >
        <ToolbarSection grow stack={isMobile} wrap={!isMobile} className={stackClassName}>
          <ToolbarSearch aria-label="Search objects" width={searchWidth} />
          <ToolbarSection wrap className={nestedRowClassName}>
            <ToolbarSelect className={flexFieldClassName} value="Status" width={fieldWidth} />
            <ToolbarSelect className={flexFieldClassName} value="Owner" width={fieldWidth} />
            <ToolbarFilterButton />
          </ToolbarSection>
        </ToolbarSection>
        <ToolbarSection align="end" className={stackClassName}>
          <ToolbarSelect value="Value" width={isMobile ? "full" : "compact"} />
        </ToolbarSection>
      </Toolbar>
    )
  }

  if (styleId === "style-02") {
    return (
      <Toolbar
        aria-label="Style 02 toolbar"
        dir={direction}
        layout={isMobile ? "stack" : "split"}
        wrap={!isMobile}
        className={rootClassName}
      >
        <ToolbarSection grow stack={isMobile} wrap={!isMobile} className={stackClassName}>
          <ToolbarSearch aria-label="Search objects" width={searchWidth} />
          <ToolbarSection wrap className={nestedRowClassName}>
            <ToolbarSelect className={flexFieldClassName} value="Status" width={fieldWidth} />
            <ToolbarSelect className={flexFieldClassName} value="Owner" width={fieldWidth} />
            <ToolbarFilterButton />
          </ToolbarSection>
        </ToolbarSection>
        <ToolbarSection align="end" wrap className={cn(stackClassName, isMobile && "justify-start")}>
          <ToolbarMoreButton />
          <ToolbarButton variant="soft">
            <DownloadIcon data-icon="inline-start" />
            Export
          </ToolbarButton>
          <ToolbarButton>
            <PlusIcon data-icon="inline-start" />
            Create Object
          </ToolbarButton>
        </ToolbarSection>
      </Toolbar>
    )
  }

  if (styleId === "style-03") {
    return (
      <Toolbar
        aria-label="Style 03 toolbar"
        dir={direction}
        layout={isMobile ? "stack" : "split"}
        wrap={!isMobile}
        className={rootClassName}
      >
        <ToolbarSection grow stack={isMobile} wrap={!isMobile} className={stackClassName}>
          <ToolbarSearch aria-label="Search selected rows" width={searchWidth} />
          <ToolbarSection wrap className={nestedRowClassName}>
            <ToolbarButton variant="link">Clear filters</ToolbarButton>
            <ToolbarBadge>24 selected</ToolbarBadge>
          </ToolbarSection>
        </ToolbarSection>
        <ToolbarSection align="end" wrap className={cn(stackClassName, isMobile && "justify-start")}>
          <ToolbarMoreButton />
          <ToolbarButton variant="soft">Export selected</ToolbarButton>
          <ToolbarButton>Bulk Edit</ToolbarButton>
        </ToolbarSection>
      </Toolbar>
    )
  }

  if (styleId === "style-04") {
    return (
      <Toolbar
        aria-label="Style 04 toolbar"
        dir={direction}
        layout={isMobile ? "stack" : "split"}
        wrap={!isMobile}
        className={rootClassName}
      >
        <ToolbarSection grow wrap className={nestedRowClassName}>
          <ToolbarSelect className={flexFieldClassName} value="Status" width={fieldWidth} />
          <ToolbarSelect className={flexFieldClassName} value="Owner" width={fieldWidth} />
          <ToolbarFilterButton />
        </ToolbarSection>
        <ToolbarSection align="end" stack={isMobile} wrap={!isMobile} className={stackClassName}>
          <ToolbarSearch aria-label="Search groups" width={searchWidth} />
          <ToolbarSelect value="Group by Value" width={isMobile ? "full" : "default"} />
        </ToolbarSection>
      </Toolbar>
    )
  }

  if (styleId === "style-05") {
    return (
      <Toolbar
        aria-label="Style 05 toolbar"
        dir={direction}
        layout="stack"
        className={rootClassName}
      >
        <ToolbarSection wrap className={nestedRowClassName}>
          {["Status", "Owner", "Type", "Date", "Priority"].map((value) => (
            <ToolbarSelect
              key={value}
              className={cn(isMobile ? "flex-[1_1_10rem]" : "flex-1")}
              value={value}
              width={isMobile ? "full" : "compact"}
            />
          ))}
        </ToolbarSection>
        <ToolbarSection>
          <ToolbarButton variant="link">Show all filters</ToolbarButton>
        </ToolbarSection>
      </Toolbar>
    )
  }

  if (styleId === "style-06") {
    return (
      <Toolbar
        aria-label="Style 06 toolbar"
        dir={direction}
        layout={isMobile ? "stack" : "wrap"}
        wrap={!isMobile}
        className={rootClassName}
      >
        <ToolbarSection grow wrap className={nestedRowClassName}>
          <ToolbarSelect className={flexFieldClassName} value="Status" width={fieldWidth} />
          <ToolbarSelect className={flexFieldClassName} value="Owner" width={fieldWidth} />
          <ToolbarSelect className={flexFieldClassName} value="Type" width={fieldWidth} />
          <ToolbarFilterButton />
          <ToolbarSearch
            aria-label="Search filtered records"
            className={isMobile ? undefined : "ms-auto"}
            width={searchWidth}
          />
        </ToolbarSection>
      </Toolbar>
    )
  }

  if (styleId === "style-07") {
    return (
      <Toolbar
        aria-label="Style 07 toolbar"
        dir={direction}
        layout="wrap"
        wrap
        className={rootClassName}
      >
        <ToolbarSection wrap>
          <ToolbarButton>Filter 1</ToolbarButton>
          <ToolbarButton variant="soft">Filter</ToolbarButton>
          <ToolbarButton variant="soft">Filter</ToolbarButton>
          <ToolbarButton variant="soft">Filter</ToolbarButton>
          <ToolbarButton variant="soft">
            <FilterIcon data-icon="inline-start" />
            Filters - 1
          </ToolbarButton>
          <ToolbarButton variant="link">Clear</ToolbarButton>
        </ToolbarSection>
      </Toolbar>
    )
  }

  return (
    <Toolbar
      aria-label="Style 08 toolbar"
      dir={direction}
      layout={isMobile ? "stack" : "split"}
      wrap={!isMobile}
      className={rootClassName}
    >
      <ToolbarSection grow wrap className={nestedRowClassName}>
        <ToolbarText>Filter by</ToolbarText>
        <ToolbarSelect className={flexFieldClassName} value="Label" width={fieldWidth} />
        <ToolbarButton variant="soft">More filters</ToolbarButton>
        <ToolbarButton variant="ghost">Save segment</ToolbarButton>
      </ToolbarSection>
      <ToolbarSection align="end" className={stackClassName}>
        <ToolbarSearch aria-label="Search segment" width={searchWidth} />
      </ToolbarSection>
    </Toolbar>
  )
}
