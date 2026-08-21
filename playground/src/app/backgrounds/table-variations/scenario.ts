import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "table-variations",
  catalogOrder: 37,
  href: "#background-table-variations",
  title: "Tables",
  aliases: ["tables-background", "table-catalog-background"],
  description:
    "A complete Banhaten Table specimen that separates identity, text and media, labels, controls, commerce, density, and row-state variations into focused tables.",
  frame: {
    width: 1280,
    height: 853,
    source: { width: 1280, height: 853 },
    compactScale: 0.58,
  },
  referenceImage: "/references/table-variations-background.png",
  gaps: [],
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.TableVariationsBackground,
    })),
  loadRtlImplementation: () =>
    import("./index").then((module) => ({
      default: module.TableVariationsRtlBackground,
    })),
})
