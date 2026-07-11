import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "share-of-voice",
  catalogOrder: 5,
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
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.ShareOfVoiceBackground,
    })),
  loadRtlImplementation: () =>
    import("./index").then((module) => ({
      default: module.ShareOfVoiceRtlBackground,
    })),
})
