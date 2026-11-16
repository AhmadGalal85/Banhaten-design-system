import * as React from "react"
import {
  BellIcon,
  CheckCircle2Icon,
  CircleDashedIcon,
  FileTextIcon,
  ImageIcon,
  InboxIcon,
  MoreHorizontalIcon,
  SearchIcon,
  SettingsIcon,
  ShieldCheckIcon,
  TablePropertiesIcon,
  TriangleAlertIcon,
  XIcon,
} from "lucide-react"

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { Badge, type BadgeColor, type BadgeStyle } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckboxCard } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectMenuItem } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import registry from "../../../registry/index.json"
import { castPortrait } from "../lib/portraits"
import { ComponentPageHeader, SectionHeader } from "../playground/shared"

type Category =
  | "Actions"
  | "Forms"
  | "Navigation"
  | "Overlays"
  | "Feedback"
  | "Data Display"
  | "Layout"
  | "Advanced"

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
    ant: "No",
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
    decision: "Distinctive local component; keep exact platform and RTL coverage.",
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
    ant: "No",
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
    ant: "No",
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
    hero: "No",
    ant: "No",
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
    ant: "No",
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
    hero: "Styled",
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
    shadcn: "Pattern",
    base: "No",
    hero: "No",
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
    hero: "No",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P1",
    decision: "Promote after validating horizontal, vertical, active, complete, and RTL behavior.",
  },
  {
    id: "page-header",
    component: "Page Header",
    category: "Navigation",
    shadcn: "Pattern",
    base: "No",
    hero: "No",
    ant: "Pattern",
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
    hero: "No",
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
    hero: "No",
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
    hero: "No",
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
    shadcn: "Pattern",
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
    decision: "Promote after focus trap, escape, portal, mobile, and RTL placement are covered.",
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
    hero: "No",
    ant: "No",
    kibo: "Pattern",
    priority: "P3",
    decision: "Core Radix Hover Card now handles hover/focus previews with tokenized content, arrow, and logical alignment.",
  },
  {
    id: "banner",
    component: "Banner",
    category: "Feedback",
    shadcn: "Pattern",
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
    hero: "No",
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
    shadcn: "Pattern",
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
    shadcn: "Core",
    base: "No",
    hero: "No",
    ant: "Styled",
    kibo: "Advanced",
    priority: "P2",
    decision: "Covered by the expanded Table package through the DataTable export.",
  },
  {
    id: "list",
    component: "List",
    category: "Data Display",
    banhaten: "Composable",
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
    shadcn: "Pattern",
    base: "No",
    hero: "Styled",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P1",
    decision: "Shipped as Attribute: token-built cards, rows, alignment variants, copyable values, loading states, and RTL.",
  },
  {
    id: "timeline",
    component: "Timeline",
    category: "Data Display",
    shadcn: "Pattern",
    base: "No",
    hero: "No",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P1",
    decision: "Promote after shipment/refund variants and RTL rail behavior are verified.",
  },
  {
    id: "activity-feed",
    component: "Activity Feed",
    category: "Data Display",
    shadcn: "Pattern",
    base: "No",
    hero: "No",
    ant: "Pattern",
    kibo: "Pattern",
    priority: "P2",
    decision: "Keep as a composition pattern unless activity streams become common.",
  },
  {
    id: "statistic",
    component: "Statistic / KPI",
    category: "Data Display",
    banhaten: "Missing",
    shadcn: "Pattern",
    base: "No",
    hero: "No",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P2",
    decision: "Add as a data-display pattern for dashboards after Card/Surface.",
  },
  {
    id: "image-media",
    component: "Image / Media Preview",
    category: "Data Display",
    banhaten: "Missing",
    shadcn: "Pattern",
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
    banhaten: "Missing",
    shadcn: "Pattern",
    base: "No",
    hero: "No",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P2",
    decision: "Consider lightweight layout primitives only if tokenized spacing rules need enforcement.",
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
    hero: "No",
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
    shadcn: "Pattern",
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
    shadcn: "Pattern",
    base: "No",
    hero: "No",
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
    shadcn: "Pattern",
    base: "No",
    hero: "No",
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
    hero: "No",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P3",
    decision: "Eight token-driven ECharts families and 18 ready-made blocks, with responsive SVGs, theme-aware typography, legends, tooltips, brushes, and compatible Recharts wrappers.",
  },
  {
    id: "kanban-gantt",
    component: "Kanban / Gantt",
    category: "Advanced",
    banhaten: "Later",
    shadcn: "Pattern",
    base: "No",
    hero: "No",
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
    shadcn: "Pattern",
    base: "No",
    hero: "No",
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
    shadcn: "Pattern",
    base: "No",
    hero: "No",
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
    hero: "No",
    ant: "Styled",
    kibo: "Pattern",
    priority: "P3",
    decision: "Core Embla-backed Carousel now covers horizontal and vertical orientation, selection state, and tokenized previous/next controls.",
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
    detail: "ui.shadcn.com/docs/components",
  },
  {
    label: "Base UI",
    detail: "base-ui.com/react/overview/about",
  },
  {
    label: "HeroUI",
    detail: "heroui.com/en/docs/react/components",
  },
  {
    label: "Ant Design",
    detail: "ant.design/components/overview",
  },
  {
    label: "Kibo UI",
    detail: "kibo-ui.com component, block, and pattern catalog",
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

const componentPreviewSearchParam = "componentPreview"

function getInitialComponentPreviewId() {
  if (typeof window === "undefined") return null

  const previewId = new URLSearchParams(window.location.search).get(
    componentPreviewSearchParam
  )

  return isMatrixRowId(previewId) ? previewId : null
}

function isMatrixRowId(value: string | null): value is string {
  return Boolean(value && matrixRows.some((row) => row.id === value))
}

function syncComponentPreviewUrl(previewId: string | null) {
  if (typeof window === "undefined") return

  const url = new URL(window.location.href)

  if (previewId) {
    url.searchParams.set(componentPreviewSearchParam, previewId)
    url.hash = "component-matrix"
  } else {
    url.searchParams.delete(componentPreviewSearchParam)
  }

  window.history.replaceState(null, "", url)
}

export function ComponentMatrixPage() {
  const [query, setQuery] = React.useState("")
  const [category, setCategory] = React.useState<Category | "All">("All")
  const [status, setStatus] = React.useState<BanhatenStatus | "All">("All")
  const [priority, setPriority] = React.useState<Priority | "All">("All")
  const [sortKey, setSortKey] = React.useState<SortKey>("priority")
  const [openFilter, setOpenFilter] = React.useState<FilterId | null>(null)
  const [activePreviewId, setActivePreviewId] = React.useState<
    string | null
  >(() => getInitialComponentPreviewId())

  const openPreview = React.useCallback((previewId: string) => {
    setActivePreviewId(previewId)
    syncComponentPreviewUrl(previewId)
  }, [])

  const closePreview = React.useCallback(() => {
    setActivePreviewId(null)
    syncComponentPreviewUrl(null)
  }, [])

  React.useEffect(() => {
    function handlePopState() {
      setActivePreviewId(getInitialComponentPreviewId())
    }

    window.addEventListener("popstate", handlePopState)

    return () => {
      window.removeEventListener("popstate", handlePopState)
    }
  }, [])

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
  const activePreviewRow =
    matrixRows.find((row) => row.id === activePreviewId) || null

  return (
    <section id="component-matrix" className="pb-8">
      <ComponentPageHeader
        title="Component Matrix"
        description="Canonical coverage comparison across Banhaten, shadcn/ui, Base UI, HeroUI, Ant Design, and Kibo UI. Use this page to see what is core, what is expanded, what can be composed, and what should be built next."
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
                <TablePropertiesIcon className="size-4" aria-hidden="true" />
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
                size="md"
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
                {filteredRows.map((row) => (
                  <tr
                    key={row.id}
                    className="align-top transition-colors hover:bg-muted/40 [&>td]:px-3 [&>td]:py-2.5"
                  >
                    <td>
                      <span className="font-medium">{row.category}</span>
                    </td>
                    <td>
                      <ComponentPreviewTrigger
                        row={row}
                        onClick={() => openPreview(row.id)}
                      />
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
                ))}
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

      {activePreviewRow ? (
        <ComponentPreviewDialog
          row={activePreviewRow}
          src={getComponentPreviewSource(activePreviewRow)}
          onClose={closePreview}
        />
      ) : null}
    </section>
  )
}

function ComponentPreviewTrigger({
  onClick,
  row,
}: {
  onClick: () => void
  row: MatrixRow
}) {
  return (
    <button
      aria-label={`Open ${row.component} preview`}
      className="text-start font-semibold text-foreground underline decoration-primary/50 decoration-2 underline-offset-4 outline-none transition-colors hover:text-primary hover:decoration-primary focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      data-component-preview-trigger={row.id}
      type="button"
      onClick={onClick}
    >
      {row.component}
    </button>
  )
}

function ComponentPreviewDialog({
  onClose,
  row,
  src,
}: {
  onClose: () => void
  row: MatrixRow
  src: string
}) {
  const dialogRef = React.useRef<HTMLElement>(null)
  const closeRef = React.useRef<HTMLButtonElement>(null)

  React.useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    const focusFrame = window.requestAnimationFrame(() => closeRef.current?.focus())

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault()
        onClose()
      } else if (event.key === "Tab") {
        trapPreviewDialogFocus(event, dialogRef.current)
      }
    }

    document.addEventListener("keydown", handleKeyDown)

    return () => {
      window.cancelAnimationFrame(focusFrame)
      document.removeEventListener("keydown", handleKeyDown)
      previouslyFocused?.focus()
    }
  }, [onClose])

  const livePreview = getComponentLivePreview(row.id)

  return (
    <div
      aria-label={`${row.component} preview overlay`}
      className="fixed inset-0 z-50 grid bg-background/80 p-4 backdrop-blur-sm"
      data-component-preview-overlay="true"
      role="presentation"
      onMouseDown={onClose}
    >
      <section
        aria-labelledby="component-preview-dialog-title"
        aria-modal="true"
        className="m-auto flex max-h-[calc(100vh-2rem)] w-full max-w-[min(96vw,96rem)] flex-col overflow-hidden rounded-md border border-border bg-card shadow-[var(--elevation-06)]"
        data-component-preview-dialog={row.id}
        ref={dialogRef}
        role="dialog"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="flex min-w-0 items-start justify-between gap-4 border-b border-border p-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2
                className="min-w-0 truncate text-lg font-semibold"
                id="component-preview-dialog-title"
              >
                {row.component}
              </h2>
              <Badge badgeStyle="outline" color="neutral" type="leading-icon">
                <ImageIcon className="size-4" aria-hidden="true" />
                Preview
              </Badge>
              <PriorityBadge priority={row.priority} />
              <StatusBadge status={row.banhaten} />
            </div>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {row.decision}
            </p>
          </div>
          <button
            aria-label="Close preview"
            className="grid size-9 shrink-0 place-items-center rounded-md border border-border bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            ref={closeRef}
            type="button"
            onClick={onClose}
          >
            <XIcon className="size-4" aria-hidden="true" />
          </button>
        </header>

        <div className="min-h-0 overflow-auto bg-muted/20 p-3 sm:p-4">
          {livePreview ? (
            livePreview
          ) : (
            <img
              alt={`${row.component} component variations`}
              className="mx-auto block max-h-[calc(100vh-13rem)] w-auto max-w-full rounded-md border border-border bg-background object-contain"
              data-component-preview-image={row.id}
              src={src}
            />
          )}
        </div>
      </section>
    </div>
  )
}

