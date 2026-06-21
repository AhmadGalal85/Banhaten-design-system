import type { ComponentType } from "react"

import { ActivityFeedPage } from "./pages/new-components/ActivityFeedPage"
import { BannerPage } from "./pages/new-components/BannerPage"
import { BreadcrumbsPage } from "./pages/new-components/BreadcrumbsPage"
import { CommandBarPage } from "./pages/new-components/CommandBarPage"
import { EmptyStatePage } from "./pages/new-components/EmptyStatePage"
import { FileUploadPage } from "./pages/new-components/FileUploadPage"
import { IconsPage } from "./pages/new-components/IconsPage"
import { OnboardingStepPage } from "./pages/new-components/OnboardingStepPage"
import { PageHeaderPage } from "./pages/new-components/PageHeaderPage"
import { SlideoutPage } from "./pages/new-components/SlideoutPage"
import { StepsPage } from "./pages/new-components/StepsPage"
import { TabsPage } from "./pages/new-components/TabsPage"
import { TablePage } from "./pages/new-components/TablePage"
import { TimelinePage } from "./pages/new-components/TimelinePage"
import { RegistryComponentDocs } from "./pages/shared/registry-docs"
import { ComponentPageHeader } from "./playground/shared"
import {
  getNewComponentPageDefinition,
  type NewComponentPageId,
} from "./app/page-definitions"

import "./new-components-page.css"

export type { NewComponentPageId } from "./app/page-definitions"

const pageComponents: Record<NewComponentPageId, ComponentType> = {
  breadcrumbs: BreadcrumbsPage,
  "file-upload": FileUploadPage,
  icons: IconsPage,
  tabs: TabsPage,
  table: TablePage,
  slideout: SlideoutPage,
  steps: StepsPage,
  "onboarding-step": OnboardingStepPage,
  timeline: TimelinePage,
  "activity-feed": ActivityFeedPage,
  "page-header": PageHeaderPage,
  banner: BannerPage,
  "command-bar": CommandBarPage,
  "empty-state": EmptyStatePage,
}

export function NewComponentsPage({ page }: { page: NewComponentPageId }) {
  const definition = getNewComponentPageDefinition(page)
  const copy = definition.newComponent
  const Page = pageComponents[page]
  const sectionClassName =
    "sectionPadding" in copy && copy.sectionPadding === "inset"
      ? "w-full min-w-0 max-w-full border-b border-border px-6 pb-8"
      : "w-full min-w-0 max-w-full border-b border-border pb-8"

  return (
    <section id={page} className={sectionClassName}>
      <ComponentPageHeader
        title={copy.title}
        description={`${copy.eyebrow}: ${copy.description}`}
      />

      <RegistryComponentDocs componentId={page} />

      <div className="w-full min-w-0 max-w-full [&>*]:w-full [&>*]:min-w-0 [&>*]:max-w-full">
        <Page />
      </div>
    </section>
  )
}
