import * as React from "react"

import { Alert } from "@/components/ui/alert"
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
  alertDirections,
  alertLayouts,
  alertMatrixItems,
  alertStatuses,
  alertTokenNames,
  type AlertDirection,
  type AlertLayout,
  type AlertStatus,
} from "./shared/specs"

const alertDocNavItems = [
  { label: "Preview", href: "#alert-preview" },
  { label: "Installation", href: "#alert-installation" },
  { label: "Usage", href: "#alert-usage" },
  { label: "Examples", href: "#alert-examples" },
  { label: "Composition", href: "#alert-composition" },
  { label: "API Reference", href: "#alert-api" },
  { label: "RTL", href: "#alert-rtl-api" },
  { label: "Inspector", href: "#alert-inspector" },
  { label: "Visual Reference", href: "#alert-matrix" },
] satisfies DocsAnchorNavItem[]

const alertInstallCode = `npx banhaten-design-system add alert`

const alertImportCode = `import { Alert } from "@/components/ui/alert"`

const alertUsageCode = `import { Alert } from "@/components/ui/alert"

export function Example() {
  return <Alert status="danger" />
}`

const alertPreviewCode = `<div className="grid gap-4">
  <Alert status="danger" />
  <Alert status="success" />
  <Alert isExpandable status="warning" />
  <Alert dir="rtl" isExpandable status="info" />
</div>`

const alertStatusExampleCode = `<div className="grid gap-4">
  <Alert status="danger" />
  <Alert status="success" />
  <Alert status="warning" />
  <Alert status="info" />
  <Alert status="neutral" />
</div>`

const alertLayoutExampleCode = `<div className="grid gap-4">
  <Alert status="info" />
  <Alert isExpandable status="info" />
</div>`

const alertCompositionCode = `function BillingAlert({ onDismiss }: { onDismiss: () => void }) {
  return (
    <Alert
      actions={[
        { label: "Update payment" },
        { label: "Contact support" },
      ]}
      description="Your renewal needs a valid payment method before the next billing date."
      isExpandable
      onClose={onDismiss}
      status="warning"
      title="Payment method required"
    />
  )
}`

const alertRtlExampleCode = `<Alert
  dir="rtl"
  isExpandable
  status="success"
  title="\\u062a\\u0645 \\u062d\\u0641\\u0638 \\u0627\\u0644\\u062a\\u063a\\u064a\\u064a\\u0631\\u0627\\u062a"
  description="\\u064a\\u0645\\u0643\\u0646\\u0643 \\u0645\\u0631\\u0627\\u062c\\u0639\\u0629 \\u0627\\u0644\\u062a\\u0641\\u0627\\u0635\\u064a\\u0644 \\u0623\\u0648 \\u0627\\u0644\\u0645\\u062a\\u0627\\u0628\\u0639\\u0629 \\u0645\\u0646 \\u0644\\u0648\\u062d\\u0629 \\u0627\\u0644\\u062a\\u062d\\u0643\\u0645."
/>`

const alertPropRows = [
  {
    name: "status",
    type: "AlertStatus",
    defaultValue: "danger",
    description: "Maps the alert to danger, success, warning, info, or neutral semantic tokens.",
  },
  {
    name: "isExpandable",
    type: "boolean",
    defaultValue: "false",
    description: "Switches from the 470 by 56 compact row to the expandable description layout.",
  },
  {
    name: "dir",
    type: "ltr | rtl",
    defaultValue: "ltr",
    description: "Controls physical order, alignment, and localized default copy.",
  },
  {
    name: "title",
    type: "ReactNode",
    defaultValue: "localized",
    description: "Overrides the title copy. The title also accepts children.",
  },
  {
    name: "description",
    type: "ReactNode",
    defaultValue: "localized",
    description: "Expandable body copy. It is hidden in compact alerts.",
  },
  {
    name: "actions",
    type: "AlertAction[]",
    defaultValue: "localized",
    description: "One compact action or two expandable actions rendered as inline action buttons.",
  },
  {
    name: "showActions",
    type: "boolean",
    defaultValue: "true",
    description: "Toggles the action area while preserving the alert geometry.",
  },
  {
    name: "showCloseButton",
    type: "boolean",
    defaultValue: "true",
    description: "Toggles the close affordance.",
  },
  {
    name: "onClose",
    type: "() => void",
    defaultValue: "-",
    description: "Receives close-button clicks.",
  },
]

const rtlRows = [
  {
    name: 'dir="rtl"',
    type: "prop",
    defaultValue: "ltr",
    description: "Mirrors the root flex order and switches to Arabic default copy.",
  },
  {
    name: "expandable RTL height",
    type: "geometry",
    defaultValue: "120px",
    description: "The Figma RTL expandable rows use the shorter 120px height.",
  },
  {
    name: 'dir="auto"',
    type: "text behavior",
    defaultValue: "built in",
    description: "Title and description keep punctuation stable for mixed Arabic and English text.",
  },
]

