import * as React from "react"
import {
  CheckCircle as CheckCircleIcon,
  Pending as PendingIcon,
  Search as SearchIcon,
  TableRows as TableRowsIcon,
  Warning as WarningIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Badge, type BadgeColor, type BadgeStyle } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectMenuItem } from "@/components/ui/select"
import registry from "../../../registry/index.json"
import { ComponentPageHeader, SectionHeader } from "../playground/shared"
import { staticPageDefinitions, type StaticPageDefinition } from "./page-definitions"

type Category =
  | "Actions"
  | "Forms"
  | "Navigation"
  | "Overlays"
  | "Feedback"
  | "Data Display"
  | "Layout"
  | "Advanced"
  | "AI"

type BanhatenStatus = "Core" | "Expanded" | "Composable" | "Missing" | "Later"
type CompetitorStatus =
  | "Core"
  | "Headless"
  | "Styled"
  | "Pattern"
  | "Advanced"
  | "No"
type Priority = "P0" | "P1" | "P2" | "P3" | "Hold"

type MatrixRow = {
  id: string
  component: string
  category: Category
  banhaten: BanhatenStatus
  shadcn: CompetitorStatus
  base: CompetitorStatus
  hero: CompetitorStatus
  ant: CompetitorStatus
  kibo: CompetitorStatus
  priority: Priority
  decision: string
}

type RegistryComponentId = keyof typeof registry.components
type MatrixSourceRow = Omit<MatrixRow, "banhaten"> & {
  banhaten?: BanhatenStatus
  registryId?: RegistryComponentId
}

type SortKey = "priority" | "category" | "component" | "status"
type FilterId = "category" | "status" | "priority" | "sort"

const categories: Category[] = [
  "Actions",
  "Forms",
  "Navigation",
  "Overlays",
  "Feedback",
  "Data Display",
  "Layout",
  "Advanced",
  "AI",
]

const banhatenStatuses: BanhatenStatus[] = [
  "Core",
  "Expanded",
  "Composable",
  "Missing",
  "Later",
]

const priorities: Priority[] = ["P0", "P1", "P2", "P3", "Hold"]

const competitorColumns = [
  { key: "shadcn", label: "shadcn/ui" },
  { key: "base", label: "Base UI" },
  { key: "hero", label: "HeroUI" },
  { key: "ant", label: "Ant Design" },
  { key: "kibo", label: "Kibo UI" },
] as const

