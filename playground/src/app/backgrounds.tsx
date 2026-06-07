import * as React from "react"
import {
  ActivityIcon,
  BadgeCheckIcon,
  BarChart3Icon,
  BriefcaseIcon,
  CameraIcon,
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CircleDotIcon,
  Code2Icon,
  ClockIcon,
  CreditCardIcon,
  DatabaseIcon,
  DollarSignIcon,
  EyeIcon,
  FilterIcon,
  FolderIcon,
  Grid2X2Icon,
  HomeIcon,
  PointerIcon as HandPointerIcon,
  ImageIcon,
  InfoIcon,
  LayersIcon,
  LayoutDashboardIcon,
  ListIcon,
  LinkIcon,
  LogOutIcon,
  MailIcon,
  MapPinIcon,
  MessageCircleIcon,
  MicIcon,
  MoreHorizontalIcon,
  PanelLeftIcon,
  PencilLineIcon,
  PlusIcon,
  PackageIcon,
  SearchIcon,
  SendIcon,
  SparklesIcon,
  SquareIcon,
  TagIcon,
  TargetIcon,
  ToggleLeftIcon,
  TruckIcon,
  UserCheckIcon,
  UserIcon,
  UserPlusIcon,
  UsersIcon,
  VideoIcon,
  XIcon,
  ZapIcon,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupItem } from "@/components/ui/button-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import {
  Menu,
  MenuItem,
  MenuItemBadge,
  MenuItemIcon,
  MenuItemText,
  MenuItemTitle,
  MenuSeparator,
} from "@/components/ui/menu"
import { Tag } from "@/components/ui/tag"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import {
  Table,
  type TableColumn,
  type TableRowBase,
} from "../banban-components/Table"
import "./backgrounds.css"

type DealRow = {
  icon: React.ElementType
  label: string
  value?: React.ReactNode
  ai?: boolean
}

type DealCardProps = {
  className?: string
  compact?: boolean
  contact: string
  dealSize: string
  email: string
  intent: "High" | "Medium"
  lastContacted: string
  title: string
}

type DashboardTableRow = TableRowBase & {
  client: string
  date: string
}

type AuditLogSidebarItem = {
  active?: boolean
  icon: React.ElementType
  label: string
}

type AuditLogSidebarSection = {
  items: AuditLogSidebarItem[]
  title: string
}

type AuditLogRow = {
  activity: string
  author?: {
    initials: string
    name: string
    tone: "green" | "rose"
  }
  id: string
  status?: string
  timestamp: string
}

type SchoolAssignmentStatus = "Assessed" | "Draft" | "Processing" | "Warning"
type SchoolAssignmentType = "Short Response" | "Research" | "Essay"

type SchoolAssignmentRow = {
  created: string
  grade: number
  name: string
  status: SchoolAssignmentStatus
  submissions: number
  type: SchoolAssignmentType
}

type OrderLineRow = TableRowBase & {
  discount: string
  item: string
  lineTotal: string
  qty: string
  unitPrice: string
}

type BackgroundReviewMode =
  | "reference"
  | "implementation"
  | "close-enough"
  | "inspection"
  | "split"
type GapKind =
  | "component"
  | "icon asset"
  | "image asset"
  | "layout/composition pattern"
  | "token"

type BackgroundGap = {
  kind: GapKind
  label: string
  detail: string
}

type BackgroundFrame = {
  compactScale?: number
  height: number
  width: number
}

type BackgroundTest = {
  id: string
  href: string
  title: string
  description: string
  frame: BackgroundFrame
  gapPanelTitle?: string
  referenceImage: string
  Implementation: React.ComponentType
  gaps: BackgroundGap[]
  reviewModes?: BackgroundReviewMode[]
}

type MissingInventoryEntry = {
  gap: BackgroundGap
  gapIndex: number
  id: string
  kindIndex: number
  reviewedDate: string
  source: string
  test: BackgroundTest
  testIndex: number
}

type MissingPreviewCrop = {
  scale: number
  x: number
  y: number
}

const missingInventoryReviewDate = "June 7, 2026"

const orderLineColumns: TableColumn<OrderLineRow>[] = [
  {
    id: "item",
    header: "",
    minWidth: 300,
    renderCell: (row) => (
      <span className="shipment-table-item-name">{row.item}</span>
    ),
    width: "fill",
  },
  {
    align: "center",
    id: "qty",
    header: "Qty",
    minWidth: 88,
    renderCell: (row) => row.qty,
  },
  {
    align: "end",
    id: "unit-price",
    header: "Unit Price",
    minWidth: 132,
    renderCell: (row) => row.unitPrice,
  },
  {
    align: "end",
    id: "discount",
    header: "Discount",
    minWidth: 120,
    renderCell: (row) => row.discount,
  },
  {
    align: "end",
    id: "line-total",
    header: "Line Total",
    minWidth: 132,
    renderCell: (row) => row.lineTotal,
  },
]

const orderLineRows: OrderLineRow[] = [
  {
    id: "banisher-health-supplement",
    discount: "0%",
    item: "Banisher Health Supplement",
    lineTotal: "£69.99",
    qty: "1",
    unitPrice: "£69.99",
  },
]

const backgroundTests: BackgroundTest[] = [
  {
    id: "ai-growth-marketing",
    href: "#background-ai-growth-marketing",
    title: "AI Growth Marketing Background",
    description:
      "Dark AI growth-marketing report dashboard over a scenic background based on the uploaded reference image.",
    frame: { width: 1280, height: 960, compactScale: 0.5 },
    gapPanelTitle: "What The Red Means",
    referenceImage: "/references/ai-growth-marketing-background.jpg",
    Implementation: AiGrowthMarketingBackground,
    reviewModes: ["implementation", "reference", "inspection", "split"],
    gaps: [
      {
        kind: "image asset",
        label: "scenic meadow backdrop",
        detail:
          "The blue mountain sky, flower field, and painterly lighting are approximated with tokenized CSS layers. The actual background artwork is not a reusable Banhaten image asset.",
      },
      {
        kind: "layout/composition pattern",
        label: "floating report dashboard scene",
        detail:
          "The reference uses a large dark report workspace floating over a scenic background. Banhaten tokens cover the surfaces, but there is no reusable background composition pattern for this scene.",
      },
      {
        kind: "component",
        label: "report sidebar navigation",
        detail:
          "The workspace switcher, inbox counts, grouped navigation, favorites, and saved searches are assembled locally from Menu, Badge, Avatar, icon, spacing, and typography primitives.",
      },
      {
        kind: "component",
        label: "AI report dashboard cards",
        detail:
          "The KPI strip, chart cards, citation-rank table, and report toolbar are local compositions. The design system does not yet expose a production analytics dashboard/card-grid component set.",
      },
      {
        kind: "icon asset",
        label: "AI provider and company marks",
        detail:
          "The ChatGPT, Gemini, Perplexity, Claude, Apple, Google, ClickUp, Rico, and Mehdi marks use Lucide or CSS placeholders because exact icon assets are missing.",
      },
      {
        kind: "token",
        label: "near-black overlay and chart glow",
        detail:
          "The reference depends on near-black panels, faint dividers, cyan chart glow, and broad overlay depth. Existing dark tokens are used, but the exact dashboard overlay/elevation/chart-glow tokens are missing.",
      },
    ],
  },
  {
    id: "crm-intelligence",
    href: "#background-crm-intelligence",
    title: "CRM Intelligence Background",
    description:
      "CRM settings and deal-intelligence background based on the supplied reference image.",
    frame: { width: 1180, height: 860, compactScale: 0.58 },
    referenceImage: "/references/crm-intelligence-background.jpg",
    Implementation: CrmIntelligenceBackground,
    gaps: [
      {
        kind: "layout/composition pattern",
        label: "background shell",
        detail:
          "The cropped multi-column background scene is local to this test; there is no reusable background-composition primitive yet.",
      },
      {
        kind: "layout/composition pattern",
        label: "deal card",
        detail:
          "The CRM deal card layout is a local composition built from Banhaten typography, badges, avatar, and colors.",
      },
      {
        kind: "component",
        label: "icon tile",
        detail:
          "The red icon boxes mean the tile container is missing as a component. Some glyphs are also Lucide stand-ins, so icon accuracy should be reviewed separately.",
      },
      {
        kind: "icon asset",
        label: "brand logo mark",
        detail:
          "The WorkOS-style logo mark from the reference is not in the design system; a red placeholder glyph is used.",
      },
      {
        kind: "component",
        label: "media upload",
        detail:
          "The dashed logo upload area is a local fallback. The system has inputs, but not this media-upload/drop-zone pattern.",
      },
      {
        kind: "component",
        label: "segmented control",
        detail:
          "The reference control is implemented locally here. It should become a first-class tabs/segment variant before the red marker is removed.",
      },
      {
        kind: "component",
        label: "switch",
        detail:
          "The toggle switch is a local stateful control because a switch component is not currently available in the installed UI set.",
      },
      {
        kind: "image asset",
        label: "meeting thumbnails",
        detail:
          "The person thumbnail, Google Meet mark, and transcript preview are approximated with existing primitives instead of exact image assets.",
      },
      {
        kind: "layout/composition pattern",
        label: "checklist panel",
        detail:
          "Checkbox is from the design system, but the larger checklist row and panel composition is local to this background test.",
      },
    ],
  },
  {
    id: "model-overview",
    href: "#background-model-overview",
    title: "Model Overview Background",
    description:
      "Model overview modal background based on the supplied Mistral Large reference image.",
    frame: { width: 1180, height: 887, compactScale: 0.56 },
    referenceImage: "/references/model-overview-background.jpg",
    Implementation: ModelOverviewBackground,
    gaps: [
      {
        kind: "layout/composition pattern",
        label: "modal-over-background scene",
        detail:
          "The large modal over a blurred model-catalog page is a local background composition. Banhaten does not yet expose this full-page modal/backdrop scene pattern.",
      },
      {
        kind: "component",
        label: "model overview detail panel",
        detail:
          "The modal header, identity block, KPI strip, metric cards, and property rows are assembled locally from Banhaten tokens and primitives instead of a reusable model-detail component.",
      },
      {
        kind: "icon asset",
        label: "Mistral logo",
        detail:
          "The Mistral mark is approximated with token-colored blocks and red-marked because the exact provider logo is not available as a design-system icon asset.",
      },
      {
        kind: "image asset",
        label: "blurred hero and provider list",
        detail:
          "The left-side landscape tile and provider logos behind the modal are CSS approximations. Exact imagery and logo assets are missing.",
      },
      {
        kind: "token",
        label: "backdrop blur and modal elevation",
        detail:
          "The reference uses a strong blurred dim layer plus a very soft oversized panel elevation. Existing backdrop, radius, and shadow tokens are used where possible, with red marks showing the missing tokenized treatment.",
      },
    ],
  },
  {
    id: "mcp-settings",
    href: "#background-mcp-settings",
    title: "MCP Settings Background",
    description:
      "Mobbin MCP settings screen based on the supplied reference image.",
    frame: { width: 2048, height: 1408, compactScale: 0.34 },
    referenceImage: "/references/mcp-settings-background.svg",
    Implementation: McpSettingsBackground,
    gaps: [
      {
        kind: "layout/composition pattern",
        label: "settings-page shell",
        detail:
          "The oversized rounded account-settings canvas, side navigation, floating profile control, and central setup flow are a local background composition. Banhaten does not yet provide this complete settings-page pattern.",
      },
      {
        kind: "component",
        label: "connect-tool picker",
        detail:
          "The selectable Claude Code, Lovable, Cursor, Codex, and Other cards use Banhaten radius, border, typography, and spacing tokens, but the card picker itself is a temporary local composition.",
      },
      {
        kind: "component",
        label: "numbered setup steps",
        detail:
          "The connected numbered rail, step labels, body copy, and terminal command block are assembled locally. A production setup-steps component is missing.",
      },
      {
        kind: "icon asset",
        label: "tool and navigation icons",
        detail:
          "The Mobbin mark, Claude Code burst, Lovable mark, Cursor cube, Codex mark, Other ellipsis, and settings-nav glyphs are CSS or Lucide stand-ins because the exact icon assets are not in the design system.",
      },
      {
        kind: "image asset",
        label: "account avatar badge",
        detail:
          "The small profile photo and blue integration badge are approximated with Avatar fallback styles. The final raster/vector assets are missing.",
      },
      {
        kind: "token",
        label: "reference shell border softness",
        detail:
          "The screenshot uses a very soft page-frame hairline and subtle oversized canvas radius. The closest Banhaten border and radius tokens are used, so the frame remains marked until this exact background-frame token exists.",
      },
    ],
  },
  {
    id: "profile-menu",
    href: "#background-profile-menu",
    title: "Profile Menu Background",
    description:
      "Large social profile menu background based on the supplied Sophie Bennett reference image.",
    frame: { width: 1180, height: 1435, compactScale: 0.42 },
    referenceImage: "/references/profile-menu-background.jpg",
    Implementation: ProfileMenuBackground,
    gaps: [
      {
        kind: "layout/composition pattern",
        label: "oversized profile menu scene",
        detail:
          "The tall centered menu, offset ghost shells, and cropped reflection are a one-off background composition. The system does not yet have a reusable background/menu-scene pattern for this.",
      },
      {
        kind: "token",
        label: "large radius and reflection elevation",
        detail:
          "The reference uses much larger panel radii, double hairline borders, and a soft floor reflection. Banhaten radius and shadow tokens are used, but the red marks show the missing mega-radius/elevation token set.",
      },
      {
        kind: "component",
        label: "account header row",
        detail:
          "The profile identity row is assembled locally from Banhaten typography and avatar primitives. There is no large account-summary/menu-header component for this layout.",
      },
      {
        kind: "component",
        label: "jumbo menu item with accessories",
        detail:
          "The selected Profile row, Community plus action, Subscription plan pill, and large divided menu rows are local variants. The current Menu component does not expose this oversized social-profile navigation pattern.",
      },
      {
        kind: "icon asset",
        label: "reference icon family",
        detail:
          "The badge, community, subscription, settings, help, and sign-out icons are Lucide stand-ins. Exact filled/outlined assets matching the reference are missing.",
      },
      {
        kind: "image asset",
        label: "avatar and hand cursor",
        detail:
          "The blue fuzzy avatar, multicolor avatar ring, and white hand cursor are approximated with CSS and an icon. The final image assets are missing.",
      },
    ],
  },
  {
    id: "investor-profile",
    href: "#background-investor-profile",
    title: "Investor Profile Background",
    description:
      "Centered investor profile card based on the supplied Sam Altman reference image.",
    frame: { width: 1180, height: 840, compactScale: 0.58 },
    referenceImage: "/references/investor-profile-background.jpg",
    Implementation: InvestorProfileBackground,
    gaps: [
      {
        kind: "layout/composition pattern",
        label: "investor profile scene",
        detail:
          "The centered background stage, outer profile shell, nested profile card, and action row are a local composition for this test. There is no reusable investor/profile-card background pattern yet.",
      },
      {
        kind: "token",
        label: "large card radius and soft elevation",
        detail:
          "The reference uses larger rounded corners, layered hairline borders, and softer elevation than the current radius and shadow tokens provide. The red outer marks show this needs explicit production tokens.",
      },
      {
        kind: "component",
        label: "profile summary card",
        detail:
          "The Past Company, School, and AI Summary area is assembled locally from Banhaten typography, border, radius, and spacing tokens. A reusable profile-summary component is missing.",
      },
      {
        kind: "image asset",
        label: "avatar artwork",
        detail:
          "The teal abstract avatar is approximated with CSS inside the Avatar primitive. The final avatar artwork is missing as an image asset.",
      },
      {
        kind: "icon asset",
        label: "verification and brand marks",
        detail:
          "The verified badge, OpenAI mark, YC mark, and Stanford mark are local approximations. Exact icon/brand assets are missing from the design system.",
      },
    ],
  },
  {
    id: "email-compose",
    href: "#background-email-compose",
    title: "Compose Email Background",
    description:
      "Centered compose-email background based on the supplied reference image.",
    frame: { width: 1180, height: 839, compactScale: 0.58 },
    referenceImage: "/references/compose-email-background.jpg",
    Implementation: ComposeEmailBackground,
    gaps: [
      {
        kind: "layout/composition pattern",
        label: "compose modal shell",
        detail:
          "The centered composer window, address area, editor body, and footer command bar are a local background composition. Banhaten does not yet provide this app-shell pattern.",
      },
      {
        kind: "component",
        label: "person chip",
        detail:
          "The sender and recipient pills combine an avatar, name, and status badge locally. Banhaten has Tag and Avatar pieces, but not this email-address chip component.",
      },
      {
        kind: "image asset",
        label: "contact avatars",
        detail:
          "The reference uses real avatar imagery. This test uses Banhaten Avatar fallbacks with marked local color treatments until the image assets are supplied.",
      },
      {
        kind: "icon asset",
        label: "verified badge and model mark",
        detail:
          "The blue verified badge and Sonnet 4.5 starburst are local icon stand-ins. The exact production icon assets are not in the design system.",
      },
      {
        kind: "component",
        label: "inline template variable",
        detail:
          "The colored {prospect...} placeholders are local inline text chips. Banhaten needs a reusable variable-token component for composer and editor surfaces.",
      },
      {
        kind: "token",
        label: "large composer radius/elevation",
        detail:
          "The reference uses a large modal radius and soft oversized elevation. The closest Banhaten radius and shadow tokens are used, and the container stays marked until matching semantic tokens exist.",
      },
      {
        kind: "component",
        label: "split send button",
        detail:
          "The Send button plus attached chevron menu is assembled locally from Button primitives. A production split-button component is missing.",
      },
    ],
  },
  {
    id: "refund-simulation",
    href: "#background-refund-simulation",
    title: "Refund Simulation Background",
    description:
      "Customer refund simulation background based on the supplied reference image.",
    frame: { width: 1180, height: 840, compactScale: 0.58 },
    referenceImage: "/references/refund-simulation-background.jpg",
    Implementation: RefundSimulationBackground,
    gaps: [
      {
        kind: "token",
        label: "warm canvas and large elevation",
        detail:
          "The reference uses a warmer off-white canvas, a large rounded shell, and a softer oversized elevation. This test uses the closest Banhaten background, radius, border, and shadow tokens, so the shell stays marked red until matching semantic tokens exist.",
      },
      {
        kind: "layout/composition pattern",
        label: "simulation conversation shell",
        detail:
          "The centered Simulations container, nested conversation card, message spacing, and cropped background placement are a local background composition rather than a reusable Banhaten pattern.",
      },
      {
        kind: "component",
        label: "refund progress timeline",
        detail:
          "The status checklist uses Banhaten typography, colors, spacing, and icon primitives, but the connected timeline row component is local to this test.",
      },
      {
        kind: "component",
        label: "customer and agent message rows",
        detail:
          "The chat-style identity rows and long message copy are assembled locally from Avatar, typography, and layout tokens. Banhaten does not yet expose this simulation/message component.",
      },
      {
        kind: "icon asset",
        label: "customer identity glyph",
        detail:
          "The small customer avatar glyph from the reference is approximated with a local CSS/avatar treatment because the exact icon asset is not available.",
      },
      {
        kind: "image asset",
        label: "agent blue mosaic avatar",
        detail:
          "The blue agent avatar is recreated with token colors and CSS dots. The final raster/vector avatar asset is missing, so it is marked red.",
      },
    ],
  },
  {
    id: "dashboard-filter",
    href: "#background-dashboard-filter",
    title: "Dashboard Filter Background",
    description:
      "Dashboard sidebar, data table, and open filter menu based on the supplied desktop-app reference image.",
    frame: { width: 1180, height: 1333, compactScale: 0.39 },
    referenceImage: "/references/dashboard-filter-background.jpg",
    Implementation: DashboardFilterBackground,
    gaps: [
      {
        kind: "layout/composition pattern",
        label: "desktop window shell",
        detail:
          "The browser-style window, toolbar, two app bars, sidebar, and dashboard table are assembled locally. The design system does not yet define this full background-shell composition.",
      },
      {
        kind: "token",
        label: "macOS chrome treatment",
        detail:
          "Traffic-light colors, oversized window radius, address-field tint, and faint chrome dividers are approximated with existing semantic tokens. Exact desktop-chrome tokens are missing.",
      },
      {
        kind: "image asset",
        label: "workspace logo and user photo",
        detail:
          "The radial brand mark and small grayscale avatar in the reference are represented by red-marked CSS and avatar fallbacks because final image assets are not in the system.",
      },
      {
        kind: "icon asset",
        label: "sidebar and filter glyphs",
        detail:
          "Lucide icons are used where the design system has no exact filled icon assets for the reference sidebar, browser chrome, and filter menu glyphs.",
      },
      {
        kind: "component",
        label: "app sidebar navigation",
        detail:
          "The search, section header, nested Spaces group, count badges, and selected Dashboard row are a local composition built from Banhaten primitives. A reusable app-sidebar component is missing.",
      },
      {
        kind: "component",
        label: "anchored filter popover",
        detail:
          "The popover uses Banhaten Menu, Button, and Badge primitives, but the anchored filter dialog with footer actions and nested status submenu is not a production component yet.",
      },
    ],
  },
  {
    id: "school-assignments",
    href: "#background-school-assignments",
    title: "School Assignments Background",
    description:
      "Dark school assignments workspace based on the supplied Cypress High School reference image.",
    frame: { width: 2048, height: 1152, compactScale: 0.43 },
    referenceImage: "/references/school-assignments-background.jpg",
    Implementation: SchoolAssignmentsBackground,
    gaps: [
      {
        kind: "layout/composition pattern",
        label: "school app workspace shell",
        detail:
          "The centered dark application window, fixed sidebar, main header, toolbar, and table area are a local background composition. Banhaten does not yet provide this education workspace shell.",
      },
      {
        kind: "token",
        label: "warm dark backdrop and oversized shadow",
        detail:
          "The reference uses a warm charcoal page backdrop, near-black panels, and broad soft elevation. This test mixes existing Banhaten dark tokens, so the shell stays marked until named backdrop/elevation tokens exist.",
      },
      {
        kind: "component",
        label: "class switcher and student roster",
        detail:
          "The class selector, Students count header, keyboard-shortcut search, roster initials, and right-aligned scores are assembled locally from Button, Input, Menu, Avatar, and typography primitives.",
      },
      {
        kind: "component",
        label: "assignments table",
        detail:
          "The table uses Banhaten spacing, borders, badges, and typography, but the exact assignment-table composition with status/type icon cells, grade markers, and row actions is not a reusable component.",
      },
      {
        kind: "icon asset",
        label: "school, subject, and assignment glyphs",
        detail:
          "Lucide glyphs stand in for the reference school mark, purple subject icon, navigation icons, status icons, type icons, and toolbar icons. Exact filled assets are missing.",
      },
      {
        kind: "image asset",
        label: "teacher avatar",
        detail:
          "The bottom account avatar is represented with a Banhaten Avatar fallback because the exact portrait image from the reference is not available.",
      },
    ],
  },
  {
    id: "audit-log",
    href: "#background-audit-log",
    title: "Audit Log Background",
    description:
      "Audit-log workspace with a centered log-details modal based on the supplied reference image.",
    frame: { width: 1280, height: 827, compactScale: 0.52 },
    gapPanelTitle: "What The Red Means",
    referenceImage: "/references/audit-log-background.jpg",
    Implementation: AuditLogBackground,
    reviewModes: ["implementation", "reference", "split"],
    gaps: [
      {
        kind: "layout/composition pattern",
        label: "audit browser workspace shell",
        detail:
          "The floating browser frame, tab strip, left app sidebar, main audit workspace, backdrop layer, and modal staging are assembled locally. Banhaten does not yet expose this full background/app-shell composition pattern.",
      },
      {
        kind: "component",
        label: "audit sidebar navigation",
        detail:
          "The sectioned settings/sidebar navigation uses Banhaten typography, spacing, colors, and icon slots, but the grouped sidebar row pattern is local to this test.",
      },
      {
        kind: "component",
        label: "audit activity table",
        detail:
          "Checkboxes, badges, typography, and colors come from Banhaten, but the audit-specific table row anatomy, toolbar filters, search placement, and pagination footer are temporary local composition.",
      },
      {
        kind: "component",
        label: "log details modal",
        detail:
          "The centered activity-detail dialog, metadata rows, affected-resource rows, change-details mini table, and footer action are built locally because a reusable modal/detail component is not available.",
      },
      {
        kind: "icon asset",
        label: "audit chrome and sidebar glyphs",
        detail:
          "Browser tab glyphs, sidebar icons, the activity filter icon, and the close/export symbols use Lucide or CSS stand-ins. Exact product icon assets are missing.",
      },
      {
        kind: "image asset",
        label: "audit author avatars",
        detail:
          "The tiny author portraits in the reference are represented with Banhaten Avatar fallbacks because the final raster avatar assets are not in the design system.",
      },
      {
        kind: "token",
        label: "audit blur and elevation",
        detail:
          "The reference has a very soft page blur, faded background table, rounded chrome, and modal elevation. Existing background, radius, border, opacity, and shadow tokens are used, but the exact semantic blur/elevation treatment is missing.",
      },
    ],
  },
  {
    id: "order-shipment-timeline",
    href: "#background-order-shipment-timeline",
    title: "Order Shipment Timeline Background",
    description:
      "Order fulfillment workspace with shipment timeline based on the supplied reference image.",
    frame: { width: 1180, height: 885, compactScale: 0.58 },
    referenceImage: "/references/order-shipment-timeline-background.jpg",
    Implementation: OrderShipmentTimelineBackgroundDetailed,
    gaps: [
      {
        kind: "layout/composition pattern",
        label: "cropped order workspace shell",
        detail:
          "The full-bleed cropped order-detail workspace is local to this test; the design system does not yet expose this background composition pattern.",
      },
      {
        kind: "component",
        label: "collapsible order panels",
        detail:
          "The item total, shipping, and fulfillment cards use local panel structure around existing table, badge, typography, radius, and shadow tokens.",
      },
      {
        kind: "component",
        label: "shipment selector cards",
        detail:
          "The All / Shipment 1 / Shipment 2 selector is a local segmented-card approximation and should become a production component before the red mark is removed.",
      },
      {
        kind: "component",
        label: "note composer",
        detail:
          "Textarea and button primitives are used, but the combined note composer with an embedded send action is not available as a design-system component.",
      },
      {
        kind: "layout/composition pattern",
        label: "vertical shipment timeline",
        detail:
          "The rail, nested shipment branches, status grouping, timestamps, and hidden-items row are locally composed because the existing timeline does not cover this order-fulfillment variant.",
      },
      {
        kind: "icon asset",
        label: "carrier mark",
        detail:
          "The Royal Mail carrier mark is represented with a red placeholder because the exact carrier logo/icon asset is not in the current asset set.",
      },
      {
        kind: "image asset",
        label: "document preview",
        detail:
          "The blank label/attachment preview area is a red placeholder because the matching shipment document/image asset is not available.",
      },
      {
        kind: "token",
        label: "soft viewport fade",
        detail:
          "The reference uses a broad white viewport fade. This test approximates it locally because there is no named background-fade or foreground-mask token.",
      },
    ],
  },
  {
    id: "data-source-browser",
    href: "#background-data-source-browser",
    title: "Data Source Browser Background",
    description:
      "Browser-framed data catalog background based on the supplied Programa reference image.",
    frame: { width: 1180, height: 885, compactScale: 0.5 },
    referenceImage: "/references/data-source-browser-background.jpg",
    Implementation: DataSourceBrowserBackground,
    gaps: [
      {
        kind: "layout/composition pattern",
        label: "desktop browser and app-shell scene",
        detail:
          "The macOS-style browser chrome, oversized cropped window, sidebar split, and content staging are a local background composition. Banhaten has tokens for the surfaces, but no reusable browser/app-shell background pattern.",
      },
      {
        kind: "component",
        label: "sidebar navigation with pinned list",
        detail:
          "Quick Search uses the Banhaten Input and the rows use Banhaten typography and spacing, but the workspace switcher, icon nav, pinned section, and selected row are assembled locally because there is no sidebar navigation component.",
      },
      {
        kind: "component",
        label: "tab strip and recent menu",
        detail:
          "The tab strip and floating Recently viewed menu are temporary local compositions. The current Menu component does not provide this browser-tab plus command-history pattern.",
      },
      {
        kind: "icon asset",
        label: "Programa and vendor glyphs",
        detail:
          "The Programa logo, compact browser controls, data-source vendor glyphs, and folder/tab symbols are Lucide or CSS stand-ins. Exact icon assets are missing.",
      },
      {
        kind: "image asset",
        label: "Snowflake logo",
        detail:
          "The Snowflake mark is represented with a red-marked icon placeholder. A production-ready vendor logo asset is missing from the design system assets.",
      },
      {
        kind: "token",
        label: "browser chrome radius and elevation",
        detail:
          "Banhaten radius and shadow tokens are used, but the reference has softer browser-specific chrome elevation and pill shadows that are not available as named tokens.",
      },
      {
        kind: "component",
        label: "dataset list panel",
        detail:
          "Checkbox comes from Banhaten, but the dataset list row anatomy, large right-aligned panel, and footer count are local. A reusable data-resource list component is missing.",
      },
    ],
  },
]

