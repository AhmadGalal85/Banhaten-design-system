import * as React from "react"

import { AccordionDemo } from "../../../../registry/examples/accordion-demo"
import { AlertDialogDemo } from "../../../../registry/examples/alert-dialog-demo"
import { AlertDemo } from "../../../../registry/examples/alert-demo"
import { AspectRatioDemo } from "../../../../registry/examples/aspect-ratio-demo"
import { AutocompleteDemo } from "../../../../registry/examples/autocomplete-demo"
import { AttributeDemo } from "../../../../registry/examples/attribute-demo"
import { AvatarDemo } from "../../../../registry/examples/avatar-demo"
import { BadgeDemo } from "../../../../registry/examples/badge-demo"
import { ButtonDemo } from "../../../../registry/examples/button-demo"
import { ButtonGroupDemo } from "../../../../registry/examples/button-group-demo"
import { CardDemo } from "../../../../registry/examples/card-demo"
import { CarouselDemo } from "../../../../registry/examples/carousel-demo"
import { ChartDemo } from "../../../../registry/examples/chart-demo"
import { CheckboxDemo } from "../../../../registry/examples/checkbox-demo"
import { CollapsibleDemo } from "../../../../registry/examples/collapsible-demo"
import { CommandDemo } from "../../../../registry/examples/command-demo"
import { ContextMenuDemo } from "../../../../registry/examples/context-menu-demo"
import { DatePickerDemo } from "../../../../registry/examples/date-picker-demo"
import { DividerDemo } from "../../../../registry/examples/divider-demo"
import { FieldDemo } from "../../../../registry/examples/field-demo"
import { InputOTPDemo } from "../../../../registry/examples/input-otp-demo"
import { InputGroupDemo } from "../../../../registry/examples/input-group-demo"
import { InputDemo } from "../../../../registry/examples/input-demo"
import { KbdDemo } from "../../../../registry/examples/kbd-demo"
import { LabelDemo } from "../../../../registry/examples/label-demo"
import { MenuDemo } from "../../../../registry/examples/menu-demo"
import { MenubarDemo } from "../../../../registry/examples/menubar-demo"
import { ModalDemo } from "../../../../registry/examples/modal-demo"
import { NativeSelectDemo } from "../../../../registry/examples/native-select-demo"
import { NavigationMenuDemo } from "../../../../registry/examples/navigation-menu-demo"
import { PaginationDemo } from "../../../../registry/examples/pagination-demo"
import { PopoverDemo } from "../../../../registry/examples/popover-demo"
import { ProgressDemo } from "../../../../registry/examples/progress-demo"
import { ProgressSliderDemo } from "../../../../registry/examples/progress-slider-demo"
import { RadioCardDemo } from "../../../../registry/examples/radio-card-demo"
import { RadioGroupDemo } from "../../../../registry/examples/radio-group-demo"
import { ResizableDemo } from "../../../../registry/examples/resizable-demo"
import { SelectDemo } from "../../../../registry/examples/select-demo"
import { SheetDemo } from "../../../../registry/examples/sheet-demo"
import { SidebarDemo } from "../../../../registry/examples/sidebar-demo"
import { SkeletonDemo } from "../../../../registry/examples/skeleton-demo"
import { SliderDemo } from "../../../../registry/examples/slider-demo"
import { SocialButtonDemo } from "../../../../registry/examples/social-button-demo"
import { SpinnerDemo } from "../../../../registry/examples/spinner-demo"
import { ScrollAreaDemo } from "../../../../registry/examples/scroll-area-demo"
import { TagDemo } from "../../../../registry/examples/tag-demo"
import { TabsDemo } from "../../../../registry/examples/tabs-demo"
import { TextareaDemo } from "../../../../registry/examples/textarea-demo"
import { ToastDemo } from "../../../../registry/examples/toast-demo"
import { ToggleDemo } from "../../../../registry/examples/toggle-demo"
import { ToolbarDemo } from "../../../../registry/examples/toolbar-demo"
import { TooltipDemo } from "../../../../registry/examples/tooltip-demo"
import { HoverCardDemo } from "../../../../registry/examples/hover-card-demo"
import { ActivityFeedDemo } from "../../../../registry/examples/expanded/activity-feed-demo"
import { BannerDemo } from "../../../../registry/examples/expanded/banner-demo"
import { BreadcrumbsDemo } from "../../../../registry/examples/expanded/breadcrumbs-demo"
import { CatalogComponentsDemo } from "../../../../registry/examples/expanded/catalog-components-demo"
import { CommandBarDemo } from "../../../../registry/examples/expanded/command-bar-demo"
import { EmptyStateDemo } from "../../../../registry/examples/expanded/empty-state-demo"
import { FileUploadDemo } from "../../../../registry/examples/expanded/file-upload-demo"
import { IconsDemo } from "../../../../registry/examples/expanded/icons-demo"
import { OnboardingStepDemo } from "../../../../registry/examples/expanded/onboarding-step-demo"
import { PageHeaderDemo } from "../../../../registry/examples/expanded/page-header-demo"
import { SlideoutDemo } from "../../../../registry/examples/expanded/slideout-demo"
import { StepsDemo } from "../../../../registry/examples/expanded/steps-demo"
import { TableDemo } from "../../../../registry/examples/expanded/table-demo"
import { TimelineDemo } from "../../../../registry/examples/expanded/timeline-demo"

