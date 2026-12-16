import type * as React from "react"
import {
  Add as AddIcon,
  AreaChart as AreaChartIcon,
  BarChart as BarChartIcon,
  CalendarMonth as CalendarMonthIcon,
  Dashboard as DashboardIcon,
  Experiment as ExperimentIcon,
  Category as CategoryIcon,
  Checklist as ChecklistIcon,
  Code as CodeIcon,
  Database as DatabaseIcon,
  DataUsage as DataUsageIcon,
  DonutLarge as DonutLargeIcon,
  Download as DownloadIcon,
  FormatQuote as FormatQuoteIcon,
  Forum as ForumIcon,
  GridView as GridViewIcon,
  History as HistoryIcon,
  Hub as HubIcon,
  Image as ImageIcon,
  Info as InfoIcon,
  Key as KeyIcon,
  KeyboardCommandKey as KeyboardCommandKeyIcon,
  Layers as LayersIcon,
  LightMode as LightModeIcon,
  ListAltCheck as ListAltCheckIcon,
  Menu as MenuIcon,
  Monitoring as MonitoringIcon,
  Neurology as NeurologyIcon,
  Palette as PaletteIcon,
  PieChart as PieChartIcon,
  ProgressActivity as ProgressActivityIcon,
  Radar as RadarIcon,
  RadioButtonChecked as RadioButtonCheckedIcon,
  Remove as RemoveIcon,
  Science as ScienceIcon,
  Search as SearchIcon,
  ShowChart as ShowChartIcon,
  SmartToy as SmartToyIcon,
  Speed as SpeedIcon,
  StarsTwo as StarsTwoIcon,
  TableRows as TableRowsIcon,
  Tag as TagIcon,
  Task as TaskIcon,
  TextFieldsAlt as TextFieldsAltIcon,
  ToggleOff as ToggleOffIcon,
  Tune as TuneIcon,
  Upload as UploadIcon,
  Verified as VerifiedIcon,
  ViewQuilt as ViewQuiltIcon,
  VitalSigns as VitalSignsIcon,
  WandStars as WandStarsIcon,
  Warning as WarningIcon,
  WebAsset as WebAssetIcon,
  Widgets as WidgetsIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

export type StaticPageGroup =
  | "Foundation"
  | "Components"
  | "Charts"
  | "Patterns"
  | "AI"
  | "Templates"
  | "Demos"
  | "Internal"
export type StaticPageKind =
  | "chart"
  | "component"
  | "foundation"
  | "new-component"
  | "token"

export type StaticPageLayout = {
  docsToc?: boolean
  fullCanvas?: boolean
  mainPadding?: "default" | "inline-none" | "none"
  wideContent?: boolean
}

export type NewComponentPageCopy = {
  description: string
  eyebrow: string
  sectionPadding?: "inset"
  title: string
}

export type StaticPageDefinition = {
  aliases?: readonly string[]
  group?: StaticPageGroup
  href: string
  icon: React.ElementType
  id: string
  installable?: boolean
  kind: StaticPageKind
  label: string
  layout?: StaticPageLayout
  newComponent?: NewComponentPageCopy
}

/**
 * Sidebar groups, in order.
 * - `sortByLabel` lists the group's pages A–Z instead of in definition order.
 * - `internal` marks maintainer tools: hidden from the sidebar and Overview
 *   unless the reader turns internal pages on (see internal-pages.ts).
 */
export const staticPageGroupDefinitions = [
  { icon: LayersIcon, id: "Foundation", title: "Foundation" },
  { icon: CategoryIcon, id: "Components", sortByLabel: true, title: "Components" },
  { icon: MonitoringIcon, id: "Charts", title: "Charts" },
  { icon: WidgetsIcon, id: "Patterns", title: "Patterns" },
  { icon: StarsTwoIcon, id: "AI", title: "AI" },
  { icon: ViewQuiltIcon, id: "Templates", title: "Templates" },
  { icon: WebAssetIcon, id: "Demos", title: "Demos" },
  { icon: ScienceIcon, id: "Internal", internal: true, title: "Internal" },
] as const satisfies readonly {
  icon: React.ElementType
  id: StaticPageGroup
  internal?: boolean
  sortByLabel?: boolean
  title: string
}[]

export const staticPageDefinitions = [
  {
    aliases: ["home"],
    group: "Foundation",
    href: "#overview",
    icon: SpeedIcon,
  {
    aliases: ["install", "getting-started"],
    group: "Foundation",
    href: "#installation",
    icon: DownloadIcon,
    id: "installation",
    kind: "foundation",
    label: "Installation",
  },
    id: "overview",
    kind: "foundation",
    label: "Overview",
  },
  {
    aliases: ["changes", "release-notes", "releases"],
    group: "Foundation",
    href: "#changelog",
    icon: HistoryIcon,
    id: "changelog",
    kind: "foundation",
    label: "Changelog",
  },
  {
    aliases: [
      "examples-overview",
      "screens",
      "showcase",
      "examples-dashboards",
      "examples-tables",
      "examples-reports",
      "examples-details",
      "examples-records",
      "examples-settings",
      "examples-forms",
      "examples-onboarding",
      "examples-sign-in",
      "examples-ai",
      "examples-agents",
      "examples-mobile",
      "examples-elements",
      "examples-cards",
      "examples-widgets",
    ],
    group: "Foundation",
    href: "#examples",
    icon: DashboardIcon,
    id: "examples",
    kind: "foundation",
    label: "Examples",
    layout: { docsToc: false, wideContent: true },
  },

  {
    aliases: ["templates", "blocks", "compositions", "page-templates"],
    group: "Templates",
    href: "#templates-pages",
    icon: ViewQuiltIcon,
    id: "templates-pages",
    kind: "foundation",
    label: "Pages",
    layout: { docsToc: false, wideContent: true },
  },
  {
    aliases: ["flows"],
    group: "Templates",
    href: "#templates-flows",
    icon: LayersIcon,
    id: "templates-flows",
    kind: "foundation",
    label: "Flows",
    layout: { docsToc: false, wideContent: true },
  },
  {
    aliases: ["widgets"],
    group: "Templates",
    href: "#templates-widgets",
    icon: GridViewIcon,
    id: "templates-widgets",
    kind: "foundation",
    label: "Widgets",
    layout: { docsToc: false, wideContent: true },
  },
  {
    aliases: ["demo", "component-demos", "examples-in-context"],
    group: "Demos",
    href: "#demos",
    icon: WebAssetIcon,
    id: "demos",
    kind: "foundation",
    label: "Component demos",
    layout: { wideContent: true },
  },
  {
    // Everything under review in one place; full-screen experiments live in main.tsx.
    aliases: ["exploration", "experiments", "review", "showcases"],
    group: "Internal",
    href: "#explorations",
    icon: ExperimentIcon,
    id: "explorations",
    kind: "foundation",
    label: "Explorations",
    layout: { docsToc: false, wideContent: true },
  },
  {
    aliases: ["ailab", "ai-test", "ai-playground"],
    group: "Internal",
    href: "#ai-lab",
    icon: StarsTwoIcon,
    id: "ai-lab",
    kind: "foundation",
    label: "AI Lab",
  },
  {
    aliases: ["componentmatrix", "comparison", "coverage", "roadmap", "matrix"],
    group: "Internal",
    href: "#component-matrix",
    icon: DatabaseIcon,
    id: "component-matrix",
    kind: "foundation",
    label: "Component Matrix",
    layout: { fullCanvas: true },
  },
  {
    aliases: ["color", "color-mode"],
    group: "Foundation",
    href: "#colors",
    icon: RadioButtonCheckedIcon,
    id: "colors",
    kind: "token",
    label: "Colors",
  },
  {
    aliases: ["space", "numbers"],
    group: "Foundation",
    href: "#spacing",
    icon: GridViewIcon,
    id: "spacing",
    kind: "token",
    label: "Spacing",
  },
  {
    aliases: ["grid", "breakpoints", "widths", "width"],
    group: "Foundation",
    href: "#layout",
    icon: GridViewIcon,
    id: "layout",
    kind: "foundation",
    label: "Layout",
  },
  {
    group: "Foundation",
    href: "#opacity",
    icon: LightModeIcon,
    id: "opacity",
    kind: "token",
    label: "Opacity",
  },
  {
    aliases: ["radii"],
    group: "Foundation",
    href: "#radius",
    icon: RadioButtonCheckedIcon,
    id: "radius",
    kind: "token",
    label: "Radius",
  },
  {
    aliases: ["shadow", "shadows", "effects"],
    group: "Foundation",
    href: "#elevation",
    icon: LayersIcon,
    id: "elevation",
    kind: "token",
    label: "Elevation",
  },
  {
    aliases: ["theme"],
    group: "Foundation",
    href: "#themes",
    icon: WidgetsIcon,
    id: "themes",
    kind: "token",
    label: "Themes",
  },
  {
    // The old test lab lives on as Test Lab's "Old" view; its links land here.
    aliases: [
      "testlab",
      "test-lab",
      "testlabv2",
      "lab-v2",
      "theme-test",
      "themetest",
      "examples",
      "test-lab-old",
    ],
    group: "Internal",
    href: "#test-lab-v2",
    icon: ScienceIcon,
    id: "test-lab-v2",
    kind: "foundation",
    label: "Test Lab",
    layout: { fullCanvas: true, mainPadding: "none" },
  },
  {
    aliases: ["themelab"],
    group: "Internal",
    href: "#theme-lab",
    icon: PaletteIcon,
    id: "theme-lab",
    kind: "foundation",
    label: "Theme Lab",
  },
  {
    aliases: ["type"],
    group: "Foundation",
    href: "#typography",
    icon: LayersIcon,
    id: "typography",
    kind: "foundation",
    label: "Typography",
  },
  {
    aliases: ["asset", "media", "images", "imagery"],
    group: "Foundation",
    href: "#assets",
    icon: ImageIcon,
    id: "assets",
    kind: "foundation",
    label: "Assets",
  },
  {
    aliases: ["icon", "icon-system"],
    group: "Foundation",
    href: "#icons",
    icon: CodeIcon,
    id: "icons",
    kind: "foundation",
    label: "Icons",
  },
  {
    group: "Components",
    href: "#accordion",
    icon: LayersIcon,
    id: "accordion",
    kind: "component",
    label: "Accordion",
  },
  {
    aliases: ["activity", "feed"],
    group: "Patterns",
    href: "#activity-feed",
    icon: VitalSignsIcon,
    id: "activity-feed",
    kind: "new-component",
    label: "Activity Feed",
    newComponent: {
      description:
        "Activity timeline rows with avatars, status dots, captions, actions, slot content, and RTL support.",
      eyebrow: "Feed",
      title: "Activity Feed",
    },
  },
  {
    aliases: ["heatmap", "calendar-heatmap", "contribution-graph"],
    group: "Patterns",
    href: "#activity-heatmap",
    icon: GridViewIcon,
    id: "activity-heatmap",
    kind: "new-component",
    label: "Activity Heatmap",
    newComponent: {
      description:
        "Seven-day activity columns with five token-only intensity levels, responsive overflow, and RTL support.",
      eyebrow: "Data visualization",
      title: "Activity Heatmap",
    },
  },
  {
    aliases: ["ai-agent-input","prompt-input","chat-input","composer"],
    group: "AI",
    href: "#agent-input",
    icon: SmartToyIcon,
    id: "agent-input",
    kind: "component",
    label: "Agent Input",
  },
  {
    aliases: ["alerts"],
    group: "Components",
    href: "#alert",
    icon: WarningIcon,
    id: "alert",
    kind: "component",
    label: "Alert",
  },
  {
    aliases: ["alertdialog", "confirm-dialog", "confirmation-dialog"],
    group: "Components",
    href: "#alert-dialog",
    icon: WarningIcon,
    id: "alert-dialog",
    kind: "component",
    label: "Alert Dialog",
  },
  {
    aliases: ["combobox", "combo-box", "typeahead", "search-select"],
    group: "Components",
    href: "#autocomplete",
    icon: SearchIcon,
    id: "autocomplete",
    kind: "component",
    label: "Autocomplete",
  },
  {
    aliases: ["approval","human-in-the-loop","hitl"],
    group: "AI",
    href: "#approval-card",
    icon: ListAltCheckIcon,
    id: "approval-card",
    kind: "component",
    label: "Approval Card",
  },
  {
    aliases: ["aspect", "ratio", "media-ratio"],
    group: "Components",
    href: "#aspect-ratio",
    icon: ImageIcon,
    id: "aspect-ratio",
    kind: "component",
    label: "Aspect Ratio",
  },
  {
    aliases: ["attributes", "descriptions", "definition-list", "definitionlist"],
    group: "Components",
    href: "#attribute",
    icon: TableRowsIcon,
    id: "attribute",
    kind: "component",
    label: "Attribute",
  },
  {
    group: "Components",
    href: "#avatar",
    icon: RadioButtonCheckedIcon,
    id: "avatar",
    kind: "component",
    label: "Avatar",
  },
  {
    group: "Components",
    href: "#badge",
    icon: VerifiedIcon,
    id: "badge",
    kind: "component",
    label: "Badge",
  },
  {
    aliases: ["company-icon", "company-placeholder", "vendor-logo"],
    group: "Components",
    href: "#company-logo",
    icon: HubIcon,
    id: "company-logo",
    kind: "component",
    label: "Company Logo",
  },
  {
    aliases: ["icon-tile", "feature-icon"],
    group: "Components",
    href: "#featured-icon",
    icon: StarsTwoIcon,
    id: "featured-icon",
    kind: "component",
    label: "Featured Icon",
  },
  {
    aliases: ["card-brand", "payment-method", "card-network"],
    group: "Components",
    href: "#payment-icon",
    icon: TagIcon,
    id: "payment-icon",
    kind: "component",
    label: "Payment Icon",
  },
  {
    aliases: ["dot", "presence-dot", "status-indicator"],
    group: "Components",
    href: "#status-dot",
    icon: RadioButtonCheckedIcon,
    id: "status-dot",
    kind: "component",
    label: "Status Dot",
  },
  {
    aliases: ["spark-line", "trend-line", "mini-chart"],
    group: "Components",
    href: "#sparkline",
    icon: ShowChartIcon,
    id: "sparkline",
    kind: "component",
    label: "Sparkline",
  },
  {
    group: "Patterns",
    href: "#banner",
    icon: VerifiedIcon,
    id: "banner",
    kind: "new-component",
    label: "Banner",
    newComponent: {
      description:
        "Slim, action, inline-action, input, floating, full-width, brand, grey, brand-light, and RTL banner states.",
      eyebrow: "Feedback",
      title: "Banner",
    },
  },
  {
    aliases: ["breadcrumb"],
    group: "Patterns",
    href: "#breadcrumbs",
    icon: LayersIcon,
    id: "breadcrumbs",
    kind: "new-component",
    label: "Breadcrumbs",
    newComponent: {
      description:
        "Default, raised, icon-only, overflow, separator, and RTL breadcrumb variants.",
      eyebrow: "Navigation",
      title: "Breadcrumbs",
    },
  },
  {
    aliases: ["catalog", "catalogcomponents", "component-catalog"],
    group: "Patterns",
    href: "#catalog-components",
    icon: WidgetsIcon,
    id: "catalog-components",
    kind: "new-component",
    label: "Catalog Components",
    newComponent: {
      description:
        "A composed catalog surface that proves Breadcrumbs, dividers, Tags, File Upload, and Table together in LTR and RTL.",
      eyebrow: "Composition",
      title: "Catalog Components",
    },
  },
  {
    aliases: ["sizes", "states", "rtl"],
    group: "Components",
    href: "#button",
    icon: RadioButtonCheckedIcon,
    id: "button",
    kind: "component",
    label: "Button",
  },
  {
    aliases: ["group", "buttongroup"],
    group: "Components",
    href: "#button-group",
    icon: TuneIcon,
    id: "button-group",
    kind: "component",
    label: "Button Group",
  },
  {
    aliases: ["segment", "segmented", "view-switch", "density-switch"],
    group: "Components",
    href: "#segmented-control",
    icon: TuneIcon,
    id: "segmented-control",
    kind: "component",
    label: "Segmented Control",
  },
  {
    aliases: ["cards", "surface", "card-surface"],
    group: "Components",
    href: "#card",
    icon: LayersIcon,
    id: "card",
    kind: "component",
    label: "Card",
  },
  {
    aliases: ["chat", "message", "messages", "conversation"],
    group: "Components",
    href: "#chat-bubble",
    icon: ForumIcon,
    id: "chat-bubble",
    kind: "component",
    label: "Chat Bubble",
  },
  {
    aliases: ["charts", "graph", "graphs", "recharts", "echarts"],
    group: "Charts",
    href: "#chart",
    icon: VitalSignsIcon,
    id: "chart",
    kind: "component",
    label: "Overview",
  },
  {
    group: "Charts",
    href: "#area-chart",
    icon: AreaChartIcon,
    id: "area-chart",
    kind: "chart",
    label: "Area Chart",
  },
  {
    group: "Charts",
    href: "#line-chart",
    icon: ShowChartIcon,
    id: "line-chart",
    kind: "chart",
    label: "Line Chart",
  },
  {
    group: "Charts",
    href: "#bar-chart",
    icon: BarChartIcon,
    id: "bar-chart",
    kind: "chart",
    label: "Bar Chart",
  },
  {
    group: "Charts",
    href: "#composed-chart",
    icon: MonitoringIcon,
    id: "composed-chart",
    kind: "chart",
    label: "Composed Chart",
  },
  {
    aliases: ["radar"],
    group: "Charts",
    href: "#radar-chart",
    icon: RadarIcon,
    id: "radar-chart",
    kind: "chart",
    label: "Radar Chart",
  },
  {
    group: "Charts",
    href: "#pie-chart",
    icon: PieChartIcon,
    id: "pie-chart",
    kind: "chart",
    label: "Pie Chart",
  },
  {
    group: "Charts",
    href: "#radial-chart",
    icon: SpeedIcon,
    id: "radial-chart",
    kind: "chart",
    label: "Radial Chart",
  },
  {
    aliases: ["sankey"],
    group: "Charts",
    href: "#sankey-chart",
    icon: HubIcon,
    id: "sankey-chart",
    kind: "chart",
    label: "Sankey Chart",
  },
  {
    group: "Charts",
    href: "#chart-blocks",
    icon: WidgetsIcon,
    id: "chart-blocks",
    kind: "chart",
    label: "Blocks",
  },
  {
    group: "Charts",
    href: "#chart-components",
    icon: TuneIcon,
    id: "chart-components",
    kind: "chart",
    label: "Chart Components",
  },
  {
    aliases: ["slider-gallery", "gallery", "embla"],
    group: "Components",
    href: "#carousel",
    icon: LayersIcon,
    id: "carousel",
    kind: "component",
    label: "Carousel",
  },
  {
    aliases: ["checkbox-card", "checkboxcard"],
    group: "Components",
    href: "#checkbox",
    icon: TaskIcon,
    id: "checkbox",
    kind: "component",
    label: "Checkbox",
  },
  {
    aliases: ["cmdk", "command-menu", "command-palette", "palette", "commandbar", "command-bar"],
    group: "Components",
    href: "#command",
    icon: KeyboardCommandKeyIcon,
    id: "command",
    kind: "component",
    label: "Command",
  },
  {
    aliases: ["right-click", "rightclick", "contextmenu"],
    group: "Components",
    href: "#context-menu",
    icon: MenuIcon,
    id: "context-menu",
    kind: "component",
    label: "Context Menu",
  },
  {
    aliases: ["collapse", "disclosure"],
    // Deprecated in 0.14.0 (use a one-item Accordion), removal planned for 0.15.0.
    group: "Internal",
    href: "#collapsible",
    icon: LayersIcon,
    id: "collapsible",
    kind: "component",
    label: "Collapsible",
  },
  {
    aliases: ["empty", "empty-result", "emptyresult", "result", "no-results"],
    group: "Patterns",
    href: "#empty-state",
    icon: SearchIcon,
    id: "empty-state",
    kind: "new-component",
    label: "Empty State",
    newComponent: {
      description:
        "No-results and first-run states with a neutral icon halo, tokenized title and subtitle, Button actions, and RTL support.",
      eyebrow: "Feedback",
      title: "Empty State",
    },
  },
  {
    aliases: ["calendar", "datepicker", "date", "date-range-picker", "daterangepicker"],
    group: "Components",
    href: "#date-picker",
    icon: CalendarMonthIcon,
    id: "date-picker",
    kind: "component",
    label: "Date Picker",
  },
  {
    group: "Components",
    href: "#divider",
    icon: RemoveIcon,
    id: "divider",
    kind: "component",
    label: "Divider",
  },
  {
    aliases: ["fileupload", "upload"],
    group: "Patterns",
    href: "#file-upload",
    icon: UploadIcon,
    id: "file-upload",
    kind: "new-component",
    label: "File Upload",
    newComponent: {
      description:
        "Drag-and-drop upload zones, queued-file rows, upload states, disabled behavior, and RTL direction.",
      eyebrow: "Input",
      title: "File Upload",
    },
  },
  {
    aliases: ["citations","citation","sources"],
    group: "AI",
    href: "#inline-citations",
    icon: FormatQuoteIcon,
    id: "inline-citations",
    kind: "component",
    label: "Inline Citations",
  },
  {
    aliases: ["inputs"],
    group: "Components",
    href: "#input",
    icon: TaskIcon,
    id: "input",
    kind: "component",
    label: "Input",
  },
  {
    aliases: ["list-item", "listitem", "row"],
    group: "Components",
    href: "#item",
    icon: LayersIcon,
    id: "item",
    kind: "component",
    label: "Item",
  },
  {
    aliases: ["inputgroup", "input-addon", "input-addons"],
    group: "Components",
    href: "#input-group",
    icon: TaskIcon,
    id: "input-group",
    kind: "component",
    label: "Input Group",
  },
  {
    aliases: ["form-field", "formfield", "field-row", "fieldrow"],
    group: "Components",
    href: "#field",
    icon: TaskIcon,
    id: "field",
    kind: "component",
    label: "Field",
  },
  {
    aliases: [
      "otp",
      "inputotp",
      "one-time-code",
      "verification-code",
      "passcode",
    ],
    group: "Components",
    href: "#input-otp",
    icon: KeyIcon,
    id: "input-otp",
    kind: "component",
    label: "Input OTP",
  },
  {
    aliases: ["labels", "form-label", "formlabel"],
    group: "Components",
    href: "#label",
    icon: TaskIcon,
    id: "label",
    kind: "component",
    label: "Label",
  },
  {
    aliases: ["keyboard", "shortcut", "shortcuts"],
    group: "Components",
    href: "#kbd",
    icon: KeyboardCommandKeyIcon,
    id: "kbd",
    kind: "component",
    label: "Kbd",
  },
  {
    aliases: ["dropdown"],
    group: "Components",
    href: "#menu",
    icon: DatabaseIcon,
    id: "menu",
    kind: "component",
    label: "Menu",
  },
  {
    aliases: ["application-menu", "app-menu"],
    group: "Components",
    href: "#menubar",
    icon: MenuIcon,
    id: "menubar",
    kind: "component",
    label: "Menubar",
  },
  {
    aliases: [
      "dialog",
      "dialog-modal",
      "dialogmodal",
      "confirm",
      "confirmation",
    ],
    group: "Components",
    href: "#modal",
    icon: LayersIcon,
    id: "modal",
    kind: "component",
    label: "Modal",
  },
  {
    aliases: ["nav-menu", "navigationmenu", "top-nav", "topnav"],
    group: "Components",
    href: "#navigation-menu",
    icon: LayersIcon,
    id: "navigation-menu",
    kind: "component",
    label: "Navigation Menu",
  },
  {
    aliases: [
      "floating-panel",
      "floating-content",
      "overlay-panel",
      "contextual-panel",
    ],
    group: "Components",
    href: "#popover",
    icon: LayersIcon,
    id: "popover",
    kind: "component",
    label: "Popover",
  },
  {
    aliases: ["hovercard", "preview-card", "previewcard"],
    group: "Components",
    href: "#hover-card",
    icon: LayersIcon,
    id: "hover-card",
    kind: "component",
    label: "Hover Card",
  },
  {
    aliases: ["onboarding", "onboardingstep"],
    group: "Patterns",
    href: "#onboarding-step",
    icon: TaskIcon,
    id: "onboarding-step",
    kind: "new-component",
    label: "Onboarding Step",
    newComponent: {
      description:
        "Finished, active, and inactive onboarding rows for compact setup flows in LTR and RTL.",
      eyebrow: "Progress",
      title: "Onboarding Step List Item",
    },
  },
  {
    aliases: ["native-select", "html-select", "platform-select"],
    group: "Components",
    href: "#native-select",
    icon: TuneIcon,
    id: "native-select",
    kind: "component",
    label: "Native Select",
  },
  {
    aliases: ["pageheader", "header"],
    group: "Patterns",
    href: "#page-header",
    icon: LayersIcon,
    id: "page-header",
    kind: "new-component",
    label: "Page Header",
    newComponent: {
      description:
        "Page hierarchy, title metadata, description copy, actions, breadcrumbs, and local tabs.",
      eyebrow: "Layout",
      title: "Page Header",
    },
  },
  {
    aliases: ["pager"],
    group: "Components",
    href: "#pagination",
    icon: VitalSignsIcon,
    id: "pagination",
    kind: "component",
    label: "Pagination",
  },
  {
    aliases: ["progress-meter", "progressmeter"],
    group: "Components",
    href: "#progress",
    icon: VitalSignsIcon,
    id: "progress",
    kind: "component",
    label: "Progress",
  },
  {
    aliases: ["progressslider"],
    // Deprecated in 0.14.0 (use Scrubber), removal planned for 0.15.0.
    group: "Internal",
    href: "#progress-slider",
    icon: TuneIcon,
    id: "progress-slider",
    kind: "component",
    label: "Progress Slider",
  },
  {
    aliases: ["radiocard"],
    group: "Components",
    href: "#radio-card",
    icon: RadioButtonCheckedIcon,
    id: "radio-card",
    kind: "component",
    label: "Radio Card",
  },
  {
    aliases: ["radio", "radiogroup"],
    group: "Components",
    href: "#radio-group",
    icon: RadioButtonCheckedIcon,
    id: "radio-group",
    kind: "component",
    label: "Radio Group",
  },
  {
    aliases: ["select-menu", "selectmenu"],
    group: "Components",
    href: "#select",
    icon: TuneIcon,
    id: "select",
    kind: "component",
    label: "Select",
  },
  {
    aliases: ["split-pane", "splitter", "resizable-panels"],
    group: "Components",
    href: "#resizable",
    icon: TuneIcon,
    id: "resizable",
    kind: "component",
    label: "Resizable",
  },
  {
    aliases: ["odometer", "rolling-digits", "animated-counter"],
    group: "Components",
    href: "#rolling-count",
    icon: TagIcon,
    id: "rolling-count",
    kind: "component",
    label: "Rolling Count",
  },
  {
    // Deprecated in 0.14.0 (now Slideout), removal planned for 0.15.0.
    group: "Internal",
    href: "#sheet",
    icon: LayersIcon,
    id: "sheet",
    kind: "component",
    label: "Sheet",
  },
  {
    aliases: ["text-shimmer", "shine-text", "shimmer-effect"],
    group: "AI",
    href: "#shimmer-text",
    icon: WandStarsIcon,
    id: "shimmer-text",
    kind: "component",
    label: "Shimmer Text",
  },
  {
    aliases: ["app-sidebar", "navigation-sidebar", "side-nav", "sidenav"],
    group: "Components",
    href: "#sidebar",
    icon: LayersIcon,
    id: "sidebar",
    kind: "component",
    label: "Sidebar",
  },
  {
    aliases: ["appheader", "app-bar", "top-bar", "topbar", "workspace-bar", "header-bar"],
    group: "Components",
    href: "#app-header",
    icon: LayersIcon,
    id: "app-header",
    kind: "component",
    label: "App Header",
  },
  {
    aliases: ["scroll", "scrollarea", "scroll-panel"],
    group: "Components",
    href: "#scroll-area",
    icon: LayersIcon,
    id: "scroll-area",
    kind: "component",
    label: "Scroll Area",
  },
  {
    aliases: ["placeholder", "placeholders", "shimmer", "loading-state", "loading-states"],
    group: "Components",
    href: "#skeleton",
    icon: ProgressActivityIcon,
    id: "skeleton",
    kind: "component",
    label: "Skeleton",
  },
  {
    aliases: ["slide-out", "drawer", "sheet", "side-panel", "sidepanel", "edge-panel", "edgepanel"],
    group: "Components",
    href: "#slideout",
    icon: LayersIcon,
    id: "slideout",
    kind: "component",
    label: "Slideout",
  },
  {
    aliases: ["range", "range-slider", "rangeslider"],
    group: "Components",
    href: "#slider",
    icon: TuneIcon,
    id: "slider",
    kind: "component",
    label: "Slider",
  },
  {
    aliases: ["social", "socialbutton"],
    // Deprecated in 0.14.0 (use Button with the provider's logo), removal planned for 0.15.0.
    group: "Internal",
    href: "#social-button",
    icon: WidgetsIcon,
    id: "social-button",
    kind: "component",
    label: "Social Button",
  },
  {
    aliases: ["spinners", "loading"],
    group: "Components",
    href: "#spinner",
    icon: ProgressActivityIcon,
    id: "spinner",
    kind: "component",
    label: "Spinner",
  },
  {
    aliases: ["step"],
    group: "Patterns",
    href: "#steps",
    icon: VitalSignsIcon,
    id: "steps",
    kind: "new-component",
    label: "Steps",
    newComponent: {
      description:
        "Horizontal and vertical progress indicators, standalone step items, icon markers, number markers, and RTL layouts.",
      eyebrow: "Progress",
      title: "Steps",
    },
  },
  {
    aliases: ["streaming","typewriter","token-stream"],
    group: "AI",
    href: "#streaming-text",
    icon: TextFieldsAltIcon,
    id: "streaming-text",
    kind: "component",
    label: "Streaming Text",
  },
  {
    aliases: ["tables"],
    group: "Patterns",
    href: "#table",
    icon: TableRowsIcon,
    id: "table",
    kind: "new-component",
    label: "Table",
    newComponent: {
      description:
        "Table item coverage plus the complete DataTable workflow for search, filters, sorting, selection, pagination, states, actions, and RTL mirroring.",
      eyebrow: "Data display",
      title: "Table",
    },
  },
  {
    aliases: ["tab"],
    group: "Components",
    href: "#tabs",
    icon: TuneIcon,
    id: "tabs",
    kind: "component",
    label: "Tabs",
  },
  {
    aliases: ["tags"],
    group: "Components",
    href: "#tag",
    icon: AddIcon,
    id: "tag",
    kind: "component",
    label: "Tag",
  },
  {
    aliases: ["context-ring", "token-meter", "context-usage"],
    group: "AI",
    href: "#context-meter",
    icon: DonutLargeIcon,
    id: "context-meter",
    kind: "component",
    label: "Context Meter",
  },
  {
    aliases: ["context-detail", "token-breakdown"],
    group: "AI",
    href: "#context-window",
    icon: DataUsageIcon,
    id: "context-window",
    kind: "component",
    label: "Context Window",
  },
  {
    aliases: ["model-picker", "model-menu"],
    group: "AI",
    href: "#model-selector",
    icon: NeurologyIcon,
    id: "model-selector",
    kind: "component",
    label: "Model Selector",
  },
  {
    aliases: ["toolbar-button", "compact-button"],
    group: "AI",
    href: "#tool-button",
    icon: TuneIcon,
    id: "tool-button",
    kind: "component",
    label: "Tool Button",
  },
  {
    aliases: ["plan-limits", "usage-meter", "quota"],
    group: "AI",
    href: "#usage-card",
    icon: SpeedIcon,
    id: "usage-card",
    kind: "component",
    label: "Usage Card",
  },
  {
    aliases: ["todo-list","todos","agent-tasks"],
    group: "AI",
    href: "#task-list",
    icon: ChecklistIcon,
    id: "task-list",
    kind: "component",
    label: "Task List",
  },
  {
    aliases: ["text-area", "form"],
    group: "Components",
    href: "#textarea",
    icon: TaskIcon,
    id: "textarea",
    kind: "component",
    label: "Textarea",
  },
  {
    aliases: ["toasts", "sonner", "notification", "notifications"],
    group: "Components",
    href: "#toast",
    icon: InfoIcon,
    id: "toast",
    kind: "component",
    label: "Toast",
  },
  {
    aliases: ["reasoning","thinking","chain-of-thought"],
    group: "AI",
    href: "#thinking-reasoning",
    icon: NeurologyIcon,
    id: "thinking-reasoning",
    kind: "component",
    label: "Thinking Reasoning",
  },
  {
    aliases: ["thinking-label", "thinking-status"],
    group: "AI",
    href: "#thinking-state",
    icon: StarsTwoIcon,
    id: "thinking-state",
    kind: "component",
    label: "Thinking State",
  },
  {
    group: "Patterns",
    href: "#timeline",
    icon: VitalSignsIcon,
    id: "timeline",
    kind: "new-component",
    label: "Timeline",
    newComponent: {
      description:
        "Vertical and horizontal timeline matrices with dates, captions, active states, finished states, and item variants.",
      eyebrow: "Progress",
      title: "Timeline",
    },
  },
  {
    aliases: ["toggles", "switch"],
    group: "Components",
    href: "#toggle",
    icon: ToggleOffIcon,
    id: "toggle",
    kind: "component",
    label: "Toggle",
  },
  {
    aliases: ["toolbars", "filter-toolbar", "filtertoolbar", "filters"],
    group: "Components",
    href: "#toolbar",
    icon: TuneIcon,
    id: "toolbar",
    kind: "component",
    label: "Toolbar",
  },
  {
    aliases: ["tooltips"],
    group: "Components",
    href: "#tooltip",
    icon: InfoIcon,
    id: "tooltip",
    kind: "component",
    label: "Tooltip",
  },
] as const satisfies readonly StaticPageDefinition[]

export type StaticPageDefinitionEntry = (typeof staticPageDefinitions)[number]
export type StaticPlaygroundPage = StaticPageDefinitionEntry["id"]
export type NewComponentPageDefinition = Extract<
  StaticPageDefinitionEntry,
  { kind: "new-component" }
>
export type NewComponentPageId = NewComponentPageDefinition["id"]
export type TokenPageDefinition = Extract<StaticPageDefinitionEntry, { kind: "token" }>
export type TokenPageId = TokenPageDefinition["id"]

function isNewComponentPageDefinition(
  definition: StaticPageDefinitionEntry
): definition is NewComponentPageDefinition {
  return definition.kind === "new-component"
}

function isTokenPageDefinition(
  definition: StaticPageDefinitionEntry
): definition is TokenPageDefinition {
  return definition.kind === "token"
}

export const newComponentPageDefinitions = staticPageDefinitions.filter(
  isNewComponentPageDefinition
)

export const tokenPageDefinitions = staticPageDefinitions.filter(
  isTokenPageDefinition
)

const staticPageDefinitionsById = new Map(
  staticPageDefinitions.map((definition) => [definition.id, definition])
)

const newComponentPageDefinitionsById = new Map(
  newComponentPageDefinitions.map((definition) => [definition.id, definition])
)
const newComponentPageIdSet = new Set<string>(
  newComponentPageDefinitions.map((definition) => definition.id)
)

export function getStaticPageDefinition(page: StaticPlaygroundPage) {
  return staticPageDefinitionsById.get(page) || staticPageDefinitions[0]
}

export function getNewComponentPageDefinition(page: NewComponentPageId) {
  const definition = newComponentPageDefinitionsById.get(page)

  if (!definition) {
    throw new Error(`Unknown new component page "${page}"`)
  }

  return definition
}

export function isNewComponentPageId(
  page: string
): page is NewComponentPageId {
  return newComponentPageIdSet.has(page)
}
