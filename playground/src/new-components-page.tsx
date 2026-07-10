import * as React from "react"
import { RegistryComponentDocs } from "./pages/shared/registry-docs"
import { ComponentPageHeader } from "./playground/shared"
import {
  getNewComponentPageDefinition,
  type NewComponentPageId,
} from "./app/page-definitions"

import "./new-components-page.css"

export type { NewComponentPageId } from "./app/page-definitions"

const pageComponents: Record<
  NewComponentPageId,
  React.LazyExoticComponent<React.ComponentType>
> = {
  breadcrumbs: lazyNamedPage(
    () => import("./pages/new-components/BreadcrumbsPage"),
    "BreadcrumbsPage"
  ),
  "file-upload": lazyNamedPage(
    () => import("./pages/new-components/FileUploadPage"),
    "FileUploadPage"
  ),
  icons: lazyNamedPage(
    () => import("./pages/new-components/IconsPage"),
    "IconsPage"
  ),
  table: lazyNamedPage(
    () => import("./pages/new-components/TablePage"),
    "TablePage"
  ),
  slideout: lazyNamedPage(
    () => import("./pages/new-components/SlideoutPage"),
    "SlideoutPage"
  ),
  steps: lazyNamedPage(
    () => import("./pages/new-components/StepsPage"),
    "StepsPage"
  ),
  "onboarding-step": lazyNamedPage(
    () => import("./pages/new-components/OnboardingStepPage"),
    "OnboardingStepPage"
  ),
  timeline: lazyNamedPage(
    () => import("./pages/new-components/TimelinePage"),
    "TimelinePage"
  ),
  "activity-feed": lazyNamedPage(
    () => import("./pages/new-components/ActivityFeedPage"),
    "ActivityFeedPage"
  ),
  "page-header": lazyNamedPage(
    () => import("./pages/new-components/PageHeaderPage"),
    "PageHeaderPage"
  ),
  banner: lazyNamedPage(
    () => import("./pages/new-components/BannerPage"),
    "BannerPage"
  ),
  "command-bar": lazyNamedPage(
    () => import("./pages/new-components/CommandBarPage"),
    "CommandBarPage"
  ),
  "empty-state": lazyNamedPage(
    () => import("./pages/new-components/EmptyStatePage"),
    "EmptyStatePage"
  ),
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
        <React.Suspense fallback={<PageLoadingState />}>
          <Page />
        </React.Suspense>
      </div>
    </section>
  )
}

function lazyNamedPage(
  loader: () => Promise<Record<string, unknown>>,
  exportName: string
) {
  return React.lazy(async () => ({
    default: (await loader())[exportName] as React.ComponentType,
  }))
}

function PageLoadingState() {
  return (
    <div
      aria-label="Loading component examples"
      className="h-48 animate-pulse rounded-lg border border-border bg-muted/30"
      role="status"
    />
  )
}