const matrixSourceRows: MatrixSourceRow[] = [
  {
    id: "button",
    component: "Button",
    category: "Actions",
    shadcn: "Core",
    base: "Headless",
    hero: "Styled",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P0",
    decision: "Keep hardening states, icon rules, loading, RTL, and docs.",
  },
  {
    id: "button-group",
    component: "Button Group",
    category: "Actions",
    shadcn: "Core",
    base: "No",
    hero: "Styled",
    ant: "Pattern",
    kibo: "Pattern",
    priority: "P0",
    decision: "Keep as a Banhaten strength; validate selected and pressed states.",
  },
  {
    id: "social-button",
    component: "Social Button",
    category: "Actions",
    shadcn: "No",
    base: "No",
    hero: "No",
    ant: "No",
    kibo: "No",
    priority: "P0",
    decision: "Deprecated in 0.14.0 and removed in 0.15.0; major systems leave provider sign-in to Button with the provider's own logo and wording.",
  },
  {
    id: "toggle",
    component: "Toggle",
    category: "Actions",
    shadcn: "Core",
    base: "Headless",
    hero: "Styled",
    ant: "No",
    kibo: "Pattern",
    priority: "P2",
    decision: "Core switch-style toggle now covers primitive and labeled settings compositions.",
  },
  {
    id: "toggle-group",
    component: "Toggle Group",
    category: "Actions",
    banhaten: "Composable",
    shadcn: "Core",
    base: "Headless",
    hero: "Styled",
    ant: "Pattern",
    kibo: "Pattern",
    priority: "P2",
    decision: "Button Group covers some use cases; add real ARIA toggle group later.",
  },
  {
    id: "field-form-label",
    component: "Form, Field, Label",
    category: "Forms",
    registryId: "field",
    shadcn: "Core",
    base: "Headless",
    hero: "Styled",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P1",
    decision: "Core Field and Label now provide the shared label, help, error, required marker, grouped field, and validation anatomy.",
  },
  {
    id: "input",
    component: "Input",
    category: "Forms",
    shadcn: "Core",
    base: "Headless",
    hero: "Styled",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P0",
    decision: "Keep perfecting add-ons, shortcuts, tags, errors, and RTL adornments.",
  },
  {
    id: "input-group",
    component: "Input Group",
    category: "Forms",
    shadcn: "Core",
    base: "No",
    hero: "Styled",
    ant: "Pattern",
    kibo: "Pattern",
    priority: "P1",
    decision: "Core grouped input shell for add-ons, prefixes, suffixes, and inline actions.",
  },
  {
    id: "textarea",
    component: "Textarea",
    category: "Forms",
    shadcn: "Core",
    base: "No",
    hero: "Styled",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P0",
    decision: "Keep tag mode, helper text, error, disabled, and RTL coverage tight.",
  },
  {
    id: "select",
    component: "Select",
    category: "Forms",
    shadcn: "Core",
    base: "Headless",
    hero: "Styled",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P0",
    decision: "Add keyboard/focus review if not already complete; select is foundational.",
  },
  {
    id: "checkbox",
    component: "Checkbox",
    category: "Forms",
    shadcn: "Core",
    base: "Headless",
    hero: "Styled",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P0",
    decision: "Keep primitive and card behavior aligned with Figma states.",
  },
  {
    id: "checkbox-group",
    component: "Checkbox Group",
    category: "Forms",
    banhaten: "Composable",
    shadcn: "No",
    base: "Headless",
    hero: "Styled",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P1",
    decision: "Add group semantics after Form/Field so validation and descriptions are shared.",
  },
  {
    id: "radio-group",
    component: "Radio Group",
    category: "Forms",
    shadcn: "Core",
    base: "Headless",
    hero: "Styled",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P1",
    decision: "Core primitive now covers native radios, field rows, labels, descriptions, error and disabled states, horizontal/vertical layout, and RTL.",
  },
  {
    id: "radio-card",
    component: "Radio Card / Choicebox",
    category: "Forms",
    shadcn: "Pattern",
    base: "No",
    hero: "Advanced",
    ant: "Pattern",
    kibo: "Advanced",
    priority: "P0",
    decision: "Keep as an opinionated Banhaten strength; pair with Radio Group later.",
  },
  {
    id: "switch",
    component: "Switch",
    category: "Forms",
    registryId: "toggle",
    shadcn: "Core",
    base: "Headless",
    hero: "Styled",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P1",
    decision: "Covered by the Radix Switch-backed Toggle and ToggleField APIs; keep switch as a naming/search alias.",
  },
  {
    id: "slider-range",
    component: "Slider / Range",
    category: "Forms",
    registryId: "slider",
    shadcn: "Core",
    base: "Headless",
    hero: "Styled",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P1",
    decision: "Radix-backed Banhaten Slider now covers single, range, multi-thumb, vertical, disabled, ticked, pill, and RTL variants.",
  },
  {
    id: "number-field",
    component: "Number Field / Input Number",
    category: "Forms",
    banhaten: "Missing",
    shadcn: "No",
    base: "Headless",
    hero: "Styled",
    ant: "Styled",
    kibo: "No",
    priority: "P2",
    decision: "Useful after Form/Field; should share Input anatomy and steppers.",
  },
  {
    id: "otp",
    component: "Input OTP",
    category: "Forms",
    registryId: "input-otp",
    shadcn: "Core",
    base: "Headless",
    hero: "Styled",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P2",
    decision: "Core Input OTP now composes existing Input anatomy, tokenized slot gaps, grouped values, paste handling, masked values, form submission, and RTL-aware keyboarding.",
  },
  {
    id: "combobox",
    component: "Combobox / Autocomplete",
    category: "Forms",
    registryId: "autocomplete",
    shadcn: "Core",
    base: "Headless",
    hero: "Styled",
    ant: "Styled",
    kibo: "Advanced",
    priority: "P1",
    decision: "Core Autocomplete now composes Input, Select menu rows, and Tag selections for filtered single and multiple selection.",
  },
  {
    id: "date-picker",
    component: "Calendar / Date Picker",
    category: "Forms",
    shadcn: "Core",
    base: "No",
    hero: "Styled",
    ant: "Styled",
    kibo: "Advanced",
    priority: "P1",
    decision: "Core Date Picker now covers Calendar, Range Calendar, Date Picker, Date Range Picker, presets, time rows, open states, month/year view, and RTL.",
  },
  {
    id: "time-picker",
    component: "Time Field / Time Picker",
    category: "Forms",
    banhaten: "Missing",
    shadcn: "No",
    base: "No",
    hero: "Pattern",
    ant: "Styled",
    kibo: "No",
    priority: "P3",
    decision: "Defer until date-picker is stable.",
  },
  {
    id: "color-picker",
    component: "Color Picker",
    category: "Forms",
    banhaten: "Later",
    shadcn: "No",
    base: "No",
    hero: "Styled",
    ant: "Styled",
    kibo: "Advanced",
    priority: "P3",
    decision: "Useful for builder/editor products, not core SaaS UI yet.",
  },
  {
    id: "file-upload",
    component: "File Upload / Dropzone",
    category: "Forms",
    shadcn: "No",
    base: "No",
    hero: "Advanced",
    ant: "Styled",
    kibo: "Advanced",
    priority: "P1",
    decision: "Promote from expanded to core after API, accessibility, queue states, and errors are hardened.",
  },
  {
    id: "menu-dropdown",
    component: "Menu / Dropdown Menu",
    category: "Navigation",
    registryId: "menu",
    shadcn: "Core",
    base: "Headless",
    hero: "Styled",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P0",
    decision: "Add anchored trigger behavior if the current Menu is only a surface primitive.",
  },
  {
    id: "pagination",
    component: "Pagination",
    category: "Navigation",
    shadcn: "Core",
    base: "No",
    hero: "Styled",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P0",
    decision: "Keep numeric, simple, summary, ghost, soft, and RTL labels polished.",
  },
  {
    id: "accordion",
    component: "Accordion / Collapse",
    category: "Navigation",
    shadcn: "Core",
    base: "Headless",
    hero: "Styled",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P0",
    decision: "Core coverage is good; continue visual and keyboard audits.",
  },
  {
    id: "tabs",
    component: "Tabs",
    category: "Navigation",
    shadcn: "Core",
    base: "Headless",
    hero: "Styled",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P1",
    decision: "Core Radix-backed coverage with underline, segmented, and rounded treatments.",
  },
  {
    id: "breadcrumbs",
    component: "Breadcrumbs",
    category: "Navigation",
    shadcn: "Core",
    base: "No",
    hero: "Styled",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P1",
    decision: "Promote alongside Page Header; ensure separators and RTL are first-class.",
  },
  {
    id: "steps",
    component: "Steps",
    category: "Navigation",
    shadcn: "No",
    base: "No",
    hero: "Advanced",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P1",
    decision: "Promote after validating horizontal, vertical, active, complete, and RTL behavior.",
  },
  {
    id: "page-header",
    component: "Page Header",
    category: "Navigation",
    shadcn: "No",
    base: "No",
    hero: "No",
    ant: "Advanced",
    kibo: "Pattern",
    priority: "P1",
    decision: "Promote as an app composition pattern, not a primitive.",
  },
  {
    id: "command",
    component: "Command Bar / Command Palette",
    category: "Navigation",
    registryId: "command",
    shadcn: "Core",
    base: "No",
    hero: "Advanced",
    ant: "No",
    kibo: "Pattern",
    priority: "P2",
    decision: "Core Command is cmdk-backed; the palette layout ships as the command-palette example recipe.",
  },
  {
    id: "sidebar",
    component: "Sidebar / App Shell",
    category: "Navigation",
    shadcn: "Core",
    base: "No",
    hero: "Advanced",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P1",
    decision: "Core Sidebar now covers collapse, grouped menu items, logical placement, and generated sidebar tokens.",
  },
  {
    id: "navigation-menu",
    component: "Navigation Menu",
    category: "Navigation",
    shadcn: "Core",
    base: "Headless",
    hero: "Advanced",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P2",
    decision: "Core Radix-backed Navigation Menu now covers flyout triggers, viewport animation, links, indicators, and RTL-safe positioning.",
  },
  {
    id: "menubar",
    component: "Menubar",
    category: "Navigation",
    shadcn: "Core",
    base: "Headless",
    hero: "No",
    ant: "No",
    kibo: "Pattern",
    priority: "P3",
    decision: "Core Radix-backed Menubar covers desktop command surfaces with nested submenus, check items, radio groups, and keyboard semantics.",
  },
  {
    id: "toolbar",
    component: "Toolbar",
    category: "Navigation",
    shadcn: "No",
    base: "Headless",
    hero: "Styled",
    ant: "No",
    kibo: "Pattern",
    priority: "P2",
    decision: "Core Filter Toolbar now covers eight Figma styles, actions, chips, mobile layouts, and RTL.",
  },
  {
    id: "slideout",
    component: "Slideout / Drawer / Sheet",
    category: "Overlays",
    shadcn: "Core",
    base: "Headless",
    hero: "Styled",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P1",
    decision: "One Slideout since 0.14.0: Sheet behaviour (focus trap, Escape, portal, logical sides) with the Figma look, floating or full; Sheet is a deprecated alias removed in 0.15.0.",
  },
  {
    id: "dialog-modal",
    component: "Dialog / Modal",
    category: "Overlays",
    registryId: "modal",
    shadcn: "Core",
    base: "Headless",
    hero: "Styled",
    ant: "Styled",
    kibo: "Advanced",
    priority: "P1",
    decision: "Core Modal now ships as a Radix Dialog-backed shell with Figma sizes, footer actions, checkbox opt-out, ConfirmModal guardrails, and RTL coverage.",
  },
  {
    id: "alert-dialog",
    component: "Alert Dialog / Confirm",
    category: "Overlays",
    registryId: "modal",
    shadcn: "Core",
    base: "Headless",
    hero: "Styled",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P2",
    decision: "Covered by ConfirmModal inside the modal registry item: alert-dialog role, safe cancel focus, guarded outside dismissal, intent actions, and loading/disabled confirm states.",
  },
  {
    id: "popover",
    component: "Popover",
    category: "Overlays",
    shadcn: "Core",
    base: "Headless",
    hero: "Styled",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P1",
    decision: "Core registry primitive for tokenized floating content, placement, arrows, focus and hover-capable triggers, filter/settings/actions examples, and RTL-aware alignment.",
  },
  {
    id: "tooltip",
    component: "Tooltip",
    category: "Overlays",
    shadcn: "Core",
    base: "Headless",
    hero: "Styled",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P1",
    decision: "Core Radix-backed Tooltip now covers Figma dark/default, small/large, pointer positions, shortcut, close, and RTL variants.",
  },
  {
    id: "hover-card",
    component: "Hover Card / Preview Card",
    category: "Overlays",
    shadcn: "Core",
    base: "Headless",
    hero: "Advanced",
    ant: "No",
    kibo: "Pattern",
    priority: "P3",
    decision: "Core Radix Hover Card now handles hover/focus previews with tokenized content, arrow, and logical alignment.",
  },
  {
    id: "banner",
    component: "Banner",
    category: "Feedback",
    shadcn: "No",
    base: "No",
    hero: "No",
    ant: "Pattern",
    kibo: "Advanced",
    priority: "P1",
    decision: "Promote to core feedback if alerts and notices are frequent.",
  },
  {
    id: "alert",
    component: "Alert",
    category: "Feedback",
    shadcn: "Core",
    base: "No",
    hero: "Styled",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P1",
    decision: "Core Alert now ships from the registry with compact, expandable, status, action, close, and RTL states.",
  },
  {
    id: "toast",
    component: "Toast / Message / Notification",
    category: "Feedback",
    shadcn: "Core",
    base: "Headless",
    hero: "Styled",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P2",
    decision: "Core Toast now uses a Sonner-style API with semantic intents, actions, token styling, and logical RTL placement.",
  },
  {
    id: "skeleton",
    component: "Skeleton",
    category: "Feedback",
    shadcn: "Core",
    base: "No",
    hero: "Styled",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P1",
    decision: "Core Skeleton now ships token-built primitives plus text, avatar, button, input, card, list, table, form, shimmer, reduced-motion, and RTL compositions.",
  },
  {
    id: "progress-meter",
    component: "Progress / Meter",
    category: "Feedback",
    registryId: "progress",
    shadcn: "Core",
    base: "Headless",
    hero: "Styled",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P0",
    decision: "Core Progress now covers value meters, label placements, helper text, indicators, spinner, and RTL fill direction.",
  },
  {
    id: "spinner",
    component: "Spinner",
    category: "Feedback",
    shadcn: "Core",
    base: "No",
    hero: "Styled",
    ant: "Styled",
    kibo: "Advanced",
    priority: "P0",
    decision: "Good as an inline primitive; keep button loading composition consistent.",
  },
  {
    id: "empty-state",
    component: "Empty State / Result",
    category: "Feedback",
    shadcn: "Core",
    base: "No",
    hero: "Advanced",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P2",
    decision: "Expanded Empty State now covers neutral icon halos, title/supporting copy, Button actions, alignment, compact density, and RTL.",
  },
  {
    id: "avatar",
    component: "Avatar",
    category: "Data Display",
    shadcn: "Core",
    base: "Headless",
    hero: "Styled",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P0",
    decision: "Keep image, fallback, badge, group, and RTL overlap verified.",
  },
  {
    id: "badge",
    component: "Badge",
    category: "Data Display",
    shadcn: "Core",
    base: "No",
    hero: "Styled",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P0",
    decision: "Keep semantic colors, dot, flag, icon, numeric, and RTL coverage.",
  },
  {
    id: "tag-chip",
    component: "Tag / Chip",
    category: "Data Display",
    registryId: "tag",
    shadcn: "No",
    base: "No",
    hero: "Styled",
    ant: "Styled",
    kibo: "Advanced",
    priority: "P0",
    decision: "Strong coverage; ensure removable and focused states stay exact.",
  },
  {
    id: "card-surface",
    component: "Card / Surface",
    category: "Data Display",
    registryId: "card",
    shadcn: "Core",
    base: "No",
    hero: "Styled",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P1",
    decision: "Core Card now covers vertical, horizontal, full-image, mobile, footer action, and RTL surface use cases.",
  },
  {
    id: "table",
    component: "Table",
    category: "Data Display",
    shadcn: "Core",
    base: "No",
    hero: "Styled",
    ant: "Styled",
    kibo: "Advanced",
    priority: "P1",
    decision: "Table remains the row/cell primitive; DataTable now adds search, filters, sorting, pagination, and states.",
  },
  {
    id: "data-table",
    component: "Data Table",
    category: "Data Display",
    registryId: "table",
    shadcn: "Pattern",
    base: "No",
    hero: "Advanced",
    ant: "Styled",
    kibo: "Advanced",
    priority: "P2",
    decision: "Covered by the expanded Table package through the DataTable export.",
  },
  {
    id: "list",
    component: "List",
    category: "Data Display",
    registryId: "item",
    shadcn: "Pattern",
    base: "No",
    hero: "Styled",
    ant: "Styled",
    kibo: "Advanced",
    priority: "P2",
    decision: "Composed from current primitives for simple rows, avatars, icons, selection, settings, and empty states.",
  },
  {
    id: "descriptions",
    component: "Attribute / Definition List",
    category: "Data Display",
    registryId: "attribute",
    shadcn: "No",
    base: "No",
    hero: "No",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P1",
    decision: "Shipped as Attribute: token-built cards, rows, alignment variants, copyable values, loading states, and RTL.",
  },
  {
    id: "timeline",
    component: "Timeline",
    category: "Data Display",
    shadcn: "No",
    base: "No",
    hero: "Advanced",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P1",
    decision: "Promote after shipment/refund variants and RTL rail behavior are verified.",
  },
  {
    id: "activity-feed",
    component: "Activity Feed",
    category: "Data Display",
    shadcn: "No",
    base: "No",
    hero: "No",
    ant: "No",
    kibo: "Pattern",
    priority: "P2",
    decision: "Keep as a composition pattern unless activity streams become common.",
  },
  {
    id: "statistic",
    component: "Statistic / KPI",
    category: "Data Display",
    banhaten: "Missing",
    shadcn: "No",
    base: "No",
    hero: "Advanced",
    ant: "Styled",
    kibo: "Advanced",
    priority: "P2",
    decision: "Add as a data-display pattern for dashboards after Card/Surface.",
  },
  {
    id: "image-media",
    component: "Image / Media Preview",
    category: "Data Display",
    banhaten: "Missing",
    shadcn: "No",
    base: "No",
    hero: "No",
    ant: "Styled",
    kibo: "Advanced",
    priority: "P3",
    decision: "Defer; current need is mostly placeholder/image asset handling.",
  },
  {
    id: "divider",
    component: "Divider / Separator",
    category: "Layout",
    shadcn: "Core",
    base: "Headless",
    hero: "Styled",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P0",
    decision: "Good core primitive; continue text/action divider decision separately.",
  },
  {
    id: "layout-grid-flex-space",
    component: "Layout, Grid, Flex, Space",
    category: "Layout",
    banhaten: "Later",
    shadcn: "No",
    base: "No",
    hero: "No",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P3",
    decision: "The Layout foundation covers breakpoints, the column grid, app regions and the width scale. No Grid or Flex components: CSS grid and Tailwind cover them, and shadcn ships none.",
  },
  {
    id: "scroll-area",
    component: "Scroll Area / Scroll Shadow",
    category: "Layout",
    shadcn: "Core",
    base: "Headless",
    hero: "Styled",
    ant: "No",
    kibo: "Pattern",
    priority: "P2",
    decision: "Core Radix Scroll Area wrapper for menus, sidebars, slideouts, and tables.",
  },
  {
    id: "resizable",
    component: "Resizable / Splitter",
    category: "Layout",
    shadcn: "Core",
    base: "No",
    hero: "Advanced",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P3",
    decision: "Core react-resizable-panels wrapper supports horizontal and vertical split panes with tokenized handles.",
  },
  {
    id: "aspect-ratio",
    component: "Aspect Ratio",
    category: "Layout",
    shadcn: "Core",
    base: "No",
    hero: "No",
    ant: "No",
    kibo: "Pattern",
    priority: "P3",
    decision: "Core Radix Aspect Ratio wrapper for media cards and preview surfaces.",
  },
  {
    id: "typography",
    component: "Typography",
    category: "Layout",
    banhaten: "Core",
    shadcn: "Core",
    base: "No",
    hero: "Styled",
    ant: "Styled",
    kibo: "Advanced",
    priority: "P0",
    decision: "Current token ramp is strong; decide later whether exported Typography components are useful.",
  },
  {
    id: "icons",
    component: "Icons",
    category: "Layout",
    banhaten: "Composable",
    shadcn: "No",
    base: "No",
    hero: "No",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P2",
    decision: "Keep as a review surface; avoid owning a huge icon pack unless needed.",
  },
  {
    id: "code-block",
    component: "Code Block / Snippet",
    category: "Advanced",
    banhaten: "Later",
    shadcn: "Core",
    base: "No",
    hero: "Advanced",
    ant: "No",
    kibo: "Advanced",
    priority: "P3",
    decision: "Useful for developer tools; not a core design-system primitive yet.",
  },
  {
    id: "editor",
    component: "Editor",
    category: "Advanced",
    banhaten: "Later",
    shadcn: "No",
    base: "No",
    hero: "Advanced",
    ant: "No",
    kibo: "Advanced",
    priority: "P3",
    decision: "Hold until a product workflow needs rich text or code editing.",
  },
  {
    id: "chart",
    component: "Chart",
    category: "Advanced",
    shadcn: "Core",
    base: "No",
    hero: "Advanced",
    ant: "Advanced",
    kibo: "Pattern",
    priority: "P3",
    decision: "Eight token-driven ECharts families and 18 ready-made blocks, with responsive SVGs, theme-aware typography, legends, tooltips, brushes, and compatible Recharts wrappers.",
  },
  {
    id: "kanban-gantt",
    component: "Kanban / Gantt",
    category: "Advanced",
    banhaten: "Later",
    shadcn: "No",
    base: "No",
    hero: "Advanced",
    ant: "No",
    kibo: "Advanced",
    priority: "P3",
    decision: "Advanced application components; only add when product scope demands them.",
  },
  {
    id: "tree",
    component: "Tree / Tree Select",
    category: "Advanced",
    banhaten: "Missing",
    shadcn: "No",
    base: "No",
    hero: "Advanced",
    ant: "Styled",
    kibo: "Advanced",
    priority: "P3",
    decision: "Defer unless data-source browsing becomes a primary workflow.",
  },
  {
    id: "rating",
    component: "Rating / Rate",
    category: "Advanced",
    banhaten: "Later",
    shadcn: "No",
    base: "No",
    hero: "Advanced",
    ant: "Styled",
    kibo: "Advanced",
    priority: "Hold",
    decision: "Hold; not relevant to current SaaS and app-shell references.",
  },
  {
    id: "qr-code",
    component: "QR Code",
    category: "Advanced",
    banhaten: "Later",
    shadcn: "No",
    base: "No",
    hero: "No",
    ant: "Styled",
    kibo: "Advanced",
    priority: "Hold",
    decision: "Hold unless a specific product workflow needs it.",
  },
  {
    id: "carousel",
    component: "Carousel",
    category: "Advanced",
    shadcn: "Core",
    base: "No",
    hero: "Advanced",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P3",
    decision: "Core Embla-backed Carousel now covers horizontal and vertical orientation, selection state, and tokenized previous/next controls.",
  },
  {
    id: "kbd",
    component: "Kbd / Keyboard Key",
    category: "Data Display",
    shadcn: "Core",
    base: "No",
    hero: "Styled",
    ant: "No",
    kibo: "Pattern",
    priority: "P2",
    decision: "Ships for shortcut hints in menus, tooltips and Command.",
  },
  {
    id: "segmented-control",
    component: "Segmented Control",
    category: "Forms",
    shadcn: "No",
    base: "No",
    hero: "Advanced",
    ant: "Styled",
    kibo: "No",
    priority: "P1",
    decision: "Ships. Ant Segmented, Mantine and Radix have the same single-select pill switcher.",
  },
  {
    id: "native-select",
    component: "Native Select",
    category: "Forms",
    shadcn: "Core",
    base: "No",
    hero: "Advanced",
    ant: "No",
    kibo: "Pattern",
    priority: "P2",
    decision: "Ships as the styled browser select for simple forms and mobile.",
  },
  {
    id: "context-menu",
    component: "Context Menu",
    category: "Overlays",
    shadcn: "Core",
    base: "Headless",
    hero: "Advanced",
    ant: "Pattern",
    kibo: "Pattern",
    priority: "P2",
    decision: "Ships as a right-click menu that shares Menu's items.",
  },
  {
    id: "collapsible",
    component: "Collapsible / Disclosure",
    category: "Layout",
    shadcn: "Core",
    base: "Headless",
    hero: "Styled",
    ant: "Pattern",
    kibo: "Pattern",
    priority: "P2",
    decision: "Deprecated in 0.14.0 and removed in 0.15.0; a one-item Accordion covers a single show/hide section.",
  },
  {
    id: "app-header",
    component: "App Header / Navbar",
    category: "Navigation",
    shadcn: "Pattern",
    base: "No",
    hero: "Advanced",
    ant: "Styled",
    kibo: "No",
    priority: "P1",
    decision: "Ships as the top bar of the app shell, next to Sidebar.",
  },
  {
    id: "activity-heatmap",
    component: "Calendar Heatmap",
    category: "Data Display",
    shadcn: "No",
    base: "No",
    hero: "No",
    ant: "No",
    kibo: "Advanced",
    priority: "P3",
    decision: "Expanded component for GitHub-style activity grids; Kibo's Contribution Graph and Mantine's Heatmap are the peers.",
  },
  {
    id: "onboarding-step",
    component: "Tour / Onboarding",
    category: "Overlays",
    shadcn: "No",
    base: "No",
    hero: "No",
    ant: "Styled",
    kibo: "No",
    priority: "P2",
    decision: "Expanded onboarding step exists. Ant Tour, Mantine and Atlassian Spotlight add step-through coach marks; promote when a product needs a tour.",
  },
  {
    id: "rolling-count",
    component: "Animated Number / Ticker",
    category: "Data Display",
    shadcn: "No",
    base: "No",
    hero: "No",
    ant: "No",
    kibo: "Advanced",
    priority: "P3",
    decision: "Ships as Rolling Count for KPI changes; Kibo Ticker is the closest peer.",
  },
  {
    id: "link",
    component: "Link",
    category: "Navigation",
    banhaten: "Composable",
    shadcn: "Pattern",
    base: "No",
    hero: "Styled",
    ant: "Styled",
    kibo: "No",
    priority: "P2",
    decision: "Covered by the Link Button. Eight systems ship a styled anchor; consider a plain inline Link for body text.",
  },
  {
    id: "search-field",
    component: "Search Field",
    category: "Forms",
    banhaten: "Composable",
    shadcn: "Pattern",
    base: "No",
    hero: "Styled",
    ant: "Styled",
    kibo: "No",
    priority: "P2",
    decision: "Composable from Input with a search icon and clear button; HeroUI, Ant, Carbon, Fluent and Polaris name it.",
  },
  {
    id: "password-input",
    component: "Password Input",
    category: "Forms",
    banhaten: "Composable",
    shadcn: "Pattern",
    base: "No",
    hero: "Pattern",
    ant: "Styled",
    kibo: "No",
    priority: "P2",
    decision: "Composable from Input with a show/hide toggle; Ant, Mantine, Chakra and Polaris ship it.",
  },
  {
    id: "tags-input",
    component: "Tags Input / Tag Picker",
    category: "Forms",
    banhaten: "Missing",
    shadcn: "No",
    base: "No",
    hero: "No",
    ant: "Styled",
    kibo: "Advanced",
    priority: "P2",
    decision: "Free-entry multi-value input built from Input and Tag. Mantine, Chakra, Fluent, Kibo and Ant have it.",
  },
  {
    id: "action-bar",
    component: "Action Bar / Bulk Actions",
    category: "Actions",
    banhaten: "Missing",
    shadcn: "No",
    base: "No",
    hero: "Advanced",
    ant: "No",
    kibo: "No",
    priority: "P2",
    decision: "Floating bar for selected table rows. Useful for HR lists; Mantine, Chakra and HeroUI Pro ship it.",
  },
  {
    id: "copy-button",
    component: "Copy Button / Clipboard",
    category: "Actions",
    banhaten: "Composable",
    shadcn: "No",
    base: "No",
    hero: "No",
    ant: "Styled",
    kibo: "No",
    priority: "P2",
    decision: "Composable from Icon Button plus Toast; Mantine, Chakra and Ant (copyable text) ship it.",
  },
  {
    id: "inline-edit",
    component: "Inline Edit",
    category: "Forms",
    banhaten: "Missing",
    shadcn: "No",
    base: "No",
    hero: "No",
    ant: "Styled",
    kibo: "No",
    priority: "P3",
    decision: "Click-to-edit text for tables and profiles; Chakra, Atlassian and Ant ship it.",
  },
  {
    id: "scheduler",
    component: "Scheduler / Agenda",
    category: "Advanced",
    banhaten: "Later",
    shadcn: "No",
    base: "No",
    hero: "Advanced",
    ant: "No",
    kibo: "No",
    priority: "P3",
    decision: "Day, week and month event views. Mantine Schedule and HeroUI Pro Agenda are the peers; relevant for HR leave and shifts.",
  },
  {
    id: "relative-time",
    component: "Relative Time / Formatters",
    category: "Data Display",
    banhaten: "Missing",
    shadcn: "No",
    base: "No",
    hero: "Advanced",
    ant: "No",
    kibo: "Advanced",
    priority: "P3",
    decision: "Locale-aware dates and numbers (\"2 days ago\", 1.2K) in Arabic and English.",
  },
  {
    id: "cascader",
    component: "Cascader",
    category: "Forms",
    banhaten: "Later",
    shadcn: "No",
    base: "No",
    hero: "No",
    ant: "Styled",
    kibo: "No",
    priority: "P3",
    decision: "Column drill-down select (Ant, Mantine). Wait for nested data such as org units.",
  },
  {
    id: "mentions",
    component: "Mentions",
    category: "Forms",
    banhaten: "Later",
    shadcn: "No",
    base: "No",
    hero: "No",
    ant: "Styled",
    kibo: "No",
    priority: "P3",
    decision: "Textarea with @-suggestions (Ant, Mantine). Wait for comments that need it.",
  },
  {
    id: "transfer-list",
    component: "Transfer List",
    category: "Forms",
    banhaten: "Later",
    shadcn: "No",
    base: "No",
    hero: "No",
    ant: "Styled",
    kibo: "No",
    priority: "Hold",
    decision: "Dual list for moving items (Ant, MUI). Prefer a Combobox with chips.",
  },
  {
    id: "anchor-toc",
    component: "Anchor / Table of Contents",
    category: "Navigation",
    banhaten: "Later",
    shadcn: "No",
    base: "No",
    hero: "Advanced",
    ant: "Styled",
    kibo: "No",
    priority: "P3",
    decision: "Scroll-spy in-page navigation (Ant, Mantine, HeroUI Pro). The docs site has one; not a registry component yet.",
  },
  {
    id: "float-button",
    component: "Float Button / FAB",
    category: "Actions",
    banhaten: "Later",
    shadcn: "No",
    base: "No",
    hero: "No",
    ant: "Styled",
    kibo: "No",
    priority: "Hold",
    decision: "Floating action button (Ant, MUI). Rare in desktop HR apps.",
  },
  {
    id: "agent-input",
    component: "Prompt Input / Composer",
    category: "AI",
    shadcn: "Pattern",
    base: "No",
    hero: "Advanced",
    ant: "Advanced",
    kibo: "No",
    priority: "P0",
    decision: "Agent Input ships with model-unavailable and notify strips. Add attachment, stop/send and toolbar slots to match AI Elements Prompt Input and Ant Design X Sender.",
  },
  {
    id: "chat-bubble",
    component: "Message / Chat Bubble",
    category: "AI",
    shadcn: "Core",
    base: "No",
    hero: "Advanced",
    ant: "Advanced",
    kibo: "No",
    priority: "P0",
    decision: "ChatBubble and ChatMessage (beta) cover thread messages. Add an actions slot and a branch switcher before leaving beta.",
  },
  {
    id: "conversation",
    component: "Conversation / Message Scroller",
    category: "AI",
    banhaten: "Missing",
    shadcn: "Core",
    base: "No",
    hero: "Advanced",
    ant: "Advanced",
    kibo: "No",
    priority: "P1",
    decision: "Build a thread container that sticks to the bottom while streaming, with a scroll-to-bottom button and a welcome state. Every AI kit ships one.",
  },
  {
    id: "thinking-reasoning",
    component: "Reasoning / Thinking",
    category: "AI",
    shadcn: "Pattern",
    base: "No",
    hero: "Advanced",
    ant: "Advanced",
    kibo: "No",
    priority: "P1",
    decision: "Collapsible reasoning ships. Keep it open while streaming and collapse it when the answer starts.",
  },
  {
    id: "thinking-state",
    component: "Thinking Indicator",
    category: "AI",
    shadcn: "Pattern",
    base: "No",
    hero: "Advanced",
    ant: "No",
    kibo: "No",
    priority: "P1",
    decision: "Ships as the agent's working state; pair it with Shimmer Text for loading copy.",
  },
  {
    id: "streaming-text",
    component: "Streaming Text",
    category: "AI",
    shadcn: "No",
    base: "No",
    hero: "No",
    ant: "No",
    kibo: "No",
    priority: "P2",
    decision: "Ships. Keep it streaming-safe with Markdown once a renderer exists.",
  },
  {
    id: "shimmer-text",
    component: "Text Shimmer",
    category: "AI",
    shadcn: "Pattern",
    base: "No",
    hero: "Advanced",
    ant: "No",
    kibo: "No",
    priority: "P2",
    decision: "Ships; AI Elements, prompt-kit and HeroUI Pro all have the same loading text effect.",
  },
  {
    id: "inline-citations",
    component: "Sources / Inline Citation",
    category: "AI",
    shadcn: "Pattern",
    base: "No",
    hero: "Advanced",
    ant: "Advanced",
    kibo: "No",
    priority: "P1",
    decision: "Inline citations ship. Add a sources list (chips plus popover) for answer footers.",
  },
  {
    id: "task-list",
    component: "Plan / Task / Trace",
    category: "AI",
    shadcn: "Pattern",
    base: "No",
    hero: "Advanced",
    ant: "Advanced",
    kibo: "No",
    priority: "P1",
    decision: "Task List ships. shadcn merged chain of thought, plan and task into one Trace; consider the same shape.",
  },
  {
    id: "approval-card",
    component: "Confirmation / Approval",
    category: "AI",
    shadcn: "Pattern",
    base: "No",
    hero: "Advanced",
    ant: "No",
    kibo: "No",
    priority: "P1",
    decision: "Approval Card ships for human-in-the-loop actions. Share its shell with the Tool Call card.",
  },
  {
    id: "tool-call",
    component: "Tool Call Card",
    category: "AI",
    banhaten: "Missing",
    shadcn: "Pattern",
    base: "No",
    hero: "Advanced",
    ant: "No",
    kibo: "No",
    priority: "P1",
    decision: "Build a tool card with pending, running, output, error and awaiting-approval states. Eight of nine AI kits ship one.",
  },
  {
    id: "prompt-suggestions",
    component: "Suggestions / Prompt Chips",
    category: "AI",
    banhaten: "Composable",
    shadcn: "Pattern",
    base: "No",
    hero: "Advanced",
    ant: "Advanced",
    kibo: "No",
    priority: "P1",
    decision: "Composable from Tag and Button today. Promote to a named component with keyboard support and a scroll row.",
  },
  {
    id: "chat-attachments",
    component: "Attachments / File Card",
    category: "AI",
    banhaten: "Composable",
    shadcn: "Core",
    base: "No",
    hero: "Advanced",
    ant: "Advanced",
    kibo: "No",
    priority: "P1",
    decision: "File Upload and FileUploadPresentation cover most of it. Add a compact file card for the composer and messages, with upload state.",
  },
  {
    id: "message-actions",
    component: "Message Actions / Feedback",
    category: "AI",
    banhaten: "Composable",
    shadcn: "Pattern",
    base: "No",
    hero: "Advanced",
    ant: "Advanced",
    kibo: "No",
    priority: "P1",
    decision: "Copy, regenerate and thumbs up/down are composed from Icon Buttons today. Add them as a ChatMessage slot.",
  },
  {
    id: "markdown",
    component: "Markdown Renderer",
    category: "AI",
    banhaten: "Missing",
    shadcn: "Pattern",
    base: "No",
    hero: "Advanced",
    ant: "Advanced",
    kibo: "No",
    priority: "P2",
    decision: "Needed for AI answers: headings, lists, tables and code blocks that render safely while streaming.",
  },
  {
    id: "model-selector",
    component: "Model Selector",
    category: "AI",
    shadcn: "Pattern",
    base: "No",
    hero: "No",
    ant: "No",
    kibo: "No",
    priority: "P2",
    decision: "Composable from Select with model icons and badges; promote if more than one product needs it.",
  },
  {
    id: "context-meter",
    component: "Context / Token Meter",
    category: "AI",
    shadcn: "Pattern",
    base: "No",
    hero: "No",
    ant: "No",
    kibo: "No",
    priority: "P2",
    decision: "A small ring or bar for context and token use, built on Progress.",
  },
  {
    id: "conversation-list",
    component: "Conversation List / History",
    category: "AI",
    banhaten: "Composable",
    shadcn: "No",
    base: "No",
    hero: "Advanced",
    ant: "Advanced",
    kibo: "No",
    priority: "P2",
    decision: "Sidebar list of past chats; composable from Sidebar menu items with a date grouping.",
  },
  {
    id: "checkpoint",
    component: "Checkpoint / Restore Point",
    category: "AI",
    banhaten: "Later",
    shadcn: "Pattern",
    base: "No",
    hero: "No",
    ant: "No",
    kibo: "No",
    priority: "P3",
    decision: "Restore a conversation or file state to an earlier point. Wait for an agent product that needs it.",
  },
  {
    id: "artifact-panel",
    component: "Artifact / Canvas Panel",
    category: "AI",
    banhaten: "Later",
    shadcn: "No",
    base: "No",
    hero: "No",
    ant: "No",
    kibo: "No",
    priority: "P3",
    decision: "Side panel that shows generated documents or code next to the chat. Defer until a product needs it.",
  },
  {
    id: "voice-input",
    component: "Voice Input / Dictation",
    category: "AI",
    banhaten: "Later",
    shadcn: "No",
    base: "No",
    hero: "No",
    ant: "No",
    kibo: "No",
    priority: "P3",
    decision: "Mic button with live transcription; only AI Elements and assistant-ui ship it so far.",
  },
]

