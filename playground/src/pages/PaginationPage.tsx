import * as React from "react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import type { Direction } from "./shared/inspector"
import {
  arabicPaginationMessages,
  Pagination,
  type PaginationPage as PaginationPageItemSpec,
  type PaginationType,
  type PaginationVariant,
} from "@/components/ui/pagination"
import { CardSurface } from "@/components/ui/card"
import {
  paginationTypes,
  paginationVariants,
  type PaginationTypeSpec,
  type PaginationVariantSpec,
} from "./shared/specs"

const baseCode = `import { Pagination } from "@/components/ui/pagination"

export function PaginationBase() {
  return <Pagination />
}`

const matrixCode = `<div className="grid gap-4">
  {(["numeric", "simple", "summary"] as const).map((type) => (
    <div key={type} className="grid gap-3">
      {(["soft", "ghost"] as const).map((variant) => (
        <Pagination key={variant} type={type} variant={variant} />
      ))}
    </div>
  ))}
</div>`

const focusedPages: PaginationPageItemSpec[] = [
  1,
  "ellipsis",
  6,
  7,
  8,
  "ellipsis",
  20,
]

const orderPages: PaginationPageItemSpec[] = [1, 2, 3, 4, 5]

export function PaginationPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <ComponentDocPage
      componentId="pagination"
      title="Pagination"
      description="Moves between the pages of a long list or table."
      tokens={tokens}
      base={{
        children: direction === "rtl" ? <ArabicPagination /> : <Pagination data-audit-pagination />,
        code: direction === "rtl" ? arabicCode : baseCode,
        description:
          "Numeric pagination with the soft control style, the default six-item page list, and the caption turned on. Everything below adds one axis of variation to this component.",
      }}
      anatomy={{
        description:
          "Measured from the nav root in its captioned configuration. The ICON run is the whole control cluster, which is where the 32px items and their gaps live.",
        measureSelector: '[data-slot="pagination"]',
        options: [
          {
            id: "type",
            label: "Type",
            values: paginationTypes.map((typeSpec) => ({
              id: typeSpec.id,
              label: typeSpec.label,
            })),
          },
          {
            id: "variant",
            label: "Style",
            values: paginationVariants.map((variantSpec) => ({
              id: variantSpec.id,
              label: variantSpec.label,
            })),
          },
        ],
        render: (selection) => (
          <div className="w-[var(--bh-pagination-numeric-width)]">
            <Pagination
              type={selection.type as PaginationType}
              variant={selection.variant as PaginationVariant}
            />
          </div>
        ),
      }}
      alternatives={paginationAlternatives}
    />
  )
}

function PaginationMatrixRow({
  direction,
  typeSpec,
  variantSpec,
}: {
  direction: Direction
  typeSpec: PaginationTypeSpec
  variantSpec: PaginationVariantSpec
}) {
  return (
    <div className="grid gap-2">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <p className="font-medium">{variantSpec.label}</p>
        <p className="text-muted-foreground">{typeSpec.id}</p>
      </div>
      <CardSurface className="block w-full overflow-x-auto p-3" size="comfortable">
        <Pagination
          data-audit-pagination
          dir={direction}
          messages={direction === "rtl" ? arabicPaginationMessages : undefined}
          type={typeSpec.id}
          variant={variantSpec.id}
        />
      </CardSurface>
    </div>
  )
}

