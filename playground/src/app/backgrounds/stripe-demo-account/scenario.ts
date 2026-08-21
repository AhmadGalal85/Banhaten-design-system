import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "stripe-demo-account",
  catalogOrder: 20,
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
  gaps: [
    {
      id: "payments-dashboard-shell",
      kind: "layout/composition pattern",
      label: "payments dashboard shell",
      detail:
        "The rounded account workspace, fixed sidebar, content canvas, metric area, and lower transaction region are assembled as a local background composition. Banhaten does not yet expose a reusable payments dashboard shell.",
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
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.StripeDemoAccountBackground,
    })),
  loadRtlImplementation: () =>
    import("./index").then((module) => ({
      default: module.StripeDemoAccountRtlBackground,
    })),
})
