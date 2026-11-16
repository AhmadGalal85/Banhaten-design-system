import * as React from "react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { CatalogContentDivider } from "@/banban-components/CatalogDivider"
import { ContentDivider, Divider } from "@/components/ui/divider"
import { Button } from "@/components/ui/button"
import { dividerVariants, type DividerVariantSpec } from "./shared/specs"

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

const baseCode = `import { Divider } from "@/components/ui/divider"

export function DividerBase() {
  return <Divider />
}`

const variantsCode = `<div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
  <Divider direction="horizontal" type="solid" />
  <Divider direction="horizontal" type="dotted" />
  <Divider direction="vertical" type="dotted" />
  <Divider direction="vertical" type="solid" />
</div>`

const typesCode = `<div className="grid gap-4">
  <Divider type="solid" />
  <Divider type="dotted" />
</div>`

const directionsCode = `<div className="flex h-[var(--bh-space-15xl-224)] items-start gap-6">
  <Divider direction="vertical" type="dotted" />
  <Divider direction="vertical" type="solid" />
</div>`

const contentCode = `import { CatalogContentDivider } from "@/components/ui/expanded/CatalogDivider"

<div className="grid gap-6">
  <CatalogContentDivider label="Older messages" />
  <CatalogContentDivider actionLabel="Load more" onAction={() => undefined} />
</div>`

const decorativeCode = `<div className="grid gap-4">
  {/* Semantic: exposed as a separator with an orientation. */}
  <Divider direction="horizontal" type="solid" />

  {/* Decorative: role="presentation" and aria-hidden, removed from a11y tree. */}
  <Divider decorative direction="horizontal" type="solid" />
</div>`

const compositionCode = `<div className="grid gap-5">
  <div className="grid gap-2">
    <p className="text-sm font-medium">Atrib Labs</p>
    <p className="text-sm text-muted-foreground">Team workspace in Banha.</p>
  </div>
  <Divider />
  <div className="flex items-stretch gap-6">
    <div className="grid gap-1">
      <p className="text-sm font-medium">Members</p>
      <p className="text-sm text-muted-foreground">24 active</p>
    </div>
    <Divider direction="vertical" type="dotted" />
    <div className="grid gap-1">
      <p className="text-sm font-medium">Invites</p>
      <p className="text-sm text-muted-foreground">3 pending</p>
    </div>
  </div>
</div>`

const rtlCode = `<div dir="rtl" className="grid gap-6">
  <Divider dir="rtl" type="dotted" />
  <CatalogContentDivider borderStyle="dotted" dir="rtl" label="رسائل أقدم" />
  <CatalogContentDivider
    actionLabel="عرض المزيد"
    dir="rtl"
    onAction={() => undefined}
  />
  <div className="flex items-start gap-6" dir="rtl">
    <Divider dir="rtl" direction="vertical" />
    <Divider dir="rtl" direction="vertical" type="dotted" />
  </div>
</div>`

export function DividerPage({ tokens }: { tokens: Record<string, string> }) {
  return (
    <ComponentDocPage
      componentId="divider"
      title="Divider"
      description="Figma-matched separator primitive (node 165:3111): horizontal and vertical directions, solid and dotted types on a 1px stroke and 2px dash rhythm, decorative and semantic roles, content-divider compositions, and bilingual RTL layout."
      tokens={tokens}
      base={{
        children: <Divider data-audit-divider />,
        code: baseCode,
        description:
          "A horizontal solid divider with no options applied. Everything below adds one axis of variation to this component.",
      }}
      anatomy={{
        options: [
          {
            id: "direction",
            label: "Direction",
            values: dividerDirections.map((direction) => ({
              id: direction.id,
              label: direction.label,
            })),
          },
          {
            id: "type",
            label: "Type",
            values: dividerTypes.map((type) => ({
              id: type.id,
              label: type.label,
            })),
          },
        ],
        render: (selection) => (
          <Divider
            direction={selection.direction as "horizontal" | "vertical"}
            type={selection.type as "solid" | "dotted"}
          />
        ),
      }}
      alternatives={dividerAlternatives}
    />
  )
}

const contentDividerCode = `import { ContentDivider } from "@/components/ui/divider"

<ContentDivider>Or continue with</ContentDivider>
<ContentDivider type="dotted">
  <Button size="sm" variant="soft">Show more</Button>
</ContentDivider>`