const registryComponents = registry.components as Record<
  string,
  { status?: string }
>

function resolveBanhatenStatus(row: MatrixSourceRow): BanhatenStatus {
  const registryId =
    row.registryId ?? (isRegistryComponentId(row.id) ? row.id : undefined)

  if (registryId) {
    const registryStatus = registryComponents[registryId]?.status

    if (registryStatus === undefined) return "Core"
    if (registryStatus === "expanded") return "Expanded"

    throw new Error(
      `Component matrix row "${row.id}" points to registry component "${registryId}" with unsupported status "${registryStatus}".`
    )
  }

  if (row.banhaten) return row.banhaten

  throw new Error(
    `Component matrix row "${row.id}" needs a registryId or an editorial Banhaten status.`
  )
}

function isRegistryComponentId(value: string): value is RegistryComponentId {
  return Object.prototype.hasOwnProperty.call(registry.components, value)
}

const matrixRows: MatrixRow[] = matrixSourceRows.map((row) => ({
  ...row,
  banhaten: resolveBanhatenStatus(row),
}))

const sourceLinks = [
  {
    label: "Banhaten local registry",
    detail:
      "Core and Expanded statuses derive from registry/index.json; Missing, Later, Composable, priorities, and competitor positions remain editorial.",
  },
  {
    label: "shadcn/ui",
    detail: "ui.shadcn.com/docs/components, including the June 2026 chat components and the October 2026 AI Elements set.",
  },
  {
    label: "Base UI",
    detail: "base-ui.com, v1.9. Headless only.",
  },
  {
    label: "HeroUI",
    detail: "heroui.com v3. Advanced marks components that are only in the paid HeroUI Pro.",
  },
  {
    label: "Ant Design",
    detail: "ant.design v6.7. Advanced marks ProComponents, @ant-design/charts and the separate Ant Design X AI kit.",
  },
  {
    label: "Kibo UI",
    detail: "kibo-ui.com, shadcn extensions. Its AI components now redirect to Vercel AI Elements.",
  },
]

