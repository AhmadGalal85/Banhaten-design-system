import * as React from "react"
import { TriangleAlertIcon, XIcon } from "lucide-react"

import {
  ModalActionButton,
  ModalActions,
  ModalBody,
  ModalDivider,
  ModalFooter,
  ModalFooterCheckbox,
  ModalHeader,
  ModalHeaderIcon,
  ModalSurface,
} from "@/components/ui/modal"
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
  DocsDataTable,
  DocsExampleCard,
  DocsSection,
  InlineCode,
  type DocsAnchorNavItem,
} from "./shared/docs"
import {
  modalDirections,
  modalFeatureRows,
  modalIntentRows,
  modalMatrixItems,
  modalSizes,
  modalTokenNames,
  type ModalDirection,
  type ModalIntent,
  type ModalSize,
} from "./shared/specs"

const modalDocNavItems = [
  { label: "Preview", href: "#modal-preview" },
  { label: "Installation", href: "#modal-installation" },
  { label: "Usage", href: "#modal-usage" },
  { label: "Examples", href: "#modal-examples" },
  { label: "Composition", href: "#modal-composition" },
  { label: "API Reference", href: "#modal-api" },
  { label: "RTL", href: "#modal-rtl-api" },
  { label: "Inspector", href: "#modal-inspector" },
  { label: "Visual Reference", href: "#modal-matrix" },
] satisfies DocsAnchorNavItem[]

const modalInstallCode = `npx banhaten add modal`

const modalImportCode = `import {
  Modal,
  ConfirmModal,
  ModalContent,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalFooter,
} from "@/components/ui/modal"`

const modalUsageCode = `import {
  ModalContent,
  ModalRoot,
  ModalTrigger,
} from "@/components/ui/modal"
import { Button } from "@/components/ui/button"

export function Example() {
  return (
    <ModalRoot>
      <ModalTrigger asChild>
        <Button>Open modal</Button>
      </ModalTrigger>
      <ModalContent size="default">
        ...
      </ModalContent>
    </ModalRoot>
  )
}`

const modalPreviewCode = `<Modal size="default" />`

const modalSizeExampleCode = `<div className="grid gap-6">
  <Modal size="sm" />
  <Modal size="default" />
  <Modal size="lg" />
</div>`

const modalOptionsExampleCode = `<Modal
  description="This action will update the saved configuration for every team member."
  showCheckbox={false}
  showDivider={false}
  size="default"
  title="Update workspace settings"
/>`

const modalRtlExampleCode = `<Modal
  dir="rtl"
  size="default"
  title="\\u0639\\u0646\\u0648\\u0627\\u0646 \\u0627\\u0644\\u0646\\u0645\\u0648\\u0630\\u062c"
  description="\\u0647\\u0644 \\u0623\\u0646\\u062a \\u0645\\u062a\\u0623\\u0643\\u062f \\u0623\\u0646\\u0643 \\u062a\\u0631\\u064a\\u062f \\u0627\\u0644\\u0645\\u062a\\u0627\\u0628\\u0639\\u0629\\u061f"
/>`

const modalConfirmExampleCode = `<ConfirmModal
  closeOnConfirm={false}
  confirmLabel="Delete project"
  description="This cannot be undone. Linked automations and saved reports will stop running."
  intent="danger"
  onConfirm={onDeleteProject}
  size="default"
  title="Delete project"
/>`

const modalCompositionCode = `function DeleteProjectModal({
  onDelete,
  onOpenChange,
  open,
}: {
  onDelete: () => void
  onOpenChange: (open: boolean) => void
  open: boolean
}) {
  return (
    <ConfirmModal
      closeOnConfirm={false}
      confirmLabel="Delete project"
      description="This cannot be undone. Review dependent automations before confirming."
      intent="danger"
      onOpenChange={onOpenChange}
      onConfirm={onDelete}
      open={open}
      size="default"
      title="Delete project"
    />
  )
}`

