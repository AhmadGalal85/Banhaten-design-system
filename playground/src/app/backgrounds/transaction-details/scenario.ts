import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "transaction-details",
  catalogOrder: 18,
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
  referenceImage: "/references/transaction-details-background.jpg",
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
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.TransactionDetailsBackground,
    })),
})
