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

const labelCode = `<CatalogContentDivider label="Yesterday" />`

const actionCode = `<CatalogContentDivider actionLabel="Load more" onAction={() => undefined} />`

const disabledCode = `<CatalogContentDivider
  actionLabel="Load more"
  disabled
  onAction={() => undefined}
/>`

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
      description="Breadcrumbs, dividers, tags, file upload and table, installed together as one bundle."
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
    title: "Border styles",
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
    title: "With label",
    code: labelCode,
    children: <CatalogContentDivider label="Yesterday" />,
  },
  {
    id: "action",
    title: "With action",
    code: actionCode,
    children: (
      <CatalogContentDivider actionLabel="Load more" onAction={() => undefined} />
    ),
  },
  {
    id: "disabled",
    title: "Disabled",
    code: disabledCode,
    children: (
      <CatalogContentDivider
        actionLabel="Load more"
        disabled
        onAction={() => undefined}
      />
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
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
