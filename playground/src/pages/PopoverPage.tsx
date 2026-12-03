import * as React from "react"
import { Bar, BarChart, Cell } from "recharts"
import {
  Call as CallIcon,
  ChevronRight as ChevronRightIcon,
  Delete as DeleteIcon,
  Download as DownloadIcon,
  Info as InfoIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  MoreVert as MoreVertIcon,
  Notifications as NotificationsIcon,
  Print as PrintIcon,
  ProgressActivity as ProgressActivityIcon,
  Search as SearchIcon,
  Settings as SettingsIcon,
  Share as ShareIcon,
  TrendingUp as TrendingUpIcon,
  Tune as TuneIcon,
  Warning as WarningIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { PinnedStage, usePinnedStage } from "./shared/pinned-stage"
import { Badge } from "@/components/ui/badge"
import { CardSurface } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChartContainer } from "@/components/ui/chart"
import { Checkbox, CheckboxField } from "@/components/ui/checkbox"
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
  PopoverContent as OverlayPopoverContent,
  PopoverDescription,
  PopoverFooter,
  PopoverHeader,
  PopoverHeading,
  PopoverIcon,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Progress } from "@/components/ui/progress"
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

const rtlTitle = "نقطة الاستلام"
const rtlDescription = "استلم طردك من 9:00 ص إلى 5:00 م، من الأحد إلى الخميس."

const baseCode = `import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { Info as InfoIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

export function PopoverBase() {
  return (
    <Popover defaultOpen>
      <PopoverTrigger asChild>
        <Button size="md" variant="outline">
          Pickup hours
          <InfoIcon aria-hidden="true" />
        </Button>
      </PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Pickup point</PopoverTitle>
        <PopoverDescription>
          Collect parcels 9:00 AM to 5:00 PM, Sunday to Thursday.
        </PopoverDescription>
      </PopoverContent>
    </Popover>
  )
}`

/* ------------------------------------------------------------------ */
/* Example code                                                        */
/* ------------------------------------------------------------------ */

const placementCode = `const sides = [
  { side: "bottom", frame: "items-start justify-center" },
  { side: "top", frame: "items-end justify-center" },
  { side: "left", frame: "items-center justify-end" },
  { side: "right", frame: "items-center justify-start" },
] as const

return (
  <div className="grid w-full gap-6">
    {sides.map(({ side, frame }) => (
      <div className={\`flex min-h-56 w-full \${frame}\`} key={side}>
        <Popover defaultOpen>
          <PopoverTrigger asChild>
            <Button size="md" variant="outline">
              Pickup hours
              <InfoIcon aria-hidden="true" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="center" side={side} size="sm">
            <PopoverTitle>Pickup point</PopoverTitle>
            <PopoverDescription>
              Collect parcels 9:00 AM to 5:00 PM, Sunday to Thursday.
            </PopoverDescription>
          </PopoverContent>
        </Popover>
      </div>
    ))}
  </div>
)`

const alignmentCode = `<div className="flex min-h-56 w-full items-start justify-between">
  {(["start", "center", "end"] as const).map((align) => (
    <Popover defaultOpen key={align}>
      <PopoverTrigger asChild>
        <Button size="sm" variant="outline">
          {align}
        </Button>
      </PopoverTrigger>
      <PopoverContent align={align} size="sm">
        <PopoverTitle>Pickup point</PopoverTitle>
        <PopoverDescription>Open 9:00 AM to 5:00 PM.</PopoverDescription>
      </PopoverContent>
    </Popover>
  ))}
</div>`

const offsetCode = `<div className="grid min-h-56 w-full grid-cols-3 place-items-center content-start">
  {(["tight", "default", "loose"] as const).map((offset) => (
    <Popover defaultOpen key={offset}>
      <PopoverTrigger asChild>
        <Button size="sm" variant="outline">
          {offset}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="center" offset={offset} size="sm">
        <PopoverTitle>Pickup point</PopoverTitle>
        <PopoverDescription>Open 9:00 AM to 5:00 PM.</PopoverDescription>
      </PopoverContent>
    </Popover>
  ))}
</div>`

const sizesCode = `<div className="grid w-full gap-6">
  {(["sm", "md", "lg", "auto"] as const).map((size) => (
    <div className="flex min-h-56 w-full items-start justify-center" key={size}>
      <Popover defaultOpen>
        <PopoverTrigger asChild>
          <Button size="sm" variant="outline">
            {size}
          </Button>
        </PopoverTrigger>
        <PopoverContent align="center" size={size}>
          <PopoverTitle>Pickup point</PopoverTitle>
          <PopoverDescription>
            Collect parcels 9:00 AM to 5:00 PM, Sunday to Thursday.
          </PopoverDescription>
        </PopoverContent>
      </Popover>
    </div>
  ))}
</div>`

const iconTriggerCode = `<div className="flex min-h-56 w-full items-start justify-center">
  <Popover defaultOpen>
    <PopoverTrigger asChild>
      <Button aria-label="Delivery fee" size="icon-md" variant="outline">
        <InfoIcon aria-hidden="true" />
      </Button>
    </PopoverTrigger>
    <PopoverContent align="center" size="sm">
      <PopoverTitle>Delivery fee</PopoverTitle>
      <PopoverDescription>
        EGP 35 inside Banha, EGP 60 elsewhere.
      </PopoverDescription>
    </PopoverContent>
  </Popover>
</div>`