const defaultGapAlternatives: Record<GapKind, string> = {
  component:
    "Closest look: compose from Banhaten primitives and tokens until this becomes a first-class component.",
  "icon asset":
    "Closest look: use a Lucide or CSS placeholder inside a tokenized icon wrapper until the exact asset exists.",
  "image asset":
    "Closest look: use Avatar, image slots, or tokenized placeholders until the final raster/vector asset exists.",
  "layout/composition pattern":
    "Closest look: assemble the scene from Banhaten surfaces, spacing, radius, shadow, and existing primitives.",
  token:
    "Closest look: use the nearest semantic background, border, radius, shadow, and opacity tokens until a named token exists.",
}

const gapAlternativesByLabel: Record<string, string> = {
  "scenic meadow backdrop":
    "Closest look: a tokenized CSS scenic approximation until a final raster background asset exists.",
  "floating report dashboard scene":
    "Closest look: a local absolute-positioned app shell using Banhaten dark surfaces, borders, spacing, radius, and shadow tokens.",
  "report sidebar navigation":
    "Closest look: Menu, Badge, Avatar, Button, typography, and icon wrappers composed into a sidebar until an app-sidebar component exists.",
  "AI report dashboard cards":
    "Closest look: tokenized surfaces plus local chart/table compositions until dashboard cards and chart components are first-class.",
  "AI provider and company marks":
    "Closest look: Lucide or CSS placeholders inside tokenized icon wrappers until the exact brand/provider assets are added.",
  "near-black overlay and chart glow":
    "Closest look: existing dark theme surfaces, subtle borders, brand/sky accents, and component shadow tokens.",
  "background shell":
    "Closest look: layout primitives with background, border, radius, and shadow tokens; no reusable background shell yet.",
  "deal card":
    "Closest look: card-like surface composed from Avatar, Badge, Button, typography, and spacing tokens.",
  "icon tile":
    "Closest look: icon-only Button or a small Badge/Icon wrapper using radius, border, and background tokens.",
  "brand logo mark":
    "Closest look: Lucide/CSS placeholder in a tokenized icon tile until the brand asset exists.",
  "media upload":
    "Closest look: FileUpload expanded component, or Input/Button composition with dashed border tokens.",
  "segmented control":
    "Closest look: Tabs segment variant or ButtonGroup with selected state.",
  switch:
    "Closest look: Checkbox for binary state, or a two-state ButtonGroup until Switch exists.",
  "meeting thumbnails":
    "Closest look: Avatar/Image placeholders plus Badge or Tag for service/status marks.",
  "checklist panel":
    "Closest look: Checkbox or CheckboxCard rows inside a tokenized surface.",
  "modal-over-background scene":
    "Closest look: centered raised surface with local overlay/backdrop CSS, radius, and shadow tokens.",
  "model overview detail panel":
    "Closest look: PageHeader, Badge, Button, Table/list rows, and tokenized surface.",
  "Mistral logo":
    "Closest look: token-colored icon tile or CSS mark until the exact provider asset is added.",
  "blurred hero and provider list":
    "Closest look: background image slot or Avatar/icon placeholders inside a muted surface.",
  "backdrop blur and modal elevation":
    "Closest look: shadow-component-default plus local backdrop blur; needs a named elevation token.",
  "settings-page shell":
    "Closest look: app shell composed from Menu, Input, Button, Avatar, and surface tokens.",
  "connect-tool picker":
    "Closest look: RadioCard or CheckboxCard variant with icon, label, and selected state.",
  "numbered setup steps":
    "Closest look: Steps component plus code/card surface composition.",
  "tool and navigation icons":
    "Closest look: Lucide icons inside tokenized icon wrappers.",
  "account avatar badge":
    "Closest look: Avatar with nested Badge or icon overlay.",
  "reference shell border softness":
    "Closest look: border-subtle, large radius, and component shadow.",
  "oversized profile menu scene":
    "Closest look: Menu inside a raised surface, with duplicated shells kept local to the background.",
  "large radius and reflection elevation":
    "Closest look: largest radius tokens plus shadow-component-default; needs a larger elevation token.",
  "account header row":
    "Closest look: Avatar, typography, and Badge inside a MenuLabel/header surface.",
  "jumbo menu item with accessories":
    "Closest look: MenuItem with Avatar, Badge, and action slots; needs an oversized variant.",
  "reference icon family":
    "Closest look: Lucide icons in MenuItemIcon slots.",
  "avatar and hand cursor":
    "Closest look: Avatar fallback plus Pointer icon placeholder.",
  "investor profile scene":
    "Closest look: raised card-like surface using Avatar, Button, Badge, and typography tokens.",
  "large card radius and soft elevation":
    "Closest look: largest radius tokens and shadow-component-default.",
  "profile summary card":
    "Closest look: definition list inside a raised/subtle surface with Badge or icon wrappers.",
  "avatar artwork":
    "Closest look: Avatar fallback with token colors.",
  "verification and brand marks":
    "Closest look: Badge/Icon wrappers or Lucide placeholders.",
  "compose modal shell":
    "Closest look: raised modal surface with Input, Textarea, and Button primitives.",
  "person chip":
    "Closest look: Tag or Badge composed with Avatar and status icon.",
  "contact avatars":
    "Closest look: Avatar fallback until final images are provided.",
  "verified badge and model mark":
    "Closest look: Badge/Icon wrapper with Lucide or CSS mark.",
  "inline template variable":
    "Closest look: Tag or Badge styled as an inline chip.",
  "large composer radius/elevation":
    "Closest look: radius-3xl/6xl and shadow-component-default.",
  "split send button":
    "Closest look: ButtonGroup or adjacent Button plus icon Button.",
  "warm canvas and large elevation":
    "Closest look: grouped background, large radius, and shadow-component-default.",
  "simulation conversation shell":
    "Closest look: raised surface with Avatar rows, typography, and spacing tokens.",
  "refund progress timeline":
    "Closest look: Timeline or Steps with success icons and connector rail.",
  "customer and agent message rows":
    "Closest look: Avatar and text stack rows inside a conversation surface.",
  "customer identity glyph":
    "Closest look: Avatar fallback with User icon.",
  "agent blue mosaic avatar":
    "Closest look: Avatar fallback with tokenized CSS pattern.",
  "desktop window shell":
    "Closest look: tokenized app shell using sidebar, toolbar, table, Button, Input, and Menu.",
  "macOS chrome treatment":
    "Closest look: tokenized top bar with neutral badges/dots.",
  "workspace logo and user photo":
    "Closest look: Avatar and logo placeholders in icon wrappers.",
  "sidebar and filter glyphs":
    "Closest look: Lucide icons in MenuItemIcon or Button slots.",
  "app sidebar navigation":
    "Closest look: Menu, Input, and Badge composition; needs an app-sidebar primitive.",
  "anchored filter popover":
    "Closest look: Menu or Slideout surface with Button and Badge footer actions.",
  "school app workspace shell":
    "Closest look: dark app shell using Menu, Input, Button, Avatar, and Table.",
  "warm dark backdrop and oversized shadow":
    "Closest look: dark theme background tokens plus component shadow.",
  "class switcher and student roster":
    "Closest look: Select/Menu, Input, and Avatar list composition.",
  "assignments table":
    "Closest look: Table component with Badge and Button/Icon cells.",
  "school, subject, and assignment glyphs":
    "Closest look: Lucide icons in Badge, Menu, or icon wrappers.",
  "teacher avatar":
    "Closest look: Avatar fallback until the portrait asset exists.",
  "audit browser workspace shell":
    "Closest look: app shell composed from tokenized chrome, sidebar, table area, backdrop, and modal surfaces.",
  "audit sidebar navigation":
    "Closest look: Menu-style rows grouped with section labels, icon slots, and selected state.",
  "audit activity table":
    "Closest look: Table/list rows composed with Checkbox, Badge, Avatar, Input, Button, and Pagination-like controls.",
  "log details modal":
    "Closest look: raised surface using Button, Badge, Avatar, typography, dividers, and local definition-table rows.",
  "audit chrome and sidebar glyphs":
    "Closest look: Lucide icons and CSS browser marks in tokenized icon wrappers.",
  "audit author avatars":
    "Closest look: Avatar fallback until production portrait assets are supplied.",
  "audit blur and elevation":
    "Closest look: background, border, radius, opacity, and component-shadow tokens plus local backdrop blur.",
  "cropped order workspace shell":
    "Closest look: app shell composed from Table, Badge, Button, Textarea, and Timeline.",
  "collapsible order panels":
    "Closest look: Accordion with Table and Badge content.",
  "shipment selector cards":
    "Closest look: RadioCard or ButtonGroup selected cards.",
  "note composer":
    "Closest look: Textarea plus icon Button composition.",
  "vertical shipment timeline":
    "Closest look: Timeline component with custom order-fulfillment rows.",
  "carrier mark":
    "Closest look: icon/logo placeholder in Badge or icon wrapper.",
  "document preview":
    "Closest look: FileUpload or attachment tile placeholder.",
  "soft viewport fade":
    "Closest look: local gradient overlay using background tokens.",
  "desktop browser and app-shell scene":
    "Closest look: app shell with toolbar/sidebar surfaces and background tokens.",
  "sidebar navigation with pinned list":
    "Closest look: Menu, Input, and Badge rows; needs sidebar navigation.",
  "tab strip and recent menu":
    "Closest look: Tabs plus Menu composition.",
  "Programa and vendor glyphs":
    "Closest look: Lucide/CSS icons in tokenized wrappers.",
  "Snowflake logo":
    "Closest look: icon tile placeholder until the vendor logo asset exists.",
  "browser chrome radius and elevation":
    "Closest look: large radius plus shadow-component-default.",
  "dataset list panel":
    "Closest look: Checkbox rows inside a Table/list surface.",
}

const reviewModes: { id: BackgroundReviewMode; label: string }[] = [
  { id: "implementation", label: "Banhaten" },
  { id: "reference", label: "Original" },
  { id: "inspection", label: "Missing" },
  { id: "split", label: "Split" },
]

const checklistRows = [
  { icon: TagIcon, label: "Industry", checked: true },
  { icon: MapPinIcon, label: "Region", checked: true },
  { icon: TagIcon, label: "Account segment", checked: true },
  { icon: TargetIcon, label: "ICP fit score", checked: true },
  { icon: SparklesIcon, label: "AI enrichment", checked: false },
]

const dashboardSidebarRows = [
  { icon: ListIcon, label: "Activity" },
  { icon: CheckIcon, label: "My Tasks" },
  { icon: BriefcaseIcon, label: "Spaces", count: "5", expandable: true },
  { icon: Grid2X2Icon, label: "Dashboard", active: true },
  { icon: BarChart3Icon, label: "Analytics" },
  { icon: ActivityIcon, label: "Configuration" },
]

const dashboardFilterRows = [
  { icon: CalendarIcon, label: "Select date" },
  { icon: LayersIcon, label: "Product", count: "2" },
  { icon: BriefcaseIcon, label: "Type", count: "5" },
  { icon: UserIcon, label: "Advisor" },
  { icon: UserPlusIcon, label: "Assigner" },
  { icon: CircleDotIcon, label: "Status", count: "2", active: true },
]