function trapPreviewDialogFocus(event: KeyboardEvent, dialog: HTMLElement | null) {
  if (!dialog) return
  const focusable = [...dialog.querySelectorAll<HTMLElement>(
    'a[href],button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex]:not([tabindex="-1"])'
  )]
  if (focusable.length === 0) return

  const first = focusable[0]
  const last = focusable[focusable.length - 1]
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last?.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first?.focus()
  }
}

type ListPreviewIcon = React.ComponentType<React.SVGProps<SVGSVGElement>>

type ListPreviewRow = {
  id: string
  title: string
  description: string
  badge?: string
  badgeColor?: BadgeColor
  icon?: ListPreviewIcon
  initials?: string
  meta?: string
}

const simpleListRows: ListPreviewRow[] = [
  {
    id: "design-review",
    title: "Design review",
    description: "Token pass and RTL spacing notes",
    badge: "Today",
    badgeColor: "blue",
  },
  {
    id: "invoice-export",
    title: "Invoice export",
    description: "Queued for finance workspace",
    badge: "Ready",
    badgeColor: "green",
  },
  {
    id: "release-notes",
    title: "Release notes",
    description: "Needs one owner before publish",
    badge: "Draft",
    badgeColor: "amber",
  },
]

// Each person in the avatar list keeps one library portrait.
const avatarListPortraits: Record<string, string> = {
  layla: castPortrait("Laila Mansour"),
  mariam: castPortrait("Menna Hassan"),
  omar: castPortrait("Naguib Fawzy"),
}

