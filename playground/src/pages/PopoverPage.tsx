import * as React from "react"
import {
  BellIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  DownloadIcon,
  InfoIcon,
  MoreVerticalIcon,
  PrinterIcon,
  SearchIcon,
  SettingsIcon,
  Share2Icon,
  SlidersHorizontalIcon,
  Trash2Icon,
} from "lucide-react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import {
  MenuItem,
  MenuItemIcon,
  MenuItemText,
  MenuItemTitle,
  MenuPreview,
  MenuSeparator,
} from "@/components/ui/menu"
import {
  Popover,
  PopoverBody,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverFooter,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Select } from "@/components/ui/select"
import { ToggleField } from "@/components/ui/toggle"
import { cn } from "@/lib/utils"
import {
  popoverAlignments,
  popoverOffsets,
  popoverSides,
  popoverSizes,
  popoverTokenNames,
  popoverUseCases,
} from "./shared/specs"
import { SectionHeader, TokenReadout, type Direction } from "./shared/inspector"

const filterOptions = ["All", "Active", "Paused", "Archived"]
const rtlTitle = "عنوان المنبثق"
const rtlDescription = "يظهر هذا المحتوى في الاتجاه من اليمين إلى اليسار."

const baseCode = `import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { InfoIcon } from "lucide-react"

export function PopoverBase() {
  return (
    <Popover defaultOpen>
      <PopoverTrigger asChild>
        <Button size="sm" variant="outline">
          Open popover
          <InfoIcon aria-hidden="true" />
        </Button>
      </PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Popover title</PopoverTitle>
        <PopoverDescription>
          This is a popover with some helpful content.
        </PopoverDescription>
      </PopoverContent>
    </Popover>
  )
}`

const placementCode = `{["bottom", "top", "left", "right"].map((side) => (
  <Popover defaultOpen key={side}>
    <PopoverTrigger asChild>
      <Button size="sm" variant="outline">
        Open popover
        <InfoIcon aria-hidden="true" />
      </Button>
    </PopoverTrigger>
    <PopoverContent align="center" side={side} size="sm">
      <PopoverTitle>Popover title</PopoverTitle>
      <PopoverDescription>
        This is a popover with some helpful content.
      </PopoverDescription>
    </PopoverContent>
  </Popover>
))}`

const alignmentCode = `{["start", "center", "end"].map((align) => (
  <Popover defaultOpen key={align}>
    <PopoverTrigger asChild>
      <Button size="xs" variant="outline">
        {align}
      </Button>
    </PopoverTrigger>
    <PopoverContent align={align} size="sm">
      <PopoverTitle>{align}</PopoverTitle>
      <PopoverDescription>Arrow follows alignment.</PopoverDescription>
    </PopoverContent>
  </Popover>
))}`

const offsetCode = `{["tight", "default", "loose"].map((offset) => (
  <Popover defaultOpen key={offset}>
    <PopoverTrigger asChild>
      <Button size="xs" variant="outline">
        {offset}
      </Button>
    </PopoverTrigger>
    <PopoverContent align="center" offset={offset} size="sm">
      <PopoverTitle>{offset}</PopoverTitle>
      <PopoverDescription>Spacing uses popover tokens.</PopoverDescription>
    </PopoverContent>
  </Popover>
))}`

const sizesCode = `{["sm", "md", "lg", "auto"].map((size) => (
  <Popover defaultOpen key={size}>
    <PopoverTrigger asChild>
      <Button size="xs" variant="outline">
        {size}
      </Button>
    </PopoverTrigger>
    <PopoverContent align="center" size={size}>
      <PopoverTitle>{size}</PopoverTitle>
      <PopoverDescription>
        Width resolves from the popover width token for this size.
      </PopoverDescription>
    </PopoverContent>
  </Popover>
))}`

