import * as React from "react"

import { ActivityFeed } from "@/banban-components/ActivityFeed"
import { BannerBoard } from "@/banban-components/BannerBoard"
import { CatalogComponentsShowcase } from "@/banban-components/CatalogComponentsShowcase"
import { CommandBar, type CommandBarBreakpoint, type CommandBarType } from "@/banban-components/CommandBar"
import { IconExplorer } from "@/banban-components/IconExplorer"
import { OnboardingStepListItem, type OnboardingStepState } from "@/banban-components/OnboardingStepListItem"
import { PageHeader } from "@/banban-components/PageHeader"
import {
  Slideout,
  SlideoutFiltersExample,
  SlideoutPaymentDetailExample,
  SlideoutPaymentFormExample,
  SlideoutUserProfileExample,
  type SlideoutBreakpoint,
  type SlideoutSize,
} from "@/banban-components/Slideout"
import {
  HorizontalStepItem,
  Steps,
  VerticalStepItem,
  type StepAlignment,
  type StepIndicator,
  type StepPosition,
} from "@/banban-components/Steps"
import { Tabs, type TabsSize, type TabsVariant } from "@/banban-components/Tabs"
import { TimelineShowcase } from "@/banban-components/TimelineShowcase"

import "./new-components-page.css"

export type NewComponentPageId =
  | "catalog-components"
  | "icons"
  | "tabs"
  | "slideout"
  | "steps"
  | "onboarding-step"
  | "timeline"
  | "activity-feed"
  | "page-header"
  | "banner"
  | "command-bar"

type PageDefinition = {
  description: string
  eyebrow: string
  title: string
}

const pageCopy: Record<NewComponentPageId, PageDefinition> = {
  "catalog-components": {
    eyebrow: "Catalog",
    title: "Catalog Components",
    description:
      "The preserved catalog page from the Banban playground: breadcrumbs, dividers, tags, file upload, and table previews.",
  },
  icons: {
    eyebrow: "Icon system",
    title: "Icons",
    description:
      "Open-source icon pack review and semantic icon mapping, now living inside the Banhaten playground.",
  },
  tabs: {
    eyebrow: "Navigation",
    title: "Tabs",
    description:
      "Underline, segmented, and rounded tab treatments across sizes, width behavior, and LTR or RTL direction.",
  },
  slideout: {
    eyebrow: "Overlay",
    title: "Slideout",
    description:
      "Desktop and mobile side panels with header actions, footer actions, slotted content, and RTL coverage.",
  },
  steps: {
    eyebrow: "Progress",
    title: "Steps",
    description:
      "Horizontal and vertical progress indicators, standalone step items, icon markers, number markers, and RTL layouts.",
  },
  "onboarding-step": {
    eyebrow: "Progress",
    title: "Onboarding Step List Item",
    description:
      "Finished, active, and inactive onboarding rows for compact setup flows in LTR and RTL.",
  },
  timeline: {
    eyebrow: "Progress",
    title: "Timeline",
    description:
      "Vertical and horizontal timeline matrices with dates, captions, active states, finished states, and item variants.",
  },
  "activity-feed": {
    eyebrow: "Feed",
    title: "Activity Feed",
    description:
      "Activity timeline rows with avatars, status dots, captions, actions, slot content, and RTL support.",
  },
  "page-header": {
    eyebrow: "Layout",
    title: "Page Header",
    description:
      "Page hierarchy, title metadata, description copy, actions, breadcrumbs, and local tabs.",
  },
  banner: {
    eyebrow: "Feedback",
    title: "Banner",
    description:
      "Slim, action, inline-action, input, floating, full-width, brand, grey, brand-light, and RTL banner states.",
  },
  "command-bar": {
    eyebrow: "Command",
    title: "Command Bar",
    description:
      "Default, recent, results, and empty command-palette states across desktop, mobile, LTR, and RTL.",
  },
}