const avatarListRows: ListPreviewRow[] = [
  {
    id: "mariam",
    title: "Menna Hassan",
    description: "Product designer",
    initials: "MH",
    badge: "Online",
    badgeColor: "green",
  },
  {
    id: "omar",
    title: "Naguib Fawzy",
    description: "Frontend engineer",
    initials: "NF",
    badge: "Busy",
    badgeColor: "amber",
  },
  {
    id: "layla",
    title: "Laila Mansour",
    description: "Customer success",
    initials: "LM",
    badge: "Away",
    badgeColor: "neutral",
  },
]

const iconListRows: ListPreviewRow[] = [
  {
    id: "alerts",
    title: "Critical alerts",
    description: "Route incidents to the on-call channel",
    badge: "3",
    badgeColor: "danger",
    icon: BellIcon,
  },
  {
    id: "documents",
    title: "Shared documents",
    description: "Keep approvals and briefs together",
    badge: "12",
    badgeColor: "purple",
    icon: FileTextIcon,
  },
  {
    id: "access",
    title: "Access checks",
    description: "Review permissions before invite links expire",
    badge: "Secure",
    badgeColor: "green",
    icon: ShieldCheckIcon,
  },
]

const selectableListRows: ListPreviewRow[] = [
  {
    id: "daily-digest",
    title: "Daily digest",
    description: "Send one summary at 9:00 AM",
  },
  {
    id: "team-activity",
    title: "Team activity",
    description: "Include comments, uploads, and mentions",
  },
  {
    id: "approval-tasks",
    title: "Approval tasks",
    description: "Notify owners before the due date",
  },
]