const textTriggerCode = `<div className="flex min-h-56 w-full items-start justify-center">
  <Popover defaultOpen>
    <PopoverTrigger className="text-[length:var(--bh-text-body-sm-medium-font-size)] font-[var(--bh-text-body-sm-medium-font-weight)] leading-[var(--bh-text-body-sm-medium-line-height)] tracking-[var(--bh-text-body-sm-medium-letter-spacing)] text-[var(--bh-content-brand-default)] hover:text-[var(--bh-content-brand-strong)]">
      Learn more
      <KeyboardArrowDownIcon aria-hidden="true" className="size-[var(--bh-space-5xl-24)]" />
    </PopoverTrigger>
    <PopoverContent align="center" size="sm">
      <PopoverTitle>Free returns</PopoverTitle>
      <PopoverDescription>
        Send it back within 14 days at no cost.
      </PopoverDescription>
    </PopoverContent>
  </Popover>
</div>`

const focusTriggerCode = `<div className="flex min-h-56 w-full items-start justify-center">
  <Popover defaultOpen>
    <PopoverTrigger asChild openOnFocus>
      <Button size="md" variant="secondary">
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
</div>`

const hoverTriggerCode = `<div className="flex min-h-56 w-full items-start justify-center">
  <Popover openOnHover>
    <PopoverTrigger asChild>
      <Button size="md" variant="outline">
        Pickup hours
        <InfoIcon aria-hidden="true" />
      </Button>
    </PopoverTrigger>
    <PopoverContent align="center" size="sm">
      <PopoverTitle>Pickup point</PopoverTitle>
      <PopoverDescription>
        Collect parcels 9:00 AM to 5:00 PM, Sunday to Thursday.
      </PopoverDescription>
    </PopoverContent>
  </Popover>
</div>`

const disabledCode = `<Popover>
  <PopoverTrigger asChild disabled>
    <Button disabled size="md" variant="secondary">
      Pickup hours
      <InfoIcon aria-hidden="true" />
    </Button>
  </PopoverTrigger>
  <PopoverContent size="sm">
    <PopoverTitle>Pickup point</PopoverTitle>
    <PopoverDescription>
      Collect parcels 9:00 AM to 5:00 PM, Sunday to Thursday.
    </PopoverDescription>
  </PopoverContent>
</Popover>`

const noArrowCode = `<div className="flex min-h-56 w-full items-start justify-center">
  <Popover defaultOpen>
    <PopoverTrigger asChild>
      <Button size="md" variant="outline">
        Pickup hours
        <InfoIcon aria-hidden="true" />
      </Button>
    </PopoverTrigger>
    <PopoverContent align="center" showArrow={false} size="sm">
      <PopoverTitle>Pickup point</PopoverTitle>
      <PopoverDescription>
        Collect parcels 9:00 AM to 5:00 PM, Sunday to Thursday.
      </PopoverDescription>
    </PopoverContent>
  </Popover>
</div>`

const controlledCode = `const [open, setOpen] = React.useState(false)

return (
  <div className="grid min-h-56 w-full content-start justify-items-center gap-3">
    <p className="text-sm text-[var(--bh-content-subtle)]">
      The popover is {open ? "open" : "closed"}.
    </p>
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button size="md" variant="outline">
          Pickup hours
          <InfoIcon aria-hidden="true" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="center" size="sm">
        <PopoverTitle>Pickup point</PopoverTitle>
        <PopoverDescription>
          Collect parcels 9:00 AM to 5:00 PM, Sunday to Thursday.
        </PopoverDescription>
      </PopoverContent>
    </Popover>
  </div>
)`

const modalCode = `<div className="flex min-h-56 w-full items-start justify-center">
  <Popover modal>
    <PopoverTrigger asChild>
      <Button size="md" variant="outline">
        Cancel order
      </Button>
    </PopoverTrigger>
    <PopoverContent align="center" size="md">
      <PopoverTitle>Cancel this order?</PopoverTitle>
      <PopoverDescription>
        Your order from the corner pharmacy will be cancelled.
      </PopoverDescription>
      <PopoverFooter>
        <PopoverClose asChild>
          <Button size="sm" variant="ghost">
            Keep order
          </Button>
        </PopoverClose>
        <PopoverClose asChild>
          <Button size="sm">Cancel order</Button>
        </PopoverClose>
      </PopoverFooter>
    </PopoverContent>
  </Popover>
</div>`

const headerFooterCode = `<div className="flex min-h-80 w-full items-start justify-center">
  <Popover defaultOpen>
    <PopoverTrigger asChild>
      <Button aria-label="Open details" size="icon-md" variant="outline">
        <InfoIcon aria-hidden="true" />
      </Button>
    </PopoverTrigger>
    <PopoverContent align="center" size="md">
      <PopoverHeader>
        <div className="grid min-w-0 gap-0.5">
          <PopoverTitle>Parcel details</PopoverTitle>
          <PopoverDescription>
            Documents for Malek, arriving tomorrow.
          </PopoverDescription>
        </div>
        <PopoverClose />
      </PopoverHeader>
      <PopoverBody>
        <div className="flex flex-wrap gap-2">
          <Badge color="green" type="dot">
            Ready
          </Badge>
          <Badge color="blue">Documents</Badge>
        </div>
        <p className="text-sm text-[var(--bh-content-subtle)]">
          Delivery between 10:00 AM and 1:00 PM.
        </p>
      </PopoverBody>
      <PopoverFooter>
        <Button size="sm" variant="ghost">
          Dismiss
        </Button>
        <Button size="sm">Track</Button>
      </PopoverFooter>
    </PopoverContent>
  </Popover>
</div>`