const priorityRank: Record<Priority, number> = {
  P0: 0,
  P1: 1,
  P2: 2,
  P3: 3,
  Hold: 4,
}

const statusRank: Record<BanhatenStatus, number> = {
  Core: 0,
  Expanded: 1,
  Composable: 2,
  Missing: 3,
  Later: 4,
}

// Each row links to its component page when the playground has one.
const pageHrefById = new Map<string, string>()
for (const page of staticPageDefinitions as readonly StaticPageDefinition[]) {
  if (page.kind === "token") continue
  pageHrefById.set(page.id, page.href)
  for (const alias of page.aliases ?? []) {
    if (!pageHrefById.has(alias)) pageHrefById.set(alias, page.href)
  }
}

function toSlug(value: string) {
  return value.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
}

const matrixSourceById = new Map(matrixSourceRows.map((row) => [row.id, row]))

// Rows whose closest page has a different name.
const pageIdOverrides: Record<string, string> = {
  "checkbox-group": "checkbox",
  "toggle-group": "toggle",
  "layout-grid-flex-space": "layout",
}

function getComponentPageHref(row: MatrixRow) {
  const source = matrixSourceById.get(row.id)
  const candidates = [
    pageIdOverrides[row.id],
    source?.registryId,
    row.id,
    ...row.component.split("/").map(toSlug),
    ...row.component.split(/[/,]/).map(toSlug),
  ].filter((value): value is string => Boolean(value))

  for (const candidate of candidates) {
    const href = pageHrefById.get(candidate)
    if (href) return href
  }
  return null
}