const tabVariants: TabsVariant[] = ["underline", "segment", "rounded"]
const tabSizes: TabsSize[] = ["md", "sm", "xs"]
const onboardingStates: OnboardingStepState[] = ["finished", "active", "inactive"]
const stepIndicators: StepIndicator[] = ["icon", "number"]
const stepAlignments: Array<Exclude<StepAlignment, "middle">> = ["leading", "trailing"]
const horizontalPositions: StepPosition[] = ["top", "bottom"]

const commandStates: Array<{
  breakpoint: CommandBarBreakpoint
  rtl: boolean
  type: CommandBarType
}> = [
  { type: "default", breakpoint: "desktop", rtl: false },
  { type: "recent", breakpoint: "desktop", rtl: false },
  { type: "results", breakpoint: "desktop", rtl: false },
  { type: "no-result", breakpoint: "desktop", rtl: false },
  { type: "default", breakpoint: "mobile", rtl: false },
  { type: "results", breakpoint: "mobile", rtl: true },
]

export function NewComponentsPage({ page }: { page: NewComponentPageId }) {
  const copy = pageCopy[page]

  return (
    <section id={page} className="border-b border-border pb-8">
      <header className="rounded-md border border-border bg-card p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-primary">
          {copy.eyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-normal text-foreground">
          {copy.title}
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
          {copy.description}
        </p>
      </header>

      <div className="mt-5">{renderPage(page)}</div>
    </section>
  )
}

function renderPage(page: NewComponentPageId) {
  switch (page) {
    case "catalog-components":
      return <CatalogComponentsShowcase />
    case "icons":
      return (
        <div className="bh-expanded-icons overflow-hidden rounded-md border border-border bg-card">
          <IconExplorer />
        </div>
      )
    case "tabs":
      return <TabsPage />
    case "slideout":
      return <SlideoutPage />
    case "steps":
      return <StepsPage />
    case "onboarding-step":
      return <OnboardingStepPage />
    case "timeline":
      return <MatrixFrame label="Timeline matrix"><TimelineShowcase /></MatrixFrame>
    case "activity-feed":
      return <ActivityFeedPage />
    case "page-header":
      return (
        <DemoCard title="Default page header">
          <PageHeader />
        </DemoCard>
      )
    case "banner":
      return <MatrixFrame label="Banner matrix"><BannerBoard /></MatrixFrame>
    case "command-bar":
      return <CommandBarPage />
    default:
      return null
  }
}

function TabsPage() {
  return (
    <div className="grid gap-5">
      {tabVariants.map((variant) => (
        <DemoCard key={variant} title={`${variant} variants`}>
          <div className="grid gap-4">
            {tabSizes.map((size) => (
              <div key={`${variant}-${size}`} className="grid gap-3">
                <p className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
                  {size}
                </p>
                <Tabs
                  ariaLabel={`${variant} ${size} tabs`}
                  items={["Overview", "Orders", "Customers", "Billing", "Settings"]}
                  size={size}
                  variant={variant}
                />
                <Tabs
                  ariaLabel={`${variant} ${size} full-width RTL tabs`}
                  fullWidth
                  items={["Item", "Item", "Item", "Item"]}
                  rtl
                  size={size}
                  variant={variant}
                />
              </div>
            ))}
          </div>
        </DemoCard>
      ))}
    </div>
  )
}

function SlideoutPage() {
  const examples: Array<{
    breakpoint: SlideoutBreakpoint
    children: React.ReactNode
    footer?: boolean
    rtl: boolean
    size: SlideoutSize
    title: string
  }> = [
    {
      title: "Desktop filters",
      size: "small",
      breakpoint: "desktop",
      rtl: false,
      children: <SlideoutFiltersExample />,
    },
    {
      title: "Desktop profile",
      size: "medium",
      breakpoint: "desktop",
      rtl: false,
      children: <SlideoutUserProfileExample />,
    },
    {
      title: "Desktop payment",
      size: "large",
      breakpoint: "desktop",
      rtl: true,
      children: <SlideoutPaymentDetailExample rtl />,
    },
    {
      title: "Mobile payment form",
      size: "large",
      breakpoint: "mobile",
      rtl: false,
      children: <SlideoutPaymentFormExample />,
    },
  ]

  return (
    <div className="grid gap-5 xl:grid-cols-2">
      {examples.map((example) => (
        <DemoCard key={example.title} title={example.title}>
          <div className="max-h-[760px] overflow-auto rounded-md bg-background p-3">
            <Slideout
              breakpoint={example.breakpoint}
              footer={example.footer}
              rtl={example.rtl}
              size={example.size}
            >
              {example.children}
            </Slideout>
          </div>
        </DemoCard>
      ))}
    </div>
  )
}

function StepsPage() {
  return (
    <div className="grid gap-5">
      <DemoCard title="Grouped steps">
        <div className="grid gap-6">
          {stepIndicators.map((indicator) => (
            <div key={indicator} className="grid gap-4">
              <Steps direction="horizontal" indicator={indicator} />
              <div className="max-w-md">
                <Steps direction="vertical" indicator={indicator} />
              </div>
            </div>
          ))}
        </div>
      </DemoCard>

      <div className="grid gap-5 xl:grid-cols-2">
        <DemoCard title="Vertical step items">
          <div className="grid gap-5">
            {stepAlignments.map((alignment) => (
              <VerticalStepItem key={alignment} alignment={alignment} indicator="icon" />
            ))}
            <VerticalStepItem alignment="leading" indicator="number" rtl />
          </div>
        </DemoCard>

        <DemoCard title="Horizontal step items">
          <div className="grid gap-5">
            {horizontalPositions.map((position) => (
              <HorizontalStepItem
                key={position}
                alignment="middle"
                indicator="icon"
                position={position}
              />
            ))}
            <HorizontalStepItem
              alignment="trailing"
              indicator="number"
              position="top"
              rtl
            />
          </div>
        </DemoCard>
      </div>
    </div>
  )
}

function OnboardingStepPage() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {[false, true].map((rtl) => (
        <DemoCard key={String(rtl)} title={rtl ? "RTL" : "LTR"}>
          <div className="grid max-w-sm gap-4">
            {onboardingStates.map((state) => (
              <OnboardingStepListItem
                key={state}
                label={state}
                rtl={rtl}
                state={state}
              />
            ))}
          </div>
        </DemoCard>
      ))}
    </div>
  )
}