const filterCode = `<div className="flex min-h-112 w-full items-start justify-center">
  <Popover defaultOpen>
    <PopoverTrigger asChild>
      <Button size="md" variant="outline">
        <TuneIcon aria-hidden="true" />
        Filters
        <KeyboardArrowDownIcon aria-hidden="true" />
      </Button>
    </PopoverTrigger>
    <PopoverContent align="center" size="md">
      <PopoverHeader>
        <div className="grid min-w-0 gap-0.5">
          <PopoverTitle>Status</PopoverTitle>
          <PopoverDescription>Narrow the shipment list.</PopoverDescription>
        </div>
        <PopoverClose />
      </PopoverHeader>
      <PopoverBody>
        <Input
          className="w-full"
          hasInformationIcon={false}
          leadingIcon={<SearchIcon aria-hidden="true" />}
          placeholder="Search shipments"
          size="sm"
        />
        <div className="grid gap-2">
          {["All", "Pending", "Shipped", "Delivered"].map((option, index) => (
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
          className="w-full"
          expandIcon={<KeyboardArrowDownIcon aria-hidden="true" />}
          hasLabel={false}
          leadingIcon={<NotificationsIcon aria-hidden="true" />}
          size="sm"
          value="Last 30 days"
        />
      </PopoverBody>
      <PopoverFooter>
        <Button size="sm" variant="ghost">
          Reset
        </Button>
        <Button size="sm">Apply</Button>
      </PopoverFooter>
    </PopoverContent>
  </Popover>
</div>`

const settingsCode = `<div className="flex min-h-112 w-full items-start justify-center">
  <Popover defaultOpen>
    <PopoverTrigger asChild>
      <Button aria-label="Open settings" size="icon-md" variant="outline">
        <SettingsIcon aria-hidden="true" />
      </Button>
    </PopoverTrigger>
    <PopoverContent align="center" size="md">
      <PopoverHeader>
        <div className="grid min-w-0 gap-0.5">
          <PopoverTitle>Settings</PopoverTitle>
          <PopoverDescription>Choose which alerts you get.</PopoverDescription>
        </div>
        <PopoverClose />
      </PopoverHeader>
      <PopoverBody>
        <ToggleField controlPosition="end" defaultChecked label="Order updates" />
        <ToggleField controlPosition="end" defaultChecked label="Delivery reminders" />
        <ToggleField controlPosition="end" label="Dark mode" />
        <Select
          className="w-full"
          expandIcon={<KeyboardArrowDownIcon aria-hidden="true" />}
          hasLabel
          label="Language"
          size="sm"
          value="English"
        />
        <Button className="justify-between" size="md" variant="ghost">
          Preferences
          <ChevronRightIcon aria-hidden="true" data-rtl-flip="true" />
        </Button>
      </PopoverBody>
    </PopoverContent>
  </Popover>
</div>`

const actionsCode = `<div className="flex min-h-80 w-full items-start justify-center">
  <Popover defaultOpen>
    <PopoverTrigger asChild>
      <Button aria-label="Open actions" size="icon-md" variant="outline">
        <MoreVertIcon aria-hidden="true" />
      </Button>
    </PopoverTrigger>
    <PopoverContent align="center" size="auto">
      <MenuPreview
        aria-label="Popover actions"
        className="w-[var(--bh-popover-action-width,var(--bh-menu-width))] bg-transparent py-0 shadow-none"
        width="auto"
      >
        <MenuItem>
          <MenuItemIcon>
            <ShareIcon aria-hidden="true" />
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
            <PrintIcon aria-hidden="true" />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Print</MenuItemTitle>
          </MenuItemText>
        </MenuItem>
        <MenuSeparator />
        <MenuItem>
          <MenuItemIcon className="text-[var(--bh-content-danger-default)]">
            <DeleteIcon aria-hidden="true" />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle className="text-[var(--bh-content-danger-default)]">
              Delete
            </MenuItemTitle>
          </MenuItemText>
        </MenuItem>
      </MenuPreview>
    </PopoverContent>
  </Popover>
</div>`

const iconActionCode = `<Popover defaultOpen>
  <PopoverTrigger asChild>
    <Button aria-label="Call settings" size="icon-md" variant="secondary">
      <CallIcon aria-hidden="true" />
    </Button>
  </PopoverTrigger>
  <PopoverContent align="center" side="top" size="sm">
    <PopoverHeader>
      <PopoverIcon className="text-[var(--bh-content-warning-default)]">
        <WarningIcon />
      </PopoverIcon>
      <PopoverHeading>
        <PopoverTitle>Calls are recorded</PopoverTitle>
        <PopoverDescription>
          Anyone on the team can play them back.
        </PopoverDescription>
      </PopoverHeading>
    </PopoverHeader>
    <PopoverBody>
      <Button className="w-full" size="sm" variant="secondary">
        Recording settings
      </Button>
    </PopoverBody>
  </PopoverContent>
</Popover>`