const settingsListRows: ListPreviewRow[] = [
  {
    id: "notifications",
    title: "Notifications",
    description: "Email and in-app alerts",
    badge: "On",
    badgeColor: "green",
    icon: BellIcon,
  },
  {
    id: "security",
    title: "Security review",
    description: "Two-factor and session controls",
    badge: "Review",
    badgeColor: "amber",
    icon: ShieldCheckIcon,
  },
  {
    id: "preferences",
    title: "Workspace settings",
    description: "Brand, theme, and regional defaults",
    badge: "Manage",
    badgeColor: "blue",
    icon: SettingsIcon,
  },
]

const listPreviewPanelClassName = [
  "grid w-full min-w-0 gap-[var(--bh-space-3xl-16)]",
  "rounded-[var(--bh-radius-md-6)] border border-[var(--bh-border-subtle)]",
  "bg-[var(--bh-bg-raised)] p-[var(--bh-space-3xl-16)]",
].join(" ")

const listPreviewFramedListClassName = [
  "grid min-w-0 overflow-hidden",
  "rounded-[var(--bh-radius-md-6)] border border-[var(--bh-border-subtle)]",
  "bg-[var(--bh-bg-default)]",
  "[&>li+li]:border-t [&>li+li]:border-[var(--bh-border-subtle)]",
].join(" ")