const modalPropRows = [
  {
    name: "size",
    type: "ModalSize",
    defaultValue: "sm",
    description: "Maps to the Figma Small, Default, and Large widths.",
  },
  {
    name: "dir",
    type: "ltr | rtl",
    defaultValue: "inherited",
    description: "Mirrors close placement, title alignment, footer order, and localized defaults.",
  },
  {
    name: "title",
    type: "ReactNode",
    defaultValue: "localized",
    description: "Rendered through Dialog Title for accessible naming.",
  },
  {
    name: "description",
    type: "ReactNode",
    defaultValue: "localized",
    description: "Rendered through Dialog Description unless custom children are provided.",
  },
  {
    name: "showIcon",
    type: "boolean",
    defaultValue: "true",
    description: "Toggles the leading information icon in the modal header.",
  },
  {
    name: "showCloseButton",
    type: "boolean",
    defaultValue: "true",
    description: "Toggles the Radix Dialog close button in the header.",
  },
  {
    name: "showDivider",
    type: "boolean",
    defaultValue: "true",
    description: "Controls the subtle border between body and footer.",
  },
  {
    name: "showFooter",
    type: "boolean",
    defaultValue: "true",
    description: "Controls the default footer region.",
  },
  {
    name: "showCheckbox",
    type: "boolean",
    defaultValue: "true",
    description: "Shows the checkbox opt-out in the default footer.",
  },
  {
    name: "footer",
    type: "ReactNode",
    defaultValue: "-",
    description: "Replaces the default checkbox and action footer with custom composition.",
  },
]

const confirmModalPropRows = [
  {
    name: "intent",
    type: "ModalIntent",
    defaultValue: "danger",
    description: "Sets the semantic icon tone and default confirm Button variant.",
  },
  {
    name: "confirmLabel / cancelLabel",
    type: "ReactNode",
    defaultValue: "localized",
    description: "Labels the two decision actions without requiring custom footer composition.",
  },
  {
    name: "confirmLoading",
    type: "boolean",
    defaultValue: "false",
    description: "Disables the confirm action, sets aria-busy, and renders the Spinner component.",
  },
  {
    name: "confirmDisabled",
    type: "boolean",
    defaultValue: "false",
    description: "Blocks the confirming action while preserving the cancel escape path.",
  },
  {
    name: "preventOutsideDismiss",
    type: "boolean",
    defaultValue: "true",
    description: "Keeps pointer/outside interaction from dismissing consequential confirmations.",
  },
  {
    name: "closeOnConfirm",
    type: "boolean",
    defaultValue: "true",
    description: "Controls whether the confirm button closes immediately or waits for product state.",
  },
  {
    name: "onConfirm / onCancel",
    type: "MouseEventHandler",
    defaultValue: "-",
    description: "Hooks product behavior into the decision actions.",
  },
]

const modalRtlRows = [
  {
    name: 'dir="rtl"',
    type: "prop",
    defaultValue: "inherited",
    description: "Uses logical padding and inline-end close placement so the shell mirrors without physical overrides.",
  },
  {
    name: "localized defaults",
    type: "copy",
    defaultValue: "built in",
    description: "Title, message, checkbox, and action labels switch when dir is explicitly rtl.",
  },
  {
    name: "footer order",
    type: "layout",
    defaultValue: "logical",
    description: "The checkbox stays on the reading start side while actions stay grouped at the opposite edge.",
  },
]