const triggersCode = `{/* Icon button trigger */}
<Popover defaultOpen>
  <PopoverTrigger asChild>
    <Button aria-label="Open actions" size="icon-sm" variant="outline">
      <MoreVerticalIcon aria-hidden="true" />
    </Button>
  </PopoverTrigger>
  <PopoverContent align="center" size="auto">
    <ActionsContent />
  </PopoverContent>
</Popover>

{/* Text link trigger */}
<Popover defaultOpen>
  <PopoverTrigger className="text-[length:var(--bh-text-body-sm-medium-font-size)] text-[var(--bh-content-brand-default)]">
    Learn more
    <ChevronDownIcon aria-hidden="true" />
  </PopoverTrigger>
  <PopoverContent size="sm">
    <PopoverTitle>Text link trigger</PopoverTitle>
    <PopoverDescription>
      Use a text trigger when the popover adds contextual detail.
    </PopoverDescription>
  </PopoverContent>
</Popover>

{/* Focus trigger */}
<Popover defaultOpen>
  <PopoverTrigger asChild openOnFocus>
    <Button size="sm" variant="secondary">
      Focus me
      <InfoIcon aria-hidden="true" />
    </Button>
  </PopoverTrigger>
  <PopoverContent align="center" size="sm">
    <PopoverTitle>Focused trigger</PopoverTitle>
    <PopoverDescription>
      Opens when keyboard focus reaches the trigger.
    </PopoverDescription>
  </PopoverContent>
</Popover>`

const statesCode = `{/* Disabled trigger: the popover never opens. */}
<Popover>
  <PopoverTrigger asChild disabled>
    <Button disabled size="sm" variant="secondary">
      Disabled
      <InfoIcon aria-hidden="true" />
    </Button>
  </PopoverTrigger>
  <PopoverContent size="sm">
    <PopoverTitle>Popover title</PopoverTitle>
    <PopoverDescription>
      This is a popover with some helpful content.
    </PopoverDescription>
  </PopoverContent>
</Popover>

{/* No arrow */}
<Popover defaultOpen>
  <PopoverTrigger asChild>
    <Button size="sm" variant="outline">
      Open popover
      <InfoIcon aria-hidden="true" />
    </Button>
  </PopoverTrigger>
  <PopoverContent align="center" showArrow={false} size="sm">
    <PopoverTitle>No arrow</PopoverTitle>
    <PopoverDescription>
      Use a clean edge when the trigger relationship is obvious.
    </PopoverDescription>
  </PopoverContent>
</Popover>`

const contentCode = `{/* Filter popover */}
<Popover defaultOpen>
  <PopoverTrigger asChild>
    <Button size="sm" variant="outline">
      <SlidersHorizontalIcon aria-hidden="true" />
      Filters
      <ChevronDownIcon aria-hidden="true" />
    </Button>
  </PopoverTrigger>
  <PopoverContent align="center" size="md">
    <PopoverHeader>
      <div className="grid min-w-0 gap-1">
        <PopoverTitle>Status</PopoverTitle>
        <PopoverDescription>Narrow the table results.</PopoverDescription>
      </div>
      <PopoverClose />
    </PopoverHeader>
    <PopoverBody>
      <Input
        hasInformationIcon={false}
        leadingIcon={<SearchIcon aria-hidden="true" />}
        placeholder="Search filters"
        size="md"
      />
      {["All", "Active", "Paused", "Archived"].map((option, index) => (
        <label className="flex items-center gap-2" key={option}>
          <Checkbox defaultChecked={index === 0} />
          <span>{option}</span>
        </label>
      ))}
    </PopoverBody>
    <PopoverFooter>
      <Button size="xs" variant="ghost">
        Reset
      </Button>
      <Button size="xs">Apply</Button>
    </PopoverFooter>
  </PopoverContent>
</Popover>`

const rtlCode = `<div dir="ltr">
  <Popover defaultOpen>
    <PopoverTrigger asChild>
      <Button dir="rtl" size="sm" variant="outline">
        افتح المنبثق
        <InfoIcon aria-hidden="true" />
      </Button>
    </PopoverTrigger>
    <PopoverContent align="start" dir="rtl" side="right" size="md">
      <PopoverHeader>
        <div className="grid min-w-0 gap-1">
          <PopoverTitle>عنوان المنبثق</PopoverTitle>
          <PopoverDescription>
            يظهر هذا المحتوى في الاتجاه من اليمين إلى اليسار.
          </PopoverDescription>
        </div>
        <PopoverClose />
      </PopoverHeader>
    </PopoverContent>
  </Popover>
</div>`