const listPreviewFramedRowClassName = [
  "flex min-w-0 items-center gap-[var(--bh-space-xl-12)]",
  "px-[var(--bh-space-xl-12)] py-[var(--bh-space-xl-12)]",
].join(" ")

const listPreviewTitleClassName = [
  "m-0 min-w-0",
  "text-[length:var(--bh-text-body-sm-semibold-font-size)]",
  "font-[var(--bh-text-body-sm-semibold-font-weight)]",
  "leading-[var(--bh-text-body-sm-semibold-line-height)]",
  "tracking-[var(--bh-text-body-sm-semibold-letter-spacing)]",
  "text-[var(--bh-content-default)]",
].join(" ")

const listPreviewDescriptionClassName = [
  "m-0 min-w-0",
  "text-[length:var(--bh-text-body-xs-regular-font-size)]",
  "font-[var(--bh-text-body-xs-regular-font-weight)]",
  "leading-[var(--bh-text-body-xs-regular-line-height)]",
  "tracking-[var(--bh-text-body-xs-regular-letter-spacing)]",
  "text-[var(--bh-content-subtle)]",
].join(" ")

function getComponentLivePreview(rowId: string) {
  if (rowId === "field-form-label") return <FieldFormLabelPreview />
  if (rowId === "list") return <ListPatternPreview />

  return null
}