function ActivityFeedPage() {
  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <DemoCard title="LTR feed">
        <div className="max-h-[720px] overflow-auto">
          <ActivityFeed />
        </div>
      </DemoCard>
      <DemoCard title="RTL feed">
        <div className="max-h-[720px] overflow-auto">
          <ActivityFeed rtl />
        </div>
      </DemoCard>
    </div>
  )
}

function CommandBarPage() {
  return (
    <div className="grid gap-5 xl:grid-cols-2">
      {commandStates.map((state) => (
        <DemoCard
          key={`${state.type}-${state.breakpoint}-${state.rtl}`}
          title={`${state.type} / ${state.breakpoint}${state.rtl ? " / RTL" : ""}`}
        >
          <div className="overflow-auto rounded-md bg-background p-4">
            <CommandBar
              breakpoint={state.breakpoint}
              rtl={state.rtl}
              type={state.type}
            />
          </div>
        </DemoCard>
      ))}
    </div>
  )
}

function MatrixFrame({
  children,
  label,
}: {
  children: React.ReactNode
  label: string
}) {
  return (
    <section
      aria-label={label}
      className="bh-expanded-matrix rounded-md border border-border bg-card"
    >
      {children}
    </section>
  )
}

function DemoCard({
  children,
  title,
}: {
  children: React.ReactNode
  title: string
}) {
  return (
    <article className="min-w-0 rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      <div className="mt-4 min-w-0">{children}</div>
    </article>
  )
}