const dashboardTableRows: DashboardTableRow[] = [
  { id: "penelope-cody", date: "Oct 24, 2025 3:41 pm", client: "Penelope Cody" },
  { id: "quincy-silas", date: "Oct 24, 2025 3:41 pm", client: "Quincy Silas" },
  { id: "jasmine-thea", date: "Oct 24, 2025 3:41 pm", client: "Jasmine Thea" },
  { id: "kaylee-reese", date: "Oct 24, 2025 3:41 pm", client: "Kaylee Reese" },
  {
    id: "penelope-brianna",
    date: "Oct 24, 2025 3:41 pm",
    client: "Penelope Brianna",
  },
  { id: "nolan-sadie", date: "Oct 24, 2025 3:41 pm", client: "Nolan Sadie" },
  { id: "uriah-tessa", date: "Oct 24, 2025 3:41 pm", client: "Uriah Tessa" },
]

const dashboardTableColumns: TableColumn<DashboardTableRow>[] = [
  { id: "selection", kind: "selection", width: 64 },
  {
    id: "date",
    minWidth: 382,
    renderCell: (row) => (
      <span className="dashboard-table-date">{row.date}</span>
    ),
    width: 382,
  },
  {
    header: "Client name",
    id: "client",
    minWidth: 330,
    renderCell: (row) => (
      <span className="dashboard-table-client">{row.client}</span>
    ),
    width: 330,
  },
]

const auditLogTabs = [
  "Audit log",
  "Order #232224",
  "Order #232435",
  "Summer T-shirt",
]

const auditLogSidebarSections: AuditLogSidebarSection[] = [
  {
    title: "Sales Channels",
    items: [
      { icon: HomeIcon, label: "Online store" },
      { icon: CreditCardIcon, label: "Point of sale" },
      { icon: LinkIcon, label: "Social and integrations" },
    ],
  },
  {
    title: "Customers",
    items: [
      { icon: UsersIcon, label: "Customers" },
      { icon: CircleDotIcon, label: "Segments" },
    ],
  },
  {
    title: "Content",
    items: [
      { icon: DatabaseIcon, label: "Domains" },
      { icon: BadgeCheckIcon, label: "Brand" },
      { icon: InfoIcon, label: "Notifications" },
    ],
  },
  {
    title: "Operations",
    items: [
      { icon: PackageIcon, label: "Products" },
      { icon: DatabaseIcon, label: "Inventory" },
      { icon: ListIcon, label: "Orders" },
    ],
  },
  {
    title: "Automations",
    items: [
      { icon: ZapIcon, label: "Automations" },
      { icon: SparklesIcon, label: "AI tools" },
    ],
  },
  {
    title: "Apps",
    items: [
      { icon: Grid2X2Icon, label: "Apps" },
      { icon: LinkIcon, label: "Integrations" },
    ],
  },
  {
    title: "System",
    items: [{ active: true, icon: ActivityIcon, label: "Audit log" }],
  },
]

const auditLogRows: AuditLogRow[] = [
  {
    id: "order-1213",
    activity: "Order #1213 marked as",
    status: "Fulfilled",
    timestamp: "12/11/2025 09:12:44 AM",
  },
  {
    id: "product-essential",
    activity: 'Product "Essential Skincare Bundle" updated',
    timestamp: "12/11/2025 09:14:44 AM",
  },
  {
    id: "jack-bowlie",
    activity: 'User "Jack Bowlie" changed permissions',
    timestamp: "12/11/2025 09:20:32 AM",
  },
  {
    id: "order-1382",
    activity: "Order #1382 marked as",
    status: "Paid",
    timestamp: "12/11/2025 09:34:43 AM",
  },
  {
    id: "dimas-putra",
    activity: 'User "Dimas Putra" exported products',
    timestamp: "12/11/2025 09:40:44 AM",
  },
  {
    id: "customer-summer",
    activity: 'Customer "Summer Taylor" created',
    timestamp: "12/11/2025 09:42:23 AM",
  },
  {
    id: "michael",
    activity: 'Customer "Michael Brown" updated',
    timestamp: "12/11/2025 10:02:44 AM",
  },
  {
    id: "support-role",
    activity: 'Role preset "Support staff" edited',
    timestamp: "12/11/2025 10:04:42 AM",
  },
  {
    id: "klaviyo",
    activity: 'App "Klaviyo" marked as',
    status: "Active",
    timestamp: "12/11/2025 11:12:10 AM",
  },
  {
    id: "aruna",
    activity: 'Customer "Aruna Devi" updated',
    timestamp: "12/11/2025 12:12:44 PM",
  },
  {
    id: "spring",
    activity: 'Theme "Spring Collection" published',
    timestamp: "12/11/2025 01:12:21 PM",
  },
  {
    id: "stripe",
    activity: 'App "Stripe Payments" connected',
    timestamp: "12/11/2025 01:12:33 PM",
  },
  {
    id: "order-1048",
    activity: "Order #1048 moved to",
    status: "Fulfilled",
    timestamp: "12/11/2025 02:12:44 PM",
  },
  {
    author: { initials: "AS", name: "Amelia Smith", tone: "rose" },
    id: "mei",
    activity: 'Customer "Mei Zhao" deleted',
    timestamp: "12/11/2025 02:42:09 PM",
  },
  {
    author: { initials: "AS", name: "Amelia Smith", tone: "rose" },
    id: "summer20",
    activity: 'Discount "SUMMER20" marked as',
    status: "Active",
    timestamp: "12/11/2025 02:12:44 PM",
  },
]

const schoolNavItems = [
  { icon: LayoutDashboardIcon, label: "Home" },
  { icon: ListIcon, label: "Assignments", active: true },
  { icon: SparklesIcon, label: "Legend AI" },
] satisfies Array<{
  active?: boolean
  icon: React.ElementType
  label: string
}>

const schoolStudents = [
  { initial: "M", name: "Matt", score: "8.36" },
  { initial: "A", name: "Alice", score: "7.45" },
  { initial: "J", name: "John", score: "9.12" },
  { initial: "M", name: "Maria", score: "6.78" },
  { initial: "P", name: "Paul", score: "5.90" },
  { initial: "Z", name: "Zoe", score: "8.55" },
  { initial: "L", name: "Liam", score: "7.88" },
  { initial: "E", name: "Emma", score: "9.67" },
  { initial: "N", name: "Noah", score: "5.30" },
  { initial: "O", name: "Olivia", score: "6.41" },
  { initial: "E", name: "Ethan", score: "8.72" },
  { initial: "F", name: "Fiona", score: "9.15" },
  { initial: "G", name: "Gavin", score: "7.89" },
  { initial: "H", name: "Hannah", score: "8.95" },
]

const schoolAssignmentRows: SchoolAssignmentRow[] = [
  {
    created: "Feb 6, 2026",
    grade: 84,
    name: "Benefits of Limiting Cars",
    status: "Assessed",
    submissions: 13,
    type: "Short Response",
  },
  {
    created: "Feb 13, 2026",
    grade: 86,
    name: "Argumentative Essay: Veganism",
    status: "Draft",
    submissions: 16,
    type: "Research",
  },
  {
    created: "Feb 12, 2026",
    grade: 73,
    name: "Driverless Cars Potential",
    status: "Processing",
    submissions: 12,
    type: "Essay",
  },
  {
    created: "Feb 9, 2026",
    grade: 82,
    name: "Seagoing Cowboys Adventure",
    status: "Warning",
    submissions: 4,
    type: "Research",
  },
]

export function BackgroundsPage({
  activeBackgroundId,
}: {
  activeBackgroundId?: string
}) {
  const [reviewMode, setReviewMode] =
    React.useState<BackgroundReviewMode>("implementation")
  const isInventoryView = !activeBackgroundId
  const selectedTest =
    backgroundTests.find((test) => test.id === activeBackgroundId) ||
    backgroundTests[0]
  const availableReviewModes = React.useMemo(() => {
    if (!selectedTest.reviewModes) return reviewModes

    return reviewModes.filter((mode) => selectedTest.reviewModes?.includes(mode.id))
  }, [selectedTest])
  const activeReviewMode = availableReviewModes.some((mode) => mode.id === reviewMode)
    ? reviewMode
    : availableReviewModes[0]?.id || "implementation"

  React.useEffect(() => {
    if (activeReviewMode !== reviewMode) {
      setReviewMode(activeReviewMode)
    }
  }, [activeReviewMode, reviewMode])

  if (isInventoryView) {
    return (
      <section
        aria-label="Design system missing inventory"
        className="background-direct-view scroll-mt-20 pb-8"
        id="backgrounds"
      >
        <BackgroundMissingInventory tests={backgroundTests} />
      </section>
    )
  }

  return (
    <section
      aria-label={selectedTest.title}
      className="background-direct-view scroll-mt-20 pb-8"
      id={selectedTest.href.replace(/^#/, "")}
    >
      <h2 className="sr-only">{selectedTest.title}</h2>
      <div className="background-review-main">
        <div className="background-review-toolbar">
          <ButtonGroup
            aria-label="Background comparison mode"
            className="background-review-toggle"
            size="sm"
          >
            {availableReviewModes.map((mode) => (
              <ButtonGroupItem
                aria-pressed={activeReviewMode === mode.id}
                className="background-review-toggle__item"
                data-active={activeReviewMode === mode.id ? "true" : "false"}
                key={mode.id}
                onClick={() => setReviewMode(mode.id)}
              >
                {mode.label}
              </ButtonGroupItem>
            ))}
          </ButtonGroup>
        </div>

        <BackgroundComparison mode={activeReviewMode} test={selectedTest} />

        <GapDetails gaps={selectedTest.gaps} title={selectedTest.gapPanelTitle} />
      </div>
    </section>
  )
}

export function MissingItemsPage() {
  const entries = React.useMemo(
    () => getMissingInventoryEntries(backgroundTests),
    []
  )
  const [selectedEntryId, setSelectedEntryId] = React.useState(
    entries[0]?.id || ""
  )
  const selectedEntry =
    entries.find((entry) => entry.id === selectedEntryId) || entries[0]
  const componentMissing = entries.filter(
    (entry) =>
      entry.gap.kind === "component" ||
      entry.gap.kind === "layout/composition pattern"
  ).length
  const assetMissing = entries.filter(
    (entry) =>
      entry.gap.kind === "icon asset" || entry.gap.kind === "image asset"
  ).length

  return (
    <section
      aria-label="Missing design system items"
      className="background-direct-view missing-page scroll-mt-20 pb-8"
      id="missing"
    >
      <header className="background-inventory__header missing-page__header">
        <div>
          <p>Design system test</p>
          <h2>Missing</h2>
        </div>
        <div
          className="background-inventory__summary"
          aria-label={`${entries.length} total missing; ${componentMissing} components and patterns; ${assetMissing} assets`}
        >
          <strong>{entries.length}</strong>
          <span>total missing</span>
          <strong>{componentMissing}</strong>
          <span>components/patterns</span>
          <strong>{assetMissing}</strong>
          <span>assets</span>
        </div>
      </header>

      <div className="missing-layout">
        <aside className="missing-list-card" aria-label="Missing items list">
          <div className="missing-list-card__header">
            <div>
              <h3>Missing items</h3>
              <p>
                Select an item to crop the rendered test around that specific
                missing marker.
              </p>
            </div>
            <Badge badgeStyle="light" color="danger">
              {entries.length}
            </Badge>
          </div>

          <div className="missing-list" role="list">
            {entries.map((entry) => (
              <MissingItemRow
                entry={entry}
                key={entry.id}
                onSelect={() => setSelectedEntryId(entry.id)}
                selected={entry.id === selectedEntry?.id}
              />
            ))}
          </div>
        </aside>

        {selectedEntry ? <MissingItemPreview entry={selectedEntry} /> : null}
      </div>
    </section>
  )
}

function MissingItemRow({
  entry,
  onSelect,
  selected,
}: {
  entry: MissingInventoryEntry
  onSelect: () => void
  selected: boolean
}) {
  return (
    <button
      aria-pressed={selected}
      data-missing-entry-id={entry.id}
      className="missing-list-row"
      data-selected={selected ? "true" : "false"}
      onClick={onSelect}
      type="button"
    >
      <span className="missing-list-row__index">
        {entry.testIndex + 1}.{entry.gapIndex + 1}
      </span>
      <span className="missing-list-row__content">
        <span>{entry.gap.label}</span>
        <small>{entry.test.title}</small>
      </span>
      <Badge badgeStyle="light" color="danger">
        {entry.gap.kind}
      </Badge>
    </button>
  )
}

function MissingItemPreview({ entry }: { entry: MissingInventoryEntry }) {
  const viewportRef = React.useRef<HTMLDivElement>(null)
  const stageRef = React.useRef<HTMLDivElement>(null)
  const [crop, setCrop] = React.useState<MissingPreviewCrop | null>(null)
  const Implementation = entry.test.Implementation

  React.useLayoutEffect(() => {
    const stage = stageRef.current
    const viewport = viewportRef.current
    if (!stage || !viewport) return

    let frameId = 0

    const measureCrop = () => {
      const target = getVisiblePreviewTarget(getMissingPreviewTarget(stage, entry))
      const previousTransform = stage.style.transform

      stage.style.transform = "none"

      const stageRect = stage.getBoundingClientRect()
      const targetRect = target.getBoundingClientRect()
      const viewportRect = viewport.getBoundingClientRect()

      stage.style.transform = previousTransform

      if (
        stageRect.width === 0 ||
        stageRect.height === 0 ||
        viewportRect.width === 0 ||
        viewportRect.height === 0
      ) {
        return
      }

      stage
        .querySelectorAll("[data-missing-preview-target]")
        .forEach((element) =>
          element.removeAttribute("data-missing-preview-target")
        )
      target.setAttribute("data-missing-preview-target", "true")

      const stageWidth = entry.test.frame.width
      const stageHeight = entry.test.frame.height
      const targetWidth = Math.max(1, targetRect.width)
      const targetHeight = Math.max(1, targetRect.height)
      const targetCenterX = targetRect.left - stageRect.left + targetWidth / 2
      const targetCenterY = targetRect.top - stageRect.top + targetHeight / 2
      const desiredWidth = Math.min(
        stageWidth,
        Math.max(targetWidth + 96, Math.min(430, stageWidth))
      )
      const desiredHeight = Math.min(
        stageHeight,
        Math.max(targetHeight + 96, Math.min(250, stageHeight))
      )
      const scale = clamp(
        Math.min(viewportRect.width / desiredWidth, viewportRect.height / desiredHeight),
        0.18,
        1.6
      )
      const visibleWidth = Math.min(stageWidth, viewportRect.width / scale)
      const visibleHeight = Math.min(stageHeight, viewportRect.height / scale)
      const maxX = Math.max(0, stageWidth - visibleWidth)
      const maxY = Math.max(0, stageHeight - visibleHeight)
      const x = clamp(targetCenterX - visibleWidth / 2, 0, maxX)
      const y = clamp(targetCenterY - visibleHeight / 2, 0, maxY)

      setCrop({ scale, x, y })
    }

    frameId = window.requestAnimationFrame(measureCrop)

    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(measureCrop)
    resizeObserver?.observe(viewport)

    return () => {
      window.cancelAnimationFrame(frameId)
      resizeObserver?.disconnect()
      stage
        .querySelectorAll("[data-missing-preview-target]")
        .forEach((element) =>
          element.removeAttribute("data-missing-preview-target")
        )
    }
  }, [entry])

  return (
    <section className="missing-preview-card" aria-label="Missing item preview">
      <header className="missing-preview-card__header">
        <div>
          <p>{entry.test.title}</p>
          <h3>{entry.gap.label}</h3>
        </div>
        <Badge badgeStyle="light" color="danger">
          {entry.gap.kind}
        </Badge>
      </header>

      <div
        className="missing-preview-viewport"
        ref={viewportRef}
        style={getFrameStyle(entry.test.frame)}
      >
        <div
          className="missing-preview-stage"
          key={entry.id}
          ref={stageRef}
          style={
            {
              ...getFrameStyle(entry.test.frame),
              transform: crop
                ? `translate3d(${-crop.x * crop.scale}px, ${-crop.y * crop.scale}px, 0) scale(${crop.scale})`
                : "none",
            } as React.CSSProperties
          }
        >
          <Implementation />
        </div>
        <span className="missing-preview-viewport__label">
          Cropped missing item
        </span>
      </div>

      <div className="missing-preview-details">
        <div>
          <span>What is missing</span>
          <p>{entry.gap.detail}</p>
        </div>
        <div>
          <span>Alternative / closest look</span>
          <p>{getGapAlternative(entry.gap)}</p>
        </div>
        <dl>
          <div>
            <dt>Reviewed</dt>
            <dd>{entry.reviewedDate}</dd>
          </div>
          <div>
            <dt>Source</dt>
            <dd>{entry.source}</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

function BackgroundComparison({
  mode,
  test,
}: {
  mode: BackgroundReviewMode
  test: BackgroundTest
}) {
  if (mode === "reference") {
    return (
      <ReferenceFrame
        alt={`${test.title} original reference`}
        frame={test.frame}
        src={test.referenceImage}
      />
    )
  }

  if (mode === "split") {
    return <SplitComparisonFrame test={test} />
  }

  return (
    <ImplementationFrame
      closeEnough={mode === "close-enough"}
      inspection={mode === "inspection"}
      test={test}
    />
  )
}

function SplitComparisonFrame({ test }: { test: BackgroundTest }) {
  const [splitPosition, setSplitPosition] = React.useState(50)
  const [isDragging, setIsDragging] = React.useState(false)
  const Implementation = test.Implementation

  const updateSplitFromPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const rawPercent = ((event.clientX - rect.left) / rect.width) * 100
    const nextPercent = Math.min(95, Math.max(5, Math.round(rawPercent)))

    setSplitPosition(nextPercent)
  }

  return (
    <div
      className="background-slider-frame"
      data-background-inspection="false"
      data-split-position={splitPosition}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId)
        setIsDragging(true)
        updateSplitFromPointer(event)
      }}
      onPointerMove={(event) => {
        if (isDragging) updateSplitFromPointer(event)
      }}
      onPointerUp={(event) => {
        event.currentTarget.releasePointerCapture(event.pointerId)
        setIsDragging(false)
      }}
      onPointerCancel={() => setIsDragging(false)}
      style={
        {
          ...getFrameStyle(test.frame),
          "--background-split-position": `${splitPosition}%`,
        } as React.CSSProperties
      }
    >
      <div className="background-slider-layer background-slider-reference">
        <img alt={`${test.title} original reference`} src={test.referenceImage} />
      </div>

      <div className="background-slider-layer background-slider-implementation">
        <Implementation />
      </div>

      <div className="background-slider-divider" aria-hidden="true">
        <span />
      </div>
      <label className="sr-only" htmlFor={`${test.id}-split-slider`}>
        Compare original and Banhaten background
      </label>
      <input
        aria-label="Compare original and Banhaten background"
        className="background-slider-input"
        id={`${test.id}-split-slider`}
        max={95}
        min={5}
        onChange={(event) => setSplitPosition(Number(event.currentTarget.value))}
        type="range"
        value={splitPosition}
      />
    </div>
  )
}

function ReferenceFrame({
  alt,
  compact = false,
  frame,
  src,
}: {
  alt: string
  compact?: boolean
  frame: BackgroundFrame
  src: string
}) {
  return (
    <div
      className={cn(
        "background-reference-frame",
        compact && "background-reference-frame--compact"
      )}
      style={getFrameStyle(frame)}
    >
      <img alt={alt} src={src} />
    </div>
  )
}

function ImplementationFrame({
  closeEnough = false,
  compact = false,
  inspection = false,
  test,
}: {
  closeEnough?: boolean
  compact?: boolean
  inspection?: boolean
  test: BackgroundTest
}) {
  const Implementation = test.Implementation

  return (
    <div
      className={cn(
        "background-preview-frame",
        compact && "background-preview-frame--compact"
      )}
      data-background-close-enough={closeEnough ? "true" : "false"}
      data-background-inspection={inspection ? "true" : "false"}
      style={getFrameStyle(test.frame)}
    >
      <div className="background-preview-scale">
        <Implementation />
      </div>
    </div>
  )
}