const checklistCode = `<Popover defaultOpen>
  <PopoverTrigger asChild>
    <Button aria-label="Reminders" size="icon-md" variant="secondary">
      <NotificationsIcon aria-hidden="true" />
    </Button>
  </PopoverTrigger>
  <PopoverContent align="center" side="top" size="sm">
    <PopoverHeader>
      <PopoverHeading>
        <PopoverTitle>Remind 3 people?</PopoverTitle>
        <PopoverDescription>They get a text the evening before the shift.</PopoverDescription>
      </PopoverHeading>
    </PopoverHeader>
    <PopoverBody>
      <CheckboxField defaultChecked label="Laila Mansour" />
      <CheckboxField defaultChecked label="Malek Adel" />
      <CheckboxField defaultChecked label="Salma Nabil" />
    </PopoverBody>
    <PopoverFooter>
      <Button size="sm" variant="ghost">Not now</Button>
      <Button size="sm">Send</Button>
    </PopoverFooter>
  </PopoverContent>
</Popover>`

const progressCode = `<Popover defaultOpen>
  <PopoverTrigger asChild>
    <Button size="sm">Send to all</Button>
  </PopoverTrigger>
  <PopoverContent align="center" side="top" size="sm">
    <PopoverHeader>
      <PopoverIcon>
        <ProgressActivityIcon className="motion-safe:animate-spin" />
      </PopoverIcon>
      <PopoverHeading>
        <PopoverTitle>Sending texts</PopoverTitle>
      </PopoverHeading>
    </PopoverHeader>
    <PopoverBody>
      <Progress aria-label="Texts sent" max={64} showIndicator={false} size="sm" value={41} />
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-[var(--bh-content-subtle)]">41 of 64 sent</span>
        <Button inline size="sm" variant="link">Cancel</Button>
      </div>
    </PopoverBody>
  </PopoverContent>
</Popover>`

const usageCode = `const usage = [6, 8, 10, 12, 15, 18, 22, 27, 32, 37, 42, 46, 48, 46, 41, 35, 29, 23, 18, 14, 11, 8, 6, 4]

<Popover defaultOpen>
  <PopoverTrigger asChild>
    <Button aria-label="Usage this month" size="icon-md" variant="secondary">
      <TrendingUpIcon aria-hidden="true" />
    </Button>
  </PopoverTrigger>
  <PopoverContent align="center" side="top" size="sm">
    <PopoverHeader>
      <PopoverHeading>
        <PopoverTitle>Estimate this month</PopoverTitle>
      </PopoverHeading>
    </PopoverHeader>
    <PopoverBody>
      <p className="m-0 text-[length:var(--bh-text-heading-lg-semibold-font-size)] font-[var(--bh-text-heading-lg-semibold-font-weight)] leading-[var(--bh-text-heading-lg-semibold-line-height)]">
        EGP 160–205
      </p>
      <ChartContainer aria-hidden="true" className="h-[var(--bh-space-8xl-48)]">
        <BarChart barCategoryGap={1} data={usage.map((texts, day) => ({ day, texts }))} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
          <Bar dataKey="texts" isAnimationActive={false} radius={[2, 2, 0, 0]}>
            {usage.map((_, day) => (
              <Cell key={day} fill={day >= 9 && day <= 15 ? "var(--bh-chart-categorical-1)" : "var(--bh-bg-neutral-soft)"} />
            ))}
          </Bar>
        </BarChart>
      </ChartContainer>
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="text-[var(--bh-content-subtle)]">Spent so far</span>
        <span className="font-medium">EGP 124 of 200</span>
      </div>
      <Button className="w-full" size="sm" variant="secondary">View usage</Button>
    </PopoverBody>
  </PopoverContent>
</Popover>`

const rtlCode = `<div className="flex min-h-56 w-full items-center justify-start">
  <div dir="ltr">
    <Popover defaultOpen>
      <PopoverTrigger asChild>
        <Button dir="rtl" size="md" variant="outline">
          مواعيد الاستلام
          <InfoIcon aria-hidden="true" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" dir="rtl" side="right" size="md">
        <PopoverHeader>
          <div className="grid min-w-0 gap-0.5">
            <PopoverTitle>نقطة الاستلام</PopoverTitle>
            <PopoverDescription>
              استلم طردك من 9:00 ص إلى 5:00 م، من الأحد إلى الخميس.
            </PopoverDescription>
          </div>
          <PopoverClose />
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  </div>
</div>`

// Open examples render inside a PinnedStage (see shared/pinned-stage.tsx), so
// they scroll with their card instead of shaking. Hover, click-to-open and
// modal examples keep the real overlay behaviour.
function PopoverContent(props: React.ComponentProps<typeof OverlayPopoverContent>) {
  const stage = usePinnedStage()

  if (stage === undefined) return <OverlayPopoverContent {...props} />
  // Wait for the stage element so the popover never flashes on document.body.
  if (stage === null) return null

  return <OverlayPopoverContent avoidCollisions={false} container={stage} {...props} />
}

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
      description="A small panel that opens next to a button for extra content or settings."
      tokens={tokens}
      base={{
        children: (
          <PopoverStage label="Basic bottom">
            <PinnedStage className="flex justify-center">
            <Popover defaultOpen>
              <PopoverTrigger asChild>
                <Button size="md" variant="outline">
                  Pickup hours
                  <InfoIcon aria-hidden="true" />
                </Button>
              </PopoverTrigger>
              <PopoverContent>
                <BasicPopoverContent />
              </PopoverContent>
            </Popover>
            </PinnedStage>
          </PopoverStage>
        ),
        code: baseCode,
        description:
          "A popover with no options applied: medium width, start alignment, bottom side, arrow shown, default offset. Everything below adds one axis of variation to this component.",
      }}
      alternatives={pinnedPopoverAlternatives}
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

