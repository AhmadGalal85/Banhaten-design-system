import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "recent-orders",
  catalogOrder: 21,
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
  gaps: [
    {
      id: "recent-orders-workspace-shell",
      kind: "layout/composition pattern",
      label: "orders dashboard workspace shell",
      detail:
        "The large rounded desktop frame, top navigation, search/avatar area, two-column dashboard canvas, and content spacing are assembled as a local background composition. Banhaten does not yet expose this full operational workspace shell.",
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
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.RecentOrdersBackground,
    })),
  loadRtlImplementation: () =>
    import("./index").then((module) => ({
      default: module.RecentOrdersRtlBackground,
    })),
})
