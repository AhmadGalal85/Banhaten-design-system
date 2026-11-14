import * as React from "react"

import { ComponentPageHeader } from "./inspector"
import {
  DocsAnchorNav,
  DocsExampleCard,
  DocsSection,
  type DocsAnchorNavItem,
} from "./docs"
import {
  hasRegistryAccessibilityStatus,
  hasRegistryDoDont,
  hasRegistryKeyboard,
  RegistryComponentDocs,
  RegistryPageMeta,
  RegistryDoDont,
  RegistryUsageGuidance,
} from "./registry-docs"
import {
  ComponentAnatomy,
  type AnatomyMode,
  type AnatomyOption,
} from "./anatomy"

export type DocAlternative = {
  /** Rendered live inside a preview/code card. */
  children: React.ReactNode
  code: string
  description: string
  id: string
  title: string
}

export type DocBaseExample = {
  children: React.ReactNode
  code: string
  description?: string
}

export type ComponentDocPageProps = {
  alternatives: DocAlternative[]
  base: DocBaseExample
  componentId: string
  description: string
  title: string
  /** Optional: the inspector reads `--bh-*` off the document root when omitted. */
  tokens?: Record<string, string>
  /**
   * Anatomy option groups. The first group becomes the spec-matrix rows.
   * Omit only for components with no measurable single root.
   */
  anatomy?: {
    description?: string
    measureSelector?: string
    mode?: AnatomyMode
    options: AnatomyOption[]
    partSelector?: string
    render: (selection: Record<string, string>) => React.ReactNode
  }
  /** Extra page-specific sections appended after Alternatives. */
  children?: React.ReactNode
}

/**
 * The single shell every component documentation page renders through, so each
 * page exposes the same sections in the same order: the base component first,
 * its measured anatomy second, then its alternatives, then the registry
 * contract.
 */
export function ComponentDocPage({
  alternatives,
  anatomy,
  base,
  children,
  componentId,
  description,
  title,
  tokens,
}: ComponentDocPageProps) {
  const navItems: DocsAnchorNavItem[] = [
    { label: "When to use", href: `#${componentId}-when-to-use` },
    ...(hasRegistryDoDont(componentId)
      ? [{ label: "Do and don't", href: `#${componentId}-do-dont` }]
      : []),
    { label: "Base", href: `#${componentId}-base` },
    ...(anatomy ? [{ label: "Anatomy", href: `#${componentId}-anatomy` }] : []),
    { label: "Alternatives", href: `#${componentId}-alternatives` },
    { label: "Installation", href: `#${componentId}-installation` },
    { label: "Usage", href: `#${componentId}-usage` },
    { label: "Composition", href: `#${componentId}-composition` },
    ...(hasRegistryKeyboard(componentId)
      ? [{ label: "Keyboard", href: `#${componentId}-keyboard` }]
      : []),
    ...(hasRegistryAccessibilityStatus(componentId)
      ? [{ label: "Accessibility", href: `#${componentId}-accessibility-status` }]
      : []),
    { label: "Changes", href: `#${componentId}-changes` },
    { label: "API Reference", href: `#${componentId}-api` },
    { label: "RTL", href: `#${componentId}-rtl-api` },
  ]

  return (
    <section className="border-b border-border py-8" id={componentId}>
      <ComponentPageHeader
        title={title}
        description={description}
        meta={<RegistryPageMeta componentId={componentId} />}
      />

      <DocsAnchorNav items={navItems} />

      <RegistryUsageGuidance componentId={componentId} />
      <RegistryDoDont componentId={componentId} />

      <DocsSection
        id={`${componentId}-base`}
        title="Base"
        description={`The canonical ${title} with no options applied. Every alternative below is a variation of this one component.`}
      >
        <DocsExampleCard
          id={`${componentId}-base-card`}
          title={`${title} Base`}
          description={
            base.description ||
            `${title} in its default configuration, rendered from the installed registry source.`
          }
          code={base.code}
        >
          {base.children}
        </DocsExampleCard>
      </DocsSection>

      {anatomy && (
        <DocsSection
          id={`${componentId}-anatomy`}
          title="Anatomy"
          description="Live spec inspection. Sizes, padding, gaps, radius, and type are measured from the rendered component and mapped back to the Banhaten token that produced them."
        >
          <ComponentAnatomy
            description={anatomy.description}
            measureSelector={anatomy.measureSelector}
            mode={anatomy.mode}
            options={anatomy.options}
            partSelector={anatomy.partSelector}
            render={anatomy.render}
            title={`${title} specs`}
            tokens={tokens}
          />
        </DocsSection>
      )}

      <DocsSection
        id={`${componentId}-alternatives`}
        title="Alternatives"
        description={`Every supported variation of ${title}, each one a preview plus the exact source that produces it.`}
      >
        <div className="grid gap-5">
          {alternatives.map((alternative) => (
            <DocsExampleCard
              key={alternative.id}
              id={`${componentId}-alternative-${alternative.id}`}
              title={alternative.title}
              description={alternative.description}
              code={alternative.code}
            >
              {alternative.children}
            </DocsExampleCard>
          ))}
        </div>
      </DocsSection>

      {children}

      <RegistryComponentDocs
        componentId={componentId}
        omitSections={["guidance", "preview", "examples", "visualReference"]}
        showNav={false}
      />
    </section>
  )
}
