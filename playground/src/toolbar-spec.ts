import type {
  ToolbarButtonProps,
  ToolbarSearchProps,
  ToolbarSelectProps,
} from "@/components/ui/toolbar"

export type ToolbarStyleId =
  | "style-01"
  | "style-02"
  | "style-03"
  | "style-04"
  | "style-05"
  | "style-06"
  | "style-07"
  | "style-08"

export type ToolbarBreakpoint = "desktop" | "mobile"
export type ToolbarDirection = "ltr" | "rtl"

export const toolbarStyles: {
  description: string
  figmaNodes: Record<ToolbarBreakpoint, Record<ToolbarDirection, string>>
  id: ToolbarStyleId
  label: string
  summary: string
}[] = [
  {
    id: "style-01",
    label: "Style 01",
    summary: "Search, two field filters, filter icon, and trailing value select.",
    description:
      "Default data-toolbar filtering row with a leading search group and one trailing field.",
    figmaNodes: {
      desktop: { ltr: "254:83999", rtl: "254:84002" },
      mobile: { ltr: "254:84001", rtl: "254:84003" },
    },
  },
  {
    id: "style-02",
    label: "Style 02",
    summary: "Filter fields with more, export, and primary create actions.",
    description:
      "Operational toolbar for list pages that pair filter fields with row-level commands.",
    figmaNodes: {
      desktop: { ltr: "254:84000", rtl: "254:84004" },
      mobile: { ltr: "254:84005", rtl: "254:84006" },
    },
  },
  {
    id: "style-03",
    label: "Style 03",
    summary: "Search, clear link, selected count, overflow, and bulk actions.",
    description:
      "Selection toolbar for batch workflows once table rows or objects are selected.",
    figmaNodes: {
      desktop: { ltr: "254:84007", rtl: "254:84008" },
      mobile: { ltr: "254:84009", rtl: "254:84010" },
    },
  },
  {
    id: "style-04",
    label: "Style 04",
    summary: "Compact fields on the start side with search and group-by controls.",
    description:
      "Analysis toolbar that balances filtering with a compact search and grouping field.",
    figmaNodes: {
      desktop: { ltr: "254:84011", rtl: "254:84012" },
      mobile: { ltr: "254:84013", rtl: "254:84014" },
    },
  },
  {
    id: "style-05",
    label: "Style 05",
    summary: "Dense five-field filter grid with a show-all-filters link.",
    description:
      "Advanced filter row for dashboards where field density matters more than actions.",
    figmaNodes: {
      desktop: { ltr: "254:84015", rtl: "254:84016" },
      mobile: { ltr: "254:84017", rtl: "254:84018" },
    },
  },
  {
    id: "style-06",
    label: "Style 06",
    summary: "Three filters, filter icon, and trailing search in one wrapped row.",
    description:
      "Inline-search toolbar for pages where filter controls should read before search.",
    figmaNodes: {
      desktop: { ltr: "254:84019", rtl: "254:84020" },
      mobile: { ltr: "254:84021", rtl: "254:84022" },
    },
  },
  {
    id: "style-07",
    label: "Style 07",
    summary: "Filter chips, active state, applied-filter count, and clear link.",
    description:
      "Saved or quick-filter strip that behaves like a compact button group.",
    figmaNodes: {
      desktop: { ltr: "254:84023", rtl: "254:84024" },
      mobile: { ltr: "254:84025", rtl: "254:84026" },
    },
  },
  {
    id: "style-08",
    label: "Style 08",
    summary: "Filter-by label, saved segment controls, and trailing search.",
    description:
      "Segment builder toolbar with a clear label, primary selector, save action, and search.",
    figmaNodes: {
      desktop: { ltr: "254:84027", rtl: "254:84028" },
      mobile: { ltr: "254:84029", rtl: "254:84030" },
    },
  },
]

export const toolbarBreakpoints: {
  id: ToolbarBreakpoint
  label: string
  width: string
}[] = [
  { id: "desktop", label: "Desktop", width: "100%" },
  { id: "mobile", label: "Mobile", width: "390px" },
]

export const toolbarDirections: {
  id: ToolbarDirection
  label: string
}[] = [
  { id: "ltr", label: "LTR" },
  { id: "rtl", label: "RTL" },
]

export const toolbarButtonVariants: {
  description: string
  id: NonNullable<ToolbarButtonProps["variant"]>
  label: string
}[] = [
  {
    id: "default",
    label: "Primary",
    description: "Brand action for create, apply, or bulk edit commands.",
  },
  {
    id: "soft",
    label: "Soft",
    description: "Quiet action button for export, chip filters, and secondary commands.",
  },
  {
    id: "ghost",
    label: "Ghost",
    description: "Low-emphasis toolbar command that still occupies button height.",
  },
  {
    id: "link",
    label: "Link",
    description: "Text action for clear filters and auxiliary inline commands.",
  },
]

export const toolbarControlWidths: {
  id: NonNullable<ToolbarSearchProps["width"] | ToolbarSelectProps["width"]>
  label: string
  token: string
}[] = [
  { id: "compact", label: "Compact", token: "--bh-select-width / 2" },
  { id: "default", label: "Default", token: "--bh-input-width or --bh-select-width" },
  { id: "full", label: "Full", token: "100%" },
  { id: "auto", label: "Auto", token: "content width" },
]

export const toolbarParts = [
  "Toolbar",
  "ToolbarSection",
  "ToolbarSearch",
  "ToolbarSelect",
  "ToolbarButton",
  "ToolbarIconButton",
  "ToolbarFilterButton",
  "ToolbarMoreButton",
  "ToolbarBadge",
  "ToolbarText",
  "ToolbarSpacer",
]

export const toolbarTokenNames = [
  "--bh-space-xl-12",
  "--bh-space-3xl-16",
  "--bh-input-width",
  "--bh-input-lg-height",
  "--bh-input-lg-padding-x",
  "--bh-input-radius",
  "--bh-input-content-gap",
  "--bh-select-width",
  "--bh-select-trigger-padding-x",
  "--bh-select-icon-slot-size",
  "--bh-select-icon-size",
  "--bh-control-default",
  "--bh-radius-full",
  "--bh-interactive-input-default",
  "--bh-interactive-input-hover",
  "--bh-interactive-input-disabled",
  "--bh-content-default",
  "--bh-content-muted",
  "--bh-content-subtle",
  "--bh-content-disabled",
  "--bh-content-brand-default",
  "--bh-bg-neutral-subtle",
  "--bh-bg-brand-subtle",
  "--soft",
  "--soft-hover",
  "--soft-pressed",
  "--primary",
  "--primary-hover",
  "--primary-pressed",
  "--elevation-input",
  "--elevation-input-focus-ring",
  "--elevation-select-trigger",
  "--elevation-button-soft",
  "--elevation-button-raised",
  "--elevation-button-focus",
]