function ListPatternPreview() {
  const [selectedRows, setSelectedRows] = React.useState<Set<string>>(
    () => new Set(["daily-digest", "approval-tasks"])
  )

  function handleSelectableChange(rowId: string, checked: boolean) {
    setSelectedRows((current) => {
      const next = new Set(current)

      if (checked) {
        next.add(rowId)
      } else {
        next.delete(rowId)
      }

      return next
    })
  }

  return (
    <div
      className="mx-auto grid w-full max-w-[74rem] min-w-0 gap-[var(--bh-space-4xl-20)] overflow-hidden rounded-[var(--bh-radius-lg-8)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)] p-[var(--bh-space-4xl-20)] text-[var(--bh-content-default)] shadow-[var(--elevation-component-default)] [--bh-list-preview-panel-width:21.25rem]"
      data-list-pattern-preview="true"
    >
      <div className="grid min-w-0 gap-[var(--bh-space-xs-4)]">
        <div className="grid min-w-0 gap-[var(--bh-space-xxs-2)]">
          <div className="flex flex-wrap items-center gap-[var(--bh-space-sm-6)]">
            <Badge badgeStyle="light" color="blue">
              Data Display
            </Badge>
            <Badge badgeStyle="outline" color="green">
              Composable
            </Badge>
          </div>
          <h3 className="m-0 text-[length:var(--bh-text-heading-sm-semibold-font-size)] font-[var(--bh-text-heading-sm-semibold-font-weight)] leading-[var(--bh-text-heading-sm-semibold-line-height)] tracking-[var(--bh-text-heading-sm-semibold-letter-spacing)] text-[var(--bh-content-default)]">
            List pattern set
          </h3>
          <p className="m-0 max-w-[48rem] text-[length:var(--bh-text-body-sm-regular-font-size)] font-[var(--bh-text-body-sm-regular-font-weight)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)] text-[var(--bh-content-subtle)]">
            Rows use semantic list markup, Banhaten components, and tokenized
            states for simple, avatar, icon, selectable, settings, and empty
            list surfaces.
          </p>
        </div>
      </div>

      <div className="grid min-w-0 justify-center gap-[var(--bh-space-4xl-20)] [grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--bh-list-preview-panel-width)),var(--bh-list-preview-panel-width)))]">
        <ListPreviewSection
          title="Simple list"
          description="Framed rows with separators and a trailing state."
        >
          <ul className={listPreviewFramedListClassName} role="list">
            {simpleListRows.map((row) => (
              <li className={listPreviewFramedRowClassName} key={row.id}>
                <ListPreviewCopy row={row} />
                <Badge
                  badgeStyle="light"
                  color={row.badgeColor || "neutral"}
                >
                  {row.badge}
                </Badge>
              </li>
            ))}
          </ul>
        </ListPreviewSection>

        <ListPreviewSection
          title="Avatar list"
          description="Roster rows with avatar fallback, badge, and row menu."
        >
          <ul className={listPreviewFramedListClassName} role="list">
            {avatarListRows.map((row) => (
              <li className={listPreviewFramedRowClassName} key={row.id}>
                <Avatar size="sm">
                  <AvatarImage alt="" src={avatarListPortraits[row.id]} />
                  <AvatarFallback size="sm">{row.initials}</AvatarFallback>
                  <AvatarBadge
                    className={
                      row.badgeColor === "green"
                        ? "bg-[var(--bh-bg-accent-green-default)]"
                        : row.badgeColor === "amber"
                          ? "bg-[var(--bh-bg-accent-amber-default)]"
                          : "bg-[var(--bh-bg-neutral-default)]"
                    }
                  />
                </Avatar>
                <ListPreviewCopy row={row} />
                <Badge
                  badgeStyle="light"
                  color={row.badgeColor || "neutral"}
                  type="dot"
                >
                  {row.badge}
                </Badge>
                <Button
                  aria-label={`Open ${row.title} row actions`}
                  size="icon-sm"
                  type="button"
                  variant="ghost"
                >
                  <MoreHorizontalIcon aria-hidden="true" />
                </Button>
              </li>
            ))}
          </ul>
        </ListPreviewSection>

        <ListPreviewSection
          title="Icon list"
          description="Utility rows with icon frames and numeric badges."
        >
          <ul className={listPreviewFramedListClassName} role="list">
            {iconListRows.map((row) => (
              <li className={listPreviewFramedRowClassName} key={row.id}>
                <ListPreviewIconFrame
                  className="self-start"
                  icon={row.icon}
                />
                <ListPreviewCopy row={row} />
                <Badge
                  badgeStyle="outline"
                  color={row.badgeColor || "neutral"}
                >
                  {row.badge}
                </Badge>
              </li>
            ))}
          </ul>
        </ListPreviewSection>

        <ListPreviewSection
          title="Selectable rows"
          description="CheckboxCard rows for batch or preference selection."
        >
          <div className="grid min-w-0 gap-[var(--bh-space-sm-6)]">
            {selectableListRows.map((row) => (
              <CheckboxCard
                checked={selectedRows.has(row.id)}
                className="[--bh-checkbox-card-width:100%] [--elevation-checkbox-card:inset_0px_0px_0px_var(--bh-checkbox-card-border-width-current,var(--bh-border-width-default))_var(--bh-checkbox-card-border,var(--bh-border-subtle)),var(--elevation-component-default)]"
                controlPosition="start"
                description={row.description}
                key={row.id}
                label={row.title}
                onCheckedChange={(checked) =>
                  handleSelectableChange(row.id, checked)
                }
              />
            ))}
          </div>
        </ListPreviewSection>

        <ListPreviewSection
          title="Settings rows"
          description="Administrative rows with status and compact actions."
        >
          <ul className={listPreviewFramedListClassName} role="list">
            {settingsListRows.map((row) => (
              <li className={listPreviewFramedRowClassName} key={row.id}>
                <ListPreviewIconFrame icon={row.icon} />
                <ListPreviewCopy row={row} />
                {row.id === "preferences" ? (
                  <Button size="sm" type="button" variant="outline">
                    {row.badge}
                  </Button>
                ) : (
                  <Badge
                    badgeStyle="light"
                    color={row.badgeColor || "neutral"}
                  >
                    {row.badge}
                  </Badge>
                )}
              </li>
            ))}
          </ul>
        </ListPreviewSection>

        <section
          aria-label="Empty list state"
          className="grid min-w-0 place-items-center gap-[var(--bh-space-xl-12)] rounded-[var(--bh-radius-md-6)] border border-dashed border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)] p-[var(--bh-space-5xl-24)] text-center"
        >
          <span className="grid size-[var(--bh-space-9xl-64)] place-items-center rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-neutral-subtle)] text-[var(--bh-content-muted)]">
            <InboxIcon
              aria-hidden="true"
              className="size-[var(--bh-space-6xl-32)]"
            />
          </span>
          <div className="grid min-w-0 gap-[var(--bh-space-xs-4)]">
            <h4 className="m-0 min-w-0 text-[length:var(--bh-text-heading-xs-semibold-font-size)] font-[var(--bh-text-heading-xs-semibold-font-weight)] leading-[var(--bh-text-heading-xs-semibold-line-height)] tracking-[var(--bh-text-heading-xs-semibold-letter-spacing)] text-[var(--bh-content-default)]">
              No rows yet
            </h4>
            <p className={listPreviewDescriptionClassName}>
              Add a row or clear filters to bring the list back.
            </p>
          </div>
          <Button size="sm" type="button">
            Add row
          </Button>
        </section>
      </div>
    </div>
  )
}