function PaginationMatrix({ direction }: { direction: Direction }) {
  return (
    <div className="grid min-w-0 gap-4">
      {paginationTypes.map((typeSpec) => (
        <div key={`${direction}-${typeSpec.id}`} className="grid gap-3">
          <div className="flex items-center justify-between gap-3 text-xs">
            <p className="font-medium">
              {typeSpec.label} / {typeSpec.width}px
            </p>
            <p className="text-muted-foreground">2 styles</p>
          </div>
          {paginationVariants.map((variantSpec) => (
            <PaginationMatrixRow
              key={`${direction}-${typeSpec.id}-${variantSpec.id}`}
              direction={direction}
              typeSpec={typeSpec}
              variantSpec={variantSpec}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Live previews that need state                                       */
/* ------------------------------------------------------------------ */

const arabicCode = `import * as React from "react"
import { arabicPaginationMessages, Pagination } from "@/components/ui/pagination"

export function ArabicPagination() {
  const [page, setPage] = React.useState(2)
  return (
    <Pagination
      dir="rtl"
      messages={arabicPaginationMessages}
      onPageChange={setPage}
      page={page}
      pageSize={10}
      totalItems={97}
    />
  )
}`

function ArabicPagination({ type = "numeric" }: { type?: PaginationType }) {
  const [page, setPage] = React.useState(2)
  return (
    <Pagination
      data-audit-pagination
      dir="rtl"
      messages={arabicPaginationMessages}
      onPageChange={setPage}
      page={page}
      pageSize={10}
      totalItems={97}
      type={type}
    />
  )
}

function ControlledExample() {
  const [page, setPage] = React.useState(1)
  const lastPage = 5

  return (
    <Pagination
      data-audit-pagination
      caption={`Showing ${(page - 1) * 10 + 1} to ${page * 10} of 50 orders`}
      nextDisabled={page === lastPage}
      onPageChange={setPage}
      page={page}
      pages={orderPages}
      previousDisabled={page === 1}
    />
  )
}

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const paginationAlternatives: DocAlternative[] = [
  {
    id: "types",
    title: "Types",
    code: `<div className="grid w-full gap-6">
  <Pagination type="numeric" />
  <Pagination type="simple" />
  <Pagination type="summary" />
</div>`,
    children: (
      <div className="grid w-full gap-6">
        <Pagination data-audit-pagination type="numeric" />
        <Pagination data-audit-pagination type="simple" />
        <Pagination data-audit-pagination type="summary" />
      </div>
    ),
  },
  {
    id: "variants",
    title: "Variants",
    code: `<div className="grid w-full gap-6">
  <Pagination variant="soft" />
  <Pagination variant="ghost" />
</div>`,
    children: (
      <div className="grid w-full gap-6">
        <Pagination data-audit-pagination variant="soft" />
        <Pagination data-audit-pagination variant="ghost" />
      </div>
    ),
  },
  {
    id: "caption",
    title: "Without caption",
    code: `<div className="grid w-full gap-6">
  <Pagination showCaption={false} type="numeric" />
  <Pagination showCaption={false} type="simple" />
</div>`,
    children: (
      <div className="grid w-full gap-6">
        <Pagination data-audit-pagination showCaption={false} type="numeric" />
        <Pagination data-audit-pagination showCaption={false} type="simple" />
      </div>
    ),
  },
  {
    id: "custom-caption",
    title: "Custom caption",
    code: `<Pagination caption="Showing 21 to 30 of 97 orders" />`,
    children: (
      <Pagination data-audit-pagination caption="Showing 21 to 30 of 97 orders" />
    ),
  },
  {
    id: "custom-summary",
    title: "Custom summary",
    code: `<Pagination summary="Page 3 of 10" type="summary" />`,
    children: (
      <Pagination data-audit-pagination summary="Page 3 of 10" type="summary" />
    ),
  },
  {
    id: "pages",
    title: "Custom page list",
    code: `const focusedPages: PaginationPage[] = [1, "ellipsis", 6, 7, 8, "ellipsis", 20]

return (
  <Pagination
    caption="Showing 61 to 70 of 196 orders"
    page={7}
    pages={focusedPages}
  />
)`,
    children: (
      <Pagination
        data-audit-pagination
        caption="Showing 61 to 70 of 196 orders"
        page={7}
        pages={focusedPages}
      />
    ),
  },
  {
    id: "disabled",
    title: "Disabled controls",
    code: `<div className="grid w-full gap-6">
  <Pagination page={1} previousDisabled />
  <Pagination nextDisabled page={10} pages={[1, "ellipsis", 8, 9, 10]} />
</div>`,
    children: (
      <div className="grid w-full gap-6">
        <Pagination data-audit-pagination page={1} previousDisabled />
        <Pagination
          data-audit-pagination
          nextDisabled
          page={10}
          pages={[1, "ellipsis", 8, 9, 10]}
        />
      </div>
    ),
  },
  {
    id: "controlled",
    title: "Controlled",
    code: `const [page, setPage] = React.useState(1)
const lastPage = 5

return (
  <Pagination
    caption={\`Showing \${(page - 1) * 10 + 1} to \${page * 10} of 50 orders\`}
    nextDisabled={page === lastPage}
    onPageChange={setPage}
    page={page}
    pages={[1, 2, 3, 4, 5]}
    previousDisabled={page === 1}
  />
)`,
    children: <ControlledExample />,
  },
  {
    id: "rtl",
    title: "Right to left",
    code: arabicCode,
    children: (
      <div dir="rtl" lang="ar" className="grid w-full gap-6">
        {(["numeric", "simple", "summary"] as const).map((type) => (
          <ArabicPagination key={type} type={type} />
        ))}
      </div>
    ),
  },
  {
    id: "matrix",
    title: "Types and styles",
    code: matrixCode,
    children: (
      <div className="w-full min-w-0">
        <PaginationMatrix direction="ltr" />
      </div>
    ),
  },
]
