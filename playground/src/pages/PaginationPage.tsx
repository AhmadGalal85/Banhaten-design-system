import * as React from "react"
import {
  ComponentPageHeader,
  PropertySection,
  SectionHeader,
  type Direction,
} from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"
import { Button } from "@/components/ui/button"
import {
  arabicPaginationMessages,
  Pagination,
} from "@/components/ui/pagination"
import {
  paginationTokenNames,
  paginationTypes,
  paginationVariants,
  type PaginationTypeSpec,
  type PaginationVariantSpec,
} from "./shared/specs"

const paginationDirections: { id: Direction; label: string }[] = [
  { id: "ltr", label: "LTR" },
  { id: "rtl", label: "RTL" },
]

export function PaginationPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="pagination" className="pb-8">
      <ComponentPageHeader
        title="Pagination"
        description="Focused inspection page for Figma node 407:69033: numeric, simple, and summary pagination with soft and ghost styles, exact 32px controls, captions, shadows, RTL layout, and explicit messages."
      />

      <RegistryComponentDocs componentId="pagination" omitSections={["visualReference"]} />

      
      <section id="pagination-matrix" className="border-b border-border py-8">
        <SectionHeader
          title="Figma Matrix"
          description="The component set combinations from the Figma node: three pagination types, two styles, and both document directions."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          {paginationDirections.map((paginationDirection) => (
            <div
              key={paginationDirection.id}
              className="min-w-0 rounded-md border border-border bg-card p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold">
                    {paginationDirection.label}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {paginationDirection.id === "rtl"
                      ? "Explicit Arabic messages and mirrored directional arrows"
                      : "English labels and Figma default ordering"}
                  </p>
                </div>
                <p className="text-xs text-muted-foreground">
                  3 types / 2 styles
                </p>
              </div>

              <div className="mt-4 grid gap-4">
                {paginationTypes.map((typeSpec) => (
                  <div
                    key={`${paginationDirection.id}-${typeSpec.id}`}
                    className="grid gap-3"
                  >
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <p className="font-medium">
                        {typeSpec.label} / {typeSpec.width}px
                      </p>
                    </div>
                    {paginationVariants.map((variantSpec) => (
                      <PaginationMatrixRow
                        key={`${paginationDirection.id}-${typeSpec.id}-${variantSpec.id}`}
                        direction={paginationDirection.id}
                        typeSpec={typeSpec}
                        variantSpec={variantSpec}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

          </section>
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
const paginationShadowSpecs = [
  {
    token: "--shadow-pagination-control",
    layers: 1,
    usage: "Soft pagination buttons use the Figma transparent top inset.",
  },
  {
    token: "--shadow-pagination-active",
    layers: 3,
    usage:
      "Active numeric page uses the brand button shadow from the Figma color-button effect.",
  },
  {
    token: "--shadow-pagination-focus",
    layers: 1,
    usage: "Keyboard focus ring reuses the Banhaten brand focus token.",
  },
]