function ListPreviewSection({
  children,
  description,
  title,
}: {
  children: React.ReactNode
  description: string
  title: string
}) {
  return (
    <section className={listPreviewPanelClassName}>
      <div className="grid min-w-0 gap-[var(--bh-space-none)]">
        <h4 className="m-0 text-[length:var(--bh-text-heading-xs-semibold-font-size)] font-[var(--bh-text-heading-xs-semibold-font-weight)] leading-[var(--bh-text-heading-xs-semibold-line-height)] tracking-[var(--bh-text-heading-xs-semibold-letter-spacing)] text-[var(--bh-content-default)]">
          {title}
        </h4>
        <p className={listPreviewDescriptionClassName}>{description}</p>
      </div>
      {children}
    </section>
  )
}

function ListPreviewCopy({ row }: { row: ListPreviewRow }) {
  return (
    <span className="grid min-w-0 flex-1 gap-[var(--bh-space-none)]">
      <span className={listPreviewTitleClassName}>{row.title}</span>
      <span className={listPreviewDescriptionClassName}>
        {row.description}
      </span>
    </span>
  )
}

function ListPreviewIconFrame({
  className,
  icon: Icon,
}: {
  className?: string
  icon?: ListPreviewIcon
}) {
  return (
    <span
      className={[
        "grid size-[var(--bh-space-7xl-40)] shrink-0 place-items-center rounded-[var(--bh-radius-md-6)] bg-[var(--bh-bg-accent-blue-subtle)] text-[var(--bh-content-accent-blue-default)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {Icon ? (
        <Icon
          aria-hidden="true"
          className="m-[var(--bh-icon-slot-inset-default)] size-[var(--bh-icon-size-default)]"
        />
      ) : null}
    </span>
  )
}