export function PopoverPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <ComponentDocPage
      componentId="popover"
      title="Popover"
      description="Token-built floating content primitive for filters, settings, actions, small and large contextual surfaces, text and icon triggers, focus behavior, arrow alignment, offsets, and RTL."
      tokens={tokens}
      base={{
        children: (
          <PopoverStage label="Basic bottom">
            <Popover defaultOpen>
              <PopoverTrigger asChild>
                <Button size="sm" variant="outline">
                  Open popover
                  <InfoIcon aria-hidden="true" />
                </Button>
              </PopoverTrigger>
              <PopoverContent>
                <BasicPopoverContent />
              </PopoverContent>
            </Popover>
          </PopoverStage>
        ),
        code: baseCode,
        description:
          "A popover with no options applied: medium width, start alignment, bottom side, arrow shown, default offset. Everything below adds one axis of variation to this component.",
      }}
      alternatives={popoverAlternatives}
    >
      <div data-direction={direction}>
        <section
          id="popover-contract"
          className="grid gap-5 border-b border-border py-8 lg:grid-cols-3"
        >
          <CapabilityCard
            title="Placement"
            items={[...popoverSides, ...popoverAlignments]}
          />
          <CapabilityCard
            title="Sizing"
            items={[...popoverSizes, ...popoverOffsets]}
          />
          <div className="rounded-md border border-border bg-card p-4">
            <h3 className="text-sm font-semibold">Use Cases</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {popoverUseCases.map((item) => (
                <span
                  className="rounded-md border border-border bg-background px-2 py-1 text-xs font-medium"
                  key={item}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="popover-tokens" className="border-b border-border py-8">
          <SectionHeader
            title="Token Contract"
            description="Popover surfaces, arrows, widths, gaps, and offsets resolve through Banhaten component aliases."
          />
          <div className="mt-5 rounded-md border border-border bg-card p-4">
            <TokenReadout
              rows={popoverTokenNames.map((tokenName) => [
                tokenName,
                tokens[tokenName] || "-",
              ])}
            />
          </div>
        </section>
      </div>
    </ComponentDocPage>
  )
}

const popoverAlternatives: DocAlternative[] = [
  {
    id: "placement",
    title: "Placement sides",
    description:
      "Bottom, top, left, and right. The arrow and collision padding follow the resolved side.",
    code: placementCode,
    children: (
      <div className="grid w-full gap-4 xl:grid-cols-2">
        {popoverSides.map((side) => (
          <PopoverStage key={side.id} label={side.label} placement={side.id}>
            <Popover defaultOpen>
              <PopoverTrigger asChild>
                <Button size="sm" variant="outline">
                  Open popover
                  <InfoIcon aria-hidden="true" />
                </Button>
              </PopoverTrigger>
              <PopoverContent align="center" side={side.id} size="sm">
                <BasicPopoverContent />
              </PopoverContent>
            </Popover>
          </PopoverStage>
        ))}
      </div>
    ),
  },
  {
    id: "alignment",
    title: "Arrow alignment",
    description:
      "Start, center, and end align the panel and the arrow to the logical inline axis of the trigger.",
    code: alignmentCode,
    children: (
      <PopoverStage density="matrix" label="Arrow alignment" placement="bottom">
        <div className="grid w-full grid-cols-3 place-items-start gap-[var(--bh-space-6xl-32)]">
          {popoverAlignments.map((align) => (
            <Popover defaultOpen key={align.id}>
              <PopoverTrigger asChild>
                <Button size="xs" variant="outline">
                  {align.id}
                </Button>
              </PopoverTrigger>
              <PopoverContent align={align.id} size="sm">
                <PopoverTitle>{align.label}</PopoverTitle>
                <PopoverDescription>Arrow follows alignment.</PopoverDescription>
              </PopoverContent>
            </Popover>
          ))}
        </div>
      </PopoverStage>
    ),
  },
  {
    id: "offsets",
    title: "Offsets",
    description:
      "Tight, default, and loose set the gap between trigger and panel from the popover offset tokens.",
    code: offsetCode,
    children: (
      <PopoverStage density="matrix" label="Offset / spacing" placement="bottom">
        <div className="grid w-full grid-cols-3 place-items-start gap-[var(--bh-space-6xl-32)]">
          {popoverOffsets.map((offset) => (
            <Popover defaultOpen key={offset.id}>
              <PopoverTrigger asChild>
                <Button size="xs" variant="outline">
                  {offset.id}
                </Button>
              </PopoverTrigger>
              <PopoverContent align="center" offset={offset.id} size="sm">
                <PopoverTitle>{offset.label}</PopoverTitle>
                <PopoverDescription>
                  Spacing uses popover tokens.
                </PopoverDescription>
              </PopoverContent>
            </Popover>
          ))}
        </div>
      </PopoverStage>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    description:
      "Small, medium, and large resolve fixed width tokens; auto sizes the panel to its content.",
    code: sizesCode,
    children: (
      <div className="grid w-full gap-4 xl:grid-cols-2">
        {popoverSizes.map((size) => (
          <PopoverStage
            key={size.id}
            density={size.id === "lg" ? "large" : "standard"}
            label={size.label}
          >
            <Popover defaultOpen>
              <PopoverTrigger asChild>
                <Button size="xs" variant="outline">
                  {size.id}
                </Button>
              </PopoverTrigger>
              <PopoverContent align="center" size={size.id}>
                <PopoverTitle>{size.label}</PopoverTitle>
                <PopoverDescription>{size.description}</PopoverDescription>
              </PopoverContent>
            </Popover>
          </PopoverStage>
        ))}
      </div>
    ),
  },
  {
    id: "triggers",
    title: "Triggers",
    description:
      "Icon button, text link, and focus-opening triggers all share the same tokenized trigger gap and focus ring.",
    code: triggersCode,
    children: (
      <div className="grid w-full gap-4 xl:grid-cols-2">
        <PopoverStage label="Icon button trigger">
          <Popover defaultOpen>
            <PopoverTrigger asChild>
              <Button aria-label="Open actions" size="icon-sm" variant="outline">
                <MoreVerticalIcon aria-hidden="true" />
              </Button>
            </PopoverTrigger>
            <PopoverContent align="center" size="auto">
              <ActionsContent />
            </PopoverContent>
          </Popover>
        </PopoverStage>

        <PopoverStage label="Text link trigger">
          <Popover defaultOpen>
            <PopoverTrigger className="text-[length:var(--bh-text-body-sm-medium-font-size)] font-[var(--bh-text-body-sm-medium-font-weight)] leading-[var(--bh-text-body-sm-medium-line-height)] tracking-[var(--bh-text-body-sm-medium-letter-spacing)] text-[var(--bh-content-brand-default)] hover:text-[var(--bh-content-brand-strong)]">
              Learn more
              <ChevronDownIcon aria-hidden="true" />
            </PopoverTrigger>
            <PopoverContent size="sm">
              <PopoverTitle>Text link trigger</PopoverTitle>
              <PopoverDescription>
                Use a text trigger when the popover adds contextual detail.
              </PopoverDescription>
            </PopoverContent>
          </Popover>
        </PopoverStage>

        <PopoverStage label="Focus trigger">
          <Popover defaultOpen>
            <PopoverTrigger asChild openOnFocus>
              <Button size="sm" variant="secondary">
                Focus me
                <InfoIcon aria-hidden="true" />
              </Button>
            </PopoverTrigger>
            <PopoverContent align="center" size="sm">
              <PopoverTitle>Focused trigger</PopoverTitle>
              <PopoverDescription>
                Opens when keyboard focus reaches the trigger.
              </PopoverDescription>
            </PopoverContent>
          </Popover>
        </PopoverStage>

        <PopoverStage label="Small content">
          <Popover defaultOpen>
            <PopoverTrigger asChild>
              <Button aria-label="Info" size="icon-sm" variant="secondary">
                <InfoIcon aria-hidden="true" />
              </Button>
            </PopoverTrigger>
            <PopoverContent align="center" size="sm">
              <PopoverTitle>Info</PopoverTitle>
              <PopoverDescription>
                Small popover with brief information.
              </PopoverDescription>
            </PopoverContent>
          </Popover>
        </PopoverStage>
      </div>
    ),
  },
  {
    id: "states",
    title: "Disabled and arrowless",
    description:
      "A disabled trigger never opens and drops to the disabled content token; `showArrow={false}` removes the caret.",
    code: statesCode,
    children: (
      <div className="grid w-full gap-4 xl:grid-cols-2">
        <PopoverStage label="Disabled trigger">
          <Popover>
            <PopoverTrigger asChild disabled>
              <Button disabled size="sm" variant="secondary">
                Disabled
                <InfoIcon aria-hidden="true" />
              </Button>
            </PopoverTrigger>
            <PopoverContent size="sm">
              <BasicPopoverContent />
            </PopoverContent>
          </Popover>
        </PopoverStage>

        <PopoverStage label="No arrow">
          <Popover defaultOpen>
            <PopoverTrigger asChild>
              <Button size="sm" variant="outline">
                Open popover
                <InfoIcon aria-hidden="true" />
              </Button>
            </PopoverTrigger>
            <PopoverContent align="center" showArrow={false} size="sm">
              <PopoverTitle>No arrow</PopoverTitle>
              <PopoverDescription>
                Use a clean edge when the trigger relationship is obvious.
              </PopoverDescription>
            </PopoverContent>
          </Popover>
        </PopoverStage>
      </div>
    ),
  },
  {
    id: "content",
    title: "Composed content",
    description:
      "Filter, settings, actions, and detail surfaces built from Input, Checkbox, Select, Toggle, Menu, Badge, and Button.",
    code: contentCode,
    children: (
      <div className="grid w-full gap-4 2xl:grid-cols-2">
        <PopoverStage density="large" label="Filter popover">
          <Popover defaultOpen>
            <PopoverTrigger asChild>
              <Button size="sm" variant="outline">
                <SlidersHorizontalIcon aria-hidden="true" />
                Filters
                <ChevronDownIcon aria-hidden="true" />
              </Button>
            </PopoverTrigger>
            <PopoverContent align="center" size="md">
              <FilterContent />
            </PopoverContent>
          </Popover>
        </PopoverStage>

        <PopoverStage density="large" label="Settings popover">
          <Popover defaultOpen>
            <PopoverTrigger asChild>
              <Button aria-label="Open settings" size="icon-sm" variant="outline">
                <SettingsIcon aria-hidden="true" />
              </Button>
            </PopoverTrigger>
            <PopoverContent align="center" size="md">
              <SettingsContent />
            </PopoverContent>
          </Popover>
        </PopoverStage>

        <PopoverStage density="large" label="Actions popover">
          <Popover defaultOpen>
            <PopoverTrigger asChild>
              <Button size="sm" variant="secondary">
                More actions
                <ChevronDownIcon aria-hidden="true" />
              </Button>
            </PopoverTrigger>
            <PopoverContent align="center" size="auto">
              <ActionsContent />
            </PopoverContent>
          </Popover>
        </PopoverStage>

        <PopoverStage density="large" label="Large content">
          <Popover defaultOpen>
            <PopoverTrigger asChild>
              <Button aria-label="Open details" size="icon-sm" variant="outline">
                <InfoIcon aria-hidden="true" />
              </Button>
            </PopoverTrigger>
            <PopoverContent align="center" size="lg">
              <LargeContent />
            </PopoverContent>
          </Popover>
        </PopoverStage>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic content mirrors the header, close affordance, and arrow alignment without any per-locale overrides.",
    code: rtlCode,
    children: (
      <PopoverStage density="large" label="RTL" placement="right">
        <div dir="ltr">
          <Popover defaultOpen>
            <PopoverTrigger asChild>
              <Button dir="rtl" size="sm" variant="outline">
                افتح المنبثق
                <InfoIcon aria-hidden="true" />
              </Button>
            </PopoverTrigger>
            <PopoverContent align="start" dir="rtl" side="right" size="md">
              <PopoverHeader>
                <div className="grid min-w-0 gap-1">
                  <PopoverTitle>{rtlTitle}</PopoverTitle>
                  <PopoverDescription>{rtlDescription}</PopoverDescription>
                </div>
                <PopoverClose />
              </PopoverHeader>
            </PopoverContent>
          </Popover>
        </div>
      </PopoverStage>
    ),
  },
]

type PopoverStageDensity = "standard" | "large" | "matrix"
type PopoverStagePlacement = "bottom" | "top" | "left" | "right" | "center"

function PopoverStage({
  children,
  density = "standard",
  label,
  placement = "bottom",
}: {
  children: React.ReactNode
  density?: PopoverStageDensity
  label: string
  placement?: PopoverStagePlacement
}) {
  return (
    <div
      data-popover-example={label}
      className={cn(
        "min-w-0 rounded-md border border-border bg-background p-4",
        popoverStageWidthClasses[density]
      )}
    >
      <p className="text-xs font-semibold text-muted-foreground">{label}</p>
      <div
        className={cn(
          "mt-4 flex overflow-visible",
          popoverStageHeightClasses[density],
          popoverStagePlacementClasses[placement]
        )}
      >
        {children}
      </div>
    </div>
  )
}

const popoverStageWidthClasses: Record<PopoverStageDensity, string> = {
  standard: "min-w-[calc(var(--bh-space-18xl-320)+var(--bh-popover-sm-width))]",
  large: "min-w-[calc(var(--bh-popover-lg-width)+var(--bh-space-19xl-384))]",
  matrix:
    "min-w-[calc(var(--bh-popover-sm-width)+var(--bh-popover-sm-width)+var(--bh-popover-sm-width)+var(--bh-space-18xl-320))]",
}

const popoverStageHeightClasses: Record<PopoverStageDensity, string> = {
  standard: "min-h-[calc(var(--bh-popover-sm-width)+var(--bh-space-13xl-160))]",
  large: "min-h-[calc(var(--bh-popover-lg-width)+var(--bh-space-13xl-160))]",
  matrix: "min-h-[calc(var(--bh-popover-sm-width)+var(--bh-space-13xl-160))]",
}

const popoverStagePlacementClasses: Record<PopoverStagePlacement, string> = {
  bottom: "items-start justify-center pt-[var(--bh-space-6xl-32)]",
  center: "items-center justify-center",
  left: "items-center justify-end",
  right: "items-center justify-start",
  top: "items-end justify-center pb-[var(--bh-space-6xl-32)]",
}

function BasicPopoverContent() {
  return (
    <>
      <PopoverTitle>Popover title</PopoverTitle>
      <PopoverDescription>
        This is a popover with some helpful content.
      </PopoverDescription>
    </>
  )
}

function LargeContent() {
  return (
    <>
      <PopoverHeader>
        <div className="grid min-w-0 gap-1">
          <PopoverTitle>Details</PopoverTitle>
          <PopoverDescription>
            Larger content can hold explanations, lists, images, and actions.
          </PopoverDescription>
        </div>
        <PopoverClose />
      </PopoverHeader>
      <PopoverBody>
        <div className="grid gap-3 rounded-[var(--bh-radius-lg-8)] bg-[var(--bh-bg-neutral-subtle)] p-3">
          <div className="h-16 rounded-[var(--bh-radius-md-6)] bg-[var(--bh-bg-raised)]" />
          <div className="flex flex-wrap gap-2">
            <Badge color="green" type="dot">
              Ready
            </Badge>
            <Badge color="blue">Analytics</Badge>
          </div>
        </div>
      </PopoverBody>
      <PopoverFooter>
        <Button size="xs" variant="ghost">
          Dismiss
        </Button>
        <Button size="xs">Review</Button>
      </PopoverFooter>
    </>
  )
}

function FilterContent() {
  return (
    <>
      <PopoverHeader>
        <div className="grid min-w-0 gap-1">
          <PopoverTitle>Status</PopoverTitle>
          <PopoverDescription>Narrow the table results.</PopoverDescription>
        </div>
        <PopoverClose />
      </PopoverHeader>
      <PopoverBody>
        <Input
          className="[--bh-input-width:100%]"
          hasInformationIcon={false}
          leadingIcon={<SearchIcon aria-hidden="true" />}
          placeholder="Search filters"
          size="md"
        />
        <div className="grid gap-2">
          {filterOptions.map((option, index) => (
            <label
              className="flex items-center gap-2 text-[length:var(--bh-text-body-xs-regular-font-size)] font-[var(--bh-text-body-xs-regular-font-weight)] leading-[var(--bh-text-body-xs-regular-line-height)] tracking-[var(--bh-text-body-xs-regular-letter-spacing)] text-[var(--bh-content-default)]"
              key={option}
            >
              <Checkbox defaultChecked={index === 0} />
              <span>{option}</span>
            </label>
          ))}
        </div>
        <Select
          aria-label="Date range"
          className="[--bh-select-width:100%]"
          expandIcon={<ChevronDownIcon aria-hidden="true" />}
          hasLabel={false}
          leadingIcon={<BellIcon aria-hidden="true" />}
          size="md"
          value="Last 30 days"
        />
      </PopoverBody>
      <PopoverFooter>
        <Button size="xs" variant="ghost">
          Reset
        </Button>
        <Button size="xs">Apply</Button>
      </PopoverFooter>
    </>
  )
}

function SettingsContent() {
  return (
    <>
      <PopoverHeader>
        <div className="grid min-w-0 gap-1">
          <PopoverTitle>Settings</PopoverTitle>
          <PopoverDescription>
            Update notification preferences.
          </PopoverDescription>
        </div>
        <PopoverClose />
      </PopoverHeader>
      <PopoverBody>
        <ToggleField
          controlPosition="end"
          defaultChecked
          label="Email notifications"
        />
        <ToggleField
          controlPosition="end"
          defaultChecked
          label="Push notifications"
        />
        <ToggleField controlPosition="end" label="Dark mode" />
        <Select
          className="[--bh-select-width:100%]"
          expandIcon={<ChevronDownIcon aria-hidden="true" />}
          hasLabel
          label="Language"
          size="md"
          value="English"
        />
        <Button className="justify-between" size="sm" variant="ghost">
          Preferences
          <ChevronRightIcon aria-hidden="true" data-rtl-flip="true" />
        </Button>
      </PopoverBody>
    </>
  )
}

function ActionsContent() {
  return (
    <MenuPreview
      aria-label="Popover actions"
      className="w-[var(--bh-popover-action-width,var(--bh-menu-width))] bg-transparent py-0 shadow-none"
      width="auto"
    >
      <MenuItem>
        <MenuItemIcon>
          <Share2Icon aria-hidden="true" />
        </MenuItemIcon>
        <MenuItemText>
          <MenuItemTitle>Share</MenuItemTitle>
        </MenuItemText>
      </MenuItem>
      <MenuItem>
        <MenuItemIcon>
          <DownloadIcon aria-hidden="true" />
        </MenuItemIcon>
        <MenuItemText>
          <MenuItemTitle>Export</MenuItemTitle>
        </MenuItemText>
      </MenuItem>
      <MenuItem>
        <MenuItemIcon>
          <PrinterIcon aria-hidden="true" />
        </MenuItemIcon>
        <MenuItemText>
          <MenuItemTitle>Print</MenuItemTitle>
        </MenuItemText>
      </MenuItem>
      <MenuSeparator />
      <MenuItem>
        <MenuItemIcon className="text-[var(--bh-content-danger-default)]">
          <Trash2Icon aria-hidden="true" />
        </MenuItemIcon>
        <MenuItemText>
          <MenuItemTitle className="text-[var(--bh-content-danger-default)]">
            Delete
          </MenuItemTitle>
        </MenuItemText>
      </MenuItem>
    </MenuPreview>
  )
}

function CapabilityCard({
  items,
  title,
}: {
  items: {
    description: string
    id: string
    label: string
  }[]
  title: string
}) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">{title}</h3>
      <div className="mt-3 grid gap-3">
        {items.map((item) => (
          <div
            className="rounded-md border border-border bg-background p-3"
            key={item.id}
          >
            <p className="text-sm font-medium">{item.label}</p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