export function ModalPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="modal" className="pb-8">
      <ComponentPageHeader
        title="Modal"
        description="Radix Dialog-backed modal primitive with Figma Small, Default, and Large sizes, tokenized raised surface, header/body/footer anatomy, checkbox opt-out, ConfirmModal guardrails, Button actions, and RTL coverage."
      />

      <div className="-mt-4 mb-8 flex flex-wrap gap-2">
        <SummaryChip label="Sizes" value={String(modalSizes.length)} />
        <SummaryChip label="Directions" value={String(modalDirections.length)} />
        <SummaryChip label="Figma nodes" value={String(modalMatrixItems.length)} tone="neutral" />
        <SummaryChip label="Confirm" value="Ready" tone="success" />
        <SummaryChip label="RTL" value="Ready" tone="success" />
      </div>

      <DocsAnchorNav items={modalDocNavItems} />

      <ModalDocsPreview />
      <ModalInstallationDocs />
      <ModalUsageDocs />
      <ModalExamplesDocs />
      <ModalCompositionDocs />
      <ModalApiReference />
      <ModalRtlReference />
      <ModalZoomInspector direction={direction} tokens={tokens} />
      <ModalMatrixReference />
    </section>
  )
}

function ModalDocsPreview() {
  return (
    <DocsSection
      id="modal-preview"
      title="Preview"
      description="The default modal composition rendered as an inline surface for documentation."
    >
      <DocsExampleCard
        id="modal-main-example"
        title="Default Modal"
        description="Header icon, title, close affordance, message, divider, checkbox, and two Button actions."
        code={modalPreviewCode}
        defaultView="preview"
      >
        <ModalPreviewSurface size="default" />
      </DocsExampleCard>
    </DocsSection>
  )
}

function ModalInstallationDocs() {
  return (
    <DocsSection
      id="modal-installation"
      title="Installation"
      description="Install the registry item and its Button, Checkbox, and Radix Dialog dependencies."
    >
      <div className="grid gap-4">
        <DocsCodePanel title="CLI" code={modalInstallCode} language="bash" />
        <DocsCodePanel title="Imports" code={modalImportCode} />
      </div>
    </DocsSection>
  )
}

function ModalUsageDocs() {
  return (
    <DocsSection
      id="modal-usage"
      title="Usage"
      description="Use the convenience Modal for the Figma shell or compose the Radix-backed parts directly."
    >
      <DocsCodePanel title="Basic Usage" code={modalUsageCode} />
    </DocsSection>
  )
}

function ModalExamplesDocs() {
  return (
    <DocsSection
      id="modal-examples"
      title="Examples"
      description="Size, optional anatomy, and RTL examples use the same modal shell tokens."
    >
      <div className="grid gap-5">
        <DocsExampleCard
          id="modal-example-sizes"
          title="Sizes"
          description="Small, Default, and Large match the Figma widths while keeping tokenized padding and type."
          code={modalSizeExampleCode}
        >
          <div className="grid w-full gap-6">
            {modalSizes.map((size) => (
              <ModalPreviewSurface key={size.id} size={size.id} />
            ))}
          </div>
        </DocsExampleCard>

        <DocsExampleCard
          id="modal-example-options"
          title="Optional Anatomy"
          description="Divider and checkbox can be disabled while the header/body/footer construction stays stable."
          code={modalOptionsExampleCode}
        >
          <ModalPreviewSurface
            description="This action will update the saved configuration for every team member."
            showCheckbox={false}
            showDivider={false}
            size="default"
            title="Update workspace settings"
          />
        </DocsExampleCard>

        <DocsExampleCard
          id="modal-example-confirm"
          title="Confirm"
          description="ConfirmModal adds alert-dialog semantics, danger/warning intent, safe initial focus, guarded outside dismissal, and loading/disabled confirm states."
          code={modalConfirmExampleCode}
        >
          <ConfirmModalPreviewSurface
            description="This cannot be undone. Linked automations and saved reports will stop running."
            confirmLabel="Delete project"
            intent="danger"
            size="default"
            title="Delete project"
          />
        </DocsExampleCard>

        <DocsExampleCard
          id="modal-example-rtl"
          title="RTL"
          description="RTL mirrors close placement, text alignment, and footer order with logical layout."
          code={modalRtlExampleCode}
        >
          <ModalPreviewSurface dir="rtl" size="default" />
        </DocsExampleCard>
      </div>
    </DocsSection>
  )
}

