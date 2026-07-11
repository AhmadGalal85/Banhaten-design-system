import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "ai-growth-marketing",
  catalogOrder: 4,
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
  referenceImage: "/references/ai-growth-marketing-background.jpg",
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
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.AiGrowthMarketingBackground,
    })),
})
