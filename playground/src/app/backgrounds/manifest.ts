import type { BackgroundTestMetadata } from "./shared"

export const backgroundTestManifest = [
  {
    id: "accounting-workspace-setup",
    href: "#background-accounting-workspace-setup",
    title: "Accounting Workspace Setup Background",
    aliases: ["accountingos-setup", "workspace-setup-background"],
    description:
      "Completed AccountingOS workspace setup form based on the cropped onboarding reference image.",
    frame: {
      width: 1180,
      height: 1200,
      source: { width: 4096, height: 2913 },
      compactScale: 0.48,
    },
    gapPanelTitle: "What The Marks Mean",
    referenceImage: "/references/accounting-workspace-setup-background.jpg",    reviewModes: ["implementation", "reference", "rtl", "inspection", "split"],
    gaps: [
      {
        id: "setup-onboarding-shell",
        kind: "layout/composition pattern",
        label: "onboarding workspace shell",
        detail:
          "The oversized rounded product frame, fixed topbar, gradient setup canvas, and dotted background treatment are a local background composition. This is marked red because the design system does not expose a reusable onboarding-workspace shell pattern.",
      },
      {
        id: "setup-progress-indicator",
        kind: "component",
        severity: "approximation",
        label: "step progress indicator",
        detail:
          "The centered step label and five rounded progress bars are composed from Banhaten spacing, radius, neutral, and brand tokens. It is close enough for this test and is marked purple rather than red.",
      },
      {
        id: "setup-form-step-card",
        kind: "layout/composition pattern",
        severity: "approximation",
        label: "setup form step card",
        detail:
          "The setup form card and two-column field layout are a local page composition, but the controls inside it use the actual Banhaten Input, Select, Textarea, RadioCard, and Button primitives.",
      },
      {
        id: "setup-cropped-continuation",
        kind: "layout/composition pattern",
        severity: "approximation",
        label: "inferred cropped continuation",
        detail:
          "The reference cuts off after the address field. The lower country, timezone, chart-template, accounting-method, and action rows are inferred continuation built only with Banhaten Select, RadioCard, and Button primitives.",
      },
    ],
  },
  {
    id: "bauhow-room-planning",
    href: "#background-bauhow-room-planning",
    title: "Bauhow Room Planning Background",
    aliases: ["bauhow-room-planning-background", "room-planning-background"],
    description:
      "Compact Bauhow room-by-room planning workspace based on the supplied high-resolution reference image, normalized to a realistic desktop viewport and lightly completed below the visible crop.",
    frame: {
      width: 1024,
      height: 768,
      source: { width: 4096, height: 3072 },
      compactScale: 0.62,
    },
    gapPanelTitle: "What The Red, Purple, And Blue Mean",
    referenceImage: "/references/bauhow-room-planning-background.png",
    reviewModes: ["implementation", "reference", "rtl", "inspection", "split"],
    gaps: [
      {
        id: "room-planning-workspace-shell",
        kind: "layout/composition pattern",
        label: "room-planning workspace shell",
        detail:
          "The cropped product window, fixed sidebar, top breadcrumb bar, page header, and content canvas are assembled as a local background composition. Banhaten does not yet expose this complete operational workspace shell.",
      },
      {
        id: "room-planning-sidebar-navigation",
        kind: "component",
        label: "planning sidebar navigation",
        detail:
          "The Bauhow brand row, search affordance, selected Projects item, grouped Planning links, and locked feature indicator are composed locally with Banhaten tokens, Badge, Button, and Lucide icons because there is no reusable app-sidebar navigation component.",
      },
      {
        id: "room-planning-breadcrumb-tabs",
        kind: "component",
        severity: "approximation",
        label: "breadcrumb and tab top navigation",
        detail:
          "The top path and page tabs use the existing Banhaten Breadcrumbs and Tabs primitives inside a local topbar shell. This is close enough for the test and marked purple rather than red.",
      },
      {
        id: "room-planning-form-sections",
        kind: "component",
        severity: "approximation",
        label: "room-planning form sections",
        detail:
          "The section copy, two-column form rhythm, dividers, and stacked control groups are local composition, while the controls themselves are actual Banhaten Input, Select, ToggleField, Button, and typography tokens.",
      },
      {
        id: "room-planning-brand-glyphs",
        kind: "icon asset",
        severity: "approximation",
        label: "Bauhow brand and navigation glyphs",
        detail:
          "The exact Bauhow mark and specialty navigation icons are represented with Lucide stand-ins inside tokenized icon wrappers, so this stays a purple asset approximation instead of a missing component gap.",
      },
      {
        id: "room-planning-inferred-continuation",
        kind: "layout/composition pattern",
        severity: "approximation",
        label: "inferred room-envelope continuation",
        detail:
          "The reference image cuts off at the bottom of the geometry section. The lower room-envelope fields and save action are an inferred completion built from Banhaten Select, Input, and Button primitives and marked blue in Missing mode.",
      },
    ],
  },
  {
    id: "debt-payoff",
    href: "#background-debt-payoff",
    title: "Debt Payoff Background",
    aliases: ["finance-debt-payoff", "payoff-plan-background"],
    description:
      "Desktop financial planning debt-payoff workspace based on the supplied reference image.",
    frame: {
      width: 1440,
      height: 1080,
      artboard: { width: 2048, height: 1536 },
      source: { width: 2048, height: 1536 },
      compactScale: 0.48,
    },
    gapPanelTitle: "What The Red And Purple Mean",
    referenceImage: "/references/debt-payoff-background.svg",
    reviewModes: ["implementation", "reference", "rtl", "inspection", "split"],
    gaps: [
      {
        id: "finance-workspace-shell",
        kind: "layout/composition pattern",
        label: "finance workspace shell",
        detail:
          "The centered desktop window, fixed sidebar, breadcrumb topbar, metrics strip, success banner, table area, and lower strategy panel are assembled as a local background composition. Banhaten does not yet expose this full planning workspace shell.",
      },
      {
        id: "planning-sidebar-navigation",
        kind: "component",
        label: "planning sidebar navigation",
        detail:
          "The logo row, command search, grouped planning navigation, notification badge, selected debt-payoff row, and icon slots are composed locally. A reusable app sidebar/navigation component is still missing.",
      },
      {
        id: "debt-table-and-pagination",
        kind: "component",
        severity: "approximation",
        label: "debt table and pagination",
        detail:
          "The debt table, search field, status pills, action menu cells, and compact pagination footer are composed from Banhaten Input, Badge, typography, spacing, border, and surface tokens. This is close enough for the test and marked purple.",
      },
      {
        id: "strategy-comparison-controls",
        kind: "component",
        severity: "approximation",
        label: "strategy comparison controls",
        detail:
          "The payoff-method radio rows, enabled switch, add-payment button, and impact summary card are local compositions using existing Button, Badge, typography, radius, and color tokens.",
      },
      {
        id: "finance-brand-glyphs",
        kind: "icon asset",
        severity: "approximation",
        label: "finance brand and navigation glyphs",
        detail:
          "The Logoipsum mark and finance/navigation symbols use CSS and Lucide stand-ins. Exact product icon assets are intentionally treated as purple approximations rather than true component gaps.",
      },
    ],
  },
  {
    id: "ai-growth-marketing",
    href: "#background-ai-growth-marketing",
    title: "AI Growth Marketing Background",
    aliases: ["growth-marketing-background"],
    description:
      "Dark AI growth-marketing report dashboard over a scenic background based on the uploaded reference image.",
    frame: {
      width: 1280,
      height: 960,
      source: { width: 1280, height: 960 },
      compactScale: 0.5,
    },
    gapPanelTitle: "What The Red Means",
    referenceImage: "/references/ai-growth-marketing-background.jpg",    reviewModes: ["implementation", "reference", "rtl", "inspection", "split"],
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
    id: "share-of-voice",
    href: "#background-share-of-voice",
    title: "Share of Voice Background",
    aliases: ["sov-background", "share-of-voice-card-background"],
    description:
      "Dark share-of-voice analytics card with stacked niche bar, table rows, and footer action based on the uploaded reference image.",
    frame: {
      width: 1365,
      height: 1268,
      source: { width: 4096, height: 3803 },
      compactScale: 0.46,
    },
    gapPanelTitle: "What The Red And Purple Mean",
    referenceImage: "/references/share-of-voice-background.png",
    reviewModes: ["implementation", "reference", "rtl", "inspection", "split"],
    gaps: [
      {
        id: "share-of-voice-presentation-shell",
        kind: "layout/composition pattern",
        label: "dark presentation grid shell",
        detail:
          "The full dark presentation stage, guide lines, corner arcs, centered card placement, and reflection staging are local to this background test. Banhaten does not expose this reusable screenshot-comparison shell.",
      },
      {
        id: "share-of-voice-analytics-card",
        kind: "component",
        severity: "approximation",
        label: "share-of-voice analytics card",
        detail:
          "The surface uses the existing Banhaten Card primitive as the root and composes Select, Badge, Button, Table, typography, spacing, radius, border, and shadow tokens inside it. The current Card API does not own metric, chart, table, and footer slots for this analytics-card pattern.",
      },
      {
        id: "share-of-voice-chart-summary",
        kind: "component",
        severity: "approximation",
        label: "metric and stacked share bar",
        detail:
          "The large metric, positive trend pill, and segmented share bar are a local composition using Banhaten Badge, typography, radius, spacing, and existing accent tokens. A reusable compact analytics-summary or stacked-bar component is not available yet.",
      },
      {
        id: "share-of-voice-analytics-table",
        kind: "component",
        severity: "approximation",
        label: "analytics table density",
        detail:
          "The niche table uses the existing Banhaten Table primitive with custom cell content and a marked local analytics-card density. The Table component covers headers, row semantics, columns, and RTL direction, but does not expose this large dark dashboard-card density as a variant.",
      },
      {
        id: "share-of-voice-dark-elevation",
        kind: "token",
        severity: "approximation",
        label: "dark translucent elevation and reflection",
        detail:
          "The reference relies on a translucent near-black card, soft inner borders, broad shadow, and a reflected footer glow. Existing dark surfaces, borders, radius, opacity, and component shadow tokens are used, but the exact elevation/reflection treatment is not named.",
      },
    ],
  },
  {
    id: "benefits-enrollment",
    href: "#background-benefits-enrollment",
    title: "Benefits Enrollment Background",
    aliases: ["personal-info-benefits-background", "benefits-personal-info"],
    description:
      "Benefits-enrollment personal information review screen based on the supplied reference image.",
    frame: {
      width: 1440,
      height: 958,
      source: { width: 4096, height: 2725 },
      compactScale: 0.5,
    },
    gapPanelTitle: "Composed Approximation Notes",
    referenceImage: "/references/benefits-enrollment-background.jpg",    reviewModes: ["implementation", "reference", "rtl", "inspection", "split"],
    gaps: [
      {
        id: "angled-benefits-screen-shell",
        kind: "layout/composition pattern",
        label: "benefits enrollment screen shell",
        detail:
          "The full benefits enrollment screen shell, top navigation, progress area, and centered content stage are a local background composition made from Banhaten surfaces, radius, borders, and shadow tokens.",
      },
      {
        id: "enrollment-progress-header",
        kind: "component",
        label: "enrollment progress header",
        detail:
          "The completed step, active step, disabled numbered steps, and connector rail are locally composed from existing typography, icon, spacing, color, and radius tokens.",
      },
      {
        id: "personal-details-review-card",
        kind: "component",
        label: "personal details review card",
        detail:
          "The gray section shell, edit action, rounded white review panel, and subtle elevation are assembled as a test-only composition from Banhaten primitives.",
      },
      {
        id: "definition-list-review-rows",
        kind: "component",
        severity: "approximation",
        label: "definition-list review rows",
        detail:
          "The read-only label/value rows can now be composed with the Banhaten Attribute primitive inside the local review card surface.",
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
    frame: {
      width: 1180,
      height: 860,
      source: { width: 4096, height: 4096 },
      compactScale: 0.58,
    },
    referenceImage: "/references/crm-intelligence-background.jpg",    gaps: [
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
        severity: "approximation",
        label: "switch",
        detail:
          "The Banhaten Toggle and ToggleField primitives now cover this switch-style binary control; this background keeps local sizing around the reference layout.",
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
    frame: {
      width: 1180,
      height: 887,
      source: { width: 3594, height: 2700 },
      compactScale: 0.56,
    },
    referenceImage: "/references/model-overview-background.jpg",    gaps: [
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
    id: "remove-model",
    href: "#background-remove-model",
    title: "Remove Model Background",
    aliases: ["remove-model-confirmation", "deepseek-remove-model-background"],
    description:
      "Centered destructive remove-model confirmation dialog based on the supplied square reference image.",
    frame: {
      width: 1024,
      height: 1024,
      source: { width: 1920, height: 1920 },
      compactScale: 0.68,
    },
    gapPanelTitle: "What The Red And Purple Mean",
    referenceImage: "/references/remove-model-background.png",
    reviewModes: ["implementation", "reference", "rtl", "inspection", "split"],
    implementationMap: [
      {
        element: "Square dimmed backdrop and centered modal placement",
        mapsTo:
          "Local background-test framing using Banhaten backdrop, muted surface, spacing, and layout tokens",
        tokenFamilies:
          "background, surface, spacing, z-index, viewport framing",
        status: "approximated",
      },
      {
        element: "Destructive confirmation dialog shell",
        mapsTo:
          "Banhaten ModalSurface with large size, modal surface, border, radius, and shadow tokens",
        tokenFamilies: "modal, surface, border, radius, shadow",
        status: "approximated",
      },
      {
        element: "Title and description copy",
        mapsTo: "Banhaten typography and content color tokens",
        tokenFamilies: "typography, content color, spacing",
        status: "implemented",
      },
      {
        element: "Recent usage summary strip with overlapping user/provider marks",
        mapsTo:
          "Banhaten AvatarGroup, AvatarImage, AvatarFallback, and tokenized local usage-summary composition",
        tokenFamilies:
          "avatar, surface, border, radius, spacing, typography, content color",
        status: "approximated",
      },
      {
        element: "Disable, cancel, and remove actions",
        mapsTo:
          "Banhaten Button ghost, outline, and soft-danger variants; destructive outline remains a documented variant gap",
        tokenFamilies: "button, interactive, danger color, spacing",
        status: "approximated",
      },
      {
        element: "RTL mirrored confirmation dialog",
        mapsTo:
          "Same Banhaten ModalSurface, AvatarGroup, and Button primitives with manually translated Arabic copy and logical layout",
        tokenFamilies: "logical direction, typography, modal, avatar, button",
        status: "implemented",
      },
    ],
    gaps: [
      {
        id: "remove-model-modal-anatomy",
        kind: "component",
        severity: "approximation",
        label: "wide destructive confirmation modal anatomy",
        detail:
          "The dialog uses the existing Banhaten ModalSurface for the owned surface, radius, border, and shadow. The reference's extra-wide confirmation anatomy with a custom usage strip and split footer action rhythm is a local composition.",
      },
      {
        id: "remove-model-usage-summary",
        kind: "component",
        severity: "approximation",
        label: "recent usage summary strip",
        detail:
          "The usage row is a tokenized local composition around Banhaten AvatarGroup and Avatar primitives. Banhaten does not yet expose this exact centered usage-warning strip, but the structure is close enough for a purple mark.",
      },
      {
        id: "remove-model-provider-assets",
        kind: "image asset",
        severity: "approximation",
        label: "user and provider avatar crops",
        detail:
          "The small person and provider marks are cropped from the uploaded reference and loaded through Banhaten AvatarImage. They are source-backed assets, but not reusable design-system avatar or provider-logo assets.",
      },
      {
        id: "remove-model-destructive-outline-action",
        kind: "component",
        label: "destructive outline button variant",
        detail:
          "The reference uses a white raised outline button with danger-colored text for the destructive action. Existing Banhaten Button variants include danger and soft-danger, so this test uses soft-danger as the nearest real component variant and marks the missing destructive-outline variant red.",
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
    frame: {
      width: 1440,
      height: 990,
      artboard: { width: 2048, height: 1408 },
      source: { width: 2048, height: 1408 },
      compactScale: 0.52,
    },
    referenceImage: "/references/mcp-settings-background.svg",    gaps: [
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
    id: "mora-attio-integration",
    href: "#background-mora-attio-integration",
    title: "Mora Attio Integration Background",
    aliases: ["mora-attio-background", "attio-integration-background"],
    description:
      "Mora integration-detail marketing page for the Attio connector based on the uploaded reference image.",
    frame: {
      width: 1440,
      height: 960,
      source: { width: 3015, height: 2010 },
      compactScale: 0.48,
    },
    gapPanelTitle: "What The Red And Purple Mean",
    referenceImage: "/references/mora-attio-integration-background.png",
    reviewModes: ["implementation", "reference", "rtl", "inspection", "split"],
    gaps: [
      {
        id: "mora-marketing-page-shell",
        kind: "layout/composition pattern",
        label: "Mora marketing page shell",
        detail:
          "The dark patterned stage, oversized browser frame, announcement strip, white page canvas, content grid, and lower dotted rules are a local background composition. Banhaten does not expose this full marketing-page/browser-frame shell as a reusable pattern.",
      },
      {
        id: "mora-marketing-navigation",
        kind: "component",
        severity: "approximation",
        label: "marketing navigation bar",
        detail:
          "The top Mora logo row, dropdown-style navigation links, and login/sign-up actions are assembled from Banhaten typography, Button, spacing, and icon primitives. This is close enough for the test and marked purple.",
      },
      {
        id: "connector-documentation-layout",
        kind: "component",
        severity: "approximation",
        label: "connector documentation content",
        detail:
          "The overview, sync notes, and setup instructions use Banhaten typography and spacing inside a local documentation layout. A specialized connector-documentation template is not required before this can be composed.",
      },
      {
        id: "connector-resource-sidebar",
        kind: "component",
        severity: "approximation",
        label: "connector resource sidebar",
        detail:
          "The category/type/resource rail is a compact local composition using existing icon, Button, typography, border, and spacing primitives.",
      },
      {
        id: "mora-attio-brand-assets",
        kind: "icon asset",
        severity: "approximation",
        label: "Mora and Attio brand marks",
        detail:
          "The Mora wordmark and Attio app icon are CSS approximations because exact vendor brand assets are not part of the design-system asset set. These are intentionally purple approximations rather than true component gaps.",
      },
      {
        id: "mora-watermark-pattern",
        kind: "token",
        severity: "approximation",
        label: "faint Mora watermark pattern",
        detail:
          "The reference uses a subtle repeated Mora-pattern band in the page body and the dark outer backdrop. This test approximates it with existing border and surface tokens.",
      },
    ],
  },
  {
    id: "inference-providers",
    href: "#background-inference-providers",
    title: "Inference Providers Background",
    aliases: ["provider-configuration-background", "inference-provider-settings"],
    description:
      "Provider configuration table and expanded OpenAI settings based on the uploaded reference image.",
    frame: {
      width: 1440,
      height: 1080,
      artboard: { width: 2048, height: 1536 },
      source: { width: 4096, height: 3072 },
      compactScale: 0.48,
    },
    gapPanelTitle: "Red And Purple Review",
    referenceImage: "/references/inference-providers-background.jpg",    reviewModes: ["implementation", "reference", "rtl", "inspection", "split"],
    gaps: [
      {
        id: "settings-workspace-shell",
        kind: "layout/composition pattern",
        label: "inference settings workspace shell",
        detail:
          "The cropped model top bar, side rail, large rounded settings panel, and table staging are assembled locally. Banhaten does not yet provide this full settings workspace/background shell.",
      },
      {
        id: "expandable-provider-table",
        kind: "component",
        label: "expandable provider configuration table",
        detail:
          "The provider matrix with an expanded row, column-spanning settings area, status dots, and nested controls cannot be expressed by the current Table component without a local composition.",
      },
      {
        id: "switch-control",
        kind: "component",
        severity: "approximation",
        label: "switch control",
        detail:
          "The Enable Provider, BYOK, and Region Restriction controls can now map to Banhaten Toggle or ToggleField, with local table-row composition around them.",
      },
      {
        id: "top-navigation-and-sidebar",
        kind: "layout/composition pattern",
        label: "top navigation and side rail",
        severity: "approximation",
        detail:
          "The cropped breadcrumb, user controls, tabs, and collapsed side rail are close local compositions from Banhaten surfaces, typography, spacing, and icons. They are purple because they do not block a reusable component test.",
      },
      {
        id: "provider-brand-marks",
        kind: "icon asset",
        label: "provider brand marks",
        severity: "approximation",
        detail:
          "Provider logos are represented with Lucide or tokenized CSS marks. Exact brand assets are intentionally treated as purple approximations instead of red Missing items.",
      },
      {
        id: "status-and-field-compositions",
        kind: "component",
        label: "status dots and settings fields",
        severity: "approximation",
        detail:
          "Status badges, configured/BYOK dots, masked API key field, and region field are composed from existing Badge, Input, typography, and color tokens, so the differences are acceptable purple approximations.",
      },
    ],
  },
  {
    id: "ai-node-detail",
    href: "#background-ai-node-detail",
    title: "AI Node Detail Background",
    aliases: ["node-detail-background", "embedding-node-background"],
    description:
      "Cropped AI workflow node canvas with an Embedding v3 detail panel based on the uploaded 2x reference image.",
    frame: {
      width: 800,
      height: 904,
      source: { width: 1600, height: 1808 },
      compactScale: 0.72,
    },
    gapPanelTitle: "Implementation Map And Gaps",
    implementationMap: [
      {
        element: "Outer crop, rounded product frame, topbar, and dotted canvas",
        mapsTo: "local background layout composition",
        tokenFamilies: "background, border, radius, shadow, spacing",
        status: "missing",
      },
      {
        element: "Active nodes toolbar count",
        mapsTo: "Lucide Database icon with Banhaten typography and spacing tokens",
        tokenFamilies: "content, icon, spacing, typography",
        status: "approximated",
      },
      {
        element: "Publish action",
        mapsTo: "Banhaten Button with Lucide ArrowUpRight icon",
        tokenFamilies: "button, interactive, icon, spacing",
        status: "implemented",
      },
      {
        element: "Embedding v3 detail panel",
        mapsTo: "local side-panel layout containing Banhaten Card, Badge, ButtonGroup, Button, and Attribute primitives",
        tokenFamilies: "surface, border, radius, shadow, spacing, typography",
        status: "approximated",
      },
      {
        element: "Warning status pill",
        mapsTo: "Banhaten Badge light danger dot",
        tokenFamilies: "badge, danger accent, radius, spacing",
        status: "implemented",
      },
      {
        element: "Overview, Traces, and Connections tabs",
        mapsTo: "Banhaten ButtonGroup and ButtonGroupItem",
        tokenFamilies: "button-group, interactive, radius, typography",
        status: "implemented",
      },
      {
        element: "Key metrics, quick actions, and metadata sections",
        mapsTo: "Banhaten Card sections with Badge trend pills, Button action rows, and Attribute metadata rows",
        tokenFamilies: "card, badge, button, attribute, spacing, typography",
        status: "approximated",
      },
      {
        element: "Workflow graph nodes and connector rails",
        mapsTo: "local marked fallback with Banhaten Badge status chips and Lucide icons",
        tokenFamilies: "surface, border, radius, badge, icon, spacing",
        status: "missing",
      },
    ],
    referenceImage: "/references/ai-node-detail-background.png",
    reviewModes: ["implementation", "reference", "rtl", "inspection", "split"],
    gaps: [
      {
        id: "node-graph-workspace-shell",
        kind: "layout/composition pattern",
        label: "node graph workspace shell",
        detail:
          "The cropped gray stage, rounded product frame, fixed topbar, and dotted graph canvas are assembled locally from Banhaten surface, border, radius, shadow, and spacing tokens. The design system does not yet expose this workflow-editor shell.",
      },
      {
        id: "node-graph-canvas-and-nodes",
        kind: "component",
        label: "node canvas and node cards",
        detail:
          "The connector rails, partially cropped node cards, active node styling, and node status chips need a reusable workflow-canvas or node-card component. This test only uses local layout plus Banhaten Badge chips as a visible fallback.",
      },
      {
        id: "node-detail-panel-composition",
        kind: "component",
        severity: "approximation",
        label: "AI node detail side panel",
        detail:
          "The side-panel shell is local, but the visible reusable pieces are Banhaten Card, Badge, ButtonGroup, Button, Attribute rows, Lucide icons, and existing spacing, radius, surface, border, and typography tokens.",
      },
      {
        id: "node-detail-metric-and-action-sections",
        kind: "component",
        severity: "approximation",
        label: "metric and action section cards",
        detail:
          "The section labels, metric grid, trend chips, quick-action rows, and metadata list are composed from Banhaten Card, Badge, Button, Attribute, icon, spacing, border, radius, and typography primitives. A first-class node-details panel component is still absent.",
      },
      {
        id: "node-directional-provider-icons",
        kind: "icon asset",
        severity: "approximation",
        label: "node and action icon assets",
        detail:
          "Database, chart, history, alert, external-link, and directional icons use Lucide stand-ins inside Banhaten component slots. The exact product icon family is intentionally treated as a purple asset approximation.",
      },
      {
        id: "node-metadata-cropped-continuation",
        kind: "layout/composition pattern",
        severity: "approximation",
        label: "cropped metadata continuation",
        detail:
          "The reference cuts off at the first metadata row. The lower provider and updated rows are inferred continuation using Banhaten Attribute rows and are marked light blue in Missing mode.",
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
    frame: {
      width: 1180,
      height: 1435,
      source: { width: 2048, height: 2489 },
      compactScale: 0.42,
    },
    referenceImage: "/references/profile-menu-background.jpg",    gaps: [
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
    frame: {
      width: 1180,
      height: 840,
      source: { width: 3420, height: 2432 },
      compactScale: 0.58,
    },
    referenceImage: "/references/investor-profile-background.jpg",    gaps: [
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
    frame: {
      width: 1180,
      height: 839,
      source: { width: 3420, height: 2432 },
      compactScale: 0.58,
    },
    referenceImage: "/references/compose-email-background.jpg",    gaps: [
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
    id: "investment-savings",
    href: "#background-investment-savings",
    title: "Investment Savings Background",
    aliases: ["investment-calculator-background", "apy-savings-background"],
    description:
      "Centered investment savings calculator card based on the supplied reference image.",
    frame: {
      width: 1440,
      height: 810,
      artboard: { width: 2048, height: 1152 },
      source: { width: 3840, height: 2160 },
      compactScale: 0.64,
    },
    gapPanelTitle: "What The Purple Means",
    referenceImage: "/references/investment-savings-background.png",    reviewModes: ["implementation", "reference", "rtl", "inspection", "split"],
    gaps: [
      {
        id: "investment-calculator-card",
        kind: "layout/composition pattern",
        label: "purple investment calculator card",
        severity: "approximation",
        detail:
          "The APY badge, savings headline, vertical divider, and investment-control panel are assembled locally from Banhaten typography, radius, spacing, and accent tokens. This is close enough for the reference and does not need red missing-component treatment.",
      },
      {
        id: "investment-amount-range",
        kind: "component",
        label: "purple amount range selector",
        severity: "approximation",
        detail:
          "The amount pill is local to this calculator, while the rounded range track, handle grip, tick dots, focus behavior, and RTL handling now use the reusable Banhaten Slider component.",
      },
    ],
  },
  {
    id: "transaction-details",
    href: "#background-transaction-details",
    title: "Transaction Details Background",
    aliases: ["transaction-detail-background", "payment-details-background"],
    description:
      "Centered transaction details sheet over a drafting-grid canvas based on the supplied reference image.",
    frame: {
      width: 1440,
      height: 1080,
      source: { width: 2880, height: 2160 },
      compactScale: 0.5,
    },
    gapPanelTitle: "What The Red And Purple Mean",
    referenceImage: "/references/transaction-details-background.jpg",    reviewModes: ["implementation", "reference", "rtl", "inspection", "split"],
    gaps: [
      {
        id: "transaction-detail-sheet",
        kind: "component",
        label: "transaction detail sheet",
        detail:
          "The red outline marks the reusable transaction-detail sheet itself: header actions, amount summary, metadata rows, disclosure panel, and attachment area are assembled locally because this full details-sheet component is not available.",
      },
      {
        id: "transaction-metadata-list",
        kind: "layout/composition pattern",
        label: "purple composed detail pieces",
        severity: "approximation",
        detail:
          "Purple outlines mark acceptable local compositions made from existing Banhaten primitives: compact icon/value rows, person chip, email pill, payment pill, billing disclosure, and attachment row. They are close enough for this test and do not need red missing-component treatment.",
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
    frame: {
      width: 1180,
      height: 840,
      source: { width: 3420, height: 2432 },
      compactScale: 0.58,
    },
    referenceImage: "/references/refund-simulation-background.jpg",    gaps: [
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
    id: "stripe-demo-account",
    href: "#background-stripe-demo-account",
    title: "Stripe Demo Account Background",
    aliases: ["stripe-dashboard-background", "payments-dashboard-background"],
    description:
      "Stripe-style demo account dashboard with summary metrics, metric cards, sidebar navigation, and sales table based on the uploaded reference image.",
    frame: {
      width: 1440,
      height: 996,
      source: { width: 1544, height: 1068 },
      compactScale: 0.52,
    },
    gapPanelTitle: "What The Red And Purple Mean",
    referenceImage: "/references/stripe-demo-account-background.png",
    reviewModes: ["implementation", "reference", "rtl", "inspection", "split"],
    gaps: [
      {
        id: "payments-dashboard-shell",
        kind: "layout/composition pattern",
        label: "payments dashboard shell",
        detail:
          "The rounded account workspace, fixed sidebar, content canvas, metric area, and lower transaction region are assembled as a local background composition. Banhaten does not yet expose a reusable payments dashboard shell.",
      },
      {
        id: "payments-sidebar-navigation",
        kind: "component",
        label: "payments sidebar navigation",
        detail:
          "The account switcher, command search, selected navigation row, icon list, and footer utilities use existing Input, Button, icon, spacing, and typography primitives, but the app-sidebar navigation pattern is still local to this test.",
      },
      {
        id: "summary-kpi-cards",
        kind: "component",
        severity: "approximation",
        label: "summary KPI cards",
        detail:
          "The four summary cards are tokenized Card-like surfaces using Banhaten border, radius, background, typography, and spacing. This is close enough for the test and stays purple.",
      },
      {
        id: "metric-table-cards",
        kind: "component",
        severity: "approximation",
        label: "metric table cards",
        detail:
          "The metric cards, avatar initials, action menus, and compact embedded tables are local compositions made from Banhaten surfaces, Button, typography, and table-like spacing.",
      },
      {
        id: "sales-tabs-and-table",
        kind: "component",
        severity: "approximation",
        label: "sales tabs and table",
        detail:
          "The Sales/Payouts tabs and transaction table are composed with Banhaten typography, borders, and spacing until this dashboard-specific tabular region becomes reusable.",
      },
      {
        id: "stripe-brand-and-avatar-assets",
        kind: "image asset",
        severity: "approximation",
        label: "Stripe mark and account avatar",
        detail:
          "The Stripe account mark and dark user portrait are represented with CSS and tokenized placeholders. Missing brand/photo assets are treated as purple approximations rather than true component gaps.",
      },
    ],
  },
  {
    id: "recent-orders",
    href: "#background-recent-orders",
    title: "Recent Orders Background",
    aliases: ["orders-dashboard-background", "recent-orders-dashboard"],
    description:
      "Operational orders dashboard with top navigation, order stats, recent-orders table, and detail panel based on the uploaded reference image.",
    frame: {
      width: 1440,
      height: 1034,
      source: { width: 1604, height: 1152 },
      compactScale: 0.5,
    },
    gapPanelTitle: "What The Red And Purple Mean",
    referenceImage: "/references/recent-orders-background.png",
    reviewModes: ["implementation", "reference", "rtl", "inspection", "split"],
    gaps: [
      {
        id: "recent-orders-workspace-shell",
        kind: "layout/composition pattern",
        label: "orders dashboard workspace shell",
        detail:
          "The large rounded desktop frame, top navigation, search/avatar area, two-column dashboard canvas, and content spacing are assembled as a local background composition. Banhaten does not yet expose this full operational workspace shell.",
      },
      {
        id: "orders-dashboard-stat-cards",
        kind: "component",
        severity: "approximation",
        label: "orders intro and stat cards",
        detail:
          "The intro card, weekly KPI cards, and progress bars are tokenized Card-like surfaces using existing Banhaten Button, spacing, typography, border, radius, and brand tokens.",
      },
      {
        id: "orders-table-region",
        kind: "component",
        severity: "approximation",
        label: "orders table controls and rows",
        detail:
          "The Week/Month/Year segmented control, filter/export actions, recent-orders table, customer subtext, and status pills are composed from ButtonGroup, Button, Badge, typography, dividers, and table-like spacing.",
      },
      {
        id: "order-detail-panel",
        kind: "component",
        label: "order detail panel",
        detail:
          "The right-side order detail sheet, total rows, shipping/billing split, customer definition rows, payment row, and header actions are a local order-summary composition that should become reusable before this mark is removed.",
      },
      {
        id: "recent-orders-brand-avatar-assets",
        kind: "image asset",
        severity: "approximation",
        label: "brand mark and customer avatar",
        detail:
          "The small app mark and customer profile photo are represented with Lucide/CSS and Avatar fallback treatments. Exact raster or brand assets are treated as purple approximations, not true missing components.",
      },
    ],
  },
  {
    id: "shipment-list",
    href: "#background-shipment-list",
    title: "Shipment List Background",
    aliases: ["shipment-management-background", "shipment-table-background"],
    description:
      "Banhaten shipment-management list workspace with filters, shipment event progress, status badges, carrier chips, and pagination based on the uploaded reference image.",
    frame: {
      width: 1440,
      height: 932,
      source: { width: 1735, height: 1123 },
      compactScale: 0.52,
    },
    gapPanelTitle: "What The Red And Purple Mean",
    referenceImage: "/references/shipment-list-background.png",
    reviewModes: ["implementation", "reference", "rtl", "inspection", "split"],
    gaps: [
      {
        id: "shipment-list-workspace-shell",
        kind: "layout/composition pattern",
        label: "shipment management workspace shell",
        detail:
          "The oversized rounded app frame, fixed navigation sidebar, content canvas, header action area, and shipment-list page structure are assembled as a local background composition. Banhaten does not yet expose this full operational workspace shell.",
      },
      {
        id: "shipment-sidebar-navigation",
        kind: "component",
        label: "shipment sidebar navigation",
        detail:
          "The logo row, grouped navigation labels, selected shipment row, count pill, and settings links are composed locally from typography, badge-like styling, spacing, borders, and icon primitives until an app-sidebar component exists.",
      },
      {
        id: "shipment-carrier-brand-mark",
        kind: "icon asset",
        severity: "approximation",
        label: "carrier brand mark",
        detail:
          "The small carrier/brand flower mark is approximated with token-colored CSS dots inside a badge-like chip. Exact brand icon assets are intentionally treated as purple approximations rather than true missing components.",
      },
    ],
  },
  {
    id: "sku-management",
    href: "#background-sku-management",
    title: "SKU Management Background",
    aliases: ["skus-background", "sku-table-background", "products-sku-background"],
    description:
      "Compact SKU management table with import/export actions and an AI assistant panel based on the uploaded reference image.",
    frame: {
      width: 1440,
      height: 1080,
      source: { width: 4096, height: 3072 },
      compactScale: 0.5,
    },
    gapPanelTitle: "What The Red And Purple Mean",
    referenceImage: "/references/sku-management-background.png",
    reviewModes: ["implementation", "reference", "rtl", "inspection", "split"],
    gaps: [
      {
        id: "sku-management-workspace-shell",
        kind: "layout/composition pattern",
        label: "SKU management workspace shell",
        detail:
          "The cropped side rail, rounded data workspace, assistant panel, large empty top margin, and shadowed presentation staging are assembled as a local background composition. Banhaten does not yet expose this complete operational workspace shell.",
      },
      {
        id: "sku-sidebar-navigation",
        kind: "component",
        label: "cropped app sidebar navigation",
        detail:
          "The partially visible workspace switcher, selected row, utility rows, and footer actions use tokens and Lucide icons, but a reusable compact app-sidebar navigation pattern is still missing.",
      },
      {
        id: "sku-table-workflow",
        kind: "component",
        severity: "approximation",
        label: "SKU toolbar and workflow controls",
        detail:
          "The titlebar actions, status tabs, search field, filters, refresh action, and create button are composed from Banhaten Button, Input, Badge, typography, spacing, and border tokens.",
      },
      {
        id: "sku-data-table",
        kind: "component",
        severity: "approximation",
        label: "SKU data table and pagination",
        detail:
          "The selectable SKU rows, blue SKU chips, type badges, table header, row dividers, and pagination footer are a local table composition built from Checkbox, Badge, Button, and tokenized table spacing.",
      },
      {
        id: "sku-ai-assistant-panel",
        kind: "component",
        label: "AI assistant side panel",
        detail:
          "The right-side AI analysis panel, prompt suggestions, product context pill, composer controls, and disabled send action are assembled locally. A reusable assistant side-panel/composer component is not available yet.",
      },
      {
        id: "sku-product-icons",
        kind: "icon asset",
        severity: "approximation",
        label: "product and assistant icon set",
        detail:
          "The reference uses a specific thin product icon family. This test uses Lucide icons inside Banhaten token wrappers, so the icon differences are purple approximations rather than true component gaps.",
      },
    ],
  },
  {
    id: "delivery-tracking",
    href: "#background-delivery-tracking",
    title: "Delivery Tracking Background",
    aliases: ["delivery-status-background", "consumer-delivery-tracking"],
    description:
      "Consumer delivery tracking detail page with map, shipment items, notification preferences, and fulfillment timeline based on the uploaded reference image.",
    frame: {
      width: 1440,
      height: 1080,
      source: { width: 3200, height: 2400 },
      compactScale: 0.5,
    },
    gapPanelTitle: "What The Red And Purple Mean",
    referenceImage: "/references/delivery-tracking-background.png",
    reviewModes: ["implementation", "reference", "rtl", "inspection", "split"],
    gaps: [
      {
        id: "delivery-tracking-dashboard-shell",
        kind: "layout/composition pattern",
        label: "delivery tracking dashboard shell",
        detail:
          "The three-column delivery detail page, stacked rounded card rhythm, map/status areas, and right-side tracking rail are assembled as a local background composition. Banhaten does not yet expose this full consumer delivery-tracking shell.",
      },
      {
        id: "delivery-map-and-route-visual",
        kind: "image asset",
        severity: "approximation",
        label: "map tile and delivery pin visual",
        detail:
          "The street-map image, park/water details, route feel, and delivery pin are approximated with tokenized CSS layers and a Lucide map pin. Missing map imagery is treated as a purple visual approximation rather than a true reusable component gap.",
      },
      {
        id: "shipment-detail-card-stack",
        kind: "component",
        severity: "approximation",
        label: "shipment detail card stack",
        detail:
          "The item list, totals card, address rows, carbon-neutral notice, and help panel are composed from Banhaten typography, surfaces, borders, radius, Button, Badge, and icon primitives inside local card layouts.",
      },
      {
        id: "notification-toggle-stack",
        kind: "component",
        severity: "approximation",
        label: "notification toggle stack",
        detail:
          "The notification preference rows and switches are locally sized around the reference, using Banhaten color, radius, and spacing tokens. This is close enough for the test while a fuller preferences-list pattern remains outside the component set.",
      },
      {
        id: "consumer-delivery-timeline",
        kind: "component",
        label: "consumer delivery timeline",
        detail:
          "The oversized vertical delivery rail, completed green milestones, active red halo, future delivered state, and inline status badge are a delivery-specific timeline variant that is not yet reusable in the design system.",
      },
      {
        id: "delivery-rating-control",
        kind: "component",
        label: "delivery rating control",
        detail:
          "The five-star delivery feedback control is recreated locally with Lucide stars and Banhaten color tokens. A reusable rating input/display component is not currently available.",
      },
      {
        id: "delivery-courier-avatar-asset",
        kind: "image asset",
        severity: "approximation",
        label: "courier avatar asset",
        detail:
          "The courier portrait is represented with an Avatar fallback treatment. Exact profile imagery is intentionally recorded as a purple approximation.",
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
    frame: {
      width: 1440,
      height: 810,
      artboard: { width: 2048, height: 1152 },
      source: { width: 4096, height: 2304 },
      compactScale: 0.64,
    },
    referenceImage: "/references/school-assignments-background.jpg",    gaps: [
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
    frame: {
      width: 1280,
      height: 827,
      source: { width: 1280, height: 827 },
      compactScale: 0.52,
    },
    gapPanelTitle: "What The Red Means",
    referenceImage: "/references/audit-log-background.jpg",    reviewModes: ["implementation", "reference", "rtl", "inspection", "split"],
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
    frame: {
      width: 1180,
      height: 885,
      source: { width: 6000, height: 4500 },
      compactScale: 0.58,
    },
    referenceImage: "/references/order-shipment-timeline-background.jpg",    gaps: [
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
    frame: {
      width: 1180,
      height: 885,
      source: { width: 3200, height: 2400 },
      compactScale: 0.5,
    },
    referenceImage: "/references/data-source-browser-background.jpg",    gaps: [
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
  {
    id: "marcohr-people",
    href: "#background-marcohr-people",
    title: "MarcoHR People Background",
    aliases: [
      "hr-people-policy-background",
      "sick-leave-policy-background",
    ],
    description:
      "MarcoHR people and sick-leave policy workspace based on the uploaded reference image.",
    frame: {
      width: 1440,
      height: 900,
      source: { width: 3201, height: 2001 },
      compactScale: 0.5,
    },
    gapPanelTitle: "What The Red And Purple Mean",
    referenceImage: "/references/marcohr-people-background.png",
    reviewModes: ["implementation", "reference", "rtl", "inspection", "split"],
    gaps: [
      {
        id: "marcohr-workspace-shell",
        kind: "layout/composition pattern",
        label: "HR workspace shell",
        detail:
          "The centered gray stage, rounded product frame, fixed sidebar, content canvas, and policy-table page structure are assembled as a local background composition. Banhaten does not yet expose this complete operational workspace shell.",
      },
      {
        id: "marcohr-sidebar-navigation",
        kind: "component",
        label: "HR sidebar navigation",
        detail:
          "The logo row, selected people row, grouped navigation links, support/settings links, and account switcher are composed locally. A reusable app-sidebar navigation pattern is still missing.",
      },
      {
        id: "marcohr-people-tabs-toolbar",
        kind: "component",
        severity: "approximation",
        label: "people status tabs and controls",
        detail:
          "The Active/Onboarding/Offboarding/Dismissed tabs, search field, filter action, and sort action are composed from Banhaten ButtonGroup, Input, Button, spacing, border, and icon primitives. This is close enough for the test and marked purple.",
      },
      {
        id: "marcohr-employee-table",
        kind: "component",
        severity: "approximation",
        label: "employee policy table",
        detail:
          "The employee table uses Banhaten Checkbox, Avatar fallback, typography, row dividers, icon buttons, and surface tokens inside a local table layout. It is a practical approximation while a richer people-table component remains outside the component set.",
      },
      {
        id: "marcohr-logo-mark",
        kind: "image asset",
        severity: "approximation",
        label: "MarcoHR logo mark",
        detail:
          "The employee portraits now use the playground's local AvatarImage assets. Only the MarcoHR brand mark remains a tokenized CSS approximation because the exact product logo asset is not in the current asset set.",
      },
    ],
  },
  {
    id: "people-add-member",
    href: "#background-people-add-member",
    title: "People Add Member Background",
    aliases: ["marcohr-add-member-background", "hr-add-member-background"],
    description:
      "MarcoHR people-management workspace with a dimmed table and add-member side panel based on the uploaded reference image.",
    frame: {
      width: 1440,
      height: 900,
      source: { width: 3201, height: 2001 },
      compactScale: 0.52,
    },
    gapPanelTitle: "What The Red And Purple Mean",
    referenceImage: "/references/people-add-member-background.png",
    reviewModes: ["implementation", "reference", "rtl", "inspection", "split"],
    gaps: [
      {
        id: "people-hr-workspace-shell",
        kind: "layout/composition pattern",
        label: "HR workspace shell",
        detail:
          "The centered product frame, dimmed workspace backdrop, people page layout, and side-panel staging are assembled as a local background composition. Banhaten does not yet expose this full HR admin workspace shell.",
      },
      {
        id: "people-sidebar-navigation",
        kind: "component",
        label: "HR sidebar navigation",
        detail:
          "The branded sidebar, selected people row, utility links, and account switcher use Banhaten tokens and Lucide icons, but the grouped app-sidebar navigation pattern is not a reusable component yet.",
      },
      {
        id: "people-table-and-status-rows",
        kind: "component",
        severity: "approximation",
        label: "people table with status rows",
        detail:
          "The onboarding table, avatar/name cells, checkboxes, date columns, sort indicators, and status badges are composed from existing Banhaten primitives and table-like spacing.",
      },
      {
        id: "add-member-side-panel",
        kind: "component",
        severity: "approximation",
        label: "add-member side panel",
        detail:
          "The right-side step panel is a local composition. Its form controls and actions use Banhaten Input, Select, RadioGroup, and Button primitives with tokenized color, typography, radius, border, and shadow styling, but the full side-panel pattern is not a reusable production component yet.",
      },
      {
        id: "worker-type-radio-stack",
        kind: "component",
        severity: "approximation",
        label: "worker-type radio stack",
        detail:
          "The worker-type selection group uses the Banhaten RadioGroup primitive with compact token-based local sizing and copy hierarchy to match the reference closely.",
      },
    ],
  },
  {
    id: "meridian-labs-owners",
    href: "#background-meridian-labs-owners",
    title: "Meridian Labs Owners Background",
    aliases: ["meridian-owners-background", "owners-onboarding-background"],
    description:
      "Meridian Labs account setup owners screen based on the supplied high-resolution reference image, normalized to a desktop viewport with the cropped lower form continued in place.",
    frame: {
      width: 1024,
      height: 768,
      source: { width: 4096, height: 3072 },
      compactScale: 0.62,
    },
    gapPanelTitle: "What The Red, Purple, And Blue Mean",
    referenceImage: "/references/meridian-labs-owners-background.png",
    reviewModes: ["implementation", "reference", "rtl", "inspection", "split"],
    gaps: [
      {
        id: "meridian-onboarding-shell",
        kind: "layout/composition pattern",
        label: "account setup product shell",
        detail:
          "The centered rounded product frame, topbar, dashed layout guides, sidebar column, and cropped viewport staging are local background composition. Banhaten does not yet expose this full account-setup workspace shell.",
      },
      {
        id: "meridian-brand-and-account-assets",
        kind: "image asset",
        severity: "approximation",
        label: "Meridian brand and account artwork",
        detail:
          "The Meridian Labs mark and bottom account avatar use tokenized CSS and Banhaten Avatar fallback treatments because the exact brand and user artwork are not available as reusable assets.",
      },
      {
        id: "meridian-sidebar-stepper",
        kind: "component",
        label: "status-aware setup stepper sidebar",
        detail:
          "The left setup navigation needs completed, current, and disabled states with captions and a compact vertical rail. Existing primitives cover typography and tokens, but no status-aware onboarding-sidebar stepper is available.",
      },
      {
        id: "meridian-owner-card-list",
        kind: "component",
        severity: "approximation",
        label: "owner identity card list",
        detail:
          "The owner rows are composed from Banhaten Avatar, Badge, Button, typography, border, radius, shadow, and spacing tokens inside a local row surface. The reusable owner-card/list pattern is not first-class yet.",
      },
      {
        id: "meridian-owner-alert",
        kind: "component",
        severity: "approximation",
        label: "inline owner requirement alert",
        detail:
          "The missing-ID strip uses the Banhaten Alert warning component inside the owner card. It is marked purple because the compact attached alert anatomy is local to this background.",
      },
      {
        id: "meridian-owner-form-sections",
        kind: "layout/composition pattern",
        severity: "approximation",
        label: "expanded owner form sections",
        detail:
          "The citizenship, stakeholder, phone, and date-of-birth sections use Banhaten Select and Input controls with tokenized dividers and copy hierarchy, but the full expanded-owner form section anatomy is local composition.",
      },
      {
        id: "meridian-phone-country-asset",
        kind: "icon asset",
        severity: "approximation",
        label: "phone country flag asset",
        detail:
          "The phone country selector uses a tokenized CSS flag placeholder inside a Banhaten Select because the exact country flag asset is not in the current design-system asset set.",
      },
      {
        id: "meridian-cropped-date-continuation",
        kind: "layout/composition pattern",
        severity: "approximation",
        label: "cropped date-of-birth continuation",
        detail:
          "The reference cuts off at the date-of-birth fields. The Month, Day, and Year inputs are inferred continuation built from Banhaten Input primitives and marked blue in Missing mode.",
      },
    ],
  },
  {
    id: "acme-finance-advisor",
    href: "#background-acme-finance-advisor",
    title: "Acme Finance Advisor Background",
    aliases: [
      "acme-advisor-background",
      "acme-finance-background",
      "finance-advisor-background",
    ],
    description:
      "Compact Acme monthly finance advisor workspace based on the supplied high-resolution reference image, normalized to a realistic desktop viewport.",
    frame: {
      width: 1365,
      height: 925,
      source: { width: 4096, height: 2774 },
      compactScale: 0.52,
    },
    gapPanelTitle: "What The Red And Purple Mean",
    referenceImage: "/references/acme-finance-advisor-background.png",
    reviewModes: ["implementation", "reference", "rtl", "inspection", "split"],
    implementationMap: [
      {
        element: "Centered product workspace and main white report panel",
        mapsTo:
          "Local background-test layout composition using Banhaten surface, border, radius, shadow, spacing, and typography tokens",
        tokenFamilies:
          "surface/background, border, radius, shadow, spacing, typography",
        status: "missing",
      },
      {
        element: "Workspace switcher, sidebar navigation, reports row, and utility links",
        mapsTo:
          "Banhaten Menu, MenuItem, MenuItemIcon, MenuItemText, secondary Button, Lucide icons, and the cropped Acme reference logo",
        tokenFamilies:
          "menu, interactive, surface, border, radius, spacing, typography, icon sizing",
        status: "missing",
      },
      {
        element: "Date, greeting, and monthly subheading",
        mapsTo: "Banhaten typography, spacing, and content color tokens",
        tokenFamilies: "typography, spacing, content color",
        status: "implemented",
      },
      {
        element: "Six financial KPI cards with trend indicators",
        mapsTo:
          "Banhaten Card and Badge primitives composed with finance copy and Lucide trend icons",
        tokenFamilies:
          "card, badge, surface, border, radius, shadow, spacing, typography, accent color",
        status: "approximated",
      },
      {
        element: "Inline summary sentence with metric chips",
        mapsTo:
          "Banhaten Badge primitives plus typography and the cropped Acme reference logo",
        tokenFamilies: "badge, typography, spacing, content color, accent color",
        status: "approximated",
      },
      {
        element: "Advisor suggestion pills and prompt composer",
        mapsTo:
          "Banhaten outline Badge and Textarea primitives with icon Buttons arranged in a local composer layout",
        tokenFamilies:
          "badge, button, textarea, interactive, surface, border, radius, shadow, spacing, typography",
        status: "approximated",
      },
      {
        element: "RTL mirrored finance workspace",
        mapsTo:
          "Same Banhaten primitives as LTR with manually translated Arabic copy and mirrored layout placement",
        tokenFamilies:
          "logical layout, typography, spacing, menu, card, badge, button, textarea",
        status: "implemented",
      },
    ],
    gaps: [
      {
        id: "acme-finance-workspace-shell",
        kind: "layout/composition pattern",
        label: "finance advisor workspace shell",
        detail:
          "The centered application frame, fixed sidebar region, rounded report panel, and sparse assistant workspace are assembled as a local background composition. Banhaten does not yet expose this complete finance/advisor workspace shell.",
      },
      {
        id: "acme-sidebar-navigation",
        kind: "component",
        label: "compact app sidebar navigation",
        detail:
          "The workspace switcher, New report action, selected Overview row, grouped navigation rows, Reports disclosure, and bottom utility links use Banhaten Menu and Button primitives, but the full persistent app-sidebar pattern is not a reusable component yet.",
      },
      {
        id: "acme-kpi-card-grid",
        kind: "component",
        severity: "approximation",
        label: "compact finance KPI card grid",
        detail:
          "The six metric cards are composed from the Banhaten Card and Badge primitives with tokenized typography, spacing, radius, borders, and accent colors. The current Card API does not own this compact KPI-card density or trend slot as a first-class variant.",
      },
      {
        id: "acme-summary-narrative",
        kind: "component",
        severity: "approximation",
        label: "inline metric narrative",
        detail:
          "The centered summary sentence uses Banhaten Badge primitives for the inline metrics and tokenized typography for the narrative. A reusable analytics-narrative or inline-metric sentence component is not available yet.",
      },
      {
        id: "acme-advisor-action-pills",
        kind: "component",
        severity: "approximation",
        label: "advisor suggestion action pills",
        detail:
          "The suggested report actions are rendered as native Banhaten outline Badges with leading Lucide icons, which preserves the reference's rounded no-shadow pill treatment. A semantic prompt-suggestion action chip is still not first-class.",
      },
      {
        id: "acme-advisor-composer",
        kind: "component",
        severity: "approximation",
        label: "advisor prompt composer",
        detail:
          "The prompt entry area uses the Banhaten Textarea and icon Button primitives inside a local composer shell. Banhaten does not yet expose an assistant composer with embedded attachment, mention, voice, and send controls.",
      },
    ],
  },
  {
    id: "hooch-storefront-dashboard",
    href: "#background-hooch-storefront-dashboard",
    title: "Hooch Storefront Dashboard Background",
    aliases: [
      "hooch-dashboard-background",
      "storefront-dashboard-background",
      "medusa-hooch-background",
    ],
    description:
      "Compact Hooch storefront production dashboard and session board based on the uploaded high-resolution reference image, normalized to a realistic desktop viewport.",
    frame: {
      width: 1440,
      height: 960,
      source: { width: 3600, height: 2400 },
      compactScale: 0.54,
    },
    gapPanelTitle: "What The Red And Purple Mean",
    referenceImage: "/references/hooch-storefront-dashboard-background.png",
    reviewModes: ["implementation", "reference", "rtl", "inspection", "split"],
    implementationMap: [
      {
        element: "Large centered browser window, neutral page stage, app topbar, content spacing, and rounded shell",
        mapsTo:
          "Local background-test layout composition using Banhaten surface, border, radius, shadow, spacing, and typography tokens",
        tokenFamilies:
          "surface/background, border, radius, shadow, spacing, typography",
        status: "missing",
      },
      {
        element: "Organization switcher, project switcher, credits cluster, upgrade action, icon buttons, and avatar",
        mapsTo:
          "Banhaten Button and Avatar primitives with Lucide icons inside a local compact topbar layout",
        tokenFamilies:
          "button, avatar, interactive, surface, border, radius, spacing, typography, icon sizing",
        status: "approximated",
      },
      {
        element: "Overview and Settings tabs",
        mapsTo: "Banhaten expanded Tabs primitive using the underline variant",
        tokenFamilies: "tabs, typography, spacing, border, content color",
        status: "implemented",
      },
      {
        element: "Page title row, back affordance, new-session action, and overflow menu",
        mapsTo: "Banhaten Button primitives, Lucide icons, and typography tokens",
        tokenFamilies: "button, typography, spacing, icon sizing",
        status: "implemented",
      },
      {
        element: "Production storefront detail card",
        mapsTo:
          "Local split-card composition with extracted storefront preview image, Banhaten Badge, Avatar, Button primitives, and tokenized text fields",
        tokenFamilies:
          "surface, border, radius, shadow, badge, avatar, button, spacing, typography",
        status: "missing",
      },
      {
        element: "Sessions header, search field, two-column work board, status headings, rows, review/open/deploy actions",
        mapsTo:
          "Banhaten Input and Button primitives inside a local two-column session board and card-row composition",
        tokenFamilies:
          "input, button, surface, border, radius, shadow, spacing, typography",
        status: "missing",
      },
      {
        element: "Storefront thumbnail, mini product mark, organization mark, and user avatar",
        mapsTo:
          "Extracted storefront raster crop plus Avatar fallback and tokenized CSS placeholders for small product/account marks",
        tokenFamilies: "image asset, avatar, surface, border, radius, accent color",
        status: "approximated",
      },
      {
        element: "RTL mirrored dashboard",
        mapsTo:
          "Same Banhaten primitives as LTR with manually translated Arabic copy and mirrored layout placement",
        tokenFamilies:
          "logical layout, typography, spacing, tabs, button, input, badge, avatar",
        status: "implemented",
      },
    ],
    gaps: [
      {
        id: "hooch-workspace-shell",
        kind: "layout/composition pattern",
        label: "storefront dashboard workspace shell",
        detail:
          "The centered browser frame, product topbar, tab strip, wide content stage, and vertical dashboard spacing are assembled as a local background composition. Banhaten does not yet expose this complete storefront-management workspace shell.",
      },
      {
        id: "hooch-topbar-controls",
        kind: "component",
        severity: "approximation",
        label: "compact topbar switchers and account controls",
        detail:
          "The organization picker, project picker, credits cluster, upgrade action, notification/help controls, and avatar are composed from Banhaten Button and Avatar primitives with Lucide icons. This is close enough for this test, but a reusable app-topbar/workspace-switcher component is not first-class.",
      },
      {
        id: "hooch-production-card",
        kind: "component",
        label: "storefront production detail card",
        detail:
          "The split preview-and-details Production card is a local composition. It uses the extracted storefront preview, Banhaten Badge, Avatar, and Button primitives, but the full project/environment card pattern is not available as a reusable component.",
      },
      {
        id: "hooch-session-board",
        kind: "component",
        label: "two-column session workflow board",
        detail:
          "The Sessions panel, status columns, column headers, and board structure are locally composed with Banhaten surfaces, Input, Button, spacing, and typography tokens. Banhaten does not yet expose this compact session/approval board component.",
      },
      {
        id: "hooch-session-rows",
        kind: "component",
        severity: "approximation",
        label: "session row cards and actions",
        detail:
          "The individual session cards use local row layout with Banhaten Button primitives for Open, Review, Deploy, and overflow actions. The reusable row-card density and paired action layout remain an approximation.",
      },
      {
        id: "hooch-brand-assets",
        kind: "image asset",
        severity: "approximation",
        label: "small product, organization, and user assets",
        detail:
          "The storefront preview is reused from the uploaded reference crop, while the tiny organization/project marks and user avatar are tokenized CSS and Avatar fallbacks because exact small assets are not available.",
      },
    ],
  },
  {
    id: "publish-project",
    href: "#background-publish-project",
    title: "Publish Project Background",
    aliases: [
      "publish-store-background",
      "publish-project-form-background",
      "reframed-publish-background",
    ],
    description:
      "Two-pane ReFramed project publishing form with live store preview based on the supplied high-resolution reference image.",
    frame: {
      width: 1440,
      height: 960,
      source: { width: 3600, height: 2400 },
      compactScale: 0.5,
    },
    gapPanelTitle: "What The Red And Purple Mean",
    referenceImage: "/references/publish-project-background.png",
    reviewModes: ["implementation", "reference", "rtl", "inspection", "split"],
    implementationMap: [
      {
        element: "Centered rounded two-column publish shell on the neutral desktop stage",
        mapsTo:
          "Local background-test layout composition using Banhaten surface, border, radius, shadow, neutral background, spacing, and typography tokens",
        tokenFamilies:
          "surface/background, border, radius, shadow, spacing, typography",
        status: "missing",
      },
      {
        element: "Go back affordance",
        mapsTo:
          "Banhaten ghost Button with a Lucide directional chevron icon and RTL mirroring",
        tokenFamilies: "button, icon sizing, interactive color, spacing",
        status: "implemented",
      },
      {
        element: "Publish title, explanatory copy, field labels, and preview text",
        mapsTo: "Banhaten typography, spacing, and content color tokens",
        tokenFamilies: "typography, spacing, content color",
        status: "implemented",
      },
      {
        element: "Name of store and Domain fields",
        mapsTo:
          "Banhaten Input primitives in filled state with existing md control sizing",
        tokenFamilies:
          "input, surface, border, radius, shadow, spacing, typography",
        status: "implemented",
      },
      {
        element: "Copy-products decision rows",
        mapsTo:
          "Banhaten RadioCard radio-label primitives arranged in a local stacked group",
        tokenFamilies:
          "radio-card, radio control, surface, border, radius, shadow, spacing, typography, brand color",
        status: "approximated",
      },
      {
        element: "Publish primary action",
        mapsTo: "Banhaten default Button primitive",
        tokenFamilies:
          "button, interactive brand, radius, shadow, spacing, typography",
        status: "implemented",
      },
      {
        element: "Loading status and store preview card",
        mapsTo:
          "Banhaten DynamicSpinner and Card primitives with the extracted ReFramed preview image asset",
        tokenFamilies:
          "spinner, card, image slot, surface, border, radius, shadow, spacing, typography",
        status: "approximated",
      },
      {
        element: "RTL mirrored publish flow",
        mapsTo:
          "Same Banhaten primitives with manually translated Arabic copy and mirrored pane placement",
        tokenFamilies:
          "logical layout, typography, spacing, button, input, radio-card, card",
        status: "implemented",
      },
    ],
    gaps: [
      {
        id: "publish-project-shell",
        kind: "layout/composition pattern",
        label: "two-pane publish workflow shell",
        detail:
          "The centered rounded desktop window, exact two-column split, neutral presentation stage, divider, and preview-pane staging are assembled as local background composition. Banhaten does not yet expose this publish/onboarding review shell as a reusable pattern.",
      },
      {
        id: "publish-form-composition",
        kind: "layout/composition pattern",
        severity: "approximation",
        label: "compact publish form stack",
        detail:
          "The form rhythm, dotted divider, and centered narrow column are local composition. The visible controls inside it use Banhaten Button, Input, RadioCard, spacing, typography, surface, border, and radius tokens.",
      },
      {
        id: "publish-copy-products-choice",
        kind: "component",
        severity: "approximation",
        label: "copy-products decision rows",
        detail:
          "The decision rows use the existing Banhaten RadioCard radio-label primitive. This is marked purple because the reference uses a tighter radio-list row density than the current RadioCard component owns.",
      },
      {
        id: "publish-store-preview-card",
        kind: "component",
        severity: "approximation",
        label: "live store preview card",
        detail:
          "The preview area uses Banhaten DynamicSpinner and Card primitives plus the extracted ReFramed image from the reference. It remains purple because the exact publish-preview card anatomy and loading-status placement are local to this test.",
      },
    ],
  },
  {
    id: "login-card",
    href: "#background-login-card",
    title: "Login Card Rhythm Background",
    aliases: [
      "login-card-background",
      "login-form-background",
      "simple-login-card-background",
    ],
    description:
      "Synthetic login card test for checking Banhaten form controls, card spacing, and vertical rhythm.",
    frame: {
      width: 1024,
      height: 768,
      source: { width: 1024, height: 768 },
      compactScale: 0.72,
    },
    gapPanelTitle: "What The Purple Means",
    referenceImage: "/references/login-card-background.svg",
    reviewModes: ["implementation", "reference", "rtl", "inspection", "split"],
    gaps: [
      {
        id: "login-card-page-composition",
        kind: "layout/composition pattern",
        severity: "approximation",
        label: "centered login card composition",
        detail:
          "The centered page stage and card-local form layout are a synthetic rhythm test. The visible controls use Banhaten Button, Input, Select, Checkbox, icons, and existing tokens.",
      },
    ],
  },
] as const satisfies readonly BackgroundTestMetadata[]

export type BackgroundTestId = (typeof backgroundTestManifest)[number]["id"]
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

function getNumberedBackgroundLabel(test: (typeof backgroundTestManifest)[number], index: number) {
  return `${index + 1}. ${test.title}`
}

export const backgroundPageItems = backgroundTestManifest.map((test, index) => ({
  id: getBackgroundPageId(test.id),
  label: getNumberedBackgroundLabel(test, index),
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

function getBackgroundAliases(test: (typeof backgroundTestManifest)[number]) {
  return [
    getBackgroundPageId(test.id),
    `${test.id}-background`,
    `${test.id.replace(/-/g, "")}background`,
    ...("aliases" in test ? test.aliases : []),
  ]
}

export const backgroundPageAliases = Object.fromEntries(
  backgroundTestManifest.flatMap((test) =>
    getBackgroundAliases(test).map((alias) => [
      alias,
      getBackgroundPageId(test.id),
    ])
  )
) as Record<string, BackgroundPageId>
