import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "hooch-storefront-dashboard",
  catalogOrder: 33,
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
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.HoochStorefrontDashboardBackground,
    })),
  loadRtlImplementation: () =>
    import("./index").then((module) => ({
      default: module.HoochStorefrontDashboardRtlBackground,
    })),
})
