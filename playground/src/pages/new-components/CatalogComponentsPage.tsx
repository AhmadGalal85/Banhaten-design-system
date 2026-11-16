import {
  CatalogComponentsShowcase,
} from "@/banban-components/CatalogComponentsShowcase"
import {
  CatalogContentDivider,
  CatalogDivider,
} from "@/banban-components/CatalogDivider"

import {
  ComponentDocPage,
  type DocAlternative,
} from "../shared/component-doc-page"

const baseCode = `import { CatalogComponentsShowcase } from "@/components/ui/expanded/CatalogComponentsShowcase"

export function CatalogComponentsBase() {
  return <CatalogComponentsShowcase />
}`

const dividerCode = `import { CatalogDivider } from "@/components/ui/expanded/CatalogDivider"

<div className="grid gap-4">
  <CatalogDivider />
  <CatalogDivider borderStyle="dotted" />
</div>`

const contentDividerCode = `<div className="grid gap-4">
  <CatalogContentDivider label="Yesterday" />
  <CatalogContentDivider actionLabel="Load more" onAction={() => undefined} />
</div>`

const rtlCode = `<CatalogContentDivider
  actionLabel="تحميل المزيد"
  dir="rtl"
  onAction={() => undefined}
/>`

export default function CatalogComponentsPage() {
  return (
    <ComponentDocPage
      componentId="catalog-components"
      title="Catalog Components"
      description="The installable composition bundle for Breadcrumbs, catalog dividers, Tags, File Upload, and Table. The base showcase exercises the owned components together; the alternatives isolate the catalog-only divider API."
      base={{
        children: <CatalogComponentsShowcase />,
        code: baseCode,
        description:
          "The complete catalog composition with named breadcrumb landmarks, upload states, table progress labels, and explicit LTR/RTL examples.",
      }}
      alternatives={catalogComponentsAlternatives}
    />
  )
}

const catalogComponentsAlternatives: DocAlternative[] = [
  {
    id: "dividers",
    title: "Plain dividers",
    description:
      "Solid and dotted separators use the catalog divider primitive and semantic border tokens.",
    code: dividerCode,
    children: (
      <div className="grid gap-4">
        <CatalogDivider />
        <CatalogDivider borderStyle="dotted" />
      </div>
    ),
  },
  {
    id: "content-dividers",
    title: "Content dividers",
    description:
      "A centered label or owned Button action splits the rule while preserving the same spacing contract.",
    code: contentDividerCode,
    children: (
      <div className="grid gap-4">
        <CatalogContentDivider label="Yesterday" />
        <CatalogContentDivider
          actionLabel="Load more"
          onAction={() => undefined}
        />
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL action",
    description:
      "The logical divider rules and owned action inherit RTL without physical margin or padding overrides.",
    code: rtlCode,
    children: (
      <CatalogContentDivider
        actionLabel="تحميل المزيد"
        dir="rtl"
        onAction={() => undefined}
      />
    ),
  },
]
