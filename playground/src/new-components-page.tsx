import type { ComponentType } from "react"

import { ActivityFeedPage } from "./pages/new-components/ActivityFeedPage"
import { BannerPage } from "./pages/new-components/BannerPage"
import { CatalogComponentsPage } from "./pages/new-components/CatalogComponentsPage"
import { CommandBarPage } from "./pages/new-components/CommandBarPage"
import { IconsPage } from "./pages/new-components/IconsPage"
import { OnboardingStepPage } from "./pages/new-components/OnboardingStepPage"
import { PageHeaderPage } from "./pages/new-components/PageHeaderPage"
import { SlideoutPage } from "./pages/new-components/SlideoutPage"
import { StepsPage } from "./pages/new-components/StepsPage"
import { TabsPage } from "./pages/new-components/TabsPage"
import { TimelinePage } from "./pages/new-components/TimelinePage"
import { ComponentPageHeader } from "./playground/shared"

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

const pageComponents: Record<NewComponentPageId, ComponentType> = {
  "catalog-components": CatalogComponentsPage,
  icons: IconsPage,
  tabs: TabsPage,
  slideout: SlideoutPage,
  steps: StepsPage,
  "onboarding-step": OnboardingStepPage,
  timeline: TimelinePage,
  "activity-feed": ActivityFeedPage,
  "page-header": PageHeaderPage,
  banner: BannerPage,
  "command-bar": CommandBarPage,
}

export function NewComponentsPage({ page }: { page: NewComponentPageId }) {
  const copy = pageCopy[page]
  const Page = pageComponents[page]
  const sectionClassName =
    page === "icons"
      ? "w-full min-w-0 max-w-full border-b border-border px-6 pb-8"
      : "w-full min-w-0 max-w-full border-b border-border pb-8"

  return (
    <section id={page} className={sectionClassName}>
      <ComponentPageHeader
        title={copy.title}
        description={`${copy.eyebrow}: ${copy.description}`}
      />

      <div className="w-full min-w-0 max-w-full [&>*]:w-full [&>*]:min-w-0 [&>*]:max-w-full">
        <Page />
      </div>
    </section>
  )
}