const dividerAlternatives: DocAlternative[] = [
  {
    id: "variants",
    title: "Figma matrix",
    description:
      "The four variants from the component set: horizontal solid, horizontal dotted, vertical dotted, and vertical solid.",
    code: variantsCode,
    children: (
      <div className="grid w-full gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {dividerVariants.map((variant) => (
          <DividerVariantPreview key={variant.id} variant={variant} />
        ))}
      </div>
    ),
  },
  {
    id: "types",
    title: "Types",
    description:
      "Solid paints the 1px stroke from the border token; dotted repeats a 2px dash and 2px gap from the same token.",
    code: typesCode,
    children: (
      <div className="grid gap-4">
        {dividerTypes.map((type) => (
          <Divider key={type.id} data-audit-divider type={type.id} />
        ))}
      </div>
    ),
  },
  {
    id: "directions",
    title: "Directions",
    description:
      "Direction maps to component orientation, not document text direction, so a vertical rule stays vertical in RTL.",
    code: directionsCode,
    children: (
      <div className="flex h-[var(--bh-space-15xl-224)] items-start gap-6">
        {dividerTypes.map((type) => (
          <Divider
            key={type.id}
            data-audit-divider
            direction="vertical"
            type={type.id}
          />
        ))}
      </div>
    ),
  },
  {
    id: "content-divider",
    title: "ContentDivider",
    description:
      "ContentDivider is the registry part for the Figma Content divider: two decorative rules, 8 apart from a label or a Button soft sm. `type=\"dotted\"` uses the same 2px dots as Divider.",
    code: contentDividerCode,
    children: (
      <div className="grid w-full gap-6">
        <ContentDivider>Or continue with</ContentDivider>
        <ContentDivider type="dotted">
          <Button size="sm" variant="soft">
            Show more
          </Button>
        </ContentDivider>
      </div>
    ),
  },
  {
    id: "content",
    title: "Content dividers",
    description:
      "Content-divider compositions that break a rule around centered text or an inline action button.",
    code: contentCode,
    children: (
      <div className="grid w-full gap-4 xl:grid-cols-2">
        <ContentDividerCard title="Text">
          <CatalogContentDivider label="Older messages" />
        </ContentDividerCard>
        <ContentDividerCard title="Button">
          <CatalogContentDivider actionLabel="Load more" onAction={() => undefined} />
        </ContentDividerCard>
      </div>
    ),
  },
  {
    id: "decorative",
    title: "Decorative and semantic",
    description:
      "The default divider is a separator with an orientation; `decorative` swaps it to `role=\"presentation\"` and hides it from assistive technology.",
    code: decorativeCode,
    children: (
      <div className="grid w-full gap-4 sm:grid-cols-2">
        <div className="grid gap-3 rounded-md border border-border bg-background p-3">
          <p className="text-sm font-medium">Semantic</p>
          <Divider data-audit-divider />
          <p className="text-xs text-muted-foreground">
            role="separator" · aria-orientation="horizontal"
          </p>
        </div>
        <div className="grid gap-3 rounded-md border border-border bg-background p-3">
          <p className="text-sm font-medium">Decorative</p>
          <Divider data-audit-divider decorative />
          <p className="text-xs text-muted-foreground">
            role="presentation" · aria-hidden="true"
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "composition",
    title: "In layout",
    description:
      "A horizontal divider separating stacked sections and a dotted vertical divider splitting two inline stats.",
    code: compositionCode,
    children: (
      <div className="grid w-full max-w-[var(--bh-space-15xl-224)] gap-5">
        <div className="grid gap-2">
          <p className="text-sm font-medium">Atrib Labs</p>
          <p className="text-sm text-muted-foreground">
            Team workspace in Banha.
          </p>
        </div>
        <Divider data-audit-divider />
        <div className="flex items-stretch gap-6">
          <div className="grid gap-1">
            <p className="text-sm font-medium">Members</p>
            <p className="text-sm text-muted-foreground">24 active</p>
          </div>
          <Divider data-audit-divider direction="vertical" type="dotted" />
          <div className="grid gap-1">
            <p className="text-sm font-medium">Invites</p>
            <p className="text-sm text-muted-foreground">3 pending</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic content mirrors the content-divider label, action, and rule order while the primitive geometry stays direction-independent.",
    code: rtlCode,
    children: (
      <div dir="rtl" className="grid w-full gap-6">
        <Divider data-audit-divider dir="rtl" type="dotted" />
        <ContentDividerCard title="نص منقّط">
          <CatalogContentDivider borderStyle="dotted" dir="rtl" label="رسائل أقدم" />
        </ContentDividerCard>
        <ContentDividerCard title="زر">
          <CatalogContentDivider
            actionLabel="عرض المزيد"
            dir="rtl"
            onAction={() => undefined}
          />
        </ContentDividerCard>
        <div className="flex items-start gap-6" dir="rtl">
          <Divider data-audit-divider dir="rtl" direction="vertical" />
          <Divider
            data-audit-divider
            dir="rtl"
            direction="vertical"
            type="dotted"
          />
        </div>
      </div>
    ),
  },
]

function ContentDividerCard({
  children,
  title,
}: {
  children: React.ReactNode
  title: string
}) {
  return (
    <article className="min-w-0 rounded-md border border-border bg-card p-4">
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
    <div className="min-w-0 rounded-md border border-border bg-card p-4">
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