function FieldFormLabelPreview() {
  const [roleOpen, setRoleOpen] = React.useState(false)

  return (
    <div
      className="mx-auto grid w-full max-w-[74rem] min-w-0 gap-[var(--bh-space-4xl-20)] overflow-hidden rounded-[var(--bh-radius-lg-8)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)] p-[var(--bh-space-4xl-20)] text-[var(--bh-content-default)] shadow-[var(--elevation-component-default)]"
      data-field-form-label-preview="true"
    >
      <div className="flex flex-wrap items-start justify-between gap-[var(--bh-space-3xl-16)]">
        <div className="grid min-w-0 gap-[var(--bh-space-xs-4)]">
          <div className="flex flex-wrap items-center gap-[var(--bh-space-sm-6)]">
            <Badge badgeStyle="light" color="blue">
              Account setup
            </Badge>
            <Badge badgeStyle="outline" color="green">
              Composable
            </Badge>
          </div>
          <h3 className="m-0 text-[length:var(--bh-text-heading-sm-font-size)] font-[var(--bh-text-heading-sm-font-weight)] leading-[var(--bh-text-heading-sm-line-height)] tracking-[var(--bh-text-heading-sm-letter-spacing)] text-[var(--bh-content-default)]">
            Create profile
          </h3>
          <p className="m-0 max-w-[48rem] text-[length:var(--bh-text-body-sm-regular-font-size)] font-[var(--bh-text-body-sm-regular-font-weight)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)] text-[var(--bh-content-subtle)]">
            Add login details, workspace access, and visibility preferences.
          </p>
        </div>
        <Badge badgeStyle="light" color="amber">
          Required fields
        </Badge>
      </div>

      <form
        className="grid min-w-0 gap-[var(--bh-space-4xl-20)] lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)]"
        onSubmit={(event) => event.preventDefault()}
      >
        <div className="grid min-w-0 gap-[var(--bh-space-3xl-16)]">
          <div className="grid min-w-0 gap-[var(--bh-space-3xl-16)] md:grid-cols-2">
            <Input
              className="[--bh-input-width:100%]"
              hasInformationIcon={false}
              id="profile-username"
              isRequired
              label="Username"
              message="This appears on invites and activity."
              placeholder="Add your username"
              required
            />
            <Input
              className="[--bh-input-width:100%]"
              errorMessage="Use at least 8 characters."
              hasInformationIcon={false}
              id="profile-password"
              isRequired
              label="Password"
              placeholder="Add password"
              required
              state="error"
              type="password"
            />
          </div>

          <Select
            className="[--bh-select-width:100%]"
            hasInformationIcon
            helperText="Editors can manage content but cannot change billing."
            label="Workspace role"
            onOpenChange={setRoleOpen}
            onTriggerClick={() => setRoleOpen(!roleOpen)}
            open={roleOpen}
            state="filled"
            triggerId="profile-role"
            value="Editor"
          >
            <SelectMenuItem label="Owner" addonText="Full access" />
            <SelectMenuItem label="Editor" addonText="Content access" selected />
            <SelectMenuItem label="Viewer" addonText="Read only" />
          </Select>

          <Textarea
            className="[--bh-textarea-width:100%]"
            hasInformationIcon={false}
            id="profile-note"
            isOptional
            label="Profile note"
            message="Visible to teammates who can manage this workspace."
            optionalText="(Optional)"
            placeholder="Add a short note"
            rows={3}
          />

          <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
            <Button type="button">Create profile</Button>
            <Button type="button" variant="outline">
              Save draft
            </Button>
          </div>
        </div>

        <div className="grid min-w-0 content-start gap-[var(--bh-space-3xl-16)] rounded-[var(--bh-radius-md-6)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)] p-[var(--bh-space-3xl-16)]">
          <RadioGroup
            defaultValue="team"
            description="Choose who can discover this profile."
            label="Account visibility"
            name="profile-visibility"
            orientation="vertical"
          >
            <RadioGroupItem
              description="Everyone in the workspace can find it."
              label="Team"
              value="team"
            />
            <RadioGroupItem
              description="Only admins and assigned groups can find it."
              label="Restricted"
              value="restricted"
            />
          </RadioGroup>

          <CheckboxCard
            checked
            controlPosition="start"
            description="Keep this sign-in trusted for the current browser."
            label="Remember this device"
          />
        </div>
      </form>
    </div>
  )
}

function getComponentPreviewSource(row: MatrixRow) {
  return `/component-previews/${row.id}-variations.png`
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
      ? CheckCircle2Icon
      : tone === "warning"
        ? TriangleAlertIcon
        : tone === "info"
          ? CircleDashedIcon
          : TablePropertiesIcon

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
      size="md"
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
  if (status === "Missing") return TriangleAlertIcon
  if (status === "Later") return CircleDashedIcon

  return CheckCircle2Icon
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