const rtlTitle = "\u062a\u0645 \u062d\u0641\u0638 \u0627\u0644\u062a\u063a\u064a\u064a\u0631\u0627\u062a"
const rtlDescription =
  "\u064a\u0645\u0643\u0646\u0643 \u0645\u0631\u0627\u062c\u0639\u0629 \u0627\u0644\u062a\u0641\u0627\u0635\u064a\u0644 \u0623\u0648 \u0627\u0644\u0645\u062a\u0627\u0628\u0639\u0629 \u0645\u0646 \u0644\u0648\u062d\u0629 \u0627\u0644\u062a\u062d\u0643\u0645."

export function AlertPage({
  direction,
  tokens,
}: {
  direction: AlertDirection
  tokens: Record<string, string>
}) {
  return (
    <section id="alert" className="pb-8">
      <ComponentPageHeader
        title="Alert"
        description="Contextual feedback primitive with compact and expandable layouts, five semantic statuses, action links, close control, RTL behavior, and the exact Figma matrix reference."
      />

      <div className="-mt-4 mb-8 flex flex-wrap gap-2">
        <SummaryChip label="Statuses" value={String(alertStatuses.length)} />
        <SummaryChip label="Layouts" value={String(alertLayouts.length)} />
        <SummaryChip label="RTL" value="Ready" tone="success" />
        <SummaryChip label="Figma nodes" value={String(alertMatrixItems.length)} tone="neutral" />
      </div>

      <DocsAnchorNav items={alertDocNavItems} />

      <AlertDocsPreview />
      <AlertInstallationDocs />
      <AlertUsageDocs />
      <AlertExamplesDocs />
      <AlertCompositionDocs />
      <AlertApiReference />
      <AlertRtlReference />
      <AlertZoomInspector direction={direction} tokens={tokens} />
      <AlertMatrixReference />
    </section>
  )
}

function AlertDocsPreview() {
  return (
    <DocsSection
      id="alert-preview"
      title="Preview"
      description="The production Alert component rendered across the common compact, expandable, and RTL states."
    >
      <DocsExampleCard
        id="alert-main-example"
        title="Default Alert Set"
        description="Danger, success, warning, and RTL info examples using the installed component."
        code={alertPreviewCode}
        defaultView="preview"
      >
        <div className="grid gap-4">
          <Alert data-audit-alert status="danger" />
          <Alert data-audit-alert status="success" />
          <Alert data-audit-alert isExpandable status="warning" />
          <Alert data-audit-alert dir="rtl" isExpandable status="info" />
        </div>
      </DocsExampleCard>
    </DocsSection>
  )
}

function AlertInstallationDocs() {
  return (
    <DocsSection
      id="alert-installation"
      title="Installation"
      description="Install the registry item and import it from the generated UI folder."
    >
      <div className="grid gap-4">
        <DocsCodePanel title="CLI" code={alertInstallCode} language="bash" />
        <DocsCodePanel title="Imports" code={alertImportCode} />
      </div>
    </DocsSection>
  )
}

function AlertUsageDocs() {
  return (
    <DocsSection
      id="alert-usage"
      title="Usage"
      description="Render Alert with native section props plus Banhaten status, layout, direction, action, and close controls."
    >
      <DocsCodePanel title="Basic Usage" code={alertUsageCode} />
    </DocsSection>
  )
}

function AlertExamplesDocs() {
  return (
    <DocsSection
      id="alert-examples"
      title="Examples"
      description="Use the same primitive for each semantic status, compact rows, expandable details, and RTL copy."
    >
      <div className="grid gap-5">
        <DocsExampleCard
          id="alert-example-statuses"
          title="Statuses"
          description="Five semantic tones from the Figma Alert component set."
          code={alertStatusExampleCode}
        >
          <div className="grid gap-4">
            {alertStatuses.map((status) => (
              <Alert key={status.id} data-audit-alert status={status.id} />
            ))}
          </div>
        </DocsExampleCard>

        <DocsExampleCard
          id="alert-example-layouts"
          title="Layouts"
          description="Compact is 470 by 56; expandable is 500 by 144 in LTR."
          code={alertLayoutExampleCode}
        >
          <div className="grid gap-4">
            <Alert data-audit-alert status="info" />
            <Alert data-audit-alert isExpandable status="info" />
          </div>
        </DocsExampleCard>

        <DocsExampleCard
          id="alert-example-rtl"
          title="RTL"
          description="RTL switches root direction, action order, close placement, and localized default geometry."
          code={alertRtlExampleCode}
        >
          <Alert
            data-audit-alert
            dir="rtl"
            description={rtlDescription}
            isExpandable
            status="success"
            title={rtlTitle}
          />
        </DocsExampleCard>
      </div>
    </DocsSection>
  )
}

