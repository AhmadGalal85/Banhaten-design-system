import type * as React from "react"
import {
  ActivityIcon,
  AppWindowIcon,
  BadgeCheckIcon,
  BlocksIcon,
  BotIcon,
  BrainIcon,
  CalendarDaysIcon,
  ChartAreaIcon,
  ChartColumnIcon,
  ChartLineIcon,
  ChartNoAxesCombinedIcon,
  ChartPieIcon,
  CircleDotIcon,
  Code2Icon,
  CommandIcon,
  ComponentIcon,
  DatabaseIcon,
  FileCheckIcon,
  FlaskConicalIcon,
  GaugeIcon,
  HistoryIcon,
  Grid2X2Icon,
  HashIcon,
  ImageIcon,
  InfoIcon,
  KeyRoundIcon,
  LayersIcon,
  LayoutTemplateIcon,
  ListChecksIcon,
  ListTodoIcon,
  LoaderCircleIcon,
  MenuIcon,
  MessagesSquareIcon,
  MinusIcon,
  PaletteIcon,
  PlusIcon,
  QuoteIcon,
  RadarIcon,
  SearchIcon,
  SlidersHorizontalIcon,
  SparklesIcon,
  SunIcon,
  TablePropertiesIcon,
  TextCursorInputIcon,
  ToggleLeftIcon,
  TriangleAlertIcon,
  UploadIcon,
  WandSparklesIcon,
  WaypointsIcon,
} from "lucide-react"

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
  { icon: ComponentIcon, id: "Components", sortByLabel: true, title: "Components" },
  { icon: ChartNoAxesCombinedIcon, id: "Charts", title: "Charts" },
  { icon: BlocksIcon, id: "Patterns", title: "Patterns" },
  { icon: SparklesIcon, id: "AI", title: "AI" },
  { icon: LayoutTemplateIcon, id: "Templates", title: "Templates" },
  { icon: AppWindowIcon, id: "Demos", title: "Demos" },
  { icon: FlaskConicalIcon, id: "Internal", internal: true, title: "Internal" },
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
    icon: GaugeIcon,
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
    aliases: ["templates", "blocks", "compositions", "page-templates"],
    group: "Templates",
    href: "#templates-pages",
    icon: LayoutTemplateIcon,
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
    icon: Grid2X2Icon,
    id: "templates-widgets",
    kind: "foundation",
    label: "Widgets",
    layout: { docsToc: false, wideContent: true },
  },
  {
    aliases: ["demo", "component-demos", "examples-in-context"],
    group: "Demos",
    href: "#demos",
    icon: AppWindowIcon,
    id: "demos",
    kind: "foundation",
    label: "Component demos",
    layout: { wideContent: true },
  },
  {
    aliases: ["ailab", "ai-test", "ai-playground"],
    group: "Internal",
    href: "#ai-lab",
    icon: SparklesIcon,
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
    icon: CircleDotIcon,
    id: "colors",
    kind: "token",
    label: "Colors",
  },
  {
    aliases: ["contrast", "color-accessibility", "wcag-colors"],
    group: "Foundation",
    href: "#color-contrast",
    icon: BadgeCheckIcon,
    id: "color-contrast",
    kind: "token",
    label: "Color Contrast",
    layout: { wideContent: true },
  },
  {
    aliases: ["space", "numbers"],
    group: "Foundation",
    href: "#spacing",
    icon: Grid2X2Icon,
    id: "spacing",
    kind: "token",
    label: "Spacing",
  },
  {
    group: "Foundation",
    href: "#opacity",
    icon: SunIcon,
    id: "opacity",
    kind: "token",
    label: "Opacity",
  },
  {
    aliases: ["radii"],
    group: "Foundation",
    href: "#radius",
    icon: CircleDotIcon,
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
    icon: BlocksIcon,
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
    icon: FlaskConicalIcon,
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
    icon: Code2Icon,
    id: "icons",
    installable: false,
    kind: "new-component",
    label: "Icons",
    layout: { mainPadding: "inline-none", wideContent: true },
    newComponent: {
      description:
        "Open-source icon pack review and semantic icon mapping, now living inside the Banhaten playground.",
      eyebrow: "Icon system",
      sectionPadding: "inset",
      title: "Icons",
    },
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
    icon: ActivityIcon,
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
    icon: Grid2X2Icon,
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
    icon: BotIcon,
    id: "agent-input",
    kind: "component",
    label: "Agent Input",
  },
  {
    aliases: ["alerts"],
    group: "Components",
    href: "#alert",
    icon: TriangleAlertIcon,
    id: "alert",
    kind: "component",
    label: "Alert",
  },
  {
    aliases: ["alertdialog", "confirm-dialog", "confirmation-dialog"],
    group: "Components",
    href: "#alert-dialog",
    icon: TriangleAlertIcon,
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
    icon: ListTodoIcon,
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
    icon: TablePropertiesIcon,
    id: "attribute",
    kind: "component",
    label: "Attribute",
  },
  {
    group: "Components",
    href: "#avatar",
    icon: CircleDotIcon,
    id: "avatar",
    kind: "component",
    label: "Avatar",
  },
  {
    group: "Components",
    href: "#badge",
    icon: BadgeCheckIcon,
    id: "badge",
    kind: "component",
    label: "Badge",
  },
  {
    group: "Patterns",
    href: "#banner",
    icon: BadgeCheckIcon,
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
    icon: BlocksIcon,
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
    icon: CircleDotIcon,
    id: "button",
    kind: "component",
    label: "Button",
  },
  {
    aliases: ["group", "buttongroup"],
    group: "Components",
    href: "#button-group",
    icon: SlidersHorizontalIcon,
    id: "button-group",
    kind: "component",
    label: "Button Group",
  },
  {
    aliases: ["segment", "segmented", "view-switch", "density-switch"],
    group: "Components",
    href: "#segmented-control",
    icon: SlidersHorizontalIcon,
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
    icon: MessagesSquareIcon,
    id: "chat-bubble",
    kind: "component",
    label: "Chat Bubble",
  },
  {
    aliases: ["charts", "graph", "graphs", "recharts", "echarts"],
    group: "Charts",
    href: "#chart",
    icon: ActivityIcon,
    id: "chart",
    kind: "component",
    label: "Overview",
  },
  {
    group: "Charts",
    href: "#area-chart",
    icon: ChartAreaIcon,
    id: "area-chart",
    kind: "chart",
    label: "Area Chart",
  },
  {
    group: "Charts",
    href: "#line-chart",
    icon: ChartLineIcon,
    id: "line-chart",
    kind: "chart",
    label: "Line Chart",
  },
  {
    group: "Charts",
    href: "#bar-chart",
    icon: ChartColumnIcon,
    id: "bar-chart",
    kind: "chart",
    label: "Bar Chart",
  },
  {
    group: "Charts",
    href: "#composed-chart",
    icon: ChartNoAxesCombinedIcon,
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
    icon: ChartPieIcon,
    id: "pie-chart",
    kind: "chart",
    label: "Pie Chart",
  },
  {
    group: "Charts",
    href: "#radial-chart",
    icon: GaugeIcon,
    id: "radial-chart",
    kind: "chart",
    label: "Radial Chart",
  },
  {
    aliases: ["sankey"],
    group: "Charts",
    href: "#sankey-chart",
    icon: WaypointsIcon,
    id: "sankey-chart",
    kind: "chart",
    label: "Sankey Chart",
  },
  {
    group: "Charts",
    href: "#chart-blocks",
    icon: BlocksIcon,
    id: "chart-blocks",
    kind: "chart",
    label: "Blocks",
  },
  {
    group: "Charts",
    href: "#chart-components",
    icon: SlidersHorizontalIcon,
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
    icon: FileCheckIcon,
    id: "checkbox",
    kind: "component",
    label: "Checkbox",
  },
  {
    aliases: ["cmdk", "command-menu", "command-palette", "palette", "commandbar", "command-bar"],
    group: "Components",
    href: "#command",
    icon: CommandIcon,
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
    group: "Components",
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
    icon: CalendarDaysIcon,
    id: "date-picker",
    kind: "component",
    label: "Date Picker",
  },
  {
    group: "Components",
    href: "#divider",
    icon: MinusIcon,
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
    icon: QuoteIcon,
    id: "inline-citations",
    kind: "component",
    label: "Inline Citations",
  },
  {
    aliases: ["inputs"],
    group: "Components",
    href: "#input",
    icon: FileCheckIcon,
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
    icon: FileCheckIcon,
    id: "input-group",
    kind: "component",
    label: "Input Group",
  },
  {
    aliases: ["form-field", "formfield", "field-row", "fieldrow"],
    group: "Components",
    href: "#field",
    icon: FileCheckIcon,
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
    icon: KeyRoundIcon,
    id: "input-otp",
    kind: "component",
    label: "Input OTP",
  },
  {
    aliases: ["labels", "form-label", "formlabel"],
    group: "Components",
    href: "#label",
    icon: FileCheckIcon,
    id: "label",
    kind: "component",
    label: "Label",
  },
  {
    aliases: ["keyboard", "shortcut", "shortcuts"],
    group: "Components",
    href: "#kbd",
    icon: CommandIcon,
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
    icon: FileCheckIcon,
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
    icon: SlidersHorizontalIcon,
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
    icon: ActivityIcon,
    id: "pagination",
    kind: "component",
    label: "Pagination",
  },
  {
    aliases: ["progress-meter", "progressmeter"],
    group: "Components",
    href: "#progress",
    icon: ActivityIcon,
    id: "progress",
    kind: "component",
    label: "Progress",
  },
  {
    aliases: ["progressslider"],
    group: "Components",
    href: "#progress-slider",
    icon: SlidersHorizontalIcon,
    id: "progress-slider",
    kind: "component",
    label: "Progress Slider",
  },
  {
    aliases: ["radiocard"],
    group: "Components",
    href: "#radio-card",
    icon: CircleDotIcon,
    id: "radio-card",
    kind: "component",
    label: "Radio Card",
  },
  {
    aliases: ["radio", "radiogroup"],
    group: "Components",
    href: "#radio-group",
    icon: CircleDotIcon,
    id: "radio-group",
    kind: "component",
    label: "Radio Group",
  },
  {
    aliases: ["select-menu", "selectmenu"],
    group: "Components",
    href: "#select",
    icon: SlidersHorizontalIcon,
    id: "select",
    kind: "component",
    label: "Select",
  },
  {
    aliases: ["split-pane", "splitter", "resizable-panels"],
    group: "Components",
    href: "#resizable",
    icon: SlidersHorizontalIcon,
    id: "resizable",
    kind: "component",
    label: "Resizable",
  },
  {
    aliases: ["odometer", "rolling-digits", "animated-counter"],
    group: "Components",
    href: "#rolling-count",
    icon: HashIcon,
    id: "rolling-count",
    kind: "component",
    label: "Rolling Count",
  },
  {
    aliases: ["drawer", "side-panel", "sidepanel", "edge-panel", "edgepanel"],
    group: "Components",
    href: "#sheet",
    icon: LayersIcon,
    id: "sheet",
    kind: "component",
    label: "Sheet",
  },
  {
    aliases: ["text-shimmer", "shine-text", "shimmer-effect"],
    group: "Components",
    href: "#shimmer-text",
    icon: WandSparklesIcon,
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
    icon: LoaderCircleIcon,
    id: "skeleton",
    kind: "component",
    label: "Skeleton",
  },
  {
    aliases: ["slide-out", "drawer"],
    group: "Patterns",
    href: "#slideout",
    icon: LayersIcon,
    id: "slideout",
    kind: "new-component",
    label: "Slideout",
    newComponent: {
      description:
        "Desktop and mobile presentational side panels with header actions, footer actions, slotted content, and RTL coverage. Use Sheet or Modal for overlays.",
      eyebrow: "Layout",
      title: "Slideout",
    },
  },
  {
    aliases: ["range", "range-slider", "rangeslider"],
    group: "Components",
    href: "#slider",
    icon: SlidersHorizontalIcon,
    id: "slider",
    kind: "component",
    label: "Slider",
  },
  {
    aliases: ["social", "socialbutton"],
    group: "Components",
    href: "#social-button",
    icon: BlocksIcon,
    id: "social-button",
    kind: "component",
    label: "Social Button",
  },
  {
    aliases: ["spinners", "loading"],
    group: "Components",
    href: "#spinner",
    icon: LoaderCircleIcon,
    id: "spinner",
    kind: "component",
    label: "Spinner",
  },
  {
    aliases: ["step"],
    group: "Patterns",
    href: "#steps",
    icon: ActivityIcon,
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
    icon: TextCursorInputIcon,
    id: "streaming-text",
    kind: "component",
    label: "Streaming Text",
  },
  {
    aliases: ["tables"],
    group: "Patterns",
    href: "#table",
    icon: TablePropertiesIcon,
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
    icon: SlidersHorizontalIcon,
    id: "tabs",
    kind: "component",
    label: "Tabs",
  },
  {
    aliases: ["tags"],
    group: "Components",
    href: "#tag",
    icon: PlusIcon,
    id: "tag",
    kind: "component",
    label: "Tag",
  },
  {
    aliases: ["todo-list","todos","agent-tasks"],
    group: "AI",
    href: "#task-list",
    icon: ListChecksIcon,
    id: "task-list",
    kind: "component",
    label: "Task List",
  },
  {
    aliases: ["text-area", "form"],
    group: "Components",
    href: "#textarea",
    icon: FileCheckIcon,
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
    icon: BrainIcon,
    id: "thinking-reasoning",
    kind: "component",
    label: "Thinking Reasoning",
  },
  {
    aliases: ["thinking-label", "thinking-status"],
    group: "AI",
    href: "#thinking-state",
    icon: SparklesIcon,
    id: "thinking-state",
    kind: "component",
    label: "Thinking State",
  },
  {
    group: "Patterns",
    href: "#timeline",
    icon: ActivityIcon,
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
    icon: ToggleLeftIcon,
    id: "toggle",
    kind: "component",
    label: "Toggle",
  },
  {
    aliases: ["toolbars", "filter-toolbar", "filtertoolbar", "filters"],
    group: "Components",
    href: "#toolbar",
    icon: SlidersHorizontalIcon,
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
