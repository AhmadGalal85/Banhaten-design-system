import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { ContentDivider, Divider } from "@/components/ui/divider"
import { Button } from "@/components/ui/button"
import { type DividerVariantSpec } from "./shared/specs"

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

const typesCode = `<div className="grid gap-4">
  <Divider type="solid" />
  <Divider type="dotted" />
</div>`

const verticalCode = `<div className="flex items-stretch gap-6">
  <div className="grid gap-1">
    <p className="text-sm font-medium">Members</p>
    <p className="text-sm text-[var(--bh-content-subtle)]">24 active</p>
  </div>
  <Divider className="h-auto self-stretch" direction="vertical" />
  <div className="grid gap-1">
    <p className="text-sm font-medium">Invites</p>
    <p className="text-sm text-[var(--bh-content-subtle)]">3 pending</p>
  </div>
</div>`

const withTextCode = `import { ContentDivider } from "@/components/ui/divider"

<ContentDivider>Or continue with</ContentDivider>`

const withButtonCode = `import { ContentDivider } from "@/components/ui/divider"

<ContentDivider>
  <Button size="md" variant="soft">
    Show more
  </Button>
</ContentDivider>`

const dottedContentCode = `import { ContentDivider } from "@/components/ui/divider"

<ContentDivider type="dotted">Older messages</ContentDivider>`

const decorativeCode = `<div className="grid w-full max-w-sm gap-3">
  <p className="text-sm">Order placed on 1 December.</p>
  <Divider className="w-full" decorative />
  <p className="text-sm">Delivered on 3 December.</p>
</div>`

const rtlCode = `<div dir="rtl" className="grid w-full gap-6">
  <ContentDivider type="dotted">رسائل أقدم</ContentDivider>
  <ContentDivider>
    <Button size="md" variant="soft">
      عرض المزيد
    </Button>
  </ContentDivider>
</div>`

export function DividerPage({ tokens }: { tokens: Record<string, string> }) {
  return (
    <ComponentDocPage
      componentId="divider"
      title="Divider"
      description="A thin line that separates groups of content."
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

const dividerAlternatives: DocAlternative[] = [
  {
    id: "types",
    title: "Types",
    code: typesCode,
    children: (
      <div className="grid gap-4">
        <Divider data-audit-divider type="solid" />
        <Divider data-audit-divider type="dotted" />
      </div>
    ),
  },
  {
    id: "directions",
    title: "Vertical",
    code: verticalCode,
    children: (
      <div className="flex items-stretch gap-6">
        <div className="grid gap-1">
          <p className="text-sm font-medium">Members</p>
          <p className="text-sm text-[var(--bh-content-subtle)]">24 active</p>
        </div>
        <Divider
          className="h-auto self-stretch"
          data-audit-divider
          direction="vertical"
        />
        <div className="grid gap-1">
          <p className="text-sm font-medium">Invites</p>
          <p className="text-sm text-[var(--bh-content-subtle)]">3 pending</p>
        </div>
      </div>
    ),
  },
  {
    id: "content-divider",
    title: "With text",
    code: withTextCode,
    children: <ContentDivider>Or continue with</ContentDivider>,
  },
  {
    id: "content-divider-button",
    title: "With button",
    code: withButtonCode,
    children: (
      <ContentDivider>
        <Button size="md" variant="soft">
          Show more
        </Button>
      </ContentDivider>
    ),
  },
  {
    id: "content",
    title: "Dotted content divider",
    code: dottedContentCode,
    children: <ContentDivider type="dotted">Older messages</ContentDivider>,
  },
  {
    id: "decorative",
    title: "Decorative",
    code: decorativeCode,
    children: (
      <div className="grid w-full max-w-sm gap-3">
        <p className="text-sm">Order placed on 1 December.</p>
        <Divider className="w-full" data-audit-divider decorative />
        <p className="text-sm">Delivered on 3 December.</p>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: rtlCode,
    children: (
      <div dir="rtl" className="grid w-full gap-6">
        <ContentDivider type="dotted">رسائل أقدم</ContentDivider>
        <ContentDivider>
          <Button size="md" variant="soft">
            عرض المزيد
          </Button>
        </ContentDivider>
      </div>
    ),
  },
]