function AlertCompositionDocs() {
  return (
    <DocsSection
      id="alert-composition"
      title="Composition"
      description="Alert owns the visual shell, while product behavior stays explicit through action handlers and close callbacks."
    >
      <div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="min-w-0 rounded-lg border border-border bg-background p-4">
          <h3 className="text-sm font-semibold">Pattern Notes</h3>
          <ul className="mt-3 grid gap-2 text-sm leading-6 text-muted-foreground">
            <li>Use compact alerts for short inline feedback and expandable alerts when a description is required.</li>
            <li>Keep actions short. Compact shows one action; expandable shows up to two.</li>
            <li>Use `onClose` for dismissible notices and keep removal state in the parent.</li>
          </ul>
        </div>
        <DocsCodePanel title="Controlled Composition" code={alertCompositionCode} />
      </div>
    </DocsSection>
  )
}

function AlertApiReference() {
  return (
    <DocsSection
      id="alert-api"
      title="API Reference"
      description="Alert props, status tokens, and exact layout dimensions from the Figma node."
    >
      <div className="grid gap-6">
        <ApiTable rows={alertPropRows} />
        <DocsDataTable
          columns={[
            {
              id: "status",
              header: "Status",
              render: (row) => <InlineCode>{row.id}</InlineCode>,
            },
            {
              id: "tone",
              header: "Use",
              cellClassName: "text-muted-foreground",
              render: (row) => row.tone,
            },
            {
              id: "background",
              header: "Background",
              render: (row) => <InlineCode>{row.backgroundToken}</InlineCode>,
            },
            {
              id: "content",
              header: "Content",
              render: (row) => <InlineCode>{row.titleToken}</InlineCode>,
            },
          ]}
          getRowKey={(row) => row.id}
          rows={alertStatuses}
        />
        <DocsDataTable
          columns={[
            {
              id: "layout",
              header: "Layout",
              render: (row) => <InlineCode>{row.id}</InlineCode>,
            },
            {
              id: "size",
              header: "Size",
              render: (row) => `${row.width} x ${row.height}`,
            },
            {
              id: "rtlSize",
              header: "RTL Size",
              render: (row) => `${row.width} x ${row.rtlHeight}`,
            },
            {
              id: "padding",
              header: "Padding",
              render: (row) => row.padding,
            },
            {
              id: "radius",
              header: "Radius",
              render: (row) => row.radius,
            },
          ]}
          getRowKey={(row) => row.id}
          rows={alertLayouts}
        />
      </div>
    </DocsSection>
  )
}

function AlertRtlReference() {
  return (
    <DocsSection
      id="alert-rtl-api"
      title="RTL"
      description="RTL is a first-class prop because the Figma matrix defines separate compact and expandable RTL outputs."
    >
      <DocsDataTable
        columns={[
          {
            id: "name",
            header: "Rule",
            render: (row) => <InlineCode>{row.name}</InlineCode>,
          },
          {
            id: "type",
            header: "Type",
            render: (row) => row.type,
          },
          {
            id: "defaultValue",
            header: "Default",
            render: (row) => row.defaultValue,
          },
          {
            id: "description",
            header: "Description",
            cellClassName: "text-muted-foreground",
            render: (row) => row.description,
          },
        ]}
        getRowKey={(row) => row.name}
        rows={rtlRows}
      />
    </DocsSection>
  )
}