function CloseEnoughDetails({ test }: { test: BackgroundTest }) {
  return (
    <section className="background-close-enough-card">
      <div className="background-close-enough-card__header">
        <div>
          <h3>Close enough replacement map</h3>
          <p>
            This version keeps the visual target, removes the missing-item audit
            treatment, and uses the nearest Banhaten primitives or foundation
            tokens listed below.
          </p>
        </div>
        <BackgroundTabsPreview activeMode="close-enough" />
        <Badge badgeStyle="light" color="blue">
          {test.gaps.length} mapped
        </Badge>
      </div>

      <div className="background-close-enough-list">
        {test.gaps.map((gap) => (
          <CloseEnoughRow gap={gap} key={`${test.id}-${gap.kind}-${gap.label}`} />
        ))}
      </div>
    </section>
  )
}

function BackgroundTabsPreview({
  activeMode,
}: {
  activeMode: BackgroundReviewMode
}) {
  return (
    <div className="background-tabs-preview" aria-label="Comparison tabs preview">
      {reviewModes.map((mode) => (
        <span
          data-active={activeMode === mode.id ? "true" : "false"}
          key={mode.id}
        >
          {mode.label}
        </span>
      ))}
    </div>
  )
}

function CloseEnoughRow({ gap }: { gap: BackgroundGap }) {
  return (
    <article className="background-close-enough-row">
      <div>
        <Badge badgeStyle="light" color={getCloseEnoughBadgeColor(gap.kind)}>
          {gap.kind}
        </Badge>
        <h4>{gap.label}</h4>
      </div>
      <p>{getGapAlternative(gap)}</p>
    </article>
  )
}

function getCloseEnoughBadgeColor(gapKind: GapKind) {
  if (gapKind === "component") return "blue"
  if (gapKind === "layout/composition pattern") return "purple"
  if (gapKind === "token") return "sky"
  return "neutral"
}

function getFrameStyle(frame: BackgroundFrame) {
  return {
    "--background-compact-scale": frame.compactScale ?? 0.58,
    "--background-frame-height": `${frame.height}px`,
    "--background-frame-width": `${frame.width}px`,
  } as React.CSSProperties
}

const missingPreviewMarkerSelector =
  "[data-gap], .crm-missing, .dashboard-missing, .shipment-missing"

const missingPreviewSelectorsByLabel: Partial<Record<string, string>> = {
  "scenic meadow backdrop": ".ai-growth-landscape",
  "floating report dashboard scene": ".ai-growth-window",
  "report sidebar navigation": ".ai-growth-sidebar",
  "AI report dashboard cards": ".ai-growth-dashboard-grid",
  "AI provider and company marks": ".ai-growth-provider-mark",
  "near-black overlay and chart glow": ".ai-growth-token-marker",
  "background shell": ".crm-selection-card",
  "deal card": ".crm-deal-card:not(.crm-deal--cropped)",
  "icon tile": ".crm-icon-tile",
  "brand logo mark": ".crm-logo-mark",
  "media upload": ".crm-upload-box",
  "segmented control": ".crm-segmented-control",
  switch: ".crm-switch",
  "meeting thumbnails": ".crm-feature-card__media",
  "checklist panel": ".crm-checklist",
  "modal-over-background scene": ".model-overview-backdrop",
  "model overview detail panel": ".model-overview-modal",
  "Mistral logo": ".model-overview-logo-ring",
  "blurred hero and provider list": ".model-overview-hero-card",
  "backdrop blur and modal elevation": ".model-overview-backdrop",
  "settings-page shell": ".mcp-settings-shell",
  "connect-tool picker": ".mcp-tool-grid",
  "numbered setup steps": ".mcp-setup-steps",
  "tool and navigation icons": ".mcp-tool-icon",
  "account avatar badge": ".mcp-account-avatar",
  "reference shell border softness": ".mcp-settings-shell",
  "investor profile scene": ".investor-profile-shell",
  "large card radius and soft elevation": ".investor-profile-shell",
  "profile summary card": ".investor-summary-card",
  "avatar artwork": ".investor-avatar-wrap",
  "verification and brand marks": ".investor-brand-row",
  "compose modal shell": ".email-composer",
  "person chip": ".email-person-chip",
  "contact avatars": ".email-person-avatar",
  "verified badge and model mark": ".email-model-mark",
  "inline template variable": ".email-variable-token",
  "large composer radius/elevation": ".email-composer",
  "split send button": ".email-send-split",
  "warm canvas and large elevation": ".refund-simulation-shell",
  "simulation conversation shell": ".refund-simulation-shell",
  "refund progress timeline": ".refund-progress",
  "customer and agent message rows": ".refund-message-row",
  "customer identity glyph": ".refund-customer-avatar",
  "agent blue mosaic avatar": ".refund-agent-avatar",
  "desktop window shell": ".dashboard-window",
  "macOS chrome treatment": ".dashboard-window-chrome",
  "workspace logo and user photo": ".dashboard-workspace-logo",
  "sidebar and filter glyphs": ".dashboard-sidebar-icon",
  "app sidebar navigation": ".dashboard-sidebar",
  "anchored filter popover": ".dashboard-filter-menu",
  "school app workspace shell": ".school-app-window",
  "warm dark backdrop and oversized shadow": ".school-app-window",
  "class switcher and student roster": ".school-students",
  "assignments table": ".school-table",
  "school, subject, and assignment glyphs": ".school-brand-mark",
  "teacher avatar": ".school-account-row",
  "audit browser workspace shell": ".audit-log-window",
  "audit sidebar navigation": ".audit-log-sidebar",
  "audit activity table": ".audit-log-table-shell",
  "log details modal": ".audit-log-modal",
  "audit chrome and sidebar glyphs": ".audit-log-tab-strip",
  "audit author avatars": ".audit-log-author",
  "audit blur and elevation": ".audit-log-backdrop",
  "cropped order workspace shell": ".shipment-workspace",
  "collapsible order panels": ".shipment-panel",
  "shipment selector cards": ".shipment-selector",
  "note composer": ".shipment-note-composer",
  "vertical shipment timeline": ".shipment-timeline",
  "carrier mark": ".shipment-timeline-marker",
  "document preview": ".shipment-attachment",
  "soft viewport fade": ".shipment-workspace",
  "desktop browser and app-shell scene": ".data-source-window",
  "sidebar navigation with pinned list": ".data-source-sidebar",
  "tab strip and recent menu": ".data-source-tabbar",
  "Programa and vendor glyphs": ".data-source-logo",
  "Snowflake logo": ".data-source-snowflake",
  "browser chrome radius and elevation": ".data-source-browser-chrome",
  "dataset list panel": ".data-source-dataset-panel",
  "oversized profile menu scene": ".profile-menu-stage",
  "large radius and reflection elevation": ".profile-menu-reflection",
  "account header row": ".profile-account-card",
  "jumbo menu item with accessories": ".profile-menu-row.is-selected",
  "reference icon family": ".profile-menu-icon",
  "avatar and hand cursor": ".profile-avatar-wrap",
}

function getMissingInventoryEntries(tests: BackgroundTest[]) {
  return tests.flatMap((test, testIndex) => {
    const kindCounts: Partial<Record<GapKind, number>> = {}

    return test.gaps.map((gap, gapIndex) => {
      const kindIndex = kindCounts[gap.kind] ?? 0
      kindCounts[gap.kind] = kindIndex + 1

      return {
        gap,
        gapIndex,
        id: `${test.id}-${gapIndex}`,
        kindIndex,
        reviewedDate: missingInventoryReviewDate,
        source: test.referenceImage,
        test,
        testIndex,
      }
    })
  })
}

function getMissingPreviewTarget(stage: HTMLElement, entry: MissingInventoryEntry) {
  const selector = missingPreviewSelectorsByLabel[entry.gap.label]
  const selectedTarget = selector
    ? stage.querySelector<HTMLElement>(selector)
    : null
  if (selectedTarget) return selectedTarget

  const markers = Array.from(
    stage.querySelectorAll<HTMLElement>(missingPreviewMarkerSelector)
  )
  const sameKindMarkers = markers.filter(
    (marker) => getMarkerGapKind(marker) === entry.gap.kind
  )

  return (
    sameKindMarkers[entry.kindIndex] ||
    sameKindMarkers[0] ||
    markers[entry.gapIndex] ||
    markers[0] ||
    stage
  )
}

function getVisiblePreviewTarget(target: HTMLElement) {
  const targetRect = target.getBoundingClientRect()
  if (targetRect.width > 1 && targetRect.height > 1) return target

  const visibleChild = Array.from(target.querySelectorAll<HTMLElement>("*")).find(
    (element) => {
      const rect = element.getBoundingClientRect()
      return rect.width > 1 && rect.height > 1
    }
  )

  return visibleChild || target
}

function getMarkerGapKind(element: HTMLElement) {
  return normalizeGapKind(element.getAttribute("data-gap"))
}