type RegistryFile = {
  source: string
  target: string
}

export type RegistryLivePreviewComponent = {
  dependencies?: Record<string, string>
  files?: RegistryFile[]
  parts?: string[]
  registryDependencies?: string[]
  rtl?: Record<string, string | boolean>
  status?: string
  [key: string]: unknown
}

type LivePreviewMode = "example" | "reference"

const livePreviewComponents: Record<string, React.ComponentType> = {
  accordion: AccordionDemo,
  alert: AlertDemo,
  "alert-dialog": AlertDialogDemo,
  "aspect-ratio": AspectRatioDemo,
  autocomplete: AutocompleteDemo,
  attribute: AttributeDemo,
  avatar: AvatarDemo,
  badge: BadgeDemo,
  button: ButtonDemo,
  "button-group": ButtonGroupDemo,
  card: CardDemo,
  carousel: CarouselDemo,
  chart: ChartDemo,
  checkbox: CheckboxDemo,
  collapsible: CollapsibleDemo,
  command: CommandDemo,
  "context-menu": ContextMenuDemo,
  "date-picker": DatePickerDemo,
  divider: DividerDemo,
  field: FieldDemo,
  input: InputDemo,
  "input-group": InputGroupDemo,
  "input-otp": InputOTPDemo,
  kbd: KbdDemo,
  label: LabelDemo,
  menu: MenuDemo,
  menubar: MenubarDemo,
  modal: ModalDemo,
  "native-select": NativeSelectDemo,
  "navigation-menu": NavigationMenuDemo,
  pagination: PaginationDemo,
  popover: PopoverDemo,
  progress: ProgressDemo,
  "progress-slider": ProgressSliderDemo,
  "radio-card": RadioCardDemo,
  "radio-group": RadioGroupDemo,
  resizable: ResizableDemo,
  select: SelectDemo,
  sheet: SheetDemo,
  sidebar: SidebarDemo,
  skeleton: SkeletonDemo,
  "scroll-area": ScrollAreaDemo,
  slider: SliderDemo,
  "social-button": SocialButtonDemo,
  spinner: SpinnerDemo,
  tag: TagDemo,
  tabs: TabsDemo,
  textarea: TextareaDemo,
  toast: ToastDemo,
  toggle: ToggleDemo,
  toolbar: ToolbarDemo,
  tooltip: TooltipDemo,
  "hover-card": HoverCardDemo,
  "activity-feed": ActivityFeedDemo,
  banner: BannerDemo,
  breadcrumbs: BreadcrumbsDemo,
  "file-upload": FileUploadDemo,
  table: TableDemo,
  "command-bar": CommandBarDemo,
  "empty-state": EmptyStateDemo,
  icons: IconsDemo,
  "onboarding-step": OnboardingStepDemo,
  "page-header": PageHeaderDemo,
  slideout: SlideoutDemo,
  steps: StepsDemo,
  timeline: TimelineDemo,
}

const capabilityLabels: Record<string, string> = {
  alignments: "Alignments",
  breakpoints: "Breakpoints",
  cardPositions: "Card positions",
  colors: "Colors",
  densities: "Densities",
  features: "Features",
  indicators: "Indicators",
  intents: "Intents",
  itemKinds: "Item kinds",
  itemTypes: "Item types",
  labelPositions: "Label positions",
  layouts: "Layouts",
  modes: "Modes",
  orientations: "Orientations",
  offsets: "Offsets",
  pointerPositions: "Pointer positions",
  selectionTypes: "Selection types",
  shapes: "Shapes",
  sides: "Sides",
  sizes: "Sizes",
  states: "States",
  styles: "Styles",
  tones: "Tones",
  types: "Types",
  valueModes: "Value modes",
  variants: "Variants",
  widths: "Widths",
}

const capabilityKeys = Object.keys(capabilityLabels)
const previewFocusRingInsetComponentIds = new Set([
  "autocomplete",
  "input",
  "input-otp",
  "select",
])

