import * as React from "react"

import { ComponentPageHeader } from "./inspector"
import {
  DocsAnchorNav,
  DocsExampleCard,
  DocsSection,
  type DocsAnchorNavItem,
} from "./docs"
import {
  hasRegistryAccessibility,
  RegistryAccessibilitySection,
  RegistryApiSection,
  RegistryInstallationSection,
  RegistryPageActions,
} from "./registry-docs"
import type { AnatomyMode, AnatomyOption } from "./anatomy"

/*
 * Pages still pass `tokens`, `anatomy` and per-example descriptions. The page
 * no longer shows any of them; they are accepted only until the page files are
 * cleaned up.
 */
type UnusedPageProps = {
  /** Not shown: the Anatomy section was removed. */
  anatomy?: {
    description?: string
    measureSelector?: string
    mode?: AnatomyMode
    options: AnatomyOption[]
    partSelector?: string
    render: (selection: Record<string, string>) => React.ReactNode
  }
  /** Not shown. */
  tokens?: Record<string, string>
}

export type DocAlternative = {
  /** Rendered live inside a preview/code card. */
  children: React.ReactNode
  code: string
  /** Not shown. */
  description?: string
  id: string
  title: string
}

export type DocBaseExample = {
  children: React.ReactNode
  code: string
  /** Not shown. */
  description?: string
}

export type ComponentDocPageProps = UnusedPageProps & {
  alternatives: DocAlternative[]
  base: DocBaseExample
  componentId: string
  /** One sentence shown under the title: what the component is for. */
  description: string
  title: string
  /** Extra page-specific sections appended after the examples. */
  children?: React.ReactNode
}

/**
 * The single shell every component documentation page renders through, so each
 * page exposes the same sections in the same order: the component and how to
 * install it, its examples, then the API and accessibility. The title carries a
 * one-sentence description; sections and example cards have titles only. See
 * docs/design-system/component-docs-pattern.md.
 */
export function ComponentDocPage({
  alternatives,
  base,
  children,
  componentId,
  description,
  title,
}: ComponentDocPageProps) {
  // Section ids stay stable (#<id>-base, #<id>-alternatives) so existing links
  // and tests keep working after the sections were renamed.
  const navItems: DocsAnchorNavItem[] = [
    { label: "Preview", href: `#${componentId}-base` },
    { label: "Installation", href: `#${componentId}-installation` },
    { label: "Examples", href: `#${componentId}-alternatives` },
    { label: "API Reference", href: `#${componentId}-api` },
    ...(hasRegistryAccessibility(componentId)
      ? [{ label: "Accessibility", href: `#${componentId}-accessibility` }]
      : []),
  ]

  return (
    <section className="border-b border-border py-8" id={componentId}>
      <ComponentPageHeader
        title={title}
        description={description}
        actions={<RegistryPageActions componentId={componentId} />}
      />

      <DocsAnchorNav items={navItems} />

      <DocsSection id={`${componentId}-base`} title="Preview">
        <DocsExampleCard
          id={`${componentId}-base-card`}
          showTitle={false}
          title={`${title} preview`}
          code={base.code}
        >
          {base.children}
        </DocsExampleCard>
      </DocsSection>

      <RegistryInstallationSection componentId={componentId} />

      <DocsSection id={`${componentId}-alternatives`} title="Examples">
        <div className="grid gap-10">
          {alternatives.map((alternative) => (
            <DocsExampleCard
              key={alternative.id}
              id={`${componentId}-alternative-${alternative.id}`}
              title={alternative.title}
              code={alternative.code}
            >
              {alternative.children}
            </DocsExampleCard>
          ))}
        </div>
      </DocsSection>

      {children}


      <RegistryApiSection componentId={componentId} />
      <RegistryAccessibilitySection componentId={componentId} />
    </section>
  )
}
