import type { PaginationType, PaginationVariant } from "@/components/ui/pagination"

export type PaginationTypeSpec = {
  id: PaginationType
  label: string
  width: number
}

export type PaginationVariantSpec = {
  id: PaginationVariant
  label: string
}

export const paginationTypes: PaginationTypeSpec[] = [
  { id: "numeric", label: "Numeric", width: 560 },
  { id: "simple", label: "Simple", width: 458 },
  { id: "summary", label: "Summary", width: 458 },
]

export const paginationVariants: PaginationVariantSpec[] = [
  { id: "soft", label: "Soft" },
  { id: "ghost", label: "Ghost" },
]

export const paginationTokenNames = [
  "--bh-pagination-numeric-width",
  "--bh-pagination-simple-width",
  "--bh-pagination-caption-width",
  "--bh-pagination-item-size",
  "--bh-pagination-icon-size",
  "--bh-pagination-radius",
  "--bh-pagination-root-gap",
  "--bh-pagination-numeric-gap",
  "--bh-pagination-control-gap",
  "--bh-pagination-action-gap",
  "--bh-pagination-page-gap",
  "--bh-pagination-control-text-gap",
  "--bh-pagination-control-text-rtl-gap",
  "--bh-pagination-control-text-padding-x",
  "--bh-pagination-control-text-rtl-padding-x",
  "--bh-pagination-control-label-padding-x",
  "--bh-pagination-control-label-rtl-padding-x",
  "--bh-pagination-control-content",
  "--bh-pagination-control-soft-bg",
  "--bh-pagination-control-soft-hover",
  "--bh-pagination-control-soft-pressed",
  "--bh-pagination-control-ghost-bg",
  "--bh-pagination-control-ghost-hover",
  "--bh-pagination-control-ghost-pressed",
  "--bh-pagination-page-bg",
  "--bh-pagination-page-hover",
  "--bh-pagination-page-pressed",
  "--bh-pagination-page-content",
  "--bh-pagination-active-bg",
  "--bh-pagination-active-border",
  "--bh-pagination-active-content",
  "--bh-pagination-caption-content",
  "--bh-pagination-font-size",
  "--bh-pagination-line-height",
  "--bh-pagination-letter-spacing",
  "--bh-pagination-label-font-weight",
  "--bh-pagination-caption-font-weight",
  "--bh-pagination-control-font-size",
  "--bh-pagination-control-line-height",
  "--bh-pagination-control-letter-spacing",
  "--bh-pagination-control-font-weight",
  "--elevation-pagination-control",
  "--elevation-pagination-active",
  "--elevation-pagination-focus",
]