function ModalCompositionDocs() {
  return (
    <DocsSection
      id="modal-composition"
      title="Composition"
      description="Modal keeps behavior in Radix Dialog and visual treatment in Banhaten slots. ConfirmModal covers consequential decisions without custom footer wiring."
    >
      <div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="min-w-0 rounded-lg border border-border bg-background p-4">
          <h3 className="text-sm font-semibold">Pattern Notes</h3>
          <ul className="mt-3 grid gap-2 text-sm leading-6 text-muted-foreground">
            <li>Use `ModalRoot`, `ModalTrigger`, and `ModalContent` for controlled product flows.</li>
            <li>Use `ConfirmModal` for destructive or warning decisions that need safe focus and guarded outside dismissal.</li>
            <li>Keep footer actions short and reuse Button variants for intent.</li>
            <li>Use `ModalSurface` only for static documentation or visual comparison surfaces.</li>
          </ul>
        </div>
        <DocsCodePanel title="Custom Footer" code={modalCompositionCode} />
      </div>
    </DocsSection>
  )
}

function ModalApiReference() {
  return (
    <DocsSection
      id="modal-api"
      title="API Reference"
      description="Modal props, size dimensions, feature slots, and token contract from the Figma matrix."
    >
      <div className="grid gap-6">
        <div>
          <h3 className="text-sm font-semibold">Modal</h3>
          <ApiTable rows={modalPropRows} />
        </div>
        <div>
          <h3 className="text-sm font-semibold">ConfirmModal</h3>
          <ApiTable rows={confirmModalPropRows} />
        </div>
        <DocsDataTable
          columns={[
            {
              id: "id",
              header: "Prop",
              render: (row) => <InlineCode>{row.id}</InlineCode>,
            },
            {
              id: "figma",
              header: "Figma",
              render: (row) => row.figmaLabel,
            },
            {
              id: "width",
              header: "Width",
              render: (row) => row.width,
            },
            {
              id: "ltrHeight",
              header: "LTR Height",
              render: (row) => row.ltrHeight,
            },
            {
              id: "rtlHeight",
              header: "RTL Height",
              render: (row) => row.rtlHeight,
            },
            {
              id: "node",
              header: "Node",
              render: (row) => <InlineCode>{row.nodeId}</InlineCode>,
            },
          ]}
          getRowKey={(row) => row.id}
          rows={modalSizes}
        />
        <DocsDataTable
          columns={[
            {
              id: "name",
              header: "Feature",
              render: (row) => row.name,
            },
            {
              id: "value",
              header: "Behavior",
              render: (row) => row.value,
            },
            {
              id: "token",
              header: "Tokens",
              render: (row) => <InlineCode>{row.token}</InlineCode>,
            },
          ]}
          getRowKey={(row) => row.name}
          rows={modalFeatureRows}
        />
        <DocsDataTable
          columns={[
            {
              id: "id",
              header: "Intent",
              render: (row) => <InlineCode>{row.id}</InlineCode>,
            },
            {
              id: "label",
              header: "Label",
              render: (row) => row.label,
            },
            {
              id: "actionVariant",
              header: "Action",
              render: (row) => <InlineCode>{row.actionVariant}</InlineCode>,
            },
            {
              id: "iconToken",
              header: "Icon token",
              render: (row) => <InlineCode>{row.iconToken}</InlineCode>,
            },
          ]}
          getRowKey={(row) => row.id}
          rows={modalIntentRows}
        />
      </div>
    </DocsSection>
  )
}

function ModalRtlReference() {
  return (
    <DocsSection
      id="modal-rtl-api"
      title="RTL"
      description="The Figma modal matrix includes RTL variants for each size, so direction is covered directly in the component API."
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
        rows={modalRtlRows}
      />
    </DocsSection>
  )
}

