import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "mora-attio-integration",
  catalogOrder: 11,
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
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.MoraAttioIntegrationBackground,
    })),
  loadRtlImplementation: () =>
    import("./index").then((module) => ({
      default: module.MoraAttioIntegrationRtlBackground,
    })),
})
