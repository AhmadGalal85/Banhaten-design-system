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

const captionCode = `<div className="grid gap-4">
  <Pagination showCaption={false} type="numeric" />
  <Pagination showCaption={false} type="simple" />
  <Pagination caption="Showing 21 to 30 of 200 results" type="numeric" />
  <Pagination summary="Page 3 of 20" type="summary" />
</div>`

const pagesCode = `const focusedPages: PaginationPage[] = [1, "ellipsis", 6, 7, 8, "ellipsis", 20]

<Pagination
  caption="Showing 61 to 70 of 200 results"
  page={7}
  pages={focusedPages}
/>`

const disabledCode = `<div className="grid gap-4">
  <Pagination page={1} previousDisabled />
  <Pagination
    nextDisabled
    page={10}
    pages={[1, "ellipsis", 8, 9, 10]}
  />
  <Pagination nextDisabled previousDisabled type="simple" />
</div>`

const rtlCode = `<div dir="rtl" className="grid gap-4">
  {(["numeric", "simple", "summary"] as const).map((type) => (
    <div key={type} className="grid gap-3">
      {(["soft", "ghost"] as const).map((variant) => (
        <Pagination
          key={variant}
          dir="rtl"
          messages={arabicPaginationMessages}
          type={type}
          variant={variant}
        />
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

const lastPages: PaginationPageItemSpec[] = [1, "ellipsis", 8, 9, 10]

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
      description="Numeric, simple, and summary pagination with soft and ghost control styles, 32px controls, optional captions and summaries, disabled boundaries, custom page lists, and mirrored RTL layout with explicit Arabic messages."
      tokens={tokens}
      base={{
        children: <Pagination data-audit-pagination />,
        code: baseCode,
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
      <div className="min-w-0 overflow-x-auto rounded-md bg-background p-3">
        <Pagination
          data-audit-pagination
          dir={direction}
          messages={direction === "rtl" ? arabicPaginationMessages : undefined}
          type={typeSpec.id}
          variant={variantSpec.id}
        />
      </div>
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

const paginationAlternatives: DocAlternative[] = [
  {
    id: "matrix",
    title: "Types and styles",
    description:
      "The full Figma component set: numeric, simple, and summary pagination, each in the soft and ghost control styles.",
    code: matrixCode,
    children: (
      <div className="w-full min-w-0">
        <PaginationMatrix direction="ltr" />
      </div>
    ),
  },
  {
    id: "caption",
    title: "Captions and summaries",
    description:
      "`showCaption` drops the leading result count and centers the controls; `caption` and `summary` replace the default copy.",
    code: captionCode,
    children: (
      <div className="grid w-full min-w-0 gap-4">
        <div className="min-w-0 overflow-x-auto rounded-md bg-background p-3">
          <Pagination data-audit-pagination showCaption={false} type="numeric" />
        </div>
        <div className="min-w-0 overflow-x-auto rounded-md bg-background p-3">
          <Pagination data-audit-pagination showCaption={false} type="simple" />
        </div>
        <div className="min-w-0 overflow-x-auto rounded-md bg-background p-3">
          <Pagination
            data-audit-pagination
            caption="Showing 21 to 30 of 200 results"
            type="numeric"
          />
        </div>
        <div className="min-w-0 overflow-x-auto rounded-md bg-background p-3">
          <Pagination
            data-audit-pagination
            summary="Page 3 of 20"
            type="summary"
          />
        </div>
      </div>
    ),
  },
  {
    id: "pages",
    title: "Custom page list",
    description:
      "`pages` accepts numbers and `ellipsis` markers, and `page` marks the active item with `aria-current=\"page\"` and the brand shadow.",
    code: pagesCode,
    children: (
      <div className="min-w-0 overflow-x-auto rounded-md bg-background p-3">
        <Pagination
          data-audit-pagination
          caption="Showing 61 to 70 of 200 results"
          page={7}
          pages={focusedPages}
        />
      </div>
    ),
  },
  {
    id: "disabled",
    title: "Boundaries",
    description:
      "`previousDisabled` and `nextDisabled` freeze the controls at the first and last page while keeping the layout width stable.",
    code: disabledCode,
    children: (
      <div className="grid w-full min-w-0 gap-4">
        <div className="min-w-0 overflow-x-auto rounded-md bg-background p-3">
          <Pagination data-audit-pagination page={1} previousDisabled />
        </div>
        <div className="min-w-0 overflow-x-auto rounded-md bg-background p-3">
          <Pagination
            data-audit-pagination
            nextDisabled
            page={10}
            pages={lastPages}
          />
        </div>
        <div className="min-w-0 overflow-x-auto rounded-md bg-background p-3">
          <Pagination
            data-audit-pagination
            nextDisabled
            previousDisabled
            type="simple"
          />
        </div>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "The same matrix with explicit Arabic messages: the caption, controls, and directional arrows all mirror without per-locale overrides.",
    code: rtlCode,
    children: (
      <div dir="rtl" className="w-full min-w-0">
        <PaginationMatrix direction="rtl" />
      </div>
    ),
  },
]