function AlertZoomInspector({
  direction,
  tokens,
}: {
  direction: AlertDirection
  tokens: Record<string, string>
}) {
  const [status, setStatus] = React.useState<AlertStatus>("danger")
  const [layout, setLayout] = React.useState<AlertLayout>("compact")
  const [previewDirection, setPreviewDirection] =
    React.useState<AlertDirection>(direction)
  const [showActions, setShowActions] = React.useState(true)
  const [showCloseButton, setShowCloseButton] = React.useState(true)
  const [zoom, setZoom] = React.useState(1)
  const selectedStatus =
    alertStatuses.find((item) => item.id === status) || alertStatuses[0]
  const selectedLayout =
    alertLayouts.find((item) => item.id === layout) || alertLayouts[0]
  const isExpandable = layout === "expandable"
  const expectedHeight =
    isExpandable && previewDirection === "rtl"
      ? selectedLayout.rtlHeight
      : selectedLayout.height

  return (
    <ComponentInspector
      id="alert-inspector"
      description="Inspect one Alert with status, compact or expandable layout, direction, actions, and close control."
      canvasTitle="Alert Canvas"
      canvasSummary={`${selectedStatus.label} / ${selectedLayout.label} / ${previewDirection.toUpperCase()}`}
      selectedNode="Alert"
      controls={
        <>
          <ControlGroup label="Status">
            {alertStatuses.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={status === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setStatus(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Layout">
            {alertLayouts.map((item) => (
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
          <ControlGroup label="Direction">
            {alertDirections.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={previewDirection === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setPreviewDirection(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Options">
            <Button
              type="button"
              variant={showActions ? "default" : "outline"}
              size="sm"
              onClick={() => setShowActions((value) => !value)}
            >
              Actions
            </Button>
            <Button
              type="button"
              variant={showCloseButton ? "default" : "outline"}
              size="sm"
              onClick={() => setShowCloseButton((value) => !value)}
            >
              Close
            </Button>
          </ControlGroup>
          <ZoomControl value={zoom} onChange={setZoom} min={0.6} max={1.6} />
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["Status", selectedStatus.label],
                ["Layout", selectedLayout.label],
                ["Direction", previewDirection.toUpperCase()],
              ]}
            />
          </PropertySection>
          <PropertySection title="Geometry">
            <InspectorPropertyRows
              rows={[
                ["Width", selectedLayout.width],
                ["Height", expectedHeight],
                ["Padding", selectedLayout.padding],
                ["Radius", selectedLayout.radius],
                ["Icon", tokens["--bh-space-4xl-20"] || "20px"],
              ]}
            />
          </PropertySection>
          <PropertySection title="Tokens">
            <InspectorPropertyRows
              rows={[
                ["Background", selectedStatus.backgroundToken],
                ["Border", selectedStatus.borderToken],
                ["Title", selectedStatus.titleToken],
                ["Description", selectedStatus.descriptionToken],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage
        zoom={zoom}
        baseWidth={isExpandable ? 560 : 530}
        baseHeight={isExpandable ? 190 : 110}
        direction={previewDirection}
      >
        <Alert
          data-audit-alert
          dir={previewDirection}
          isExpandable={isExpandable}
          showActions={showActions}
          showCloseButton={showCloseButton}
          status={status}
        />
      </ZoomStage>
    </ComponentInspector>
  )
}

function AlertMatrixReference() {
  return (
    <section id="alert-matrix" className="border-b border-border py-8">
      <SectionHeader
        title="Visual Reference"
        description="Exact Figma node positions for all compact, expandable, LTR, RTL, and status variants."
      />
      <div className="mt-5 overflow-auto rounded-lg border border-border bg-muted/20 p-4">
        <div
          className="relative shrink-0 bg-background"
          data-alert-matrix
          style={{
            height: 2332,
            width: 1472,
          }}
        >
          <MatrixLabel x={207} y={120}>
            LTR compact
          </MatrixLabel>
          <MatrixLabel x={763} y={120}>
            LTR expandable
          </MatrixLabel>
          <MatrixLabel x={207} y={1188}>
            RTL compact
          </MatrixLabel>
          <MatrixLabel x={763} y={1188}>
            RTL expandable
          </MatrixLabel>
          {alertMatrixItems.map((item) => (
            <div
              key={item.id}
              className="absolute"
              data-alert-matrix-item={item.id}
              data-dir={item.dir}
              data-expandable={item.isExpandable ? "true" : "false"}
              data-status={item.status}
              style={{
                height: item.height,
                left: item.x,
                top: item.y,
                width: item.width,
              }}
            >
              <Alert
                data-audit-alert
                dir={item.dir}
                isExpandable={item.isExpandable}
                status={item.status}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="rounded-lg border border-border bg-background p-4">
          <h3 className="text-sm font-semibold">Token Contract</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {alertTokenNames.map((token) => (
              <InlineCode key={token}>{token}</InlineCode>
            ))}
          </div>
        </div>
        <DocsDataTable
          columns={[
            {
              id: "node",
              header: "Node",
              render: (row) => <InlineCode>{row.id}</InlineCode>,
            },
            {
              id: "status",
              header: "Status",
              render: (row) => row.status,
            },
            {
              id: "dir",
              header: "Dir",
              render: (row) => row.dir.toUpperCase(),
            },
            {
              id: "size",
              header: "Size",
              render: (row) => `${row.width} x ${row.height}`,
            },
          ]}
          getRowKey={(row) => row.id}
          minWidth="620px"
          rows={alertMatrixItems}
        />
      </div>
    </section>
  )
}

function MatrixLabel({
  children,
  x,
  y,
}: {
  children: React.ReactNode
  x: number
  y: number
}) {
  return (
    <div
      className="absolute text-sm font-semibold text-muted-foreground"
      style={{ left: x, top: y }}
    >
      {children}
    </div>
  )
}
