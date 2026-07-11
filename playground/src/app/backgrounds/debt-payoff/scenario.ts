import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "debt-payoff",
  catalogOrder: 3,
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
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.DebtPayoffBackground,
    })),
  loadRtlImplementation: () =>
    import("./index").then((module) => ({
      default: module.DebtPayoffRtlBackground,
    })),
})
