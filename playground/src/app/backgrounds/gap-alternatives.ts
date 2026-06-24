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
  "setup-onboarding-shell":
    "Closest look: a local app shell using raised surfaces, border/radius/shadow tokens, and background gradients until an onboarding shell pattern exists.",
  "setup-progress-indicator":
    "Closest look: Steps or ButtonGroup-style primitives with tokenized pill bars.",
  "setup-form-step-card":
    "Closest look: actual Banhaten Input, Select, Textarea, RadioCard, and Button primitives inside a local raised form layout.",
  "setup-cropped-continuation":
    "Closest look: infer the cropped lower setup fields with Banhaten Select, RadioCard, and Button primitives.",
  "room-planning-workspace-shell":
    "Closest look: local operational shell using Banhaten raised surfaces, borders, radius, shadow, sidebar, Breadcrumbs, Tabs, and form primitives.",
  "room-planning-sidebar-navigation":
    "Closest look: Menu-style grouped rows with Button, Badge, icon slots, selected state, and tokenized spacing until app-sidebar navigation exists.",
  "room-planning-breadcrumb-tabs":
    "Closest look: Banhaten Breadcrumbs and Tabs primitives inside a local topbar composition.",
  "room-planning-form-sections":
    "Closest look: Banhaten Input, Select, ToggleField, Button, typography, spacing, and dividers composed into a compact two-column form.",
  "room-planning-brand-glyphs":
    "Closest look: Lucide icons inside tokenized brand and navigation wrappers until exact Bauhow assets are supplied.",
  "room-planning-inferred-continuation":
    "Closest look: infer the cropped lower room-envelope fields with Banhaten Select, Input, and Button primitives.",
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
  "share-of-voice-presentation-shell":
    "Closest look: local absolute-positioned background stage with Banhaten dark surfaces, borders, opacity, radius, and shadow tokens.",
  "share-of-voice-analytics-card":
    "Closest look: Banhaten Card root with Select, Badge, Button, Table, typography, spacing, border, radius, and shadow tokens composed inside.",
  "share-of-voice-chart-summary":
    "Closest look: Badge plus tokenized typography and accent-color stacked-bar CSS until analytics summary and stacked-bar components exist.",
  "share-of-voice-analytics-table":
    "Closest look: Banhaten Table with custom niche cell content and a marked local analytics-card density.",
  "share-of-voice-dark-elevation":
    "Closest look: existing dark surfaces, border, opacity, radius, and shadow tokens with local reflection layers.",
  "angled-benefits-screen-shell":
    "Closest look: local app stage using Banhaten background, border, radius, and shadow tokens.",
  "enrollment-progress-header":
    "Closest look: Steps-style composition with tokenized markers, connector lines, and label typography.",
  "personal-details-review-card":
    "Closest look: raised surface, header row, Button action, and nested definition-list panel composed with Banhaten tokens.",
  "definition-list-review-rows":
    "Closest look: Banhaten Attribute rows inside a tokenized review card surface.",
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
    "Closest look: Banhaten Toggle or ToggleField with local sizing around the reference layout.",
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
  "settings-workspace-shell":
    "Closest look: app-shell composition using raised surfaces, subtle borders, large radius, side rail, tabs, and typography tokens.",
  "expandable-provider-table":
    "Closest look: local table grid with Badge, Input, status-dot, and typography primitives until expanded rows are supported by Table.",
  "switch-control":
    "Closest look: Banhaten Toggle or ToggleField inside the provider table rows.",
  "top-navigation-and-sidebar":
    "Closest look: composed breadcrumb, tabs, avatar, icon buttons, and side rail using current Banhaten primitives.",
  "provider-brand-marks":
    "Closest look: Lucide or CSS placeholders inside tokenized icon slots until exact provider marks are supplied.",
  "status-and-field-compositions":
    "Closest look: Badge, Input, small dot indicators, and text rows composed with existing spacing and color tokens.",
  "node-graph-workspace-shell":
    "Closest look: local workflow-editor shell using Banhaten raised surfaces, dotted background tokens, border, radius, shadow, topbar spacing, Button, and Badge primitives.",
  "node-graph-canvas-and-nodes":
    "Closest look: marked local node-card and connector composition with Banhaten Badge status chips until workflow canvas and node components exist.",
  "node-detail-panel-composition":
    "Closest look: local side panel composed from Banhaten Card, Badge, ButtonGroup, Button, Attribute, typography, spacing, radius, border, and shadow tokens.",
  "node-detail-metric-and-action-sections":
    "Closest look: Banhaten Card sections with Badge trend pills, Button action rows, Attribute metadata rows, and Lucide icons.",
  "node-directional-provider-icons":
    "Closest look: Lucide icons inside Banhaten Button, Badge, and tokenized icon slots until exact product icons are available.",
  "node-metadata-cropped-continuation":
    "Closest look: infer the cropped lower metadata rows with Banhaten AttributeItem rows inside the Card section.",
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
  "investment-calculator-card":
    "Closest look: a local surface composition using Badge, typography, divider, spacing, radius, and active brand tokens.",
  "investment-amount-range":
    "Closest look: reusable Banhaten Slider with the investment pill variant, brand tone, grip thumb, and tick marks.",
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
  "payments-dashboard-shell":
    "Closest look: local dashboard shell using Banhaten raised surfaces, border, radius, shadow, sidebar, Button, Input, and table-like spacing.",
  "payments-sidebar-navigation":
    "Closest look: Menu-style rows with Input search, icon slots, selected state, and footer utility rows until an app-sidebar primitive exists.",
  "summary-kpi-cards":
    "Closest look: Card-like raised surfaces with Banhaten typography, border, radius, and compact spacing.",
  "metric-table-cards":
    "Closest look: local card composition with Button icon actions, avatar initials, and compact table rows using Banhaten tokens.",
  "sales-tabs-and-table":
    "Closest look: Tabs-like underline navigation plus table/list rows with Banhaten spacing, dividers, and typography.",
  "stripe-brand-and-avatar-assets":
    "Closest look: CSS mark and Avatar-style placeholder using token colors until the exact Stripe and account image assets are supplied.",
  "recent-orders-workspace-shell":
    "Closest look: local orders workspace shell using Banhaten raised/subtle surfaces, border, radius, top navigation, search Input, Button, Badge, and layout spacing tokens.",
  "orders-dashboard-stat-cards":
    "Closest look: Card-like tokenized surfaces with Button, typography, progress-bar CSS, border, radius, and brand tokens.",
  "orders-table-region":
    "Closest look: ButtonGroup, Button, Badge, typography, dividers, and table-like grid rows composed locally until a richer orders table pattern exists.",
  "order-detail-panel":
    "Closest look: raised detail surface with Button actions, definition rows, dividers, payment row, and local two-column address layout.",
  "recent-orders-brand-avatar-assets":
    "Closest look: Lucide/CSS brand mark and Avatar fallback until exact product and customer image assets are supplied.",
  "shipment-list-workspace-shell":
    "Closest look: local operational app shell using Banhaten raised surfaces, border, radius, shadow, sidebar, Button, and table-like spacing.",
  "shipment-sidebar-navigation":
    "Closest look: Menu-style grouped rows, count Badge, typography, and icon slots until app-sidebar navigation becomes a reusable component.",
  "shipment-carrier-brand-mark":
    "Closest look: token-colored CSS icon placeholder inside a Badge-like chip until the exact carrier mark is supplied.",
  "sku-management-workspace-shell":
    "Closest look: local operational workspace shell using Banhaten raised surfaces, border, radius, shadow, sidebar, table, Button, Input, Badge, and assistant-panel composition.",
  "sku-sidebar-navigation":
    "Closest look: Menu-style navigation rows with icon slots, selected state, workspace switcher, and footer actions until an app-sidebar primitive exists.",
  "sku-table-workflow":
    "Closest look: Button, Input, Badge, tabs-like buttons, icon buttons, and spacing tokens composed into a compact toolbar.",
  "sku-data-table":
    "Closest look: Table-like grid rows with Checkbox, Badge, Button, typography, dividers, and pagination controls.",
  "sku-ai-assistant-panel":
    "Closest look: raised side panel with Badge/Tag context pill, icon Button controls, suggestion rows, and local composer layout.",
  "sku-product-icons":
    "Closest look: Lucide icons inside tokenized wrappers until the exact product and assistant icon assets are available.",
  "delivery-tracking-dashboard-shell":
    "Closest look: local consumer delivery page shell using Banhaten raised surfaces, borders, radius, spacing, shadow, Button, Badge, Avatar, and icon primitives.",
  "delivery-map-and-route-visual":
    "Closest look: tokenized CSS map layers plus a Lucide MapPin inside a rounded image/card slot.",
  "shipment-detail-card-stack":
    "Closest look: Card-like surfaces with Banhaten typography, Badge, Button, icon rows, dividers, and local item/totals/address compositions.",
  "notification-toggle-stack":
    "Closest look: Toggle-like switches and preference rows composed with Banhaten radius, accent colors, spacing, and typography tokens.",
  "consumer-delivery-timeline":
    "Closest look: Timeline/Steps-style local composition with large icon nodes, status Badge, connector rail, and active-state halo.",
  "delivery-rating-control":
    "Closest look: Lucide stars with Banhaten accent colors until a reusable rating input/display component is added.",
  "delivery-courier-avatar-asset":
    "Closest look: Avatar fallback treatment until a final courier portrait is available.",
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
  "transaction-detail-sheet":
    "Closest look: a raised surface composed from Button, Badge, Avatar, typography, spacing, radius, and shadow tokens until a reusable transaction-detail component exists.",
  "transaction-metadata-list":
    "Closest look: existing primitives and local tokenized wrappers. Purple marks identify pieces that are acceptable compositions, not red missing components.",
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
  "finance-workspace-shell":
    "Closest look: local planning workspace shell using Banhaten surfaces, border, radius, shadow, sidebar, toolbar, Table, Button, Input, Badge, and Progress primitives.",
  "planning-sidebar-navigation":
    "Closest look: grouped Menu-style rows with Input search, Badge counts, icon slots, selected state, and Button actions until an app-sidebar component exists.",
  "debt-table-and-pagination":
    "Closest look: Banhaten Table, Input, Badge, typography, spacing, border, and compact Pagination-like controls composed locally.",
  "strategy-comparison-controls":
    "Closest look: RadioCard or ButtonGroup-style choice rows, Toggle, Button, Badge, and tokenized summary cards composed locally.",
  "finance-brand-glyphs":
    "Closest look: Lucide or CSS placeholders inside tokenized icon wrappers until exact finance/product assets are supplied.",
  "acme-finance-workspace-shell":
    "Closest look: local finance advisor shell using Banhaten raised/subtle surfaces, border, radius, shadow, sidebar, Card, Button, Badge, and Textarea primitives.",
  "acme-sidebar-navigation":
    "Closest look: Menu and Button primitives with icon slots, selected state, disclosure row, and cropped workspace logo until app-sidebar navigation exists.",
  "acme-kpi-card-grid":
    "Closest look: Banhaten Card plus Badge trend indicators in a compact local metric-grid density.",
  "acme-summary-narrative":
    "Closest look: Badge primitives embedded in a tokenized summary sentence until an analytics narrative component exists.",
  "acme-advisor-action-pills":
    "Closest look: native Banhaten outline Badge primitives with Lucide icons until assistant prompt suggestions become a component.",
  "acme-advisor-composer":
    "Closest look: Textarea with adjacent icon Buttons arranged in a local assistant composer shell.",
  "publish-project-shell":
    "Closest look: local two-column publish shell using Banhaten raised surfaces, neutral background, divider, radius, border, shadow, spacing, and typography tokens.",
  "publish-form-composition":
    "Closest look: Banhaten Button, Input, RadioCard, typography, spacing, and dashed divider tokens arranged in a compact local form stack.",
  "publish-copy-products-choice":
    "Closest look: Banhaten RadioCard radio-label rows with existing selected-state and radio-control tokens.",
  "publish-store-preview-card":
    "Closest look: Banhaten DynamicSpinner and Card primitives with the extracted ReFramed preview image until a dedicated live-preview card pattern exists.",
  "meridian-onboarding-shell":
    "Closest look: local account-setup workspace shell using Banhaten raised surfaces, neutral canvas, dashed border, radius, shadow, sidebar, and form-control primitives.",
  "meridian-brand-and-account-assets":
    "Closest look: tokenized CSS brand mark plus Banhaten Avatar fallback treatment until exact Meridian brand and account artwork are supplied.",
  "meridian-sidebar-stepper":
    "Closest look: Steps-style local rail using Banhaten typography, spacing, border, green accent, and disabled-state tokens until a compact status-aware setup stepper exists.",
  "meridian-owner-card-list":
    "Closest look: Banhaten Avatar, Badge, Button, icon buttons, typography, spacing, border, radius, and shadow tokens composed into owner identity rows.",
  "meridian-owner-alert":
    "Closest look: Banhaten Alert warning component attached to the owner-card surface until compact attached alerts are a supported pattern.",
  "meridian-owner-form-sections":
    "Closest look: Banhaten Select and Input primitives inside tokenized form sections with dashed dividers and local copy hierarchy.",
  "meridian-phone-country-asset":
    "Closest look: tokenized CSS flag placeholder inside a Banhaten Select until exact country flag assets are available.",
  "meridian-cropped-date-continuation":
    "Closest look: infer the cropped lower date-of-birth fields with Banhaten Input primitives.",
  "hooch-workspace-shell":
    "Closest look: local storefront dashboard shell using Banhaten raised surfaces, border, radius, shadow, tabs, Button, Input, Badge, Avatar, and spacing tokens.",
  "hooch-topbar-controls":
    "Closest look: Banhaten Button and Avatar primitives with Lucide icons inside a compact local topbar until app-topbar and workspace-switcher components exist.",
  "hooch-production-card":
    "Closest look: split detail-card composition using the extracted reference preview image, Badge status, Avatar, Button actions, typography, border, radius, and surface tokens.",
  "hooch-session-board":
    "Closest look: local two-column workflow board with Banhaten Input search, Button actions, surfaces, dividers, spacing, and typography tokens.",
  "hooch-session-rows":
    "Closest look: local row cards with Banhaten Button action clusters, tokenized typography, radius, borders, and component shadows.",
  "hooch-brand-assets":
    "Closest look: extracted storefront preview crop plus Avatar fallback and tokenized CSS marks until exact small product and user assets are available.",
}

export function getGapAlternative(gap: BackgroundGap) {
  return gapAlternativesById[gap.id] || defaultGapAlternatives[gap.kind]
}
