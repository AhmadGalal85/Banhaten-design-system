import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "investment-savings",
  catalogOrder: 17,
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
  referenceImage: "/references/investment-savings-background.png",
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
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.InvestmentSavingsBackground,
    })),
})