function ModalZoomInspector({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  const [size, setSize] = React.useState<ModalSize>("default")
  const [previewDirection, setPreviewDirection] =
    React.useState<ModalDirection>(direction)
  const [showCheckbox, setShowCheckbox] = React.useState(true)
  const [showDivider, setShowDivider] = React.useState(true)
  const [showIcon, setShowIcon] = React.useState(true)
  const [zoom, setZoom] = React.useState(1)
  const selectedSize = modalSizes.find((item) => item.id === size) || modalSizes[0]
  const width = Number.parseInt(selectedSize.width, 10)
  const height = Number.parseInt(
    previewDirection === "rtl" ? selectedSize.rtlHeight : selectedSize.ltrHeight,
    10
  )

  return (
    <ComponentInspector
      id="modal-inspector"
      description="Inspect one Modal with size, direction, header icon, divider, and checkbox options."
      canvasTitle="Modal Canvas"
      canvasSummary={`${selectedSize.label} / ${previewDirection.toUpperCase()}`}
      selectedNode="Modal"
      controls={
        <>
          <ControlGroup label="Size">
            {modalSizes.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={size === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSize(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Direction">
            {modalDirections.map((item) => (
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
              variant={showIcon ? "default" : "outline"}
              size="sm"
              onClick={() => setShowIcon((value) => !value)}
            >
              Icon
            </Button>
            <Button
              type="button"
              variant={showDivider ? "default" : "outline"}
              size="sm"
              onClick={() => setShowDivider((value) => !value)}
            >
              Divider
            </Button>
            <Button
              type="button"
              variant={showCheckbox ? "default" : "outline"}
              size="sm"
              onClick={() => setShowCheckbox((value) => !value)}
            >
              Checkbox
            </Button>
          </ControlGroup>
          <ZoomControl value={zoom} onChange={setZoom} min={0.5} max={1.4} />
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["Size", `${selectedSize.label} / ${selectedSize.width}`],
                ["Direction", previewDirection.toUpperCase()],
                ["Node", selectedSize.nodeId],
              ]}
            />
          </PropertySection>
          <PropertySection title="Geometry">
            <InspectorPropertyRows
              rows={[
                ["Width", selectedSize.width],
                ["Height", `${height}px`],
                ["Radius", tokens["--bh-radius-2xl-12"] || "var(--bh-radius-2xl-12)"],
                ["Header padding", tokens["--bh-space-4xl-20"] || "var(--bh-space-4xl-20)"],
                ["Footer gap", tokens["--bh-space-lg-10"] || "var(--bh-space-lg-10)"],
              ]}
            />
          </PropertySection>
          <PropertySection title="Tokens">
            <InspectorPropertyRows
              rows={[
                ["Surface", "--bh-bg-raised"],
                ["Border", "--bh-border-subtle"],
                ["Title", "--bh-text-heading-sm-semibold-*"],
                ["Body", "--bh-text-body-md-regular-*"],
                ["Elevation", "--shadow-component-default"],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage
        zoom={zoom}
        baseWidth={Math.min(width + 80, 780)}
        baseHeight={height + 80}
        direction={previewDirection}
      >
        <ModalPreviewSurface
          dir={previewDirection}
          showCheckbox={showCheckbox}
          showDivider={showDivider}
          showIcon={showIcon}
          size={size}
        />
      </ZoomStage>
    </ComponentInspector>
  )
}

function ConfirmModalPreviewSurface({
  confirmLabel,
  description,
  dir = "ltr",
  intent = "danger",
  size = "sm",
  title,
}: {
  confirmLabel?: React.ReactNode
  description?: React.ReactNode
  dir?: ModalDirection
  intent?: ModalIntent
  size?: ModalSize
  title?: React.ReactNode
}) {
  const isRtl = dir === "rtl"
  const resolvedTitle =
    title ??
    (isRtl ? "\u062a\u0623\u0643\u064a\u062f \u0627\u0644\u0625\u062c\u0631\u0627\u0621" : "Confirm action")
  const resolvedDescription =
    description ??
    (isRtl
      ? "\u0642\u062f \u064a\u0624\u062b\u0631 \u0647\u0630\u0627 \u0627\u0644\u0625\u062c\u0631\u0627\u0621 \u0639\u0644\u0649 \u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u0645\u062d\u0641\u0648\u0638\u0629. \u0631\u0627\u062c\u0639 \u0627\u0644\u062a\u0641\u0627\u0635\u064a\u0644 \u0642\u0628\u0644 \u0627\u0644\u062a\u0623\u0643\u064a\u062f."
      : "This action may affect saved data. Review the details before confirming.")
  const resolvedCancelLabel = isRtl ? "\u0625\u0644\u063a\u0627\u0621" : "Cancel"
  const resolvedConfirmLabel =
    confirmLabel ?? (isRtl ? "\u062a\u0623\u0643\u064a\u062f" : "Confirm")

  return (
    <ModalSurface data-intent={intent} dir={dir} size={size}>
      <ModalHeader>
        <ModalHeaderIcon intent={intent}>
          {intent === "default" ? null : (
            <TriangleAlertIcon
              aria-hidden="true"
              className="size-[var(--bh-space-3xl-16)]"
              strokeWidth={2}
            />
          )}
        </ModalHeaderIcon>
        <h3
          dir="auto"
          className="min-w-0 flex-1 text-start text-[length:var(--bh-text-heading-sm-semibold-font-size)] font-[var(--bh-text-heading-sm-semibold-font-weight)] leading-[var(--bh-text-heading-sm-semibold-line-height)] tracking-[var(--bh-text-heading-sm-semibold-letter-spacing)] text-[var(--bh-content-default)]"
        >
          {resolvedTitle}
        </h3>
      </ModalHeader>
      <ModalBody>
        <p
          dir="auto"
          className="min-w-0 flex-1 text-start text-[length:var(--bh-text-body-md-regular-font-size)] font-[var(--bh-text-body-md-regular-font-weight)] leading-[var(--bh-text-body-md-regular-line-height)] tracking-[var(--bh-text-body-md-regular-letter-spacing)] text-[var(--bh-content-subtle)]"
        >
          {resolvedDescription}
        </p>
      </ModalBody>
      <ModalDivider />
      <ModalFooter>
        <ModalActions>
          <ModalActionButton variant="soft">{resolvedCancelLabel}</ModalActionButton>
          <ModalActionButton variant={getConfirmPreviewButtonVariant(intent)}>
            {resolvedConfirmLabel}
          </ModalActionButton>
        </ModalActions>
      </ModalFooter>
    </ModalSurface>
  )
}

function getConfirmPreviewButtonVariant(intent: ModalIntent) {
  if (intent === "danger") return "danger"
  if (intent === "warning") return "warning"
  return "default"
}

function ModalMatrixReference() {
  return (
    <section id="modal-matrix" className="border-b border-border py-8">
      <SectionHeader
        title="Visual Reference"
        description="The six-node Figma modal matrix reproduced from the installed component surface."
      />
      <div className="mt-5 overflow-auto rounded-lg border border-border bg-muted/20 p-4">
        <div
          className="relative shrink-0 bg-background"
          data-modal-matrix
          style={{
            height: 1128,
            width: 2006,
          }}
        >
          {modalMatrixItems.map((item) => (
            <div
              key={item.id}
              className="absolute"
              data-dir={item.dir}
              data-modal-matrix-item={item.id}
              data-size={item.size}
              style={{
                height: item.height,
                left: item.x,
                top: item.y,
                width: item.width,
              }}
            >
              <ModalPreviewSurface dir={item.dir} size={item.size} />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="rounded-lg border border-border bg-background p-4">
          <h3 className="text-sm font-semibold">Token Contract</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {modalTokenNames.map((token) => (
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
              id: "size",
              header: "Size",
              render: (row) => row.size,
            },
            {
              id: "dir",
              header: "Dir",
              render: (row) => row.dir.toUpperCase(),
            },
            {
              id: "dimensions",
              header: "Size",
              render: (row) => `${row.width} x ${row.height}`,
            },
          ]}
          getRowKey={(row) => row.id}
          minWidth="620px"
          rows={modalMatrixItems}
        />
      </div>
    </section>
  )
}

function ModalPreviewSurface({
  description,
  dir = "ltr",
  showCheckbox = true,
  showDivider = true,
  showIcon = true,
  size = "sm",
  title,
}: {
  description?: React.ReactNode
  dir?: ModalDirection
  showCheckbox?: boolean
  showDivider?: boolean
  showIcon?: boolean
  size?: ModalSize
  title?: React.ReactNode
}) {
  const isRtl = dir === "rtl"
  const resolvedTitle =
    title ??
    (isRtl
      ? "\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0646\u0645\u0648\u0630\u062c"
      : "Modal Title")
  const resolvedDescription =
    description ??
    (isRtl
      ? "\u0647\u0644 \u0623\u0646\u062a \u0645\u062a\u0623\u0643\u062f \u0623\u0646\u0643 \u062a\u0631\u064a\u062f \u0627\u0644\u0645\u062a\u0627\u0628\u0639\u0629 \u0645\u0639 \u0647\u0630\u0627 \u0627\u0644\u0625\u062c\u0631\u0627\u0621\u061f \u064a\u0631\u062c\u0649 \u0645\u0631\u0627\u062c\u0639\u0629 \u062e\u064a\u0627\u0631\u0627\u062a\u0643 \u0642\u0628\u0644 \u0627\u0644\u062a\u0623\u0643\u064a\u062f."
      : "Are you sure you want to proceed with this action? Please review your choices before confirming.")

  return (
    <ModalSurface dir={dir} size={size}>
      <ModalHeader>
        {showIcon ? <ModalHeaderIcon /> : null}
        <h3
          dir="auto"
          className="min-w-0 flex-1 text-start text-[length:var(--bh-text-heading-sm-semibold-font-size)] font-[var(--bh-text-heading-sm-semibold-font-weight)] leading-[var(--bh-text-heading-sm-semibold-line-height)] tracking-[var(--bh-text-heading-sm-semibold-letter-spacing)] text-[var(--bh-content-default)]"
        >
          {resolvedTitle}
        </h3>
        <button
          aria-label="Close modal"
          className="absolute end-[var(--bh-space-3xl-16)] top-1/2 inline-flex size-[var(--bh-space-6xl-32)] -translate-y-1/2 items-center justify-center rounded-[var(--bh-radius-full)] border-0 bg-transparent p-0 text-[var(--bh-content-subtle)]"
          type="button"
        >
          <XIcon
            aria-hidden="true"
            className="size-[var(--bh-space-5xl-24)]"
            strokeWidth={2}
          />
        </button>
      </ModalHeader>
      <ModalBody>
        <p
          dir="auto"
          className="min-w-0 flex-1 text-start text-[length:var(--bh-text-body-md-regular-font-size)] font-[var(--bh-text-body-md-regular-font-weight)] leading-[var(--bh-text-body-md-regular-line-height)] tracking-[var(--bh-text-body-md-regular-letter-spacing)] text-[var(--bh-content-subtle)]"
        >
          {resolvedDescription}
        </p>
      </ModalBody>
      {showDivider ? <ModalDivider /> : null}
      <ModalFooter>
        {showCheckbox ? (
          <ModalFooterCheckbox
            label={
              isRtl
                ? "\u0627\u0644\u062a\u0633\u0645\u064a\u0629"
                : "Don't show me again"
            }
          />
        ) : null}
        <ModalActions>
          <ModalActionButton variant="soft">
            {isRtl ? "\u0627\u0646\u0642\u0631 \u0647\u0646\u0627" : "Action"}
          </ModalActionButton>
          <ModalActionButton>
            {isRtl ? "\u0627\u0646\u0642\u0631 \u0647\u0646\u0627" : "Action"}
          </ModalActionButton>
        </ModalActions>
      </ModalFooter>
    </ModalSurface>
  )
}