export function RegistryLivePreview({
  component,
  componentId,
  mode = "example",
  title,
}: {
  component: RegistryLivePreviewComponent
  componentId: string
  mode?: LivePreviewMode
  title: string
}) {
  const PreviewComponent = livePreviewComponents[componentId]

  if (!PreviewComponent) {
    return (
      <RegistryContractPreview
        component={component}
        componentId={componentId}
        title={title}
      />
    )
  }

  return (
    <div
      className={
        mode === "reference"
          ? "w-full min-w-0 overflow-auto rounded-lg border border-border bg-background p-4 md:p-6"
          : previewFocusRingInsetComponentIds.has(componentId)
            ? "w-full min-w-0 max-w-full overflow-auto p-[var(--bh-focus-ring-width)]"
            : "w-full min-w-0 max-w-full overflow-auto"
      }
      data-registry-live-preview={componentId}
    >
      <PreviewComponent />
    </div>
  )
}

function RegistryContractPreview({
  component,
  componentId,
  title,
}: {
  component: RegistryLivePreviewComponent
  componentId: string
  title: string
}) {
  const parts = component.parts?.length ? component.parts : [toPascalCase(componentId)]
  const capabilities = getCapabilityEntries(component)
  const dependencyNames = Object.keys(component.dependencies || {})
  const files = component.files || []
  const rtlEntries = Object.entries(component.rtl || {})

  return (
    <div
      className="w-full min-w-0 rounded-lg border border-border bg-muted/20 p-4 text-start"
      data-registry-contract-preview={componentId}
    >
      <div className="max-w-3xl">
        <h3 className="text-sm font-semibold">{title} Contract</h3>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">
          No dedicated live demo is registered yet, so this panel renders the
          public contract from registry metadata.
        </p>
      </div>

      <div className="mt-5 grid gap-4">
        <ContractSection title="Parts">
          <ChipList items={parts} />
        </ContractSection>

        {capabilities.length > 0 && (
          <div className="grid gap-3 md:grid-cols-2">
            {capabilities.map((entry) => (
              <ContractSection key={entry.key} title={entry.label}>
                <ChipList items={entry.values} />
              </ContractSection>
            ))}
          </div>
        )}

        <div className="grid gap-3 md:grid-cols-2">
          <ContractSection title="Dependencies">
            <ChipList
              emptyLabel="No package dependencies"
              items={dependencyNames}
            />
          </ContractSection>
          <ContractSection title="Registry dependencies">
            <ChipList
              emptyLabel="No registry dependencies"
              items={component.registryDependencies || []}
            />
          </ContractSection>
        </div>

        {rtlEntries.length > 0 && (
          <ContractSection title="RTL behavior">
            <dl className="grid gap-2 text-xs">
              {rtlEntries.map(([name, value]) => (
                <div
                  className="grid gap-1 rounded-md border border-border bg-background p-2"
                  key={name}
                >
                  <dt className="font-medium text-foreground">{name}</dt>
                  <dd className="leading-5 text-muted-foreground">
                    {String(value)}
                  </dd>
                </div>
              ))}
            </dl>
          </ContractSection>
        )}

        {files.length > 0 && (
          <ContractSection title="Files">
            <div className="grid gap-2 text-xs">
              {files.map((file) => (
                <div
                  className="grid gap-1 rounded-md border border-border bg-background p-2"
                  key={`${file.source}-${file.target}`}
                >
                  <span className="font-medium text-foreground">
                    {file.source}
                  </span>
                  <span className="text-muted-foreground">{file.target}</span>
                </div>
              ))}
            </div>
          </ContractSection>
        )}
      </div>
    </div>
  )
}

function ContractSection({
  children,
  title,
}: {
  children: React.ReactNode
  title: string
}) {
  return (
    <section className="min-w-0">
      <h4 className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">
        {title}
      </h4>
      <div className="mt-2">{children}</div>
    </section>
  )
}

function ChipList({
  emptyLabel = "None",
  items,
}: {
  emptyLabel?: string
  items: string[]
}) {
  const values = items.length > 0 ? items : [emptyLabel]

  return (
    <div className="flex flex-wrap gap-2">
      {values.map((item) => (
        <span
          className="rounded-md border border-border bg-background px-2 py-1 text-xs font-medium"
          key={item}
        >
          {item}
        </span>
      ))}
    </div>
  )
}

function getCapabilityEntries(component: RegistryLivePreviewComponent) {
  return capabilityKeys
    .map((key) => {
      const value = component[key]

      if (!Array.isArray(value) || value.length === 0) {
        return null
      }

      return {
        key,
        label: capabilityLabels[key],
        values: value.map(String),
      }
    })
    .filter((entry): entry is { key: string; label: string; values: string[] } =>
      Boolean(entry)
    )
}

function toPascalCase(value: string) {
  return value
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("")
}