export function ComponentMatrixPage() {
  const [query, setQuery] = React.useState("")
  const [category, setCategory] = React.useState<Category | "All">("All")
  const [status, setStatus] = React.useState<BanhatenStatus | "All">("All")
  const [priority, setPriority] = React.useState<Priority | "All">("All")
  const [sortKey, setSortKey] = React.useState<SortKey>("priority")
  const [openFilter, setOpenFilter] = React.useState<FilterId | null>(null)
  const filteredRows = React.useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return matrixRows
      .filter((row) => {
        const matchesQuery =
          normalizedQuery.length === 0 ||
          `${row.component} ${row.category} ${row.decision}`
            .toLowerCase()
            .includes(normalizedQuery)
        const matchesCategory = category === "All" || row.category === category
        const matchesStatus = status === "All" || row.banhaten === status
        const matchesPriority = priority === "All" || row.priority === priority

        return (
          matchesQuery && matchesCategory && matchesStatus && matchesPriority
        )
      })
      .sort((a, b) => compareRows(a, b, sortKey))
  }, [category, priority, query, sortKey, status])

  const summary = React.useMemo(() => getSummary(matrixRows), [])
  const p1Missing = matrixRows.filter(
    (row) => row.priority === "P1" && row.banhaten === "Missing"
  )
  const promoteNext = matrixRows.filter(
    (row) => row.priority === "P1" && row.banhaten === "Expanded"
  )

  return (
    <section id="component-matrix" className="pb-8">
      <ComponentPageHeader
        title="Component Matrix"
        description="Coverage across Banhaten, shadcn/ui, Base UI, HeroUI, Ant Design and Kibo UI, including AI components. Checked against each system's catalog on 20 November 2026."
      />

      <section className="grid gap-5">
        <div className="min-w-0 rounded-md border border-border bg-card">
          <div className="border-b border-border p-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <SectionHeader
                title="Coverage Matrix"
                description={`${filteredRows.length} of ${matrixRows.length} rows shown. Filter by category, Banhaten status, priority, or text search.`}
              />
              <Badge badgeStyle="outline" color="neutral" type="leading-icon">
                <TableRowsIcon className="size-4" aria-hidden="true" />
                Live roadmap
              </Badge>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(18rem,1.4fr)_repeat(4,minmax(10rem,0.7fr))]">
              <Input
                aria-label="Search component matrix"
                className="[--bh-input-width:100%] sm:col-span-2 xl:col-span-1"
                controlClassName="text-sm"
                hasHelperText={false}
                hasInformationIcon={false}
                hasLabel={false}
                leadingIcon={<SearchIcon className="size-4" aria-hidden="true" />}
                onChange={(event) => setQuery(event.currentTarget.value)}
                placeholder="Search component, category, or decision..."
                size="sm"
                state={query ? "filled" : "default"}
                type="search"
                value={query}
              />

              <FilterSelect
                id="category"
                label="Category"
                onChange={(value) => setCategory(value as Category | "All")}
                onOpenChange={(open) => setOpenFilter(open ? "category" : null)}
                open={openFilter === "category"}
                options={["All", ...categories].map((option) => ({
                  label: option,
                  value: option,
                }))}
                value={category}
              />
              <FilterSelect
                id="status"
                label="Status"
                onChange={(value) =>
                  setStatus(value as BanhatenStatus | "All")
                }
                onOpenChange={(open) => setOpenFilter(open ? "status" : null)}
                open={openFilter === "status"}
                options={["All", ...banhatenStatuses].map((option) => ({
                  label: option,
                  value: option,
                }))}
                value={status}
              />
              <FilterSelect
                id="priority"
                label="Priority"
                onChange={(value) => setPriority(value as Priority | "All")}
                onOpenChange={(open) => setOpenFilter(open ? "priority" : null)}
                open={openFilter === "priority"}
                options={["All", ...priorities].map((option) => ({
                  label: option,
                  value: option,
                }))}
                value={priority}
              />
              <FilterSelect
                id="sort"
                label="Sort"
                onChange={(value) => setSortKey(value as SortKey)}
                onOpenChange={(open) => setOpenFilter(open ? "sort" : null)}
                open={openFilter === "sort"}
                options={[
                  { value: "priority", label: "Priority" },
                  { value: "category", label: "Category" },
                  { value: "component", label: "Component" },
                  { value: "status", label: "Banhaten status" },
                ]}
                value={sortKey}
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1180px] table-fixed text-sm">
              <colgroup>
                <col className="w-[7rem]" />
                <col className="w-[12rem]" />
                <col className="w-[7rem]" />
                <col className="w-[5.5rem]" />
                <col className="w-[5.5rem]" />
                <col className="w-[5.5rem]" />
                <col className="w-[5.75rem]" />
                <col className="w-[5.5rem]" />
                <col className="w-[4.5rem]" />
                <col />
              </colgroup>
              <thead className="bg-muted text-muted-foreground">
                <tr className="[&>th]:px-3 [&>th]:py-2.5 [&>th]:text-start [&>th]:text-xs [&>th]:font-medium">
                  <th>Category</th>
                  <th>Component</th>
                  <th>Banhaten</th>
                  {competitorColumns.map((column) => (
                    <th key={column.key}>{column.label}</th>
                  ))}
                  <th>Priority</th>
                  <th>Decision</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredRows.map((row) => {
                  const href = getComponentPageHref(row)
                  return (
                  <tr
                    key={row.id}
                    className={
                      href
                        ? "cursor-pointer align-top transition-colors hover:bg-muted/40 [&>td]:px-3 [&>td]:py-2.5"
                        : "align-top [&>td]:px-3 [&>td]:py-2.5"
                    }
                    data-component-page={href ?? undefined}
                    onClick={(event) => {
                      if (!href) return
                      if ((event.target as HTMLElement).closest("a")) return
                      if (window.getSelection()?.toString()) return
                      window.location.hash = href
                    }}
                  >
                    <td>
                      <span className="font-medium">{row.category}</span>
                    </td>
                    <td>
                      <ComponentLink href={href} row={row} />
                    </td>
                    <td>
                      <StatusBadge status={row.banhaten} />
                    </td>
                    {competitorColumns.map((column) => (
                      <td key={`${row.id}-${column.key}`}>
                        <CompetitorBadge status={row[column.key]} />
                      </td>
                    ))}
                    <td>
                      <PriorityBadge priority={row.priority} />
                    </td>
                    <td className="text-xs leading-5 text-muted-foreground">
                      {row.decision}
                    </td>
                  </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(20rem,0.7fr)]">
          <RoadmapPanel
            title="Promote Next"
            description="Expanded items that should become registry-ready before adding many new primitives."
            rows={promoteNext}
          />
          <RoadmapPanel
            title="Build Next"
            description="P1 missing primitives and patterns with the most product leverage."
            rows={p1Missing}
          />
          <StatusLegend />
        </div>
      </section>

      <section className="mt-8">
        <SectionHeader
          title="Status Summary"
          description="Compact readout of the current Banhaten coverage model before turning rows into implementation work."
        />
        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <SummaryCard
            label="Banhaten Core"
            value={`${summary.status.Core}`}
            description="Core or foundation-ready Banhaten items."
            tone="success"
          />
          <SummaryCard
            label="Expanded"
            value={`${summary.status.Expanded}`}
            description="Available compositions that need promotion criteria."
            tone="success"
          />
          <SummaryCard
            label="Missing P1"
            value={`${p1Missing.length}`}
            description="High-value gaps blocking normal app surfaces."
            tone="warning"
          />
          <SummaryCard
            label="Matrix Rows"
            value={`${matrixRows.length}`}
            description="Canonical component and pattern comparison points."
            tone="neutral"
          />
        </div>
      </section>

      <section className="mt-8">
        <SectionHeader
          title="Source Basis"
          description="The matrix uses public component catalogs plus the local Banhaten registry and missing-items audit. Statuses are intentionally strategic, not only raw existence checks."
        />
        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {sourceLinks.map((source) => (
            <article
              key={source.label}
              className="rounded-md border border-border bg-card p-4"
            >
              <h3 className="text-sm font-semibold">{source.label}</h3>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                {source.detail}
              </p>
            </article>
          ))}
        </div>
      </section>

    </section>
  )
}

