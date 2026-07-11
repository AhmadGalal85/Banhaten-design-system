import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "model-overview",
  catalogOrder: 8,
  href: "#background-model-overview",
  title: "Model Overview Background",
  description:
    "Model overview modal background based on the supplied Mistral Large reference image.",
  frame: {
    width: 1180,
    height: 887,
    source: { width: 3594, height: 2700 },
    compactScale: 0.56,
  },
  referenceImage: "/references/model-overview-background.jpg",
  gaps: [
    {
      id: "modal-over-background-scene",
      kind: "layout/composition pattern",
      label: "modal-over-background scene",
      detail:
        "The large modal over a blurred model-catalog page is a local background composition. Banhaten does not yet expose this full-page modal/backdrop scene pattern.",
    },
    {
      id: "model-overview-detail-panel",
      kind: "component",
      label: "model overview detail panel",
      detail:
        "The modal header, identity block, KPI strip, metric cards, and property rows are assembled locally from Banhaten tokens and primitives instead of a reusable model-detail component.",
    },
    {
      id: "mistral-logo",
      kind: "icon asset",
      label: "Mistral logo",
      detail:
        "The Mistral mark is approximated with token-colored blocks and red-marked because the exact provider logo is not available as a design-system icon asset.",
    },
    {
      id: "blurred-hero-and-provider-list",
      kind: "image asset",
      label: "blurred hero and provider list",
      detail:
        "The left-side landscape tile and provider logos behind the modal are CSS approximations. Exact imagery and logo assets are missing.",
    },
    {
      id: "backdrop-blur-and-modal-elevation",
      targetId: "modal-over-background-scene",
      kind: "token",
      label: "backdrop blur and modal elevation",
      detail:
        "The reference uses a strong blurred dim layer plus a very soft oversized panel elevation. Existing backdrop, radius, and shadow tokens are used where possible, with red marks showing the missing tokenized treatment.",
    },
  ],
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.ModelOverviewBackground,
    })),
})
