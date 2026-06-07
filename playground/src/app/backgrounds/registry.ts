import type { BackgroundTest } from "./shared"
import { AiGrowthMarketingBackground } from "./ai-growth-marketing"
import { AuditLogBackground } from "./audit-log"
import { ComposeEmailBackground } from "./email-compose"
import { CrmIntelligenceBackground } from "./crm-intelligence"
import { DashboardFilterBackground } from "./dashboard-filter"
import { DataSourceBrowserBackground } from "./data-source-browser"
import { InvestorProfileBackground } from "./investor-profile"
import { McpSettingsBackground } from "./mcp-settings"
import { ModelOverviewBackground } from "./model-overview"
import { OrderShipmentTimelineBackgroundDetailed } from "./order-shipment-timeline"
import { ProfileMenuBackground } from "./profile-menu"
import { RefundSimulationBackground } from "./refund-simulation"
import { SchoolAssignmentsBackground } from "./school-assignments"

export const backgroundTests = [
  {
    id: "ai-growth-marketing",
    href: "#background-ai-growth-marketing",
    title: "AI Growth Marketing Background",
    aliases: ["growth-marketing-background"],
    description:
      "Dark AI growth-marketing report dashboard over a scenic background based on the uploaded reference image.",
    frame: { width: 1280, height: 960, compactScale: 0.5 },
    gapPanelTitle: "What The Red Means",
    referenceImage: "/references/ai-growth-marketing-background.jpg",
    Implementation: AiGrowthMarketingBackground,
    reviewModes: ["implementation", "reference", "inspection", "split"],
    gaps: [
      {
        id: "scenic-meadow-backdrop",
        kind: "image asset",
        label: "scenic meadow backdrop",
        detail:
          "The blue mountain sky, flower field, and painterly lighting are approximated with tokenized CSS layers. The actual background artwork is not a reusable Banhaten image asset.",
      },
      {
        id: "floating-report-dashboard-scene",
        kind: "layout/composition pattern",
        label: "floating report dashboard scene",
        detail:
          "The reference uses a large dark report workspace floating over a scenic background. Banhaten tokens cover the surfaces, but there is no reusable background composition pattern for this scene.",
      },
      {
        id: "report-sidebar-navigation",
        kind: "component",
        label: "report sidebar navigation",
        detail:
          "The workspace switcher, inbox counts, grouped navigation, favorites, and saved searches are assembled locally from Menu, Badge, Avatar, icon, spacing, and typography primitives.",
      },
      {
        id: "ai-report-dashboard-cards",
        kind: "component",
        label: "AI report dashboard cards",
        detail:
          "The KPI strip, chart cards, citation-rank table, and report toolbar are local compositions. The design system does not yet expose a production analytics dashboard/card-grid component set.",
      },
      {
        id: "ai-provider-and-company-marks",
        kind: "icon asset",
        label: "AI provider and company marks",
        detail:
          "The ChatGPT, Gemini, Perplexity, Claude, Apple, Google, ClickUp, Rico, and Mehdi marks use Lucide or CSS placeholders because exact icon assets are missing.",
      },
      {
        id: "near-black-overlay-and-chart-glow",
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
    aliases: ["crm-background"],
    description:
      "CRM settings and deal-intelligence background based on the supplied reference image.",
    frame: { width: 1180, height: 860, compactScale: 0.58 },
    referenceImage: "/references/crm-intelligence-background.jpg",
    Implementation: CrmIntelligenceBackground,
    gaps: [
      {
        id: "background-shell",
        kind: "layout/composition pattern",
        label: "background shell",
        detail:
          "The cropped multi-column background scene is local to this test; there is no reusable background-composition primitive yet.",
      },
      {
        id: "deal-card",
        kind: "layout/composition pattern",
        label: "deal card",
        detail:
          "The CRM deal card layout is a local composition built from Banhaten typography, badges, avatar, and colors.",
      },
      {
        id: "icon-tile",
        kind: "component",
        label: "icon tile",
        detail:
          "The red icon boxes mean the tile container is missing as a component. Some glyphs are also Lucide stand-ins, so icon accuracy should be reviewed separately.",
      },
      {
        id: "brand-logo-mark",
        kind: "icon asset",
        label: "brand logo mark",
        detail:
          "The WorkOS-style logo mark from the reference is not in the design system; a red placeholder glyph is used.",
      },
      {
        id: "media-upload",
        kind: "component",
        label: "media upload",
        detail:
          "The dashed logo upload area is a local fallback. The system has inputs, but not this media-upload/drop-zone pattern.",
      },
      {
        id: "segmented-control",
        kind: "component",
        label: "segmented control",
        detail:
          "The reference control is implemented locally here. It should become a first-class tabs/segment variant before the red marker is removed.",
      },
      {
        id: "switch",
        kind: "component",
        label: "switch",
        detail:
          "The toggle switch is a local stateful control because a switch component is not currently available in the installed UI set.",
      },
      {
        id: "meeting-thumbnails",
        kind: "image asset",
        label: "meeting thumbnails",
        detail:
          "The person thumbnail, Google Meet mark, and transcript preview are approximated with existing primitives instead of exact image assets.",
      },
      {
        id: "checklist-panel",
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
        id: "modal-over-background-scene",
        kind: "layout/composition pattern",
        label: "modal-over-background scene",
        detail:
          "The large modal over a blurred model-catalog page is a local background composition. Banhaten does not yet expose this full-page modal/backdrop scene pattern.",
      },
      {
        id: "model-overview-detail-panel",
        kind: "component",
        label: "model overview detail panel",
        detail:
          "The modal header, identity block, KPI strip, metric cards, and property rows are assembled locally from Banhaten tokens and primitives instead of a reusable model-detail component.",
      },
      {
        id: "mistral-logo",
        kind: "icon asset",
        label: "Mistral logo",
        detail:
          "The Mistral mark is approximated with token-colored blocks and red-marked because the exact provider logo is not available as a design-system icon asset.",
      },
      {
        id: "blurred-hero-and-provider-list",
        kind: "image asset",
        label: "blurred hero and provider list",
        detail:
          "The left-side landscape tile and provider logos behind the modal are CSS approximations. Exact imagery and logo assets are missing.",
      },
      {
        id: "backdrop-blur-and-modal-elevation",
        targetId: "modal-over-background-scene",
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
    aliases: ["mcp-background"],
    description:
      "Mobbin MCP settings screen based on the supplied reference image.",
    frame: { width: 2048, height: 1408, compactScale: 0.34 },
    referenceImage: "/references/mcp-settings-background.svg",
    Implementation: McpSettingsBackground,
    gaps: [
      {
        id: "settings-page-shell",
        kind: "layout/composition pattern",
        label: "settings-page shell",
        detail:
          "The oversized rounded account-settings canvas, side navigation, floating profile control, and central setup flow are a local background composition. Banhaten does not yet provide this complete settings-page pattern.",
      },
      {
        id: "connect-tool-picker",
        kind: "component",
        label: "connect-tool picker",
        detail:
          "The selectable Claude Code, Lovable, Cursor, Codex, and Other cards use Banhaten radius, border, typography, and spacing tokens, but the card picker itself is a temporary local composition.",
      },
      {
        id: "numbered-setup-steps",
        kind: "component",
        label: "numbered setup steps",
        detail:
          "The connected numbered rail, step labels, body copy, and terminal command block are assembled locally. A production setup-steps component is missing.",
      },
      {
        id: "tool-and-navigation-icons",
        kind: "icon asset",
        label: "tool and navigation icons",
        detail:
          "The Mobbin mark, Claude Code burst, Lovable mark, Cursor cube, Codex mark, Other ellipsis, and settings-nav glyphs are CSS or Lucide stand-ins because the exact icon assets are not in the design system.",
      },
      {
        id: "account-avatar-badge",
        kind: "image asset",
        label: "account avatar badge",
        detail:
          "The small profile photo and blue integration badge are approximated with Avatar fallback styles. The final raster/vector assets are missing.",
      },
      {
        id: "reference-shell-border-softness",
        targetId: "settings-page-shell",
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
    aliases: ["sophie-profile-menu"],
    description:
      "Large social profile menu background based on the supplied Sophie Bennett reference image.",
    frame: { width: 1180, height: 1435, compactScale: 0.42 },
    referenceImage: "/references/profile-menu-background.jpg",
    Implementation: ProfileMenuBackground,
    gaps: [
      {
        id: "oversized-profile-menu-scene",
        kind: "layout/composition pattern",
        label: "oversized profile menu scene",
        detail:
          "The tall centered menu, offset ghost shells, and cropped reflection are a one-off background composition. The system does not yet have a reusable background/menu-scene pattern for this.",
      },
      {
        id: "large-radius-and-reflection-elevation",
        kind: "token",
        label: "large radius and reflection elevation",
        detail:
          "The reference uses much larger panel radii, double hairline borders, and a soft floor reflection. Banhaten radius and shadow tokens are used, but the red marks show the missing mega-radius/elevation token set.",
      },
      {
        id: "account-header-row",
        kind: "component",
        label: "account header row",
        detail:
          "The profile identity row is assembled locally from Banhaten typography and avatar primitives. There is no large account-summary/menu-header component for this layout.",
      },
      {
        id: "jumbo-menu-item-with-accessories",
        kind: "component",
        label: "jumbo menu item with accessories",
        detail:
          "The selected Profile row, Community plus action, Subscription plan pill, and large divided menu rows are local variants. The current Menu component does not expose this oversized social-profile navigation pattern.",
      },
      {
        id: "reference-icon-family",
        kind: "icon asset",
        label: "reference icon family",
        detail:
          "The badge, community, subscription, settings, help, and sign-out icons are Lucide stand-ins. Exact filled/outlined assets matching the reference are missing.",
      },
      {
        id: "avatar-and-hand-cursor",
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
    aliases: ["sam-altman-profile"],
    description:
      "Centered investor profile card based on the supplied Sam Altman reference image.",
    frame: { width: 1180, height: 840, compactScale: 0.58 },
    referenceImage: "/references/investor-profile-background.jpg",
    Implementation: InvestorProfileBackground,
    gaps: [
      {
        id: "investor-profile-scene",
        kind: "layout/composition pattern",
        label: "investor profile scene",
        detail:
          "The centered background stage, outer profile shell, nested profile card, and action row are a local composition for this test. There is no reusable investor/profile-card background pattern yet.",
      },
      {
        id: "large-card-radius-and-soft-elevation",
        kind: "token",
        label: "large card radius and soft elevation",
        detail:
          "The reference uses larger rounded corners, layered hairline borders, and softer elevation than the current radius and shadow tokens provide. The red outer marks show this needs explicit production tokens.",
      },
      {
        id: "profile-summary-card",
        kind: "component",
        label: "profile summary card",
        detail:
          "The Past Company, School, and AI Summary area is assembled locally from Banhaten typography, border, radius, and spacing tokens. A reusable profile-summary component is missing.",
      },
      {
        id: "avatar-artwork",
        kind: "image asset",
        label: "avatar artwork",
        detail:
          "The teal abstract avatar is approximated with CSS inside the Avatar primitive. The final avatar artwork is missing as an image asset.",
      },
      {
        id: "verification-and-brand-marks",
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
    aliases: ["compose-email-background"],
    description:
      "Centered compose-email background based on the supplied reference image.",
    frame: { width: 1180, height: 839, compactScale: 0.58 },
    referenceImage: "/references/compose-email-background.jpg",
    Implementation: ComposeEmailBackground,
    gaps: [
      {
        id: "compose-modal-shell",
        kind: "layout/composition pattern",
        label: "compose modal shell",
        detail:
          "The centered composer window, address area, editor body, and footer command bar are a local background composition. Banhaten does not yet provide this app-shell pattern.",
      },
      {
        id: "person-chip",
        kind: "component",
        label: "person chip",
        detail:
          "The sender and recipient pills combine an avatar, name, and status badge locally. Banhaten has Tag and Avatar pieces, but not this email-address chip component.",
      },
      {
        id: "contact-avatars",
        kind: "image asset",
        label: "contact avatars",
        detail:
          "The reference uses real avatar imagery. This test uses Banhaten Avatar fallbacks with marked local color treatments until the image assets are supplied.",
      },
      {
        id: "verified-badge-and-model-mark",
        kind: "icon asset",
        label: "verified badge and model mark",
        detail:
          "The blue verified badge and Sonnet 4.5 starburst are local icon stand-ins. The exact production icon assets are not in the design system.",
      },
      {
        id: "inline-template-variable",
        kind: "component",
        label: "inline template variable",
        detail:
          "The colored {prospect...} placeholders are local inline text chips. Banhaten needs a reusable variable-token component for composer and editor surfaces.",
      },
      {
        id: "large-composer-radius-elevation",
        targetId: "compose-modal-shell",
        kind: "token",
        label: "large composer radius/elevation",
        detail:
          "The reference uses a large modal radius and soft oversized elevation. The closest Banhaten radius and shadow tokens are used, and the container stays marked until matching semantic tokens exist.",
      },
      {
        id: "split-send-button",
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
    aliases: ["simulation-refund-background"],
    description:
      "Customer refund simulation background based on the supplied reference image.",
    frame: { width: 1180, height: 840, compactScale: 0.58 },
    referenceImage: "/references/refund-simulation-background.jpg",
    Implementation: RefundSimulationBackground,
    gaps: [
      {
        id: "warm-canvas-and-large-elevation",
        kind: "token",
        label: "warm canvas and large elevation",
        detail:
          "The reference uses a warmer off-white canvas, a large rounded shell, and a softer oversized elevation. This test uses the closest Banhaten background, radius, border, and shadow tokens, so the shell stays marked red until matching semantic tokens exist.",
      },
      {
        id: "simulation-conversation-shell",
        kind: "layout/composition pattern",
        label: "simulation conversation shell",
        detail:
          "The centered Simulations container, nested conversation card, message spacing, and cropped background placement are a local background composition rather than a reusable Banhaten pattern.",
      },
      {
        id: "refund-progress-timeline",
        kind: "component",
        label: "refund progress timeline",
        detail:
          "The status checklist uses Banhaten typography, colors, spacing, and icon primitives, but the connected timeline row component is local to this test.",
      },
      {
        id: "customer-and-agent-message-rows",
        kind: "component",
        label: "customer and agent message rows",
        detail:
          "The chat-style identity rows and long message copy are assembled locally from Avatar, typography, and layout tokens. Banhaten does not yet expose this simulation/message component.",
      },
      {
        id: "customer-identity-glyph",
        kind: "icon asset",
        label: "customer identity glyph",
        detail:
          "The small customer avatar glyph from the reference is approximated with a local CSS/avatar treatment because the exact icon asset is not available.",
      },
      {
        id: "agent-blue-mosaic-avatar",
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
    aliases: ["filter-dashboard-background"],
    description:
      "Dashboard sidebar, data table, and open filter menu based on the supplied desktop-app reference image.",
    frame: { width: 1180, height: 1333, compactScale: 0.39 },
    referenceImage: "/references/dashboard-filter-background.jpg",
    Implementation: DashboardFilterBackground,
    gaps: [
      {
        id: "desktop-window-shell",
        kind: "layout/composition pattern",
        label: "desktop window shell",
        detail:
          "The browser-style window, toolbar, two app bars, sidebar, and dashboard table are assembled locally. The design system does not yet define this full background-shell composition.",
      },
      {
        id: "macos-chrome-treatment",
        kind: "token",
        label: "macOS chrome treatment",
        detail:
          "Traffic-light colors, oversized window radius, address-field tint, and faint chrome dividers are approximated with existing semantic tokens. Exact desktop-chrome tokens are missing.",
      },
      {
        id: "workspace-logo-and-user-photo",
        kind: "image asset",
        label: "workspace logo and user photo",
        detail:
          "The radial brand mark and small grayscale avatar in the reference are represented by red-marked CSS and avatar fallbacks because final image assets are not in the system.",
      },
      {
        id: "sidebar-and-filter-glyphs",
        kind: "icon asset",
        label: "sidebar and filter glyphs",
        detail:
          "Lucide icons are used where the design system has no exact filled icon assets for the reference sidebar, browser chrome, and filter menu glyphs.",
      },
      {
        id: "app-sidebar-navigation",
        kind: "component",
        label: "app sidebar navigation",
        detail:
          "The search, section header, nested Spaces group, count badges, and selected Dashboard row are a local composition built from Banhaten primitives. A reusable app-sidebar component is missing.",
      },
      {
        id: "anchored-filter-popover",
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
    aliases: ["assignments-background"],
    description:
      "Dark school assignments workspace based on the supplied Cypress High School reference image.",
    frame: { width: 2048, height: 1152, compactScale: 0.43 },
    referenceImage: "/references/school-assignments-background.jpg",
    Implementation: SchoolAssignmentsBackground,
    gaps: [
      {
        id: "school-app-workspace-shell",
        kind: "layout/composition pattern",
        label: "school app workspace shell",
        detail:
          "The centered dark application window, fixed sidebar, main header, toolbar, and table area are a local background composition. Banhaten does not yet provide this education workspace shell.",
      },
      {
        id: "warm-dark-backdrop-and-oversized-shadow",
        kind: "token",
        label: "warm dark backdrop and oversized shadow",
        detail:
          "The reference uses a warm charcoal page backdrop, near-black panels, and broad soft elevation. This test mixes existing Banhaten dark tokens, so the shell stays marked until named backdrop/elevation tokens exist.",
      },
      {
        id: "class-switcher-and-student-roster",
        kind: "component",
        label: "class switcher and student roster",
        detail:
          "The class selector, Students count header, keyboard-shortcut search, roster initials, and right-aligned scores are assembled locally from Button, Input, Menu, Avatar, and typography primitives.",
      },
      {
        id: "assignments-table",
        kind: "component",
        label: "assignments table",
        detail:
          "The table uses Banhaten spacing, borders, badges, and typography, but the exact assignment-table composition with status/type icon cells, grade markers, and row actions is not a reusable component.",
      },
      {
        id: "school-subject-and-assignment-glyphs",
        kind: "icon asset",
        label: "school, subject, and assignment glyphs",
        detail:
          "Lucide glyphs stand in for the reference school mark, purple subject icon, navigation icons, status icons, type icons, and toolbar icons. Exact filled assets are missing.",
      },
      {
        id: "teacher-avatar",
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
        id: "audit-browser-workspace-shell",
        kind: "layout/composition pattern",
        label: "audit browser workspace shell",
        detail:
          "The floating browser frame, tab strip, left app sidebar, main audit workspace, backdrop layer, and modal staging are assembled locally. Banhaten does not yet expose this full background/app-shell composition pattern.",
      },
      {
        id: "audit-sidebar-navigation",
        kind: "component",
        label: "audit sidebar navigation",
        detail:
          "The sectioned settings/sidebar navigation uses Banhaten typography, spacing, colors, and icon slots, but the grouped sidebar row pattern is local to this test.",
      },
      {
        id: "audit-activity-table",
        kind: "component",
        label: "audit activity table",
        detail:
          "Checkboxes, badges, typography, and colors come from Banhaten, but the audit-specific table row anatomy, toolbar filters, search placement, and pagination footer are temporary local composition.",
      },
      {
        id: "log-details-modal",
        kind: "component",
        label: "log details modal",
        detail:
          "The centered activity-detail dialog, metadata rows, affected-resource rows, change-details mini table, and footer action are built locally because a reusable modal/detail component is not available.",
      },
      {
        id: "audit-chrome-and-sidebar-glyphs",
        kind: "icon asset",
        label: "audit chrome and sidebar glyphs",
        detail:
          "Browser tab glyphs, sidebar icons, the activity filter icon, and the close/export symbols use Lucide or CSS stand-ins. Exact product icon assets are missing.",
      },
      {
        id: "audit-author-avatars",
        kind: "image asset",
        label: "audit author avatars",
        detail:
          "The tiny author portraits in the reference are represented with Banhaten Avatar fallbacks because the final raster avatar assets are not in the design system.",
      },
      {
        id: "audit-blur-and-elevation",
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
    aliases: ["shipment-timeline-background"],
    description:
      "Order fulfillment workspace with shipment timeline based on the supplied reference image.",
    frame: { width: 1180, height: 885, compactScale: 0.58 },
    referenceImage: "/references/order-shipment-timeline-background.jpg",
    Implementation: OrderShipmentTimelineBackgroundDetailed,
    gaps: [
      {
        id: "cropped-order-workspace-shell",
        kind: "layout/composition pattern",
        label: "cropped order workspace shell",
        detail:
          "The full-bleed cropped order-detail workspace is local to this test; the design system does not yet expose this background composition pattern.",
      },
      {
        id: "collapsible-order-panels",
        kind: "component",
        label: "collapsible order panels",
        detail:
          "The item total, shipping, and fulfillment cards use local panel structure around existing table, badge, typography, radius, and shadow tokens.",
      },
      {
        id: "shipment-selector-cards",
        kind: "component",
        label: "shipment selector cards",
        detail:
          "The All / Shipment 1 / Shipment 2 selector is a local segmented-card approximation and should become a production component before the red mark is removed.",
      },
      {
        id: "note-composer",
        kind: "component",
        label: "note composer",
        detail:
          "Textarea and button primitives are used, but the combined note composer with an embedded send action is not available as a design-system component.",
      },
      {
        id: "vertical-shipment-timeline",
        kind: "layout/composition pattern",
        label: "vertical shipment timeline",
        detail:
          "The rail, nested shipment branches, status grouping, timestamps, and hidden-items row are locally composed because the existing timeline does not cover this order-fulfillment variant.",
      },
      {
        id: "carrier-mark",
        kind: "icon asset",
        label: "carrier mark",
        detail:
          "The Royal Mail carrier mark is represented with a red placeholder because the exact carrier logo/icon asset is not in the current asset set.",
      },
      {
        id: "document-preview",
        kind: "image asset",
        label: "document preview",
        detail:
          "The blank label/attachment preview area is a red placeholder because the matching shipment document/image asset is not available.",
      },
      {
        id: "soft-viewport-fade",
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
    aliases: ["data-source-background", "programa-background"],
    description:
      "Browser-framed data catalog background based on the supplied Programa reference image.",
    frame: { width: 1180, height: 885, compactScale: 0.5 },
    referenceImage: "/references/data-source-browser-background.jpg",
    Implementation: DataSourceBrowserBackground,
    gaps: [
      {
        id: "desktop-browser-and-app-shell-scene",
        kind: "layout/composition pattern",
        label: "desktop browser and app-shell scene",
        detail:
          "The macOS-style browser chrome, oversized cropped window, sidebar split, and content staging are a local background composition. Banhaten has tokens for the surfaces, but no reusable browser/app-shell background pattern.",
      },
      {
        id: "sidebar-navigation-with-pinned-list",
        kind: "component",
        label: "sidebar navigation with pinned list",
        detail:
          "Quick Search uses the Banhaten Input and the rows use Banhaten typography and spacing, but the workspace switcher, icon nav, pinned section, and selected row are assembled locally because there is no sidebar navigation component.",
      },
      {
        id: "tab-strip-and-recent-menu",
        kind: "component",
        label: "tab strip and recent menu",
        detail:
          "The tab strip and floating Recently viewed menu are temporary local compositions. The current Menu component does not provide this browser-tab plus command-history pattern.",
      },
      {
        id: "programa-and-vendor-glyphs",
        kind: "icon asset",
        label: "Programa and vendor glyphs",
        detail:
          "The Programa logo, compact browser controls, data-source vendor glyphs, and folder/tab symbols are Lucide or CSS stand-ins. Exact icon assets are missing.",
      },
      {
        id: "snowflake-logo",
        kind: "image asset",
        label: "Snowflake logo",
        detail:
          "The Snowflake mark is represented with a red-marked icon placeholder. A production-ready vendor logo asset is missing from the design system assets.",
      },
      {
        id: "browser-chrome-radius-and-elevation",
        kind: "token",
        label: "browser chrome radius and elevation",
        detail:
          "Banhaten radius and shadow tokens are used, but the reference has softer browser-specific chrome elevation and pill shadows that are not available as named tokens.",
      },
      {
        id: "dataset-list-panel",
        kind: "component",
        label: "dataset list panel",
        detail:
          "Checkbox comes from Banhaten, but the dataset list row anatomy, large right-aligned panel, and footer count are local. A reusable data-resource list component is missing.",
      },
    ],
  },
] satisfies BackgroundTest[]

export type BackgroundTestId = (typeof backgroundTests)[number]["id"]
export type BackgroundPageId = `background-${BackgroundTestId}`
export type BackgroundTestingPageId = "missing" | BackgroundPageId

export type BackgroundPageNavItem = {
  id: BackgroundPageId
  label: string
  href: string
  backgroundId: BackgroundTestId
}

export type BackgroundTestingNavItem =
  | { id: "missing"; label: string; href: string }
  | BackgroundPageNavItem

export function getBackgroundPageId<T extends BackgroundTestId>(
  backgroundId: T
): `background-${T}` {
  return `background-${backgroundId}`
}

export const backgroundPageItems = backgroundTests.map((test) => ({
  id: getBackgroundPageId(test.id),
  label: test.title,
  href: test.href,
  backgroundId: test.id,
})) satisfies BackgroundPageNavItem[]

export const backgroundTestingNavItems = [
  { id: "missing", label: "Missing", href: "#missing" },
  ...backgroundPageItems,
] satisfies BackgroundTestingNavItem[]

export const backgroundTestingPageIds = backgroundTestingNavItems.map(
  (item) => item.id
)

const backgroundIdsByPageId = new Map(
  backgroundPageItems.map((item) => [item.id, item.backgroundId])
)

const backgroundPageIdSet = new Set(backgroundPageItems.map((item) => item.id))

export function isBackgroundPageId(pageId: string): pageId is BackgroundPageId {
  return backgroundPageIdSet.has(pageId as BackgroundPageId)
}

export function getBackgroundIdFromPageId(pageId: BackgroundPageId) {
  return backgroundIdsByPageId.get(pageId) || pageId.replace(/^background-/, "")
}

function getBackgroundAliases(test: (typeof backgroundTests)[number]) {
  return [
    getBackgroundPageId(test.id),
    `${test.id}-background`,
    `${test.id.replace(/-/g, "")}background`,
    ...(test.aliases || []),
  ]
}

export const backgroundPageAliases = Object.fromEntries(
  backgroundTests.flatMap((test) =>
    getBackgroundAliases(test).map((alias) => [
      alias,
      getBackgroundPageId(test.id),
    ])
  )
) as Record<string, BackgroundPageId>