function ComponentLink({ href, row }: { href: string | null; row: MatrixRow }) {
  if (!href) {
    return <span className="font-semibold text-foreground">{row.component}</span>
  }

  return (
    <a
      className="text-start font-semibold text-foreground underline decoration-primary/50 decoration-2 underline-offset-4 outline-none transition-colors hover:text-primary hover:decoration-primary focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      data-component-link={row.id}
      href={href}
    >
      {row.component}
    </a>
  )
}

function SummaryCard({
  description,
  label,
  tone,
  value,
}: {
  description: string
  label: string
  tone: "success" | "info" | "warning" | "neutral"
  value: string
}) {
  const Icon =
    tone === "success"
      ? CheckCircleIcon
      : tone === "warning"
        ? WarningIcon
        : tone === "info"
          ? PendingIcon
          : TableRowsIcon

  return (
    <article className="rounded-md border border-border bg-card p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-normal text-muted-foreground">
            {label}
          </p>
          <p className="mt-2 text-3xl font-semibold tracking-normal">{value}</p>
        </div>
        <span className={summaryIconClassName(tone)}>
          <Icon className="size-4" aria-hidden="true" />
        </span>
      </div>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        {description}
      </p>
    </article>
  )
}

function FilterSelect({
  id,
  label,
  onChange,
  onOpenChange,
  open,
  options,
  value,
}: {
  id: FilterId
  label: string
  onChange: (value: string) => void
  onOpenChange: (open: boolean) => void
  open: boolean
  options: { label: string; value: string }[]
  value: string
}) {
  const selectedOption =
    options.find((option) => option.value === value) || options[0]

  return (
    <Select
      className="[--bh-select-width:100%]"
      hasHelperText={false}
      hasLeadingIcon={false}
      hasTrailingIcon={false}
      label={label}
      onTriggerClick={() => onOpenChange(!open)}
      open={open}
      size="sm"
      state="filled"
      triggerId={`matrix-filter-${id}`}
      value={selectedOption?.label || value}
    >
      {options.map((option) => (
        <SelectMenuItem
          key={option.value}
          label={option.label}
          onClick={() => {
            onChange(option.value)
            onOpenChange(false)
          }}
          onMouseDown={(event) => event.preventDefault()}
          selected={option.value === value}
        />
      ))}
    </Select>
  )
}