function normalizeGapKind(value: string | null): GapKind | null {
  if (value === "layout") return "layout/composition pattern"
  if (value === "layout/composition pattern") return value
  if (value === "component") return value
  if (value === "icon asset") return value
  if (value === "image asset") return value
  if (value === "token") return value

  return null
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function BackgroundMissingInventory({ tests }: { tests: BackgroundTest[] }) {
  const totalMissing = tests.reduce((total, test) => total + test.gaps.length, 0)
  const componentMissing = tests.reduce(
    (total, test) =>
      total +
      test.gaps.filter(
        (gap) =>
          gap.kind === "component" || gap.kind === "layout/composition pattern"
      ).length,
    0
  )
  const assetMissing = tests.reduce(
    (total, test) =>
      total +
      test.gaps.filter(
        (gap) => gap.kind === "icon asset" || gap.kind === "image asset"
      ).length,
    0
  )

  return (
    <div className="background-inventory">
      <header className="background-inventory__header">
        <div>
          <p>Design system test</p>
          <h2>Missing Items</h2>
        </div>
        <div
          className="background-inventory__summary"
          aria-label={`${totalMissing} total missing; ${componentMissing} components and patterns; ${assetMissing} assets`}
        >
          <strong>{totalMissing}</strong>
          <span>total missing</span>
          <strong>{componentMissing}</strong>
          <span>components/patterns</span>
          <strong>{assetMissing}</strong>
          <span>assets</span>
        </div>
      </header>

      <p className="background-inventory__intro">
        Every red-marked fallback from the background tests is listed below. The
        alternative column records the closest Banhaten component, foundation
        primitive, token, or asset placeholder that can recreate the look today.
      </p>

      <div className="background-inventory__sections">
        {tests.map((test) => (
          <section className="background-inventory-section" key={test.id}>
            <header className="background-inventory-section__header">
              <div>
                <h3>{test.title}</h3>
                <p>{test.description}</p>
              </div>
              <Badge badgeStyle="light" color="danger">
                {test.gaps.length} missing
              </Badge>
            </header>

            <div className="background-gap-list background-gap-list--inventory">
              {test.gaps.map((gap) => (
                <GapRow gap={gap} key={`${test.id}-${gap.kind}-${gap.label}`} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}

function GapDetails({
  gaps,
  title = "What The Red Means",
}: {
  gaps: BackgroundGap[]
  title?: string
}) {
  return (
    <section className="background-gap-card">
      <div className="background-gap-card__header">
        <h3>{title}</h3>
        <p>
          Red marks a local fallback in the Banhaten recreation. Each item names
          whether the design system is missing a component, icon asset, image
          asset, token, or layout/composition pattern.
        </p>
      </div>

      <div className="background-gap-list">
        {gaps.map((gap) => (
          <GapRow gap={gap} key={`${gap.kind}-${gap.label}`} />
        ))}
      </div>
    </section>
  )
}

function GapRow({ gap }: { gap: BackgroundGap }) {
  return (
    <article className="background-gap-row">
      <Badge badgeStyle="light" color="danger">
        {gap.kind}
      </Badge>
      <div>
        <h4>{gap.label}</h4>
        <p>{gap.detail}</p>
        <div className="background-gap-row__alternative">
          <span>Alternative / closest look</span>
          <p>{getGapAlternative(gap)}</p>
        </div>
      </div>
    </article>
  )
}

function getGapAlternative(gap: BackgroundGap) {
  return gapAlternativesByLabel[gap.label] || defaultGapAlternatives[gap.kind]
}

const aiGrowthPrimaryNav = [
  { icon: MailIcon, label: "Inboxes", count: "99+" },
  { icon: UserCheckIcon, label: "Assigned to me", count: "12", active: true },
]

const aiGrowthGeneralNav = [
  { icon: SparklesIcon, label: "Agents" },
  { icon: DatabaseIcon, label: "Drafts" },
  { icon: CalendarIcon, label: "Schedule" },
  { icon: UsersIcon, label: "Customers" },
  { icon: BriefcaseIcon, label: "Companies" },
  { icon: MailIcon, label: "Emails" },
  { icon: ActivityIcon, label: "Report", active: true },
]

const aiGrowthFavorites = [
  { label: "Apple", type: "Company", tone: "neutral" },
  { label: "Google", type: "Company", tone: "google" },
  { label: "ClickUp", type: "Company", tone: "clickup" },
  { label: "Rico", type: "Investor", tone: "blue" },
  { label: "Mehdi", type: "Investor", tone: "avatar" },
]

const aiGrowthSearches = [
  { label: "Customer Success", tone: "amber" },
  { label: "Outsourcing", tone: "aqua" },
  { label: "Fundraising", tone: "rose" },
  { label: "Recruiting", tone: "blue" },
]

const aiGrowthProviderStats = [
  { icon: SparklesIcon, label: "ChatGPT", value: "213", trend: "12.5%", trendTone: "danger" },
  { icon: SparklesIcon, label: "Gemini", value: "32", trend: "12.5%", trendTone: "danger" },
  { icon: ActivityIcon, label: "Perplexity", value: "22", trend: "+25%", trendTone: "success" },
  { icon: SparklesIcon, label: "Claude", value: "12", trend: "+25%", trendTone: "success" },
] satisfies Array<{
  icon: React.ElementType
  label: string
  trend: string
  trendTone: "danger" | "success"
  value: string
}>

const aiGrowthVisitorBars = [
  52, 70, 64, 78, 72, 84, 92, 79, 88, 76, 67, 70, 75, 96, 91, 90, 93, 97, 76,
  88, 99, 77, 72, 89, 101, 78, 98, 83, 94, 79,
]

const aiGrowthReferralBars = [36, 14, 39, 51, 66, 103, 18, 94, 35, 66, 47, 65]

const aiGrowthRankRows = [
  { label: "Ace", share: "9.4%", total: "212", tone: "sky", owned: true },
  { label: "Deel", share: "7.8%", total: "102", tone: "purple" },
  { label: "Ramp", share: "6.4%", total: "86", tone: "golden" },
  { label: "Rippling", share: "3.2%", total: "22", tone: "amber" },
  { label: "Attentive", share: "1.7%", total: "12", tone: "lime" },
]

function AiGrowthMarketingBackground() {
  return (
    <div
      aria-label="AI Growth Marketing Background"
      className="ai-growth-canvas dark"
      role="group"
    >
      <div
        aria-hidden="true"
        className="ai-growth-landscape ai-growth-gap"
        data-gap="image asset"
      >
        <span className="ai-growth-star-field" />
        <span className="ai-growth-cloud" />
        <span className="ai-growth-mountain" />
        <span className="ai-growth-flower-field" />
      </div>

      <article className="ai-growth-window ai-growth-gap" data-gap="layout">
        <span
          aria-hidden="true"
          className="ai-growth-token-marker ai-growth-gap"
          data-gap="token"
        />

        <aside className="ai-growth-sidebar ai-growth-gap" data-gap="component">
          <div className="ai-growth-sidebar__top">
            <div className="ai-growth-workspace-row">
              <span
                aria-hidden="true"
                className="ai-growth-acme-mark ai-growth-gap ai-growth-gap--quiet"
                data-gap="icon asset"
              >
                <span />
                <span />
                <span />
              </span>
              <span>Acme Tech</span>
              <ChevronDownIcon aria-hidden="true" />
              <PanelLeftIcon aria-hidden="true" className="ai-growth-sidebar-toggle" />
            </div>

            <nav aria-label="Primary report navigation" className="ai-growth-nav-stack">
              {aiGrowthPrimaryNav.map((item) => (
                <AiGrowthSidebarItem {...item} key={item.label} />
              ))}
            </nav>

            <AiGrowthSidebarSection title="General">
              {aiGrowthGeneralNav.map((item) => (
                <AiGrowthSidebarItem {...item} key={item.label} />
              ))}
            </AiGrowthSidebarSection>

            <AiGrowthSidebarSection action title="Favorites">
              {aiGrowthFavorites.map((item) => (
                <div className="ai-growth-brand-row" key={item.label}>
                  <span
                    aria-hidden="true"
                    className="ai-growth-brand-dot ai-growth-gap ai-growth-gap--quiet"
                    data-gap="icon asset"
                    data-tone={item.tone}
                  />
                  <span>{item.label}</span>
                  <small>{item.type}</small>
                </div>
              ))}
            </AiGrowthSidebarSection>

            <AiGrowthSidebarSection action title="Searches">
              {aiGrowthSearches.map((item) => (
                <div className="ai-growth-brand-row" key={item.label}>
                  <span
                    aria-hidden="true"
                    className="ai-growth-brand-dot"
                    data-tone={item.tone}
                  />
                  <span>{item.label}</span>
                </div>
              ))}
              <div className="ai-growth-new-search">
                <PlusIcon aria-hidden="true" />
                <span>New searches</span>
              </div>
            </AiGrowthSidebarSection>
          </div>
        </aside>

        <main className="ai-growth-main">
          <header className="ai-growth-topbar">
            <div className="ai-growth-breadcrumb">
              <span>Report</span>
              <span>/</span>
              <strong>AI Growth Marketing</strong>
            </div>
            <Button className="ai-growth-ask-button" size="xs" variant="soft">
              <SparklesIcon data-icon="inline-start" />
              Ask about this &quot;Report&quot;
            </Button>
          </header>

          <section className="ai-growth-report">
            <div className="ai-growth-report-header">
              <h3>AI Growth Marketing</h3>
              <div className="ai-growth-actions">
                <Button aria-label="Search reports" size="icon-xs" variant="soft">
                  <SearchIcon />
                </Button>
                <Button className="ai-growth-date-button" size="xs" variant="soft">
                  <CalendarIcon data-icon="inline-start" />
                  1 Oct - 30 Oct, 2025
                </Button>
                <Button size="xs" variant="soft">
                  <SendIcon data-icon="inline-start" />
                  Add to Attio
                </Button>
                <Button size="xs" variant="default">
                  <PlusIcon data-icon="inline-start" />
                  New Report
                </Button>
              </div>
            </div>

            <div className="ai-growth-provider-grid">
              {aiGrowthProviderStats.map((stat) => (
                <AiGrowthProviderCard {...stat} key={stat.label} />
              ))}
            </div>

            <div className="ai-growth-dashboard-grid ai-growth-gap" data-gap="component">
              <AiGrowthChartCard
                className="ai-growth-card--visitors"
                eyebrow="Unique Visitors"
                metric="8,451"
                trend="12.5%"
              >
                <AiGrowthBarChart bars={aiGrowthVisitorBars} />
              </AiGrowthChartCard>

              <AiGrowthRankCard />

              <AiGrowthChartCard
                eyebrow="AI Visibility Score"
                metric="32.1%"
                trend="12.5%"
              >
                <AiGrowthLineChart />
              </AiGrowthChartCard>

              <AiGrowthChartCard
                eyebrow="AI Referral Visits"
                metric="13,421"
                trend="12.5%"
              >
                <AiGrowthBarChart bars={aiGrowthReferralBars} compact />
              </AiGrowthChartCard>
            </div>
          </section>
        </main>
      </article>
    </div>
  )
}

function AiGrowthSidebarSection({
  action = false,
  children,
  title,
}: {
  action?: boolean
  children: React.ReactNode
  title: string
}) {
  return (
    <section className="ai-growth-sidebar-section">
      <div className="ai-growth-sidebar-section__header">
        <span>{title}</span>
        {action ? (
          <Button aria-label={`Add ${title}`} size="icon-xs" variant="ghost">
            <PlusIcon />
          </Button>
        ) : null}
      </div>
      <div className="ai-growth-nav-stack">{children}</div>
    </section>
  )
}

function AiGrowthSidebarItem({
  active = false,
  count,
  icon: Icon,
  label,
}: {
  active?: boolean
  count?: string
  icon: React.ElementType
  label: string
}) {
  return (
    <div className={cn("ai-growth-sidebar-item", active && "is-active")}>
      <Icon aria-hidden="true" />
      <span>{label}</span>
      {count ? <small>{count}</small> : null}
    </div>
  )
}

function AiGrowthProviderCard({
  icon: Icon,
  label,
  trend,
  trendTone,
  value,
}: {
  icon: React.ElementType
  label: string
  trend: string
  trendTone: "danger" | "success"
  value: string
}) {
  return (
    <article className="ai-growth-provider-card">
      <div className="ai-growth-provider-name">
        <span
          aria-hidden="true"
          className="ai-growth-provider-mark ai-growth-gap ai-growth-gap--quiet"
          data-gap="icon asset"
        >
          <Icon />
        </span>
        <span>{label}</span>
      </div>
      <strong>{value}</strong>
      <div className="ai-growth-card-meta">
        <span>last 30 days</span>
        <span data-tone={trendTone}>{trend}</span>
      </div>
    </article>
  )
}

function AiGrowthChartCard({
  children,
  className,
  eyebrow,
  metric,
  trend,
}: {
  children: React.ReactNode
  className?: string
  eyebrow: string
  metric: string
  trend: string
}) {
  return (
    <article className={cn("ai-growth-chart-card", className)}>
      <div className="ai-growth-card-heading">
        <span>{eyebrow}</span>
        <strong>{metric}</strong>
        <p>
          <span>{trend}</span>
          last 30 days
        </p>
      </div>
      {children}
    </article>
  )
}

function AiGrowthBarChart({
  bars,
  compact = false,
}: {
  bars: number[]
  compact?: boolean
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("ai-growth-bar-chart", compact && "is-compact")}
    >
      <div className="ai-growth-bar-chart__bars">
        {bars.map((value, index) => (
          <span
            key={`${value}-${index}`}
            style={{ "--ai-growth-bar": `${value}px` } as React.CSSProperties}
          />
        ))}
      </div>
      {!compact ? (
        <div className="ai-growth-chart-axis">
          <span>1</span>
          <span>6</span>
          <span>11</span>
          <span>16</span>
          <span>21</span>
          <span>26</span>
          <span>30</span>
        </div>
      ) : null}
    </div>
  )
}

function AiGrowthLineChart() {
  return (
    <svg
      aria-hidden="true"
      className="ai-growth-line-chart"
      focusable="false"
      viewBox="0 0 360 128"
    >
      <polyline
        fill="none"
        points="0,66 5,82 10,55 18,70 24,48 34,54 42,50 55,61 68,66 75,80 88,74 96,88 106,78 118,84 130,82 142,79 154,88 166,92 178,78 190,96 202,61 210,58 218,32 226,54 236,70 248,62 260,60 274,42 286,47 300,38 312,43 326,35 338,54 350,48 360,20"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  )
}

function AiGrowthRankCard() {
  return (
    <article className="ai-growth-chart-card ai-growth-rank-card">
      <div className="ai-growth-card-heading">
        <span>Citation Rank</span>
        <strong>#1</strong>
      </div>
      <div className="ai-growth-rank-bars" aria-hidden="true">
        <span data-tone="sky" />
        <span data-tone="amber" />
        <span data-tone="golden" />
        <span data-tone="aqua" />
        <span data-tone="lime" />
      </div>
      <div className="ai-growth-rank-legend" aria-hidden="true">
        {["Ace", "Deel", "Ramp", "Rippling", "Attentive"].map((item, index) => (
          <span key={item}>
            <i data-index={index} />
            {item}
          </span>
        ))}
      </div>
      <div className="ai-growth-rank-table">
        <div className="ai-growth-rank-table__header">
          <span>Domain</span>
          <span>Share</span>
          <span>Total</span>
        </div>
        {aiGrowthRankRows.map((row) => (
          <div className="ai-growth-rank-row" key={row.label}>
            <span>
              <i
                aria-hidden="true"
                className="ai-growth-rank-logo ai-growth-gap ai-growth-gap--quiet"
                data-gap="icon asset"
                data-tone={row.tone}
              />
              {row.label}
              {row.owned ? (
                <Badge badgeStyle="light" color="green" size="xs">
                  Owned
                </Badge>
              ) : null}
            </span>
            <span>{row.share}</span>
            <span>{row.total}</span>
          </div>
        ))}
      </div>
    </article>
  )
}

const dataSourceNavItems = [
  { icon: HomeIcon, label: "Home" },
  { icon: Grid2X2Icon, label: "Projects" },
  { icon: DatabaseIcon, label: "Data" },
]

const dataSourcePinnedItems = [
  "Global sales by region",
  "Quarterly P&L",
  "Create new analysis",
  "North America sales",
  "Refresh main dashboard",
  "EMEA sales this week",
  "APAC weekly sales",
]

const dataSourceRecentItems = [
  { icon: DatabaseIcon, label: "Redshift-TPCH500" },
  { icon: FolderIcon, label: "Quarterly P&L", active: true },
  { icon: DatabaseIcon, label: "BigQuery-TPCH1000" },
  { icon: DatabaseIcon, label: "Databricks-TPCH50" },
]

const dataSourceDatasetRows = [
  { label: "CUSTOMER", description: "No description" },
  { label: "LINEITEM", description: "Line items per order with quantity and pricing." },
  { label: "PART", description: "Product catalog with part specs and categories." },
]

function AuditLogBackground() {
  return (
    <div aria-label="Audit Log Background" className="audit-log-canvas" role="group">
      <div
        className="audit-log-window audit-log-gap"
        data-gap="layout/composition pattern"
      >
        <AuditLogBrowserChrome />
        <div className="audit-log-app">
          <AuditLogSidebar />
          <main className="audit-log-main" aria-label="Audit log content">
            <AuditLogHeader />
            <AuditLogToolbar />
            <AuditLogTable />
            <AuditLogFooter />
          </main>
        </div>
        <div
          aria-hidden="true"
          className="audit-log-backdrop audit-log-gap"
          data-gap="token"
        />
        <AuditLogDetailsModal />
      </div>
    </div>
  )
}

function AuditLogBrowserChrome() {
  return (
    <div className="audit-log-browser-chrome">
      <div className="audit-log-window-controls audit-log-gap" data-gap="token">
        <span className="audit-log-window-dot audit-log-window-dot--red" />
        <span className="audit-log-window-dot audit-log-window-dot--amber" />
        <span className="audit-log-window-dot audit-log-window-dot--green" />
      </div>
      <PanelLeftIcon className="audit-log-chrome-icon audit-log-gap" aria-hidden="true" />
      <SearchIcon className="audit-log-chrome-icon audit-log-gap" aria-hidden="true" />
      <ChevronLeftIcon className="audit-log-chrome-icon" aria-hidden="true" />
      <ChevronRightIcon className="audit-log-chrome-icon is-muted" aria-hidden="true" />
      <div className="audit-log-tab-strip audit-log-gap" data-gap="icon asset">
        {auditLogTabs.map((tab, index) => (
          <span
            className={cn("audit-log-tab", index === 0 && "is-active")}
            key={tab}
          >
            <ActivityIcon aria-hidden="true" />
            {tab}
          </span>
        ))}
        <PlusIcon className="audit-log-chrome-plus" aria-hidden="true" />
      </div>
    </div>
  )
}

function AuditLogSidebar() {
  return (
    <aside
      aria-label="Audit log navigation"
      className="audit-log-sidebar audit-log-gap"
      data-gap="component"
    >
      <a className="audit-log-back-link" href="#background-audit-log">
        <ChevronLeftIcon aria-hidden="true" />
        <span>Back to app</span>
      </a>

      <div className="audit-log-sidebar-sections">
        {auditLogSidebarSections.map((section) => (
          <section className="audit-log-sidebar-section" key={section.title}>
            <h4>{section.title}</h4>
            <div className="audit-log-sidebar-list">
              {section.items.map(({ active, icon: Icon, label }) => (
                <a
                  aria-current={active ? "page" : undefined}
                  className={cn("audit-log-sidebar-row", active && "is-active")}
                  href="#background-audit-log"
                  key={`${section.title}-${label}`}
                >
                  <span className="audit-log-sidebar-icon audit-log-gap">
                    <Icon aria-hidden="true" />
                  </span>
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>
    </aside>
  )
}

function AuditLogHeader() {
  return (
    <header className="audit-log-header">
      <div>
        <h3>Audit log</h3>
        <p>A timeline of all your store activities.</p>
      </div>
      <Button className="audit-log-export-button" size="sm" variant="outline">
        <DatabaseIcon data-icon="inline-start" />
        Export as CSV
      </Button>
    </header>
  )
}

function AuditLogToolbar() {
  return (
    <div className="audit-log-toolbar audit-log-gap" data-gap="component">
      <Button className="audit-log-filter-button" size="sm" variant="outline">
        <FilterIcon data-icon="inline-start" />
        Any activities
        <ChevronDownIcon data-icon="inline-end" />
      </Button>
      <Button aria-label="Author filter" size="icon-sm" variant="outline">
        <UserIcon />
      </Button>
      <Input
        className="audit-log-search [--bh-input-width:100%]"
        controlClassName="audit-log-search-control"
        hasHelperText={false}
        hasLabel={false}
        leadingIcon={<SearchIcon />}
        placeholder="Search by activity name, author..."
        readOnly
        size="md"
      />
    </div>
  )
}

function AuditLogTable() {
  return (
    <div
      aria-label="Audit activities"
      className="audit-log-table-shell audit-log-gap"
      data-gap="component"
      role="region"
    >
      <table className="audit-log-table">
        <thead>
          <tr>
            <th className="audit-log-table__check" scope="col">
              <Checkbox aria-label="Select all audit log rows" defaultChecked={false} />
            </th>
            <th scope="col">Activity</th>
            <th scope="col">Author</th>
            <th scope="col">Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {auditLogRows.map((row) => (
            <tr key={row.id}>
              <td className="audit-log-table__check">
                <Checkbox aria-label={`Select ${row.id}`} defaultChecked={false} />
              </td>
              <td>
                <span className="audit-log-activity-text">
                  {row.activity}
                  {row.status ? <AuditLogStatusBadge status={row.status} /> : null}
                </span>
              </td>
              <td>
                {row.author ? (
                  <AuditLogAuthor author={row.author} />
                ) : (
                  <span className="audit-log-muted-author">-</span>
                )}
              </td>
              <td className="audit-log-timestamp">{row.timestamp}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function AuditLogStatusBadge({ status }: { status: string }) {
  const color =
    status === "Active" ? "green" : status === "Paid" ? "amber" : "neutral"

  return (
    <Badge badgeStyle="light" color={color} size="xs">
      {status}
    </Badge>
  )
}

function AuditLogAuthor({
  author,
}: {
  author: NonNullable<AuditLogRow["author"]>
}) {
  return (
    <span className="audit-log-author audit-log-gap" data-gap="image asset">
      <Avatar className={cn("audit-log-author-avatar", `is-${author.tone}`)} size="sm">
        <AvatarFallback size="sm">{author.initials}</AvatarFallback>
      </Avatar>
      <span>{author.name}</span>
    </span>
  )
}

function AuditLogFooter() {
  return (
    <footer className="audit-log-footer">
      <span>Viewing 1 to 15 of 145 activities</span>
      <div className="audit-log-pagination audit-log-gap" data-gap="component">
        <Button aria-label="Previous page" disabled size="icon-sm" variant="ghost">
          <ChevronLeftIcon />
        </Button>
        {["1", "2", "3", "4", "5"].map((page) => (
          <Button
            aria-current={page === "1" ? "page" : undefined}
            className={cn(page === "1" && "is-active")}
            key={page}
            size="icon-sm"
            variant={page === "1" ? "outline" : "ghost"}
          >
            {page}
          </Button>
        ))}
        <Button aria-label="Next page" size="icon-sm" variant="ghost">
          <ChevronRightIcon />
        </Button>
      </div>
      <div className="audit-log-page-size">
        <span>Items per page</span>
        <Button size="sm" variant="ghost">
          15
          <ChevronDownIcon data-icon="inline-end" />
        </Button>
      </div>
    </footer>
  )
}

function AuditLogDetailsModal() {
  return (
    <section
      aria-label="Log details"
      className="audit-log-modal audit-log-gap"
      data-gap="component"
    >
      <header className="audit-log-modal-header">
        <div>
          <h3>Log details</h3>
          <p>View complete information about this activity.</p>
        </div>
        <Button aria-label="Close log details" size="icon-sm" variant="ghost">
          <XIcon />
        </Button>
      </header>

      <div className="audit-log-modal-body">
        <section className="audit-log-modal-section">
          <h4>Activity name</h4>
          <p className="audit-log-modal-activity">
            Order #1242 marked as <AuditLogStatusBadge status="Fulfilled" />
          </p>
        </section>

        <section className="audit-log-modal-section">
          <h4>Metadata</h4>
          <AuditLogDefinitionRow label="Author">
            <AuditLogAuthor
              author={{ initials: "JS", name: "Jason Statham", tone: "green" }}
            />
          </AuditLogDefinitionRow>
          <AuditLogDefinitionRow label="Role">Support staff</AuditLogDefinitionRow>
          <AuditLogDefinitionRow label="Timestamp">
            12/11/2025 09:14:44 AM
          </AuditLogDefinitionRow>
        </section>

        <section className="audit-log-modal-section">
          <h4>Affected resource</h4>
          <AuditLogDefinitionRow label="Type">Order</AuditLogDefinitionRow>
          <AuditLogDefinitionRow label="Name">Order #1242</AuditLogDefinitionRow>
          <AuditLogDefinitionRow label="Resource ID">ORD-1242</AuditLogDefinitionRow>
        </section>

        <section className="audit-log-modal-section audit-log-change-section">
          <h4>Change details</h4>
          <p>this section shows the data values that were changed by the action.</p>
          <div
            className="audit-log-change-table audit-log-gap"
            data-gap="component"
          >
            <div className="audit-log-change-table__header">
              <span>Field</span>
              <span>Prev value</span>
              <span>New value</span>
            </div>
            <div className="audit-log-change-table__row">
              <span>Fulfillment status</span>
              <span>Unfulfilled</span>
              <span>Fulfilled</span>
            </div>
          </div>
        </section>
      </div>

      <footer className="audit-log-modal-footer">
        <Button size="sm" variant="outline">
          Done
        </Button>
      </footer>
    </section>
  )
}

function AuditLogDefinitionRow({
  children,
  label,
}: {
  children: React.ReactNode
  label: string
}) {
  return (
    <div className="audit-log-definition-row">
      <span>{label}</span>
      <strong>{children}</strong>
    </div>
  )
}

function DataSourceBrowserBackground() {
  return (
    <div
      aria-label="Data Source Browser Background"
      className="data-source-canvas"
      role="group"
    >
      <div className="data-source-window data-source-gap" data-gap="layout">
        <div className="data-source-browser-chrome data-source-gap" data-gap="token">
          <div className="data-source-traffic" aria-hidden="true">
            <span className="is-red" />
            <span className="is-yellow" />
            <span className="is-green" />
          </div>

          <div className="data-source-chrome-controls data-source-gap" data-gap="icon asset">
            <Button size="icon-sm" variant="white" aria-label="Show sidebar">
              <PanelLeftIcon />
            </Button>
            <ChevronDownIcon aria-hidden="true" />
          </div>

          <div className="data-source-browser-arrows">
            <Button size="icon-sm" variant="white" aria-label="Back">
              <ChevronLeftIcon />
            </Button>
            <Button size="icon-sm" variant="white" aria-label="Forward">
              <ChevronRightIcon />
            </Button>
          </div>

          <div className="data-source-address data-source-gap" data-gap="token">
            <PanelLeftIcon aria-hidden="true" />
            <span>acme.com</span>
          </div>
        </div>

        <div className="data-source-app">
          <aside className="data-source-sidebar data-source-gap" data-gap="component">
            <div className="data-source-workspace-row">
              <span className="data-source-logo data-source-gap" data-gap="icon asset" aria-hidden="true">
                <span />
              </span>
              <span className="data-source-workspace-name">Programa</span>
              <ChevronDownIcon aria-hidden="true" />
              <Button size="icon-xs" variant="ghost" aria-label="Collapse sidebar">
                <PanelLeftIcon />
              </Button>
              <Button size="icon-xs" variant="outline" aria-label="Create">
                <PlusIcon />
              </Button>
            </div>

            <Input
              aria-label="Quick Search"
              className="data-source-search [--bh-input-width:100%]"
              hasHelperText={false}
              hasLabel={false}
              leadingIcon={<SearchIcon aria-hidden="true" />}
              placeholder="Quick Search"
              readOnly
              size="md"
              value=""
            />

            <nav className="data-source-nav" aria-label="Reference navigation">
              {dataSourceNavItems.map(({ icon: Icon, label }) => (
                <a href="#background-data-source-browser" key={label}>
                  <Icon aria-hidden="true" />
                  <span>{label}</span>
                </a>
              ))}
            </nav>

            <section className="data-source-pinned">
              <div className="data-source-pinned-title">
                <span>Pinned</span>
                <ChevronDownIcon aria-hidden="true" />
              </div>
              <div className="data-source-pinned-list">
                {dataSourcePinnedItems.map((item, index) => (
                  <a
                    aria-current={index === 0 ? "page" : undefined}
                    href="#background-data-source-browser"
                    key={item}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </section>
          </aside>

          <main className="data-source-main">
            <div className="data-source-tabbar data-source-gap" data-gap="component">
              <button className="data-source-tab data-source-tab--icon" type="button">
                <ClockIcon aria-hidden="true" />
              </button>
              <button className="data-source-tab" type="button">
                <DatabaseIcon aria-hidden="true" />
                <span>Snowflake-T...</span>
                <XIcon aria-hidden="true" />
              </button>
              <button className="data-source-tab" type="button">
                <FolderIcon aria-hidden="true" />
                <span>Quarterly P&amp;L</span>
                <XIcon aria-hidden="true" />
              </button>
            </div>

            <div className="data-source-recent-menu data-source-gap" data-gap="component">
              <p>Recently viewed</p>
              {dataSourceRecentItems.map(({ active, icon: Icon, label }) => (
                <button
                  className={cn("data-source-recent-row", active && "is-active")}
                  key={label}
                  type="button"
                >
                  <Icon aria-hidden="true" />
                  <span>{label}</span>
                  {active ? <ChevronRightIcon aria-hidden="true" /> : null}
                </button>
              ))}
            </div>

            <section className="data-source-detail" aria-label="Snowflake data source">
              <p className="data-source-section-label">Data</p>
              <div className="data-source-source-header">
                <span className="data-source-snowflake data-source-gap" data-gap="image asset" aria-hidden="true">
                  <SparklesIcon />
                </span>
                <div>
                  <h3>Snowflake-TPCH100</h3>
                  <p>Snowflake</p>
                </div>
                <span className="data-source-status" aria-label="Connected" />
              </div>

              <button className="data-source-secret-button" type="button">
                Configuration &amp; Stored secrets
              </button>

              <section className="data-source-datasets">
                <h4>Datasets</h4>
                <div className="data-source-dataset-panel data-source-gap" data-gap="component">
                  {dataSourceDatasetRows.map((row) => (
                    <label className="data-source-dataset-row" key={row.label}>
                      <Checkbox aria-label={row.label} />
                      <span>
                        <strong>{row.label}</strong>
                        <span>{row.description}</span>
                      </span>
                    </label>
                  ))}
                </div>
                <p className="data-source-dataset-count">3 datasets</p>
              </section>
            </section>
          </main>
        </div>
      </div>
    </div>
  )
}

function OrderShipmentTimelineBackgroundDetailed() {
  return (
    <div
      aria-label="Order Shipment Timeline Background"
      className="shipment-background-canvas"
      role="group"
    >
      <div
        aria-hidden="true"
        className="shipment-soft-fade shipment-soft-fade--top shipment-missing"
      />
      <div
        aria-hidden="true"
        className="shipment-soft-fade shipment-soft-fade--bottom shipment-missing"
      />
      <span
        aria-hidden="true"
        className="shipment-token-marker shipment-missing"
      />

      <section className="shipment-shell shipment-missing">
        <header className="shipment-toolbar">
          <Badge badgeStyle="light" color="golden" size="lg">
            Open
          </Badge>
          <div className="shipment-toolbar-actions">
            <Button size="sm" variant="outline">
              <HandPointerIcon data-icon="inline-start" />
              Hold
            </Button>
            <Button size="sm" variant="outline">
              <PencilLineIcon data-icon="inline-start" />
              Edit
            </Button>
            <Button
              aria-label="More order actions"
              size="icon-sm"
              variant="outline"
            >
              <MoreHorizontalIcon />
            </Button>
          </div>
        </header>

        <div className="shipment-layout">
          <div className="shipment-order-column">
            <OrderSummaryPanel />
            <ShippingPanel />
            <FulfillmentPanel />
          </div>
          <ShipmentTimelinePanel />
        </div>
      </section>
    </div>
  )
}

function OrderSummaryPanel() {
  return (
    <article className="shipment-panel shipment-panel--order shipment-missing">
      <PanelChevron />
      <div className="shipment-order-table">
        <Table columns={orderLineColumns} rows={orderLineRows} size="sm" />
      </div>
      <div className="shipment-totals">
        <ShipmentTotalRow label="Subtotal" value="£69.99" />
        <ShipmentTotalRow label="Discounts" value="£0.00" />
        <ShipmentTotalRow label="UK - Static - Royal Mail" value="£0.00" />
        <ShipmentTotalRow emphasized label="Order Total" value="£69.99" />
      </div>
    </article>
  )
}

function ShipmentTotalRow({
  emphasized = false,
  label,
  value,
}: {
  emphasized?: boolean
  label: string
  value: string
}) {
  return (
    <div
      className={cn(
        "shipment-total-row",
        emphasized && "shipment-total-row--emphasized"
      )}
    >
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}

function ShippingPanel() {
  return (
    <article className="shipment-panel shipment-panel--shipping shipment-missing">
      <PanelChevron />
      <div>
        <h3>Royal Mail</h3>
        <p>
          <span>Special Shipping</span>
          <span aria-hidden="true">·</span>
          <Tag icon={<TruckIcon />} size="md" type="icon">
            Service: Standard
          </Tag>
        </p>
      </div>
    </article>
  )
}

function FulfillmentPanel() {
  return (
    <article className="shipment-panel shipment-panel--fulfillment shipment-missing">
      <PanelChevron />
      <div className="shipment-fulfillment-meta">
        <div>
          <span>Shipment Status</span>
          <Badge badgeStyle="light" color="golden">
            Waiting
          </Badge>
        </div>
        <div>
          <span>Fulfillment Location</span>
          <strong>
            <MapPinIcon aria-hidden="true" />
            Milton Keynes, UK
          </strong>
        </div>
        <div>
          <span>Fulfillment Service</span>
          <strong>
            <PackageIcon aria-hidden="true" />
            Standard
          </strong>
        </div>
        <div>
          <span>Date Shipped</span>
          <strong>
            <CalendarIcon aria-hidden="true" />
            Mar 10, 2026
          </strong>
        </div>
      </div>
      <div className="shipment-fulfillment-details">
        <div>
          <span>Shipment Method</span>
          <strong>-</strong>
        </div>
        <div>
          <span>Carrier Tracking</span>
          <strong>-</strong>
        </div>
        <div>
          <span>Estimated Delivery</span>
          <strong>-</strong>
        </div>
        <div
          aria-label="Missing shipment document preview asset"
          className="shipment-document-preview shipment-missing"
        />
      </div>
    </article>
  )
}

function PanelChevron() {
  return (
    <span aria-hidden="true" className="shipment-panel-chevron">
      <ChevronDownIcon />
    </span>
  )
}

function ShipmentTimelinePanel() {
  return (
    <aside className="shipment-timeline-panel">
      <h3>Timeline</h3>
      <div className="shipment-selector-row">
        <button
          aria-pressed="true"
          className="shipment-selector-card shipment-missing"
          type="button"
        >
          <strong>All</strong>
          <span>2 shipments</span>
        </button>
        <button className="shipment-selector-card shipment-missing" type="button">
          <strong>Shipment 1</strong>
          <span>Est. dispatch: Today</span>
        </button>
        <button className="shipment-selector-card shipment-missing" type="button">
          <strong>Shipment 2</strong>
          <span>Est. dispatch: Tomorrow</span>
        </button>
      </div>

      <div className="shipment-note-shell shipment-missing">
        <Textarea
          aria-label="Add shipment note"
          className="shipment-note-textarea-root"
          hasHelperText={false}
          hasLabel={false}
          placeholder="Add note..."
          readOnly
          rows={2}
          state="placeholder"
          textareaClassName="shipment-note-textarea"
        />
        <Button aria-label="Send note" size="icon-sm" variant="soft">
          <SendIcon />
        </Button>
      </div>

      <div className="shipment-timeline shipment-missing">
        <TimelineSectionLabel>IN-PROGRESS</TimelineSectionLabel>
        <TimelineEvent
          icon={<TruckIcon aria-hidden="true" />}
          tone="brand"
          time="Just now"
        >
          <div className="shipment-event-heading">
            <strong>Shipment</strong>
            <Badge badgeStyle="light" color="blue" size="lg">
              In-Progress
            </Badge>
          </div>
          <div className="shipment-event-copy">
            <span>Delivery by:</span>
            <CarrierMark />
            <strong>Royal Mail (Standard)</strong>
          </div>
          <p>Estimated dispatch: Today</p>
          <p>Estimated delivery: 2-3 business days</p>
          <NestedShipmentBlock />
        </TimelineEvent>

        <TimelineSectionLabel>COMPLETED</TimelineSectionLabel>
        <TimelineHiddenRow />
        <TimelineEvent
          icon={<CheckIcon aria-hidden="true" />}
          tone="success"
          time="Mar 10, 2026 · 10:20 am"
        >
          <div className="shipment-event-heading">
            <strong>Order created</strong>
          </div>
          <p>UK#2337 created via Shopify</p>
        </TimelineEvent>
      </div>

      <section className="shipment-customer-card" aria-label="Customer">
        <h3>Customer</h3>
        <p>
          <Avatar size="sm">
            <AvatarFallback size="sm">E</AvatarFallback>
          </Avatar>
          Elaine Fernandez
        </p>
        <p>mariana@happymammoth.co</p>
      </section>
    </aside>
  )
}

function TimelineSectionLabel({ children }: { children: React.ReactNode }) {
  return <div className="shipment-timeline-section-label">{children}</div>
}

function TimelineEvent({
  children,
  icon,
  time,
  tone,
}: {
  children: React.ReactNode
  icon: React.ReactNode
  time: string
  tone: "brand" | "success"
}) {
  return (
    <article className="shipment-timeline-event">
      <span
        aria-hidden="true"
        className={cn("shipment-timeline-node", `shipment-timeline-node--${tone}`)}
      >
        {icon}
      </span>
      <div className="shipment-event-body">{children}</div>
      <time>{time}</time>
    </article>
  )
}

function TimelineHiddenRow() {
  return (
    <div className="shipment-hidden-row">
      <span aria-hidden="true" />
      <a href="#background-order-shipment-timeline">6 items hidden</a>
    </div>
  )
}

function CarrierMark() {
  return (
    <span
      aria-label="Missing Royal Mail carrier mark"
      className="shipment-carrier-mark shipment-missing"
      role="img"
    >
      <PackageIcon aria-hidden="true" />
    </span>
  )
}

function NestedShipmentBlock() {
  return (
    <div className="shipment-nested-block">
      <div className="shipment-nested-heading">
        <TruckIcon aria-hidden="true" />
        <strong>Shipment 1</strong>
      </div>
      <ShipmentStep checked label="Carrier: Royal Mail (Standard)" muted />
      <ShipmentStep checked label="Shipping label generated" muted />
      <ShipmentStep label="Packing in progress" />
      <div className="shipment-nested-heading shipment-nested-heading--second">
        <TruckIcon aria-hidden="true" />
        <strong>Shipment 2</strong>
      </div>
    </div>
  )
}

function ShipmentStep({
  checked = false,
  label,
  muted = false,
}: {
  checked?: boolean
  label: string
  muted?: boolean
}) {
  return (
    <div className={cn("shipment-step", muted && "shipment-step--muted")}>
      <span aria-hidden="true">
        {checked ? <CheckIcon /> : <CircleDotIcon />}
      </span>
      <span>{label}</span>
    </div>
  )
}

const modelCatalogRows = [
  {
    accent: "neutral",
    model: "GPT-4.2",
    provider: "OpenAI",
    task: "Code Gen",
  },
  {
    accent: "red",
    model: "Claude Opus 4.0",
    provider: "Anthropic",
    task: "Complex reasoning",
  },
  {
    accent: "google",
    model: "Gemini Pro",
    provider: "Google",
    task: "Document analysis",
  },
  {
    accent: "blue",
    model: "Llama 3",
    provider: "Meta",
    task: "Cost control",
  },
]

const modelOverviewMetrics = [
  { label: "Release date", value: "Nov 18, 2025" },
  { label: "Context window", value: "256k tokens" },
  { label: "Latency", value: "1.1s" },
]

const modelOverviewProperties = [
  { label: "Created Date in Platform", value: "Feb 12, 2026" },
  { label: "Best task", value: "Data Analysis" },
  { label: "Provider", value: "Mistral AI" },
]

const mistralMarkPixels = [
  { color: "gold", x: 1, y: 1 },
  { color: "gold", x: 5, y: 1 },
  { color: "gold", x: 1, y: 2 },
  { color: "amber", x: 2, y: 2 },
  { color: "amber", x: 4, y: 2 },
  { color: "gold", x: 5, y: 2 },
  { color: "amber", x: 1, y: 3 },
  { color: "amber", x: 2, y: 3 },
  { color: "ink", x: 3, y: 3 },
  { color: "amber", x: 4, y: 3 },
  { color: "amber", x: 5, y: 3 },
  { color: "red", x: 1, y: 4 },
  { color: "red", x: 2, y: 4 },
  { color: "red", x: 4, y: 4 },
  { color: "red", x: 5, y: 4 },
  { color: "red", x: 0, y: 5 },
  { color: "red", x: 1, y: 5 },
  { color: "red", x: 2, y: 5 },
  { color: "red", x: 3, y: 5 },
  { color: "red", x: 4, y: 5 },
  { color: "red", x: 5, y: 5 },
]

function ModelOverviewBackground() {
  return (
    <div
      aria-label="Model Overview Background"
      className="model-overview-canvas"
      role="group"
    >
      <ModelCatalogBackdrop />

      <article
        className="model-overview-modal model-overview-gap"
        data-gap="component"
      >
        <header className="model-overview-header">
          <h3>Model overview</h3>
          <Button
            aria-label="Close model overview"
            className="model-overview-close"
            size="icon-xl"
            type="button"
            variant="outline"
          >
            <XIcon />
          </Button>
        </header>

        <section className="model-overview-identity">
          <span
            aria-label="Temporary Mistral logo approximation"
            className="model-overview-logo-ring model-overview-gap"
            data-gap="icon asset"
            role="img"
          >
            <MistralApproxMark />
          </span>
          <div className="model-overview-identity__copy">
            <h4>Mistral Large</h4>
            <p>Mistral AI</p>
          </div>
        </section>

        <section className="model-overview-body">
          <p>
            Mistral Large is a powerful language model optimized for reasoning and
            structured data analysis. It delivers strong performance on analytical
            tasks while maintaining efficient latency for large-scale AI workflows.
          </p>
        </section>

        <section
          aria-label="Accuracy metric"
          className="model-overview-accuracy model-overview-gap"
          data-gap="component"
        >
          <div>
            <h5>Accuracy</h5>
            <p>StructuredQA benchmark</p>
          </div>
          <strong>96%</strong>
        </section>

        <section
          aria-label="Model metrics"
          className="model-overview-stat-grid"
        >
          {modelOverviewMetrics.map((metric) => (
            <ModelMetricCard key={metric.label} {...metric} />
          ))}
        </section>

        <dl
          aria-label="Model details"
          className="model-overview-properties model-overview-gap"
          data-gap="component"
        >
          {modelOverviewProperties.map((property) => (
            <ModelPropertyRow key={property.label} {...property} />
          ))}
        </dl>
      </article>
    </div>
  )
}

function ModelCatalogBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="model-overview-backdrop model-overview-gap"
      data-gap="token"
    >
      <div className="model-overview-catalog">
        <div
          className="model-overview-hero-card model-overview-gap"
          data-gap="image asset"
        >
          <div className="model-overview-hero-scene">
            <span className="model-overview-hero-mist" />
            <MistralApproxMark variant="ghost" />
          </div>
        </div>

        <div className="model-overview-search-row model-overview-gap">
          <SearchIcon />
          <span>Search</span>
        </div>

        <div className="model-overview-list-head">
          <span>Model</span>
          <span>Task</span>
        </div>

        <div className="model-overview-list">
          {modelCatalogRows.map((row) => (
            <div className="model-overview-list-row" key={row.model}>
              <span
                className="model-overview-provider-dot model-overview-gap"
                data-accent={row.accent}
              />
              <span>
                <strong>{row.model}</strong>
                <small>{row.provider}</small>
              </span>
              <span>{row.task}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function MistralApproxMark({
  variant = "default",
}: {
  variant?: "default" | "ghost"
}) {
  return (
    <span className="model-overview-mark" data-variant={variant}>
      {mistralMarkPixels.map((pixel) => (
        <span
          className="model-overview-mark__pixel"
          data-color={pixel.color}
          key={`${pixel.x}-${pixel.y}-${pixel.color}`}
          style={{ gridColumn: pixel.x + 1, gridRow: pixel.y }}
        />
      ))}
    </span>
  )
}

function ModelMetricCard({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <article className="model-overview-stat-card model-overview-gap">
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  )
}

function ModelPropertyRow({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <div className="model-overview-property-row">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}

function SchoolAssignmentsBackground() {
  return (
    <div
      aria-label="School Assignments Background"
      className="school-assignments-canvas dark"
      role="group"
    >
      <article className="school-app-window school-gap" data-gap="layout">
        <aside className="school-sidebar school-gap" data-gap="component">
          <div className="school-sidebar__top">
            <div className="school-brand-row">
              <span
                aria-hidden="true"
                className="school-brand-mark school-gap school-gap--quiet"
                data-gap="icon asset"
              >
                <LayersIcon />
              </span>
              <span>Cypress High School</span>
            </div>

            <button
              className="school-class-switch school-gap"
              data-gap="component"
              type="button"
            >
              <span
                aria-hidden="true"
                className="school-subject-mark school-gap school-gap--quiet"
                data-gap="icon asset"
              >
                <BriefcaseIcon />
              </span>
              <span>English 8B - Period 2</span>
              <ChevronDownIcon aria-hidden="true" />
            </button>

            <Menu
              aria-label="School navigation"
              className="school-nav-menu school-gap"
              data-gap="component"
              role="navigation"
              width="auto"
            >
              {schoolNavItems.map(({ active, icon: Icon, label }) => (
                <MenuItem
                  className={cn("school-nav-item", active && "is-active")}
                  key={label}
                  state={active ? "hover" : undefined}
                >
                  <MenuItemIcon
                    className="school-nav-icon school-gap school-gap--quiet"
                    data-gap="icon asset"
                  >
                    <Icon />
                  </MenuItemIcon>
                  <MenuItemText>
                    <MenuItemTitle>{label}</MenuItemTitle>
                  </MenuItemText>
                </MenuItem>
              ))}
            </Menu>

            <section className="school-students school-gap" data-gap="component">
              <div className="school-students__header">
                <span>Students</span>
                <span>23</span>
              </div>
              <Input
                className="school-search-input [--bh-input-width:100%]"
                hasHelperText={false}
                hasLabel={false}
                kind="shortcut"
                leadingIcon={<SearchIcon />}
                placeholder="Search students..."
                readOnly
                shortcut="S"
                size="md"
                variant="soft"
              />
              <div className="school-student-list">
                {schoolStudents.map((student) => (
                  <div className="school-student-row" key={`${student.name}-${student.score}`}>
                    <Avatar className="school-student-avatar" size="sm">
                      <AvatarFallback className="school-student-avatar__fallback" size="sm">
                        {student.initial}
                      </AvatarFallback>
                    </Avatar>
                    <span className="school-student-name">{student.name}</span>
                    <span className="school-student-score">{student.score}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="school-sidebar__bottom">
            <Button className="school-new-button" size="lg" variant="white">
              <PlusIcon data-icon="inline-start" />
              New assignment
            </Button>
            <div
              className="school-account-row school-gap"
              data-gap="image asset"
            >
              <Avatar className="school-account-avatar" size="sm">
                <AvatarFallback className="school-account-avatar__fallback" size="sm">
                  OK
                </AvatarFallback>
              </Avatar>
              <span>Oguz Yagiz Kara</span>
            </div>
          </div>
        </aside>

        <main className="school-main">
          <header className="school-main-header">
            <div>
              <h3>Assignments <span>(4)</span></h3>
              <p>
                <BriefcaseIcon
                  aria-hidden="true"
                  className="school-gap school-gap--quiet"
                  data-gap="icon asset"
                />
                English 8B - Period 2
              </p>
            </div>
            <Button className="school-header-button" size="lg" variant="white">
              <PlusIcon data-icon="inline-start" />
              New assignment
              <kbd>N</kbd>
            </Button>
          </header>

          <section className="school-content">
            <div className="school-toolbar">
              <Input
                className="school-assignment-search [--bh-input-width:360px]"
                hasHelperText={false}
                hasLabel={false}
                leadingIcon={<SearchIcon />}
                placeholder="Search assignments..."
                readOnly
                size="md"
                variant="soft"
              />

              <div className="school-toolbar__right">
                <button
                  className="school-type-filter school-gap"
                  data-gap="component"
                  type="button"
                >
                  <Grid2X2Icon aria-hidden="true" />
                  <span>Type: All</span>
                </button>
                <div
                  aria-label="Assignment view mode"
                  className="school-view-switch school-gap"
                  data-gap="component"
                  role="group"
                >
                  <button aria-label="Calendar view" type="button">
                    <CalendarIcon aria-hidden="true" />
                  </button>
                  <button aria-label="Table view" className="is-active" type="button">
                    <Grid2X2Icon aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <SchoolAssignmentsTable />
          </section>
        </main>
      </article>
    </div>
  )
}

function SchoolAssignmentsTable() {
  return (
    <div className="school-table school-gap" data-gap="component">
      <div className="school-table__header" role="row">
        <span>Name</span>
        <span>Submissions</span>
        <span>Status</span>
        <span>Type</span>
        <span>Avg. Grade Level</span>
        <span>Created</span>
        <span />
      </div>

      {schoolAssignmentRows.map((row, index) => (
        <div className="school-table__row" key={row.name} role="row">
          <span className="school-assignment-name">{row.name}</span>
          <span>{row.submissions}</span>
          <span>
            <SchoolStatusBadge status={row.status} />
          </span>
          <span>
            <SchoolTypeBadge type={row.type} />
          </span>
          <span>
            <span className="school-grade-cell">
              <span data-score={row.grade < 80 ? "low" : "ok"} />
              {row.grade}
            </span>
          </span>
          <span>{row.created}</span>
          <span className="school-table-actions">
            {index === 1 ? <PencilLineIcon aria-hidden="true" /> : "..."}
          </span>
        </div>
      ))}
    </div>
  )
}

function SchoolStatusBadge({ status }: { status: SchoolAssignmentStatus }) {
  const statusMeta: Record<
    SchoolAssignmentStatus,
    { color: "green" | "neutral" | "golden"; icon: React.ElementType }
  > = {
    Assessed: { color: "green", icon: CheckIcon },
    Draft: { color: "neutral", icon: CircleDotIcon },
    Processing: { color: "neutral", icon: ClockIcon },
    Warning: { color: "golden", icon: InfoIcon },
  }
  const { color, icon: Icon } = statusMeta[status]

  return (
    <Badge
      badgeStyle="light"
      className="school-status-badge school-gap school-gap--quiet"
      color={color}
      data-gap="icon asset"
      size="lg"
    >
      <Icon aria-hidden="true" />
      {status}
    </Badge>
  )
}

function SchoolTypeBadge({ type }: { type: SchoolAssignmentType }) {
  const typeMeta: Record<
    SchoolAssignmentType,
    { color: "golden" | "green" | "purple"; icon: React.ElementType }
  > = {
    Essay: { color: "green", icon: LayersIcon },
    Research: { color: "purple", icon: SearchIcon },
    "Short Response": { color: "golden", icon: PencilLineIcon },
  }
  const { color, icon: Icon } = typeMeta[type]

  return (
    <Badge
      badgeStyle="light"
      className="school-type-badge school-gap school-gap--quiet"
      color={color}
      data-gap="icon asset"
      size="lg"
    >
      <Icon aria-hidden="true" />
      {type}
    </Badge>
  )
}

const refundSimulationSteps = [
  "Booking #4892 located",
  "Cancellation policy reviewed",
  "Refund eligibility confirmed",
  "$487 refunded to card",
  "Confirmation email sent",
  "Done",
]

function RefundSimulationBackground() {
  return (
    <div
      aria-label="Refund Simulation Background"
      className="refund-simulation-canvas refund-simulation-gap"
      data-gap="token"
      role="group"
    >
      <article
        className="refund-simulation-shell refund-simulation-gap"
        data-gap="layout"
      >
        <h3>Simulations</h3>

        <section
          aria-label="Refund simulation conversation"
          className="refund-conversation-card refund-simulation-gap"
          data-gap="component"
        >
          <div className="refund-message refund-message--customer">
            <RefundAvatar kind="customer" />
            <div className="refund-message__body">
              <h4>Customer</h4>
              <p>My stay was cancelled last minute. I need a full refund</p>
            </div>
          </div>

          <RefundProgressTimeline />

          <div className="refund-message refund-message--agent">
            <RefundAvatar kind="agent" />
            <div className="refund-message__body">
              <h4>Agent</h4>
              <p>
                Refund of $487 issued to card <CardDots /> 4242. Arrives in 3-5
                business days. Confirmation sent.
              </p>
            </div>
          </div>
        </section>
      </article>
    </div>
  )
}

function RefundAvatar({ kind }: { kind: "agent" | "customer" }) {
  if (kind === "agent") {
    return (
      <Avatar
        className="refund-avatar refund-avatar--agent refund-simulation-gap"
        data-gap="image asset"
        size="sm"
      >
        <AvatarFallback className="refund-avatar__fallback" size="sm">
          <span className="refund-agent-mosaic" aria-hidden="true">
            {Array.from({ length: 9 }).map((_, index) => (
              <span key={index} />
            ))}
          </span>
        </AvatarFallback>
      </Avatar>
    )
  }

  return (
    <Avatar
      className="refund-avatar refund-avatar--customer refund-simulation-gap"
      data-gap="icon asset"
      size="sm"
    >
      <AvatarFallback className="refund-avatar__fallback" size="sm">
        <UserIcon aria-hidden="true" />
      </AvatarFallback>
    </Avatar>
  )
}

function RefundProgressTimeline() {
  return (
    <div
      aria-label="Refund progress"
      className="refund-progress-card refund-simulation-gap"
      data-gap="component"
      role="list"
    >
      {refundSimulationSteps.map((label, index) => {
        const isLast = index === refundSimulationSteps.length - 1
        const isRefundStep = label === "$487 refunded to card"

        return (
          <div className="refund-progress-row" data-current={isLast} key={label} role="listitem">
            <span className="refund-progress-marker" aria-hidden="true">
              <CheckIcon />
            </span>
            <span className="refund-progress-label">
              {isRefundStep ? (
                <>
                  {label} <CardDots /> 4242
                </>
              ) : (
                label
              )}
            </span>
          </div>
        )
      })}
    </div>
  )
}

function CardDots() {
  return (
    <span className="refund-card-dots" aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
    </span>
  )
}

function InvestorProfileBackground() {
  return (
    <div
      aria-label="Investor Profile Background"
      className="investor-background-canvas"
      role="group"
    >
      <article className="investor-profile-shell investor-gap" data-gap="token">
        <h3>Investor Profile</h3>

        <section
          className="investor-profile-card investor-gap"
          data-gap="layout"
        >
          <header className="investor-profile-card__header">
            <span
              aria-label="Avatar image asset missing"
              className="investor-avatar investor-gap"
              data-gap="image asset"
              role="img"
            >
              <Avatar size="xl">
                <AvatarFallback size="xl">SA</AvatarFallback>
              </Avatar>
            </span>

            <div className="investor-name-row">
              <h4>Sam Altman</h4>
              <span
                aria-label="Verified badge icon asset missing"
                className="investor-verified-mark investor-gap"
                data-gap="icon asset"
                role="img"
              >
                <BadgeCheckIcon aria-hidden="true" />
              </span>
            </div>

            <p>
              CEO &amp; Co-Founder of{" "}
              <span
                aria-label="OpenAI icon asset missing"
                className="investor-openai-mark investor-gap"
                data-gap="icon asset"
                role="img"
              >
                <SparklesIcon aria-hidden="true" />
              </span>{" "}
              OpenAI
            </p>
          </header>

          <div className="investor-summary-card investor-gap" data-gap="component">
            <dl className="investor-fact-grid">
              <InvestorFact
                label="Past Company"
                mark={
                  <span
                    aria-label="YC icon asset missing"
                    className="investor-brand-mark investor-brand-mark--yc investor-gap"
                    data-gap="icon asset"
                    role="img"
                  >
                    Y
                  </span>
                }
                value="YC Combinator"
              />
              <InvestorFact
                label="School"
                mark={
                  <span
                    aria-label="Stanford icon asset missing"
                    className="investor-brand-mark investor-brand-mark--stanford investor-gap"
                    data-gap="icon asset"
                    role="img"
                  >
                    S
                  </span>
                }
                value="Stanford University"
              />
            </dl>

            <div className="investor-ai-summary">
              <span>AI Summary</span>
              <p>
                Visionary entrepreneur, investor, and CEO of OpenAI, known for
                advancing artificial intelligence. Former Y Combinator presiden...
              </p>
            </div>
          </div>

          <div className="investor-profile-actions">
            <Button className="investor-profile-primary" size="xl">
              Explore profile
            </Button>
            <Button
              className="investor-profile-secondary"
              size="xl"
              variant="outline"
            >
              Get email
            </Button>
          </div>
        </section>
      </article>
    </div>
  )
}

function InvestorFact({
  label,
  mark,
  value,
}: {
  label: string
  mark: React.ReactNode
  value: string
}) {
  return (
    <div className="investor-fact">
      <dt>{label}</dt>
      <dd>
        {mark}
        <span>{value}</span>
      </dd>
    </div>
  )
}

const mcpSidebarItems = [
  { icon: UserIcon, label: "Account" },
  { icon: EyeIcon, label: "Preferences" },
  { icon: CreditCardIcon, label: "Plan & Billing" },
  { icon: UsersIcon, label: "Team" },
  { active: true, icon: Code2Icon, label: "MCP" },
] satisfies Array<{
  active?: boolean
  icon: React.ElementType
  label: string
}>

type McpToolOption = {
  id: "claude" | "lovable" | "cursor" | "codex" | "other"
  label: string
  selected?: boolean
}

const mcpToolOptions: McpToolOption[] = [
  { id: "claude", label: "Claude Code", selected: true },
  { id: "lovable", label: "Lovable" },
  { id: "cursor", label: "Cursor" },
  { id: "codex", label: "Codex" },
  { id: "other", label: "Other" },
]

const mcpSteps = [
  {
    body: "Open a terminal and run this command to add Mobbin as an MCP server.",
    title: "Run the setup command",
  },
  {
    body: "On first use, a browser window will open automatically. Sign in with your Mobbin account to authorize access.",
    command: true,
    title: "Authorize",
  },
  {
    body: "MCP is now connected and ready to be used.",
    title: "All done!",
  },
]

function McpSettingsBackground() {
  return (
    <div
      aria-label="MCP Settings Background"
      className="mcp-settings-canvas"
      role="group"
    >
      <section
        className="mcp-settings-shell mcp-gap"
        data-gap="layout/composition pattern"
      >
        <McpBrandMark />

        <nav aria-label="Account settings" className="mcp-settings-nav">
          {mcpSidebarItems.map(({ active, icon: Icon, label }) => (
            <div
              className={cn(
                "mcp-settings-nav__item",
                active && "is-active"
              )}
              key={label}
            >
              <span
                className="mcp-nav-icon mcp-gap mcp-gap--quiet"
                data-gap="icon asset"
              >
                <Icon aria-hidden="true" />
              </span>
              <span>{label}</span>
            </div>
          ))}
        </nav>

        <div className="mcp-account-avatar mcp-gap" data-gap="image asset">
          <Avatar size="lg">
            <AvatarFallback className="mcp-account-avatar__fallback" size="lg">
              MB
            </AvatarFallback>
          </Avatar>
          <span className="mcp-account-badge">
            <Code2Icon aria-hidden="true" />
          </span>
        </div>

        <main className="mcp-settings-content">
          <header className="mcp-page-intro">
            <h3>MCP</h3>
            <p>Connect your AI agents directly to Mobbin.</p>
            <span className="mcp-inline-link">See documentation</span>
          </header>

          <section className="mcp-connect-section">
            <h4>Connect tool</h4>
            <div className="mcp-tool-grid mcp-gap" data-gap="component">
              {mcpToolOptions.map((tool) => (
                <McpToolCard key={tool.id} {...tool} />
              ))}
            </div>
            <p>
              You can also connect non-coding tools like ChatGPT and Claude, see
              all <span className="mcp-inline-link">supported clients</span>.
            </p>
          </section>

          <section className="mcp-setup-steps mcp-gap" data-gap="component">
            {mcpSteps.map((step, index) => (
              <McpSetupStep
                key={step.title}
                number={index + 1}
                {...step}
              />
            ))}
          </section>
        </main>
      </section>
    </div>
  )
}

function McpBrandMark() {
  return (
    <span
      aria-label="Mobbin brand mark placeholder"
      className="mcp-brand-mark mcp-gap"
      data-gap="icon asset"
      role="img"
    >
      <span />
      <span />
      <span />
    </span>
  )
}

function McpToolCard({
  id,
  label,
  selected,
}: McpToolOption) {
  const isSelected = selected === true

  return (
    <button
      aria-pressed={isSelected}
      className={cn("mcp-tool-card", isSelected && "is-selected")}
      type="button"
    >
      <span className="mcp-tool-icon mcp-gap" data-gap="icon asset">
        <span data-tool-icon={id} />
      </span>
      <span>{label}</span>
    </button>
  )
}

function McpSetupStep({
  body,
  command = false,
  number,
  title,
}: {
  body: string
  command?: boolean
  number: number
  title: string
}) {
  return (
    <article className="mcp-step">
      <span className="mcp-step__number">{number}</span>
      <div className="mcp-step__content">
        <h5>{title}</h5>
        <p>{body}</p>
        {command ? (
          <div className="mcp-command-card mcp-gap" data-gap="component">
            <code>
              <span>claude mcp add mobbin {"\\"}</span>
              <span>--transport http https://api.mobbin.com/mcp</span>
            </code>
            <Button className="mcp-copy-button" size="lg">
              Copy
            </Button>
          </div>
        ) : null}
      </div>
    </article>
  )
}

const shipmentEvents = [
  { icon: PackageIcon, label: "Order packed", meta: "Oct 26, 10:12 AM" },
  { icon: TruckIcon, label: "Shipment 1 in transit", meta: "Oct 27, 8:30 AM" },
  { icon: CalendarIcon, label: "Delivery scheduled", meta: "Oct 29, 2:00 PM" },
  { icon: UserCheckIcon, label: "Customer notified", meta: "2 hidden updates" },
]

function OrderShipmentTimelineBackgroundAltDraft() {
  return (
    <div
      aria-label="Order Shipment Timeline Background"
      className="shipment-canvas"
      role="group"
    >
      <section
        className="shipment-workspace shipment-gap"
        data-gap="layout/composition pattern"
      >
        <header className="shipment-header">
          <div>
            <span className="shipment-kicker">Order #BH-2048</span>
            <h3>Banisher Health Supplement</h3>
          </div>
          <Badge badgeStyle="light" color="green" size="lg">
            Fulfillment active
          </Badge>
        </header>

        <div className="shipment-layout">
          <main className="shipment-main-column">
            <section className="shipment-panel shipment-gap" data-gap="component">
              <div className="shipment-panel__header">
                <h4>Items</h4>
                <Badge badgeStyle="light" color="neutral">
                  1 item
                </Badge>
              </div>
              <Table columns={orderLineColumns} rows={orderLineRows} size="lg" />
            </section>

            <section className="shipment-panel shipment-gap" data-gap="component">
              <div className="shipment-panel__header">
                <h4>Internal note</h4>
                <Badge badgeStyle="light" color="sky">
                  Team
                </Badge>
              </div>
              <div className="shipment-note-composer shipment-gap" data-gap="component">
                <p>Customer asked for delivery confirmation after dispatch.</p>
                <Button size="icon-lg" variant="outline" aria-label="Send note">
                  <SendIcon />
                </Button>
              </div>
            </section>
          </main>

          <aside className="shipment-side-column">
            <div className="shipment-selector shipment-gap" data-gap="component">
              {["All", "Shipment 1", "Shipment 2"].map((label, index) => (
                <button
                  aria-pressed={index === 1}
                  className={index === 1 ? "is-active" : undefined}
                  key={label}
                  type="button"
                >
                  {label}
                </button>
              ))}
            </div>

            <section className="shipment-timeline shipment-gap" data-gap="component">
              {shipmentEvents.map(({ icon: Icon, label, meta }, index) => (
                <article className="shipment-timeline-row" key={label}>
                  <span className="shipment-timeline-marker">
                    <Icon aria-hidden="true" />
                  </span>
                  <div>
                    <h5>{label}</h5>
                    <p>{meta}</p>
                  </div>
                  {index < shipmentEvents.length - 1 ? (
                    <span className="shipment-timeline-rail" aria-hidden="true" />
                  ) : null}
                </article>
              ))}
            </section>

            <div className="shipment-attachment shipment-gap" data-gap="image asset">
              <ImageIcon aria-hidden="true" />
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}

const emailRecipients = [
  { initials: "S", name: "Shadcn", tone: "fuchsia" },
  { initials: "M", name: "Mehdi", tone: "neutral" },
] satisfies Array<{
  initials: string
  name: string
  tone: "fuchsia" | "neutral" | "sky"
}>

function ComposeEmailBackground() {
  return (
    <div
      aria-label="Compose Email Background"
      className="email-compose-canvas"
      role="group"
    >
      <article className="email-composer email-compose-gap" data-gap="token">
        <header className="email-composer__header">
          <div className="email-composer__title">
            <span className="email-title-icon" aria-hidden="true">
              <MailIcon />
            </span>
            <h3>Compose email</h3>
          </div>
          <Button
            aria-label="Close compose email"
            className="email-close-button"
            size="icon-lg"
            variant="outline"
          >
            <XIcon />
          </Button>
        </header>

        <div className="email-address-grid">
          <span className="email-address-label">FROM</span>
          <div className="email-address-row">
            <EmailPersonChip initials="RO" name="Rico Oktananda" tone="sky" />
          </div>

          <span className="email-address-label">TO</span>
          <div className="email-address-row">
            {emailRecipients.map((recipient) => (
              <EmailPersonChip key={recipient.name} {...recipient} />
            ))}
            <span className="email-add-people email-compose-gap" data-gap="component">
              <UserPlusIcon aria-hidden="true" />
              Add people
            </span>
          </div>
        </div>

        <div className="email-editor" aria-label="Email body">
          <EmailEditorLine lineNumber={1}>
            Dear{" "}
            <EmailVariable tone="sky">{"{prospect first name}"}</EmailVariable>
          </EmailEditorLine>
          <EmailEditorLine lineNumber={2} />
          <EmailEditorLine lineNumber={3}>
            I noticed{" "}
            <EmailVariable tone="fuchsia">
              {"{prospect company name}"}
            </EmailVariable>{" "}
            doing exciting work.
          </EmailEditorLine>
          <EmailEditorLine lineNumber={4}>Your progress</EmailEditorLine>
          <EmailEditorLine lineNumber={5} />
          <EmailEditorLine lineNumber={6} muted>
            Press "/" for commands
          </EmailEditorLine>
          <EmailEditorLine lineNumber={7} />
          <EmailEditorLine lineNumber={8} />
        </div>

        <footer className="email-composer__footer">
          <div className="email-footer-actions">
            <Button
              aria-label="Add attachment or block"
              className="email-plus-button"
              size="icon-lg"
              variant="outline"
            >
              <PlusIcon />
            </Button>
            <button
              className="email-model-chip email-compose-gap"
              data-gap="icon asset"
              type="button"
            >
              <SparklesIcon aria-hidden="true" />
              Sonnet 4.5
            </button>
          </div>

          <div className="email-footer-send">
            <span className="email-draft-status">
              <span aria-hidden="true" />
              DRAFT
            </span>
            <div className="email-send-split email-compose-gap" data-gap="component">
              <Button className="email-send-button email-send-button--main" size="xl">
                Send
              </Button>
              <Button
                aria-label="Open send options"
                className="email-send-button email-send-button--menu"
                size="icon-xl"
              >
                <ChevronDownIcon />
              </Button>
            </div>
          </div>
        </footer>
      </article>
    </div>
  )
}

function EmailPersonChip({
  initials,
  name,
  tone,
}: {
  initials: string
  name: string
  tone: "fuchsia" | "neutral" | "sky"
}) {
  return (
    <span
      className="email-person-chip email-compose-gap"
      data-gap="component"
      data-tone={tone}
    >
      <Avatar className="email-person-avatar" size="sm">
        <AvatarFallback className="email-person-avatar__fallback" size="sm">
          {initials}
        </AvatarFallback>
      </Avatar>
      <span>{name}</span>
      <span
        aria-label="Verified badge placeholder"
        className="email-verified-mark email-compose-gap"
        data-gap="icon asset"
        data-tone={tone}
        role="img"
      >
        <CheckIcon aria-hidden="true" />
      </span>
    </span>
  )
}

function EmailEditorLine({
  children,
  lineNumber,
  muted = false,
}: {
  children?: React.ReactNode
  lineNumber: number
  muted?: boolean
}) {
  return (
    <div className={cn("email-editor-line", muted && "is-muted")}>
      <span className="email-editor-line__number">{lineNumber}</span>
      <p>{children}</p>
    </div>
  )
}

function EmailVariable({
  children,
  tone,
}: {
  children: React.ReactNode
  tone: "fuchsia" | "sky"
}) {
  return (
    <span
      className="email-variable email-compose-gap"
      data-gap="component"
      data-tone={tone}
    >
      {children}
    </span>
  )
}

const profileMenuItems = [
  {
    icon: BadgeCheckIcon,
    label: "Profile",
    selected: true,
  },
  {
    action: "plus",
    icon: MessageCircleIcon,
    label: "Community",
  },
  {
    action: "pro",
    icon: CreditCardIcon,
    label: "Subscription",
  },
  {
    icon: ToggleLeftIcon,
    label: "Settings",
  },
  {
    divider: true,
    icon: InfoIcon,
    label: "Help center",
  },
  {
    icon: LogOutIcon,
    label: "Sign out",
  },
] satisfies Array<{
  action?: "plus" | "pro"
  divider?: boolean
  icon: React.ElementType
  label: string
  selected?: boolean
}>

function ProfileMenuBackground() {
  return (
    <div
      aria-label="Profile Menu Background"
      className="profile-menu-canvas"
      role="group"
    >
      <div className="profile-menu-horizon" />
      <div
        aria-hidden="true"
        className="profile-menu-shell profile-menu-shell--back profile-menu-gap"
        data-gap="token"
      />
      <div
        aria-hidden="true"
        className="profile-menu-shell profile-menu-shell--mid profile-menu-gap"
        data-gap="layout"
      />

      <article className="profile-menu-panel">
        <ProfileAccountCard />

        <nav
          aria-label="Profile navigation"
          className="profile-menu-list profile-menu-gap profile-menu-gap--quiet"
          data-gap="component"
        >
          {profileMenuItems.map((item) => (
            <React.Fragment key={item.label}>
              {item.divider ? <div className="profile-menu-separator" /> : null}
              <ProfileMenuRow {...item} />
            </React.Fragment>
          ))}
        </nav>
      </article>

      <div
        aria-hidden="true"
        className="profile-menu-reflection profile-menu-gap"
        data-gap="token"
      />
    </div>
  )
}

function ProfileAccountCard() {
  return (
    <header
      className="profile-account-card profile-menu-gap"
      data-gap="component"
    >
      <div className="profile-account-card__copy">
        <h3>Sophie Bennett</h3>
        <p>sophie@ui.live</p>
      </div>

      <div
        className="profile-avatar-wrap profile-menu-gap"
        data-gap="image asset"
      >
        <Avatar className="profile-avatar" size="xl">
          <span className="profile-avatar-blob" />
        </Avatar>
        <span className="profile-hand-cursor" aria-hidden="true">
          <HandPointerIcon />
        </span>
      </div>
    </header>
  )
}

function ProfileMenuRow({
  action,
  icon: Icon,
  label,
  selected,
}: (typeof profileMenuItems)[number]) {
  return (
    <div
      className={cn(
        "profile-menu-row",
        selected && "is-selected profile-menu-gap"
      )}
      data-gap={selected ? "component" : undefined}
    >
      <span className="profile-menu-icon profile-menu-gap profile-menu-gap--quiet">
        <Icon aria-hidden="true" />
      </span>
      <span className="profile-menu-label">{label}</span>
      {action === "plus" ? (
        <Button
          aria-label="Add community"
          className="profile-menu-plus-button"
          size="icon-xl"
          variant="outline"
        >
          <PlusIcon />
        </Button>
      ) : null}
      {action === "pro" ? (
        <Badge
          badgeStyle="solid"
          className="profile-pro-badge profile-menu-gap"
          color="green"
          data-gap="component"
          size="lg"
        >
          <ZapIcon aria-hidden="true" />
          PRO
        </Badge>
      ) : null}
    </div>
  )
}

function CrmIntelligenceBackground() {
  return (
    <div
      aria-label="CRM Intelligence Background"
      className="crm-background-canvas"
      role="group"
    >
      <div className="crm-fade crm-fade--top" />
      <div className="crm-fade crm-fade--bottom" />

      <aside className="crm-column crm-column--left" aria-hidden="true">
        <SelectionCard label="Accounts" selected />
        <SelectionCard label="Conversations" selected />
        <div className="crm-left-note">Move fast with clean enrichment blocks.</div>
        <SelectionCard label="Saved views" selected compact />
        <NumberStack />
      </aside>

      <main className="crm-column crm-column--center">
        <DealCard
          className="crm-deal--cropped"
          compact
          contact="Maya Chen, VP Sales"
          dealSize="$42,000"
          email="Send pricing package"
          intent="Medium"
          lastContacted="1 day ago"
          title="Vercel deal"
        />
        <DealCard
          contact="Josh Green, Head of Sales"
          dealSize="$55,000"
          email="Send pricing package"
          intent="High"
          lastContacted="3 days ago"
          title="WorkOS deal"
        />

        <FeatureCard
          copy="Automatically record meetings with external participants."
          icon={<MicIcon />}
          media="avatar"
          title="Auto-record meetings"
        />
        <FeatureCard
          copy="Turn meetings into searchable transcripts, follow-ups, and more."
          icon={<PencilLineIcon />}
          media="document"
          title="Generate transcripts"
        />
      </main>

      <aside className="crm-column crm-column--right">
        <WorkspacePanel />
      </aside>
    </div>
  )
}

function SelectionCard({
  compact = false,
  label,
  selected = false,
}: {
  compact?: boolean
  label: string
  selected?: boolean
}) {
  return (
    <div className={cn("crm-selection-card crm-missing", compact && "is-compact")}>
      <span>{label}</span>
      {selected ? <CheckIcon aria-hidden="true" /> : null}
    </div>
  )
}

function NumberStack() {
  return (
    <div className="crm-number-stack crm-missing">
      {[2847, 734, 186, 41, 27, 219, 56].map((value, index) => (
        <span key={value} className={index === 6 ? "is-strong" : undefined}>
          {value.toLocaleString()}
        </span>
      ))}
    </div>
  )
}

function DealCard({
  className,
  compact = false,
  contact,
  dealSize,
  email,
  intent,
  lastContacted,
  title,
}: DealCardProps) {
  const rows: DealRow[] = [
    { icon: DollarSignIcon, label: "Deal size", value: dealSize, ai: true },
    {
      icon: TargetIcon,
      label: "Buying intent",
      value: <IntentBadge value={intent} />,
      ai: true,
    },
    {
      icon: CircleDotIcon,
      label: "Next step",
      value: "Partnership discussion",
      ai: true,
    },
    {
      icon: TagIcon,
      label: "Stage",
      value: (
        <Badge badgeStyle="light" color="sky" size="lg">
          Qualification
        </Badge>
      ),
      ai: true,
    },
  ]

  return (
    <article className={cn("crm-deal-card crm-missing", className)}>
      <header className="crm-deal-card__header">
        <span className="crm-logo-mark crm-missing" aria-hidden="true">
          <LinkIcon />
        </span>
        <h4>{title}</h4>
        <span className="crm-saved-state">
          <CheckIcon aria-hidden="true" />
          Saved
        </span>
      </header>

      {!compact ? (
        <div className="crm-deal-card__summary">
          <DealSummaryRow icon={MailIcon} label="Email" value={email} />
          <DealSummaryRow
            icon={UserIcon}
            label="Contact"
            value={
              <span className="crm-contact-value">
                <Avatar size="sm">
                  <AvatarFallback size="sm">JG</AvatarFallback>
                </Avatar>
                {contact}
              </span>
            }
          />
          <DealSummaryRow
            icon={ClockIcon}
            label="Last contacted"
            value={lastContacted}
          />
        </div>
      ) : null}

      <div className="crm-deal-card__metrics">
        {rows.map((row) => (
          <DealMetricRow key={row.label} {...row} />
        ))}
      </div>
    </article>
  )
}

function DealSummaryRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType
  label: string
  value: React.ReactNode
}) {
  return (
    <div className="crm-summary-row">
      <IconTile>
        <Icon />
      </IconTile>
      <span className="crm-row-label">{label}</span>
      <span className="crm-row-value">{value}</span>
    </div>
  )
}

function DealMetricRow({ ai, icon: Icon, label, value }: DealRow) {
  return (
    <div className="crm-metric-row">
      <IconTile>
        <Icon />
      </IconTile>
      <span className="crm-row-label">
        {label}
        {ai ? (
          <Badge badgeStyle="light" color="purple" size="lg">
            AI
          </Badge>
        ) : null}
      </span>
      <span className="crm-row-value">{value}</span>
    </div>
  )
}

function IntentBadge({ value }: { value: "High" | "Medium" }) {
  return (
    <Badge
      badgeStyle="light"
      color={value === "High" ? "green" : "golden"}
      size="lg"
    >
      {value}
    </Badge>
  )
}

function IconTile({ children }: { children: React.ReactNode }) {
  return (
    <span className="crm-icon-tile crm-missing" aria-hidden="true">
      {children}
    </span>
  )
}

function FeatureCard({
  copy,
  icon,
  media,
  title,
}: {
  copy: string
  icon: React.ReactNode
  media: "avatar" | "document"
  title: string
}) {
  const [enabled, setEnabled] = React.useState(true)

  return (
    <article className="crm-feature-card crm-missing">
      <div className="crm-feature-card__media crm-missing">
        <span className="crm-feature-card__media-icon">{icon}</span>
        {media === "avatar" ? (
          <>
            <Avatar size="lg">
              <AvatarFallback size="lg">JG</AvatarFallback>
            </Avatar>
            <span className="crm-meet-mark crm-missing">
              <VideoIcon aria-hidden="true" />
            </span>
          </>
        ) : (
          <span className="crm-document-preview" />
        )}
      </div>
      <div className="crm-feature-card__content">
        <h4>{title}</h4>
        <p>{copy}</p>
      </div>
      <MissingSwitch checked={enabled} onCheckedChange={setEnabled} />
    </article>
  )
}

function MissingSwitch({
  checked = false,
  onCheckedChange,
}: {
  checked?: boolean
  onCheckedChange?: (checked: boolean) => void
}) {
  return (
    <button
      aria-checked={checked}
      aria-label="Toggle setting"
      className="crm-switch crm-missing"
      data-checked={checked ? "true" : "false"}
      onClick={() => onCheckedChange?.(!checked)}
      role="switch"
      type="button"
    >
      <span />
    </button>
  )
}

function WorkspacePanel() {
  const [activeSegment, setActiveSegment] = React.useState("Essentials")
  const [checkedRows, setCheckedRows] = React.useState<Record<string, boolean>>(
    () =>
      Object.fromEntries(
        checklistRows.map((row) => [row.label, row.checked])
      ) as Record<string, boolean>
  )

  return (
    <section className="crm-workspace-panel">
      <div className="crm-chip-row">
        <Tag icon={<UserIcon />} state="disabled" type="icon">
          Friend / Coworker
        </Tag>
        <Tag icon={<UsersIcon />} state="active" type="icon">
          Community
        </Tag>
        <Button size="icon-sm" variant="outline" aria-label="Add collaborator">
          <UsersIcon />
        </Button>
      </div>

      <div className="crm-workspace-form">
        <div className="crm-upload-row">
          <div className="crm-upload-box crm-missing">
            <ImageIcon aria-hidden="true" />
          </div>
          <div>
            <h4>Company logo</h4>
            <p>PNG, JPG, SVG</p>
          </div>
        </div>

        <Input
          className="[--bh-input-width:100%]"
          hasHelperText={false}
          label="Workspace name"
          placeholder="Enter workspace name"
          readOnly
          state="focused"
        />
        <Input
          className="[--bh-input-width:100%]"
          hasHelperText={false}
          label="Workspace handle"
          readOnly
          state="filled"
          value="work.octolane.com/yours"
        />
      </div>

      <div className="crm-segmented-control crm-missing" role="tablist">
        <button
          aria-selected={activeSegment === "Essentials"}
          onClick={() => setActiveSegment("Essentials")}
          role="tab"
          type="button"
        >
          Essentials
        </button>
        <button
          aria-selected={activeSegment === "Signals"}
          onClick={() => setActiveSegment("Signals")}
          role="tab"
          type="button"
        >
          Signals
        </button>
      </div>

      <div className="crm-checklist crm-missing">
        {checklistRows.map(({ icon: Icon, label }) => (
          <label key={label} className="crm-checklist-row">
            <Checkbox
              checked={checkedRows[label]}
              aria-label={label}
              onCheckedChange={(nextChecked) =>
                setCheckedRows((currentRows) => ({
                  ...currentRows,
                  [label]: nextChecked === true,
                }))
              }
            />
            <Icon aria-hidden="true" />
            <span>{label}</span>
          </label>
        ))}
      </div>

      <div className="crm-floating-camera crm-missing">
        <CameraIcon aria-hidden="true" />
      </div>
    </section>
  )
}

function OrderShipmentTimelineBackground() {
  const timelineRows = [
    { label: "Order confirmed", time: "Oct 24, 9:31 AM", state: "done" },
    { label: "Shipment created", time: "Oct 24, 10:02 AM", state: "done" },
    { label: "Packed for dispatch", time: "Oct 24, 11:18 AM", state: "active" },
    { label: "Carrier pickup", time: "Today, 4:00 PM", state: "waiting" },
  ]

  return (
    <div
      aria-label="Order Shipment Timeline Background"
      className="shipment-canvas shipment-missing"
      role="group"
    >
      <div className="shipment-workspace shipment-missing">
        <section className="shipment-order-panel shipment-missing">
          <header className="shipment-order-header">
            <div>
              <span>Order</span>
              <h3>#110089</h3>
            </div>
            <Badge badgeStyle="light" color="green" size="lg">
              Paid
            </Badge>
          </header>

          <div className="shipment-table-card shipment-missing">
            <Table columns={orderLineColumns} rows={orderLineRows} size="lg" />
          </div>

          <div className="shipment-note-composer shipment-missing">
            <textarea
              aria-label="Order note"
              defaultValue="Customer asked to keep delivery updates active."
              readOnly
            />
            <Button aria-label="Send note" size="icon-lg">
              <SendIcon />
            </Button>
          </div>
        </section>

        <aside className="shipment-timeline-panel shipment-missing">
          <ButtonGroup
            aria-label="Shipment filter"
            className="shipment-selector shipment-missing"
            size="sm"
          >
            <ButtonGroupItem data-active="true">All</ButtonGroupItem>
            <ButtonGroupItem>Shipment 1</ButtonGroupItem>
            <ButtonGroupItem>Shipment 2</ButtonGroupItem>
          </ButtonGroup>

          <div className="shipment-carrier-card shipment-missing">
            <span className="shipment-carrier-mark shipment-missing">
              <TruckIcon aria-hidden="true" />
            </span>
            <div>
              <h4>Royal Mail</h4>
              <p>Tracked 24 service</p>
            </div>
          </div>

          <div className="shipment-timeline-list shipment-missing">
            {timelineRows.map((row) => (
              <div
                className={cn("shipment-timeline-row", `is-${row.state}`)}
                key={row.label}
              >
                <span aria-hidden="true" />
                <div>
                  <h4>{row.label}</h4>
                  <p>{row.time}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="shipment-document-placeholder shipment-missing">
            <PackageIcon aria-hidden="true" />
            <span>Label preview missing</span>
          </div>
        </aside>
      </div>
    </div>
  )
}

function DashboardFilterBackground() {
  return (
    <div
      aria-label="Dashboard Filter Background"
      className="dashboard-filter-canvas"
      role="group"
    >
      <div className="dashboard-browser-shell dashboard-missing">
        <DashboardBrowserToolbar />
        <DashboardWorkspaceHeader />
        <div className="dashboard-workspace-body">
          <DashboardSidebar />
          <main className="dashboard-main-panel">
            <div className="dashboard-toolbar-row">
              <Button
                className="dashboard-filter-trigger"
                data-state="focused"
                size="lg"
                variant="outline"
              >
                <FilterIcon data-icon="inline-start" />
                Filter
              </Button>
              <Input
                className="dashboard-main-search [--bh-input-width:100%]"
                controlClassName="dashboard-search-control"
                hasHelperText={false}
                hasLabel={false}
                leadingIcon={<SearchIcon />}
                placeholder="Search..."
                readOnly
                size="lg"
              />
            </div>

            <div className="dashboard-table-shell">
              <Table
                columns={dashboardTableColumns}
                rows={dashboardTableRows}
                selectedRowIds={[]}
                size="lg"
              />
            </div>
          </main>
        </div>

        <DashboardFilterMenu />
      </div>
    </div>
  )
}

function DashboardBrowserToolbar() {
  return (
    <div className="dashboard-browser-toolbar">
      <div className="dashboard-window-controls dashboard-missing" aria-hidden="true">
        <span className="dashboard-window-dot dashboard-window-dot--red" />
        <span className="dashboard-window-dot dashboard-window-dot--yellow" />
        <span className="dashboard-window-dot dashboard-window-dot--green" />
      </div>
      <PanelLeftIcon className="dashboard-browser-icon dashboard-missing" aria-hidden="true" />
      <ChevronLeftIcon className="dashboard-browser-chevron" aria-hidden="true" />
      <ChevronRightIcon className="dashboard-browser-chevron is-muted" aria-hidden="true" />
      <span className="dashboard-address-field dashboard-missing" aria-hidden="true" />
    </div>
  )
}

function DashboardWorkspaceHeader() {
  return (
    <div className="dashboard-workspace-header">
      <div className="dashboard-workspace-switcher dashboard-missing">
        <span className="dashboard-brand-mark dashboard-missing" aria-hidden="true" />
        <span className="dashboard-workspace-separator">/</span>
        <Avatar className="dashboard-user-avatar dashboard-missing" size="sm">
          <AvatarFallback size="sm">PG</AvatarFallback>
        </Avatar>
        <span className="dashboard-workspace-name">Personal</span>
        <ChevronDownIcon aria-hidden="true" />
        <SquareIcon className="dashboard-workspace-action" aria-hidden="true" />
      </div>
      <div className="dashboard-title-bar">
        <LayoutDashboardIcon aria-hidden="true" />
        <h3>Dashboard</h3>
      </div>
    </div>
  )
}

function DashboardSidebar() {
  return (
    <aside className="dashboard-sidebar dashboard-missing">
      <Input
        className="dashboard-sidebar-search [--bh-input-width:100%]"
        controlClassName="dashboard-search-control"
        hasHelperText={false}
        hasLabel={false}
        kind="shortcut"
        leadingIcon={<SearchIcon />}
        placeholder="Quick Search"
        readOnly
        shortcut="/"
        size="lg"
      />
      <DashboardSidebarAction />
      <div className="dashboard-sidebar-divider" />
      <div className="dashboard-sidebar-nav">
        {dashboardSidebarRows.map((item) => (
          <DashboardSidebarRow key={item.label} {...item} />
        ))}
      </div>
    </aside>
  )
}

function DashboardSidebarAction() {
  return (
    <button className="dashboard-sidebar-action" type="button">
      <PlusIcon aria-hidden="true" />
      <span>New Workflow</span>
    </button>
  )
}

function DashboardSidebarRow({
  active = false,
  count,
  expandable = false,
  icon: Icon,
  label,
}: {
  active?: boolean
  count?: string
  expandable?: boolean
  icon: React.ElementType
  label: string
}) {
  return (
    <div className={cn("dashboard-sidebar-row", active && "is-active")}>
      <Icon aria-hidden="true" />
      <span>{label}</span>
      {expandable ? <ChevronDownIcon aria-hidden="true" /> : null}
      {count ? (
        <Badge badgeStyle="light" color="neutral" number={count} showNumber>
          {count}
        </Badge>
      ) : null}
      {label === "Spaces" ? (
        <Button
          aria-label="Add space"
          className="dashboard-sidebar-plus"
          size="icon-xs"
          variant="outline"
        >
          <PlusIcon />
        </Button>
      ) : null}
    </div>
  )
}

function DashboardFilterMenu() {
  return (
    <>
      <section className="dashboard-filter-popover dashboard-missing" aria-label="Filter">
        <header className="dashboard-filter-popover__header">
          <h4>Filter</h4>
          <Button size="icon-sm" variant="ghost" aria-label="Close filter">
            <XIcon />
          </Button>
        </header>

        <Menu className="dashboard-filter-menu" width="auto">
          {dashboardFilterRows.map(({ active, count, icon: Icon, label }) => (
            <MenuItem
              className={cn("dashboard-filter-menu__row", active && "is-active")}
              key={label}
              state={active ? "hover" : "default"}
            >
              <MenuItemIcon>
                <Icon />
              </MenuItemIcon>
              <MenuItemText>
                <MenuItemTitle>{label}</MenuItemTitle>
              </MenuItemText>
              {count ? <MenuItemBadge>{count}</MenuItemBadge> : null}
              <MenuItemIcon position="trailing">
                <ChevronRightIcon />
              </MenuItemIcon>
            </MenuItem>
          ))}
          <MenuSeparator />
        </Menu>

        <footer className="dashboard-filter-popover__footer">
          <Button className="dashboard-filter-footer-button" size="lg" variant="outline">
            Reset
          </Button>
          <Button className="dashboard-filter-footer-button" size="lg">
            Apply
          </Button>
        </footer>
      </section>

      <Menu
        aria-label="Status options"
        className="dashboard-status-menu dashboard-missing"
        width="auto"
      >
        <DashboardStatusRow label="New" tone="neutral" />
        <DashboardStatusRow label="In Progress" tone="warning" />
        <DashboardStatusRow checked label="Completed" tone="success" />
      </Menu>
    </>
  )
}

function DashboardStatusRow({
  checked = false,
  label,
  tone,
}: {
  checked?: boolean
  label: string
  tone: "neutral" | "success" | "warning"
}) {
  return (
    <MenuItem className="dashboard-status-row">
      <span
        aria-hidden="true"
        className={cn("dashboard-status-indicator", `dashboard-status-indicator--${tone}`)}
      >
        {checked ? <CheckIcon /> : null}
      </span>
      <MenuItemText>
        <MenuItemTitle>{label}</MenuItemTitle>
      </MenuItemText>
    </MenuItem>
  )
}