/* ------------------------------------------------------------------ */
/* Live previews that need state                                       */
/* ------------------------------------------------------------------ */

const placementSides = [
  { side: "bottom", frame: "items-start justify-center" },
  { side: "top", frame: "items-end justify-center" },
  { side: "left", frame: "items-center justify-end" },
  { side: "right", frame: "items-center justify-start" },
] as const

function ControlledExample() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="grid min-h-56 w-full content-start justify-items-center gap-3">
      <p className="text-sm text-[var(--bh-content-subtle)]">
        The popover is {open ? "open" : "closed"}.
      </p>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button size="md" variant="outline">
            Pickup hours
            <InfoIcon aria-hidden="true" />
          </Button>
        </PopoverTrigger>
        <PopoverContent align="center" size="sm">
          <BasicPopoverContent />
        </PopoverContent>
      </Popover>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const popoverAlternatives: DocAlternative[] = [
  {
    id: "placement",
    title: "Placement",
    code: placementCode,
    children: (
      <div className="grid w-full gap-6">
        {placementSides.map(({ side, frame }) => (
          <div className={`flex min-h-56 w-full ${frame}`} key={side}>
            <Popover defaultOpen>
              <PopoverTrigger asChild>
                <Button size="md" variant="outline">
                  Pickup hours
                  <InfoIcon aria-hidden="true" />
                </Button>
              </PopoverTrigger>
              <PopoverContent align="center" side={side} size="sm">
                <BasicPopoverContent />
              </PopoverContent>
            </Popover>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "alignment",
    title: "Alignment",
    code: alignmentCode,
    children: (
      <div className="flex min-h-56 w-full items-start justify-between">
        {(["start", "center", "end"] as const).map((align) => (
          <Popover defaultOpen key={align}>
            <PopoverTrigger asChild>
              <Button size="sm" variant="outline">
                {align}
              </Button>
            </PopoverTrigger>
            <PopoverContent align={align} size="sm">
              <PopoverTitle>Pickup point</PopoverTitle>
              <PopoverDescription>Open 9:00 AM to 5:00 PM.</PopoverDescription>
            </PopoverContent>
          </Popover>
        ))}
      </div>
    ),
  },
  {
    id: "offsets",
    title: "Offset",
    code: offsetCode,
    children: (
      <div className="grid min-h-56 w-full grid-cols-3 place-items-center content-start">
        {(["tight", "default", "loose"] as const).map((offset) => (
          <Popover defaultOpen key={offset}>
            <PopoverTrigger asChild>
              <Button size="sm" variant="outline">
                {offset}
              </Button>
            </PopoverTrigger>
            <PopoverContent align="center" offset={offset} size="sm">
              <PopoverTitle>Pickup point</PopoverTitle>
              <PopoverDescription>Open 9:00 AM to 5:00 PM.</PopoverDescription>
            </PopoverContent>
          </Popover>
        ))}
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    code: sizesCode,
    children: (
      <div className="grid w-full gap-6">
        {(["sm", "md", "lg", "auto"] as const).map((size) => (
          <div className="flex min-h-56 w-full items-start justify-center" key={size}>
            <Popover defaultOpen>
              <PopoverTrigger asChild>
                <Button size="sm" variant="outline">
                  {size}
                </Button>
              </PopoverTrigger>
              <PopoverContent align="center" size={size}>
                <BasicPopoverContent />
              </PopoverContent>
            </Popover>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "triggers",
    title: "Icon trigger",
    code: iconTriggerCode,
    children: (
      <div className="flex min-h-56 w-full items-start justify-center">
        <Popover defaultOpen>
          <PopoverTrigger asChild>
            <Button aria-label="Delivery fee" size="icon-md" variant="outline">
              <InfoIcon aria-hidden="true" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="center" size="sm">
            <PopoverTitle>Delivery fee</PopoverTitle>
            <PopoverDescription>
              EGP 35 inside Banha, EGP 60 elsewhere.
            </PopoverDescription>
          </PopoverContent>
        </Popover>
      </div>
    ),
  },
  {
    id: "text-trigger",
    title: "Text trigger",
    code: textTriggerCode,
    children: (
      <div className="flex min-h-56 w-full items-start justify-center">
        <Popover defaultOpen>
          <PopoverTrigger className="text-[length:var(--bh-text-body-sm-medium-font-size)] font-[var(--bh-text-body-sm-medium-font-weight)] leading-[var(--bh-text-body-sm-medium-line-height)] tracking-[var(--bh-text-body-sm-medium-letter-spacing)] text-[var(--bh-content-brand-default)] hover:text-[var(--bh-content-brand-strong)]">
            Learn more
            <KeyboardArrowDownIcon aria-hidden="true" className="size-[var(--bh-space-5xl-24)]" />
          </PopoverTrigger>
          <PopoverContent align="center" size="sm">
            <PopoverTitle>Free returns</PopoverTitle>
            <PopoverDescription>
              Send it back within 14 days at no cost.
            </PopoverDescription>
          </PopoverContent>
        </Popover>
      </div>
    ),
  },
  {
    id: "open-on-focus",
    title: "Open on focus",
    code: focusTriggerCode,
    children: (
      <div className="flex min-h-56 w-full items-start justify-center">
        <Popover defaultOpen>
          <PopoverTrigger asChild openOnFocus>
            <Button size="md" variant="secondary">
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
      </div>
    ),
  },
  {
    id: "open-on-hover",
    title: "Open on hover",
    code: hoverTriggerCode,
    children: (
      <div className="flex min-h-56 w-full items-start justify-center">
        <Popover openOnHover>
          <PopoverTrigger asChild>
            <Button size="md" variant="outline">
              Pickup hours
              <InfoIcon aria-hidden="true" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="center" size="sm">
            <BasicPopoverContent />
          </PopoverContent>
        </Popover>
      </div>
    ),
  },
  {
    id: "states",
    title: "Disabled",
    code: disabledCode,
    children: (
      <Popover>
        <PopoverTrigger asChild disabled>
          <Button disabled size="md" variant="secondary">
            Pickup hours
            <InfoIcon aria-hidden="true" />
          </Button>
        </PopoverTrigger>
        <PopoverContent size="sm">
          <BasicPopoverContent />
        </PopoverContent>
      </Popover>
    ),
  },
  {
    id: "without-arrow",
    title: "Without arrow",
    code: noArrowCode,
    children: (
      <div className="flex min-h-56 w-full items-start justify-center">
        <Popover defaultOpen>
          <PopoverTrigger asChild>
            <Button size="md" variant="outline">
              Pickup hours
              <InfoIcon aria-hidden="true" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="center" showArrow={false} size="sm">
            <BasicPopoverContent />
          </PopoverContent>
        </Popover>
      </div>
    ),
  },
  {
    id: "controlled",
    title: "Controlled",
    code: controlledCode,
    children: <ControlledExample />,
  },
  {
    id: "modal",
    title: "Modal",
    code: modalCode,
    children: (
      <div className="flex min-h-56 w-full items-start justify-center">
        <Popover modal>
          <PopoverTrigger asChild>
            <Button size="md" variant="outline">
              Cancel order
            </Button>
          </PopoverTrigger>
          <PopoverContent align="center" size="md">
            <PopoverTitle>Cancel this order?</PopoverTitle>
            <PopoverDescription>
              Your order from the corner pharmacy will be cancelled.
            </PopoverDescription>
            <PopoverFooter>
              <PopoverClose asChild>
                <Button size="sm" variant="ghost">
                  Keep order
                </Button>
              </PopoverClose>
              <PopoverClose asChild>
                <Button size="sm">Cancel order</Button>
              </PopoverClose>
            </PopoverFooter>
          </PopoverContent>
        </Popover>
      </div>
    ),
  },
  {
    id: "content",
    title: "With header and footer",
    code: headerFooterCode,
    children: (
      <div className="flex min-h-80 w-full items-start justify-center">
        <Popover defaultOpen>
          <PopoverTrigger asChild>
            <Button aria-label="Open details" size="icon-md" variant="outline">
              <InfoIcon aria-hidden="true" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="center" size="md">
            <DetailsContent />
          </PopoverContent>
        </Popover>
      </div>
    ),
  },
  {
    id: "filter",
    title: "Filter form",
    code: filterCode,
    children: (
      <div className="flex min-h-112 w-full items-start justify-center">
        <Popover defaultOpen>
          <PopoverTrigger asChild>
            <Button size="md" variant="outline">
              <TuneIcon aria-hidden="true" />
              Filters
              <KeyboardArrowDownIcon aria-hidden="true" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="center" size="md">
            <FilterContent />
          </PopoverContent>
        </Popover>
      </div>
    ),
  },
  {
    id: "settings",
    title: "Settings",
    code: settingsCode,
    children: (
      <div className="flex min-h-112 w-full items-start justify-center">
        <Popover defaultOpen>
          <PopoverTrigger asChild>
            <Button aria-label="Open settings" size="icon-md" variant="outline">
              <SettingsIcon aria-hidden="true" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="center" size="md">
            <SettingsContent />
          </PopoverContent>
        </Popover>
      </div>
    ),
  },
  {
    id: "actions",
    title: "Action menu",
    code: actionsCode,
    children: (
      <div className="flex min-h-80 w-full items-start justify-center">
        <Popover defaultOpen>
          <PopoverTrigger asChild>
            <Button aria-label="Open actions" size="icon-md" variant="outline">
              <MoreVertIcon aria-hidden="true" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="center" size="auto">
            <ActionsContent />
          </PopoverContent>
        </Popover>
      </div>
    ),
  },
  {
    id: "icon-action",
    title: "Icon and action",
    code: iconActionCode,
    children: (
      <div className="flex min-h-80 w-full items-end justify-center">
        <Popover defaultOpen>
          <PopoverTrigger asChild>
            <Button aria-label="Call settings" size="icon-md" variant="secondary">
              <CallIcon aria-hidden="true" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="center" side="top" size="sm">
            <IconActionContent />
          </PopoverContent>
        </Popover>
      </div>
    ),
  },
  {
    id: "checklist",
    title: "Checklist",
    code: checklistCode,
    children: (
      <div className="flex min-h-96 w-full items-end justify-center">
        <Popover defaultOpen>
          <PopoverTrigger asChild>
            <Button aria-label="Reminders" size="icon-md" variant="secondary">
              <NotificationsIcon aria-hidden="true" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="center" side="top" size="sm">
            <ChecklistContent />
          </PopoverContent>
        </Popover>
      </div>
    ),
  },
  {
    id: "progress",
    title: "Progress",
    code: progressCode,
    children: (
      <div className="flex min-h-56 w-full items-end justify-center">
        <Popover defaultOpen>
          <PopoverTrigger asChild>
            <Button size="sm">Send to all</Button>
          </PopoverTrigger>
          <PopoverContent align="center" side="top" size="sm">
            <ProgressContent />
          </PopoverContent>
        </Popover>
      </div>
    ),
  },
  {
    id: "usage",
    title: "Usage estimate",
    code: usageCode,
    children: (
      <div className="flex min-h-96 w-full items-end justify-center">
        <Popover defaultOpen>
          <PopoverTrigger asChild>
            <Button aria-label="Usage this month" size="icon-md" variant="secondary">
              <TrendingUpIcon aria-hidden="true" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="center" side="top" size="sm">
            <UsageContent />
          </PopoverContent>
        </Popover>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: rtlCode,
    children: (
      <div className="flex min-h-56 w-full items-center justify-start">
        <div dir="ltr">
          <Popover defaultOpen>
            <PopoverTrigger asChild>
              <Button dir="rtl" size="md" variant="outline">
                مواعيد الاستلام
                <InfoIcon aria-hidden="true" />
              </Button>
            </PopoverTrigger>
            <PopoverContent align="start" dir="rtl" side="right" size="md">
              <PopoverHeader>
                <div className="grid min-w-0 gap-0.5">
                  <PopoverTitle>{rtlTitle}</PopoverTitle>
                  <PopoverDescription>{rtlDescription}</PopoverDescription>
                </div>
                <PopoverClose />
              </PopoverHeader>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    ),
  },
]

// Examples that open on hover or click, or trap focus, stay real overlays.
const overlayExampleIds = new Set(["open-on-hover", "states", "controlled", "modal"])

const pinnedPopoverAlternatives: DocAlternative[] = popoverAlternatives.map((example) =>
  overlayExampleIds.has(example.id)
    ? example
    : {
        ...example,
        children: <PinnedStage className="flex justify-center">{example.children}</PinnedStage>,
      }
)

/* ------------------------------------------------------------------ */
/* Base preview frame                                                  */
/* ------------------------------------------------------------------ */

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
    <CardSurface
      data-popover-example={label}
      size="comfortable"
      className={cn(
        "block w-full overflow-visible p-4",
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
    </CardSurface>
  )
}

const popoverStageWidthClasses: Record<PopoverStageDensity, string> = {
  standard: "min-w-[calc(var(--bh-space-18xl-320)+var(--bh-popover-sm-width))]",
  large: "min-w-[calc(var(--bh-popover-lg-width)+var(--bh-space-18xl-320))]",
  matrix:
    "min-w-[calc(var(--bh-popover-sm-width)+var(--bh-popover-sm-width)+var(--bh-popover-sm-width)+var(--bh-space-6xl-32))]",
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

/* ------------------------------------------------------------------ */
/* Popover content used by several previews                            */
/* ------------------------------------------------------------------ */

function BasicPopoverContent() {
  return (
    <>
      <PopoverTitle>Pickup point</PopoverTitle>
      <PopoverDescription>
        Collect parcels 9:00 AM to 5:00 PM, Sunday to Thursday.
      </PopoverDescription>
    </>
  )
}

function DetailsContent() {
  return (
    <>
      <PopoverHeader>
        <div className="grid min-w-0 gap-0.5">
          <PopoverTitle>Parcel details</PopoverTitle>
          <PopoverDescription>
            Documents for Malek, arriving tomorrow.
          </PopoverDescription>
        </div>
        <PopoverClose />
      </PopoverHeader>
      <PopoverBody>
        <div className="flex flex-wrap gap-2">
          <Badge color="green" type="dot">
            Ready
          </Badge>
          <Badge color="blue">Documents</Badge>
        </div>
        <p className="text-sm text-[var(--bh-content-subtle)]">
          Delivery between 10:00 AM and 1:00 PM.
        </p>
      </PopoverBody>
      <PopoverFooter>
        <Button size="sm" variant="ghost">
          Dismiss
        </Button>
        <Button size="sm">Track</Button>
      </PopoverFooter>
    </>
  )
}

function FilterContent() {
  return (
    <>
      <PopoverHeader>
        <div className="grid min-w-0 gap-0.5">
          <PopoverTitle>Status</PopoverTitle>
          <PopoverDescription>Narrow the shipment list.</PopoverDescription>
        </div>
        <PopoverClose />
      </PopoverHeader>
      <PopoverBody>
        <Input
          className="w-full"
          hasInformationIcon={false}
          leadingIcon={<SearchIcon aria-hidden="true" />}
          placeholder="Search shipments"
          size="sm"
        />
        <div className="grid gap-2">
          {["All", "Pending", "Shipped", "Delivered"].map((option, index) => (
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
          className="w-full"
          expandIcon={<KeyboardArrowDownIcon aria-hidden="true" />}
          hasLabel={false}
          leadingIcon={<NotificationsIcon aria-hidden="true" />}
          size="sm"
          value="Last 30 days"
        />
      </PopoverBody>
      <PopoverFooter>
        <Button size="sm" variant="ghost">
          Reset
        </Button>
        <Button size="sm">Apply</Button>
      </PopoverFooter>
    </>
  )
}

function SettingsContent() {
  return (
    <>
      <PopoverHeader>
        <div className="grid min-w-0 gap-0.5">
          <PopoverTitle>Settings</PopoverTitle>
          <PopoverDescription>Choose which alerts you get.</PopoverDescription>
        </div>
        <PopoverClose />
      </PopoverHeader>
      <PopoverBody>
        <ToggleField controlPosition="end" defaultChecked label="Order updates" />
        <ToggleField controlPosition="end" defaultChecked label="Delivery reminders" />
        <ToggleField controlPosition="end" label="Dark mode" />
        <Select
          className="w-full"
          expandIcon={<KeyboardArrowDownIcon aria-hidden="true" />}
          hasLabel
          label="Language"
          size="sm"
          value="English"
        />
        <Button className="justify-between" size="md" variant="ghost">
          Preferences
          <ChevronRightIcon aria-hidden="true" data-rtl-flip="true" />
        </Button>
      </PopoverBody>
    </>
  )
}

const usageByDay = [6, 8, 10, 12, 15, 18, 22, 27, 32, 37, 42, 46, 48, 46, 41, 35, 29, 23, 18, 14, 11, 8, 6, 4]

function IconActionContent() {
  return (
    <>
      <PopoverHeader>
        <PopoverIcon className="text-[var(--bh-content-warning-default)]">
          <WarningIcon />
        </PopoverIcon>
        <PopoverHeading>
          <PopoverTitle>Calls are recorded</PopoverTitle>
          <PopoverDescription>
            Anyone on the team can play them back.
          </PopoverDescription>
        </PopoverHeading>
      </PopoverHeader>
      <PopoverBody>
        <Button className="w-full" size="sm" variant="secondary">
          Recording settings
        </Button>
      </PopoverBody>
    </>
  )
}

function ChecklistContent() {
  return (
    <>
      <PopoverHeader>
        <PopoverHeading>
          <PopoverTitle>Remind 3 people?</PopoverTitle>
          <PopoverDescription>They get a text the evening before the shift.</PopoverDescription>
        </PopoverHeading>
      </PopoverHeader>
      <PopoverBody>
        <CheckboxField defaultChecked label="Laila Mansour" />
        <CheckboxField defaultChecked label="Malek Adel" />
        <CheckboxField defaultChecked label="Salma Nabil" />
      </PopoverBody>
      <PopoverFooter>
        <Button size="sm" variant="ghost">
          Not now
        </Button>
        <Button size="sm">Send</Button>
      </PopoverFooter>
    </>
  )
}

function ProgressContent() {
  return (
    <>
      <PopoverHeader>
        <PopoverIcon>
          <ProgressActivityIcon className="motion-safe:animate-spin" />
        </PopoverIcon>
        <PopoverHeading>
          <PopoverTitle>Sending texts</PopoverTitle>
        </PopoverHeading>
      </PopoverHeader>
      <PopoverBody>
        <Progress aria-label="Texts sent" max={64} showIndicator={false} size="sm" value={41} />
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs text-[var(--bh-content-subtle)]">41 of 64 sent</span>
          <Button inline size="sm" variant="link">
            Cancel
          </Button>
        </div>
      </PopoverBody>
    </>
  )
}

function UsageContent() {
  return (
    <>
      <PopoverHeader>
        <PopoverHeading>
          <PopoverTitle>Estimate this month</PopoverTitle>
        </PopoverHeading>
      </PopoverHeader>
      <PopoverBody>
        <p className="m-0 text-[length:var(--bh-text-heading-lg-semibold-font-size)] font-[var(--bh-text-heading-lg-semibold-font-weight)] leading-[var(--bh-text-heading-lg-semibold-line-height)] text-[var(--bh-content-default)]">
          EGP 160–205
        </p>
        <ChartContainer aria-hidden="true" className="h-[var(--bh-space-8xl-48)]">
          <BarChart
            barCategoryGap={1}
            data={usageByDay.map((texts, day) => ({ day, texts }))}
            margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
          >
            <Bar dataKey="texts" isAnimationActive={false} radius={[2, 2, 0, 0]}>
              {usageByDay.map((_, day) => (
                <Cell
                  key={day}
                  fill={day >= 9 && day <= 15 ? "var(--bh-chart-categorical-1)" : "var(--bh-bg-neutral-soft)"}
                />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="text-[var(--bh-content-subtle)]">Spent so far</span>
          <span className="font-medium text-[var(--bh-content-default)]">EGP 124 of 200</span>
        </div>
        <Button className="w-full" size="sm" variant="secondary">
          View usage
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
          <ShareIcon aria-hidden="true" />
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
          <PrintIcon aria-hidden="true" />
        </MenuItemIcon>
        <MenuItemText>
          <MenuItemTitle>Print</MenuItemTitle>
        </MenuItemText>
      </MenuItem>
      <MenuSeparator />
      <MenuItem>
        <MenuItemIcon className="text-[var(--bh-content-danger-default)]">
          <DeleteIcon aria-hidden="true" />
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
