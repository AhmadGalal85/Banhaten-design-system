import * as React from "react"
import {
  ColorPropertyRow,
  ComponentPageHeader,
  PropertySection,
  SectionHeader,
  TokenReadout,
  type Direction,
} from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"
import { Button } from "@/components/ui/button"
import { CatalogContentDivider } from "@/banban-components/CatalogDivider"
import { Divider } from "@/components/ui/divider"
import {
  dividerTokenNames,
  dividerVariants,
  type DividerVariantSpec,
} from "./shared/specs"

const dividerDirections: {
  id: DividerVariantSpec["direction"]
  label: string
}[] = [
  { id: "horizontal", label: "Horizontal" },
  { id: "vertical", label: "Vertical" },
]

const dividerTypes: {
  id: DividerVariantSpec["type"]
  label: string
}[] = [
  { id: "solid", label: "Solid" },
  { id: "dotted", label: "Dotted" },
]

export function DividerPage({ tokens }: { tokens: Record<string, string> }) {
  return (
    <section id="divider" className="pb-8">
      <ComponentPageHeader
        title="Divider"
        description="Focused inspection page for Figma node 165:3111: horizontal and vertical dividers, solid and dotted types, 1px stroke, 2px dash rhythm, and Color mode divider tokens."
      />

      <RegistryComponentDocs componentId="divider" omitSections={["visualReference"]} />

      
      <section id="divider-matrix" className="border-b border-border py-8">
        <SectionHeader
          title="Figma Matrix"
          description="The four variants from the component set: horizontal solid, horizontal dotted, vertical dotted, and vertical solid."
        />

        <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {dividerVariants.map((variant) => (
            <DividerVariantPreview key={variant.id} variant={variant} />
          ))}
        </div>
      </section>

      <section id="divider-content" className="border-b border-border py-8">
        <SectionHeader
          title="Content Dividers"
          description="Local content-divider compositions for centered text, action buttons, and RTL dotted text."
        />

        <div className="mt-5 grid gap-4 xl:grid-cols-3">
          <ContentDividerCard title="Text">
            <CatalogContentDivider label="Text" />
          </ContentDividerCard>
          <ContentDividerCard title="Button">
            <CatalogContentDivider actionLabel="Button" onAction={() => undefined} />
          </ContentDividerCard>
          <ContentDividerCard title="RTL dotted text">
            <CatalogContentDivider dir="rtl" label="نص" borderStyle="dotted" />
          </ContentDividerCard>
        </div>
      </section>

          </section>
  )
}

function ContentDividerCard({
  children,
  title,
}: {
  children: React.ReactNode
  title: string
}) {
  return (
    <article className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">{title}</h3>
      <div className="mt-5">{children}</div>
    </article>
  )
}
function DividerVariantPreview({
  variant,
}: {
  variant: DividerVariantSpec
}) {
  const isVertical = variant.direction === "vertical"

  return (
    <div className="rounded-md border border-border bg-card p-4">
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold">{variant.label}</h3>
          <p className="text-xs text-muted-foreground">
            {variant.direction} / {variant.type}
          </p>
        </div>
      </div>
      <div
        className={
          isVertical
            ? "mt-4 flex h-[var(--bh-space-15xl-224)] items-start"
            : "mt-4 flex items-start"
        }
      >
        <Divider
          data-audit-divider
          direction={variant.direction}
          type={variant.type}
        />
      </div>
    </div>
  )
}
