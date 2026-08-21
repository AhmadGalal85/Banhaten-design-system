import * as React from "react"
import { RegistryComponentDocs } from "./pages/shared/registry-docs"
import { ComponentPageHeader } from "./playground/shared"
import {
  getNewComponentPageDefinition,
  type NewComponentPageId,
} from "./app/page-definitions"

import "./new-components-page.css"

export type { NewComponentPageId } from "./app/page-definitions"

type RoutableLeafPage = React.ComponentType<Record<string, never>>

const pageComponents = {
  "activity-heatmap": React.lazy(
    () => import("./pages/new-components/ActivityHeatmapPage")
  ),
  breadcrumbs: React.lazy(
    () => import("./pages/new-components/BreadcrumbsPage")
  ),
  "catalog-components": React.lazy(
    () => import("./pages/new-components/CatalogComponentsPage")
  ),
  "file-upload": React.lazy(
    () => import("./pages/new-components/FileUploadPage")
  ),
  icons: React.lazy(() => import("./pages/new-components/IconsPage")),
  table: React.lazy(() => import("./pages/new-components/TablePage")),
  slideout: React.lazy(() => import("./pages/new-components/SlideoutPage")),
  steps: React.lazy(() => import("./pages/new-components/StepsPage")),
  "onboarding-step": React.lazy(
    () => import("./pages/new-components/OnboardingStepPage")
  ),
  timeline: React.lazy(() => import("./pages/new-components/TimelinePage")),
  "activity-feed": React.lazy(
    () => import("./pages/new-components/ActivityFeedPage")
  ),
  "page-header": React.lazy(
    () => import("./pages/new-components/PageHeaderPage")
  ),
  banner: React.lazy(() => import("./pages/new-components/BannerPage")),
  "empty-state": React.lazy(
    () => import("./pages/new-components/EmptyStatePage")
  ),
} satisfies Record<
  NewComponentPageId,
  React.LazyExoticComponent<RoutableLeafPage>
>

/**
 * Pages that still rely on this wrapper for their heading and registry
 * contract. Every other pattern page documents itself through
 * `ComponentDocPage`, which renders both, so the wrapper must not duplicate
 * them (or the page id).
 */
const wrapperChromePages = new Set<NewComponentPageId>(["icons"])

export default function NewComponentsPage({
  page,
}: {
  page: NewComponentPageId
}) {
  const definition = getNewComponentPageDefinition(page)
  const copy = definition.newComponent
  const Page = pageComponents[page]
  const needsWrapperChrome = wrapperChromePages.has(page)
  const sectionClassName =
    "sectionPadding" in copy && copy.sectionPadding === "inset"
      ? "w-full min-w-0 max-w-full border-b border-border px-6 pb-8"
      : "w-full min-w-0 max-w-full border-b border-border pb-8"

  return (
    <section
      className={sectionClassName}
      id={needsWrapperChrome ? page : undefined}
    >
      {needsWrapperChrome && (
        <>
          <ComponentPageHeader
            title={copy.title}
            description={`${copy.eyebrow}: ${copy.description}`}
          />

          <RegistryComponentDocs componentId={page} />
        </>
      )}

      <div className="w-full min-w-0 max-w-full [&>*]:w-full [&>*]:min-w-0 [&>*]:max-w-full">
        <React.Suspense fallback={<PageLoadingState />}>
          <Page />
        </React.Suspense>
      </div>
    </section>
  )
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