function StatusBadge({ status }: { status: BanhatenStatus }) {
  const tone = badgeTone(status)
  const Icon = statusIcon(status)

  return (
    <Badge
      badgeStyle={tone.style}
      color={tone.color}
      type="leading-icon"
    >
      <Icon aria-hidden="true" />
      {status}
    </Badge>
  )
}

function CompetitorBadge({ status }: { status: CompetitorStatus }) {
  return (
    <Badge
      badgeStyle={competitorTone(status).style}
      color={competitorTone(status).color}
    >
      {status}
    </Badge>
  )
}

function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <Badge
      badgeStyle={priorityTone(priority).style}
      color={priorityTone(priority).color}
    >
      {priority}
    </Badge>
  )
}

function RoadmapPanel({
  description,
  rows,
  title,
}: {
  description: string
  rows: MatrixRow[]
  title: string
}) {
  return (
    <section className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">{title}</h3>
      <p className="mt-1 text-xs leading-5 text-muted-foreground">
        {description}
      </p>
      <div className="mt-4 grid gap-2">
        {rows.map((row) => (
          <a
            key={`${title}-${row.id}`}
            className="group rounded-md border border-border bg-background p-3 transition-colors hover:bg-accent"
            href={`#component-matrix`}
          >
            <span className="flex items-start justify-between gap-3">
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium">
                  {row.component}
                </span>
                <span className="mt-1 block text-xs text-muted-foreground">
                  {row.category}
                </span>
              </span>
              <PriorityBadge priority={row.priority} />
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}

function StatusLegend() {
  return (
    <section className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">Legend</h3>
      <div className="mt-4 grid gap-3 text-xs">
        <LegendRow
          label="Core"
          value="Registry-ready Banhaten component or competitor catalog component."
        />
        <LegendRow
          label="Expanded"
          value="Available in Banhaten as a richer composition, but needs promotion work."
        />
        <LegendRow
          label="Composable"
          value="Covered by current primitives, but not a named reusable component."
        />
        <LegendRow
          label="Pattern"
          value="Mostly covered as examples, blocks, or patterns rather than a core primitive."
        />
        <LegendRow
          label="Advanced"
          value="Ships in a separate or paid add-on, such as Ant Design X or HeroUI Pro."
        />
        <LegendRow
          label="Later"
          value="Deliberately deferred until product scope justifies it."
        />
      </div>
    </section>
  )
}

function LegendRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-3">
      <span className="font-medium">{label}</span>
      <span className="leading-5 text-muted-foreground">{value}</span>
    </div>
  )
}

function getSummary(rows: MatrixRow[]) {
  return {
    status: banhatenStatuses.reduce(
      (accumulator, currentStatus) => ({
        ...accumulator,
        [currentStatus]: rows.filter((row) => row.banhaten === currentStatus)
          .length,
      }),
      {} as Record<BanhatenStatus, number>
    ),
  }
}

function compareRows(a: MatrixRow, b: MatrixRow, sortKey: SortKey) {
  if (sortKey === "component") {
    return a.component.localeCompare(b.component)
  }

  if (sortKey === "category") {
    return (
      categories.indexOf(a.category) - categories.indexOf(b.category) ||
      priorityRank[a.priority] - priorityRank[b.priority] ||
      a.component.localeCompare(b.component)
    )
  }

  if (sortKey === "status") {
    return (
      statusRank[a.banhaten] - statusRank[b.banhaten] ||
      priorityRank[a.priority] - priorityRank[b.priority] ||
      a.component.localeCompare(b.component)
    )
  }

  return (
    priorityRank[a.priority] - priorityRank[b.priority] ||
    statusRank[a.banhaten] - statusRank[b.banhaten] ||
    a.component.localeCompare(b.component)
  )
}

function summaryIconClassName(tone: "success" | "info" | "warning" | "neutral") {
  if (tone === "success") {
    return "grid size-9 place-items-center rounded-md border border-success/30 bg-success/10 text-success"
  }

  if (tone === "warning") {
    return "grid size-9 place-items-center rounded-md border border-warning/30 bg-warning/10 text-warning"
  }

  if (tone === "info") {
    return "grid size-9 place-items-center rounded-md border border-primary/25 bg-primary/10 text-primary"
  }

  return "grid size-9 place-items-center rounded-md border border-border bg-muted text-muted-foreground"
}

function badgeTone(
  status: BanhatenStatus
): { color: BadgeColor; style: BadgeStyle } {
  if (status === "Core") return { color: "green", style: "light" }
  if (status === "Expanded") return { color: "green", style: "light" }
  if (status === "Composable") return { color: "green", style: "outline" }
  if (status === "Missing") return { color: "amber", style: "light" }

  return { color: "neutral", style: "light" }
}

function statusIcon(status: BanhatenStatus) {
  if (status === "Missing") return WarningIcon
  if (status === "Later") return PendingIcon

  return CheckCircleIcon
}

function competitorTone(
  status: CompetitorStatus
): { color: BadgeColor; style: BadgeStyle } {
  if (status === "Core" || status === "Styled" || status === "Headless") {
    return { color: "green", style: "light" }
  }

  if (status === "Pattern" || status === "Advanced") {
    return { color: "blue", style: "light" }
  }

  return { color: "neutral", style: "outline" }
}

function priorityTone(
  priority: Priority
): { color: BadgeColor; style: BadgeStyle } {
  if (priority === "P0") return { color: "green", style: "light" }
  if (priority === "P1") return { color: "amber", style: "light" }
  if (priority === "P2") return { color: "blue", style: "light" }
  if (priority === "P3") return { color: "neutral", style: "outline" }

  return { color: "neutral", style: "light" }
}
