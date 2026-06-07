import type { BackgroundGap, GapKind } from "./shared"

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

const gapAlternativesById: Record<string, string> = {
  "scenic-meadow-backdrop":
    "Closest look: a tokenized CSS scenic approximation until a final raster background asset exists.",
  "floating-report-dashboard-scene":
    "Closest look: a local absolute-positioned app shell using Banhaten dark surfaces, borders, spacing, radius, and shadow tokens.",
  "report-sidebar-navigation":
    "Closest look: Menu, Badge, Avatar, Button, typography, and icon wrappers composed into a sidebar until an app-sidebar component exists.",
  "ai-report-dashboard-cards":
    "Closest look: tokenized surfaces plus local chart/table compositions until dashboard cards and chart components are first-class.",
  "ai-provider-and-company-marks":
    "Closest look: Lucide or CSS placeholders inside tokenized icon wrappers until the exact brand/provider assets are added.",
  "near-black-overlay-and-chart-glow":
    "Closest look: existing dark theme surfaces, subtle borders, brand/sky accents, and component shadow tokens.",
  "background-shell":
    "Closest look: layout primitives with background, border, radius, and shadow tokens; no reusable background shell yet.",
  "deal-card":
    "Closest look: card-like surface composed from Avatar, Badge, Button, typography, and spacing tokens.",
  "icon-tile":
    "Closest look: icon-only Button or a small Badge/Icon wrapper using radius, border, and background tokens.",
  "brand-logo-mark":
    "Closest look: Lucide/CSS placeholder in a tokenized icon tile until the brand asset exists.",
  "media-upload":
    "Closest look: FileUpload expanded component, or Input/Button composition with dashed border tokens.",
  "segmented-control":
    "Closest look: Tabs segment variant or ButtonGroup with selected state.",
  "switch":
    "Closest look: Checkbox for binary state, or a two-state ButtonGroup until Switch exists.",
  "meeting-thumbnails":
    "Closest look: Avatar/Image placeholders plus Badge or Tag for service/status marks.",
  "checklist-panel":
    "Closest look: Checkbox or CheckboxCard rows inside a tokenized surface.",
  "modal-over-background-scene":
    "Closest look: centered raised surface with local overlay/backdrop CSS, radius, and shadow tokens.",
  "model-overview-detail-panel":
    "Closest look: PageHeader, Badge, Button, Table/list rows, and tokenized surface.",
  "mistral-logo":
    "Closest look: token-colored icon tile or CSS mark until the exact provider asset is added.",
  "blurred-hero-and-provider-list":
    "Closest look: background image slot or Avatar/icon placeholders inside a muted surface.",
  "backdrop-blur-and-modal-elevation":
    "Closest look: shadow-component-default plus local backdrop blur; needs a named elevation token.",
  "settings-page-shell":
    "Closest look: app shell composed from Menu, Input, Button, Avatar, and surface tokens.",
  "connect-tool-picker":
    "Closest look: RadioCard or CheckboxCard variant with icon, label, and selected state.",
  "numbered-setup-steps":
    "Closest look: Steps component plus code/card surface composition.",
  "tool-and-navigation-icons":
    "Closest look: Lucide icons inside tokenized icon wrappers.",
  "account-avatar-badge":
    "Closest look: Avatar with nested Badge or icon overlay.",
  "reference-shell-border-softness":
    "Closest look: border-subtle, large radius, and component shadow.",
  "oversized-profile-menu-scene":
    "Closest look: Menu inside a raised surface, with duplicated shells kept local to the background.",
  "large-radius-and-reflection-elevation":
    "Closest look: largest radius tokens plus shadow-component-default; needs a larger elevation token.",
  "account-header-row":
    "Closest look: Avatar, typography, and Badge inside a MenuLabel/header surface.",
  "jumbo-menu-item-with-accessories":
    "Closest look: MenuItem with Avatar, Badge, and action slots; needs an oversized variant.",
  "reference-icon-family":
    "Closest look: Lucide icons in MenuItemIcon slots.",
  "avatar-and-hand-cursor":
    "Closest look: Avatar fallback plus Pointer icon placeholder.",
  "investor-profile-scene":
    "Closest look: raised card-like surface using Avatar, Button, Badge, and typography tokens.",
  "large-card-radius-and-soft-elevation":
    "Closest look: largest radius tokens and shadow-component-default.",
  "profile-summary-card":
    "Closest look: definition list inside a raised/subtle surface with Badge or icon wrappers.",
  "avatar-artwork":
    "Closest look: Avatar fallback with token colors.",
  "verification-and-brand-marks":
    "Closest look: Badge/Icon wrappers or Lucide placeholders.",
  "compose-modal-shell":
    "Closest look: raised modal surface with Input, Textarea, and Button primitives.",
  "person-chip":
    "Closest look: Tag or Badge composed with Avatar and status icon.",
  "contact-avatars":
    "Closest look: Avatar fallback until final images are provided.",
  "verified-badge-and-model-mark":
    "Closest look: Badge/Icon wrapper with Lucide or CSS mark.",
  "inline-template-variable":
    "Closest look: Tag or Badge styled as an inline chip.",
  "large-composer-radius-elevation":
    "Closest look: radius-3xl/6xl and shadow-component-default.",
  "split-send-button":
    "Closest look: ButtonGroup or adjacent Button plus icon Button.",
  "warm-canvas-and-large-elevation":
    "Closest look: grouped background, large radius, and shadow-component-default.",
  "simulation-conversation-shell":
    "Closest look: raised surface with Avatar rows, typography, and spacing tokens.",
  "refund-progress-timeline":
    "Closest look: Timeline or Steps with success icons and connector rail.",
  "customer-and-agent-message-rows":
    "Closest look: Avatar and text stack rows inside a conversation surface.",
  "customer-identity-glyph":
    "Closest look: Avatar fallback with User icon.",
  "agent-blue-mosaic-avatar":
    "Closest look: Avatar fallback with tokenized CSS pattern.",
  "desktop-window-shell":
    "Closest look: tokenized app shell using sidebar, toolbar, table, Button, Input, and Menu.",
  "macos-chrome-treatment":
    "Closest look: tokenized top bar with neutral badges/dots.",
  "workspace-logo-and-user-photo":
    "Closest look: Avatar and logo placeholders in icon wrappers.",
  "sidebar-and-filter-glyphs":
    "Closest look: Lucide icons in MenuItemIcon or Button slots.",
  "app-sidebar-navigation":
    "Closest look: Menu, Input, and Badge composition; needs an app-sidebar primitive.",
  "anchored-filter-popover":
    "Closest look: Menu or Slideout surface with Button and Badge footer actions.",
  "school-app-workspace-shell":
    "Closest look: dark app shell using Menu, Input, Button, Avatar, and Table.",
  "warm-dark-backdrop-and-oversized-shadow":
    "Closest look: dark theme background tokens plus component shadow.",
  "class-switcher-and-student-roster":
    "Closest look: Select/Menu, Input, and Avatar list composition.",
  "assignments-table":
    "Closest look: Table component with Badge and Button/Icon cells.",
  "school-subject-and-assignment-glyphs":
    "Closest look: Lucide icons in Badge, Menu, or icon wrappers.",
  "teacher-avatar":
    "Closest look: Avatar fallback until the portrait asset exists.",
  "audit-browser-workspace-shell":
    "Closest look: app shell composed from tokenized chrome, sidebar, table area, backdrop, and modal surfaces.",
  "audit-sidebar-navigation":
    "Closest look: Menu-style rows grouped with section labels, icon slots, and selected state.",
  "audit-activity-table":
    "Closest look: Table/list rows composed with Checkbox, Badge, Avatar, Input, Button, and Pagination-like controls.",
  "log-details-modal":
    "Closest look: raised surface using Button, Badge, Avatar, typography, dividers, and local definition-table rows.",
  "audit-chrome-and-sidebar-glyphs":
    "Closest look: Lucide icons and CSS browser marks in tokenized icon wrappers.",
  "audit-author-avatars":
    "Closest look: Avatar fallback until production portrait assets are supplied.",
  "audit-blur-and-elevation":
    "Closest look: background, border, radius, opacity, and component-shadow tokens plus local backdrop blur.",
  "cropped-order-workspace-shell":
    "Closest look: app shell composed from Table, Badge, Button, Textarea, and Timeline.",
  "collapsible-order-panels":
    "Closest look: Accordion with Table and Badge content.",
  "shipment-selector-cards":
    "Closest look: RadioCard or ButtonGroup selected cards.",
  "note-composer":
    "Closest look: Textarea plus icon Button composition.",
  "vertical-shipment-timeline":
    "Closest look: Timeline component with custom order-fulfillment rows.",
  "carrier-mark":
    "Closest look: icon/logo placeholder in Badge or icon wrapper.",
  "document-preview":
    "Closest look: FileUpload or attachment tile placeholder.",
  "soft-viewport-fade":
    "Closest look: local gradient overlay using background tokens.",
  "desktop-browser-and-app-shell-scene":
    "Closest look: app shell with toolbar/sidebar surfaces and background tokens.",
  "sidebar-navigation-with-pinned-list":
    "Closest look: Menu, Input, and Badge rows; needs sidebar navigation.",
  "tab-strip-and-recent-menu":
    "Closest look: Tabs plus Menu composition.",
  "programa-and-vendor-glyphs":
    "Closest look: Lucide/CSS icons in tokenized wrappers.",
  "snowflake-logo":
    "Closest look: icon tile placeholder until the vendor logo asset exists.",
  "browser-chrome-radius-and-elevation":
    "Closest look: large radius plus shadow-component-default.",
  "dataset-list-panel":
    "Closest look: Checkbox rows inside a Table/list surface.",
}

export function getGapAlternative(gap: BackgroundGap) {
  return gapAlternativesById[gap.id] || defaultGapAlternatives[gap.kind]
}
