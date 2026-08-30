import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "refund-simulation",
  catalogOrder: 19,
  href: "#background-refund-simulation",
  title: "Refund Simulation Background",
  aliases: ["simulation-refund-background"],
  description:
    "Customer refund simulation background based on the supplied reference image.",
  frame: {
    width: 1180,
    height: 840,
    source: { width: 3420, height: 2432 },
    compactScale: 0.58,
  },
  referenceImage: "/references/refund-simulation-background.jpg",
  gaps: [
    {
      id: "warm-canvas-and-large-elevation",
      kind: "token",
      label: "warm canvas and large elevation",
      detail:
        "The reference uses a warmer off-white canvas, a large rounded shell, and a softer oversized elevation. This test uses the closest Banhaten background, radius, border, and elevation tokens, so the shell stays marked red until matching semantic tokens exist.",
    },
    {
      id: "simulation-conversation-shell",
      kind: "layout/composition pattern",
      label: "simulation conversation shell",
      detail:
        "The centered Simulations container, nested conversation card, message spacing, and cropped background placement are a local background composition rather than a reusable Banhaten pattern.",
    },
    {
      id: "customer-identity-glyph",
      kind: "icon asset",
      label: "customer identity glyph",
      detail:
        "The small customer avatar glyph from the reference is approximated with a local CSS/avatar treatment because the exact icon asset is not available.",
    },
    {
      id: "agent-blue-mosaic-avatar",
      kind: "image asset",
      label: "agent blue mosaic avatar",
      detail:
        "The blue agent avatar is recreated with token colors and CSS dots. The final raster/vector avatar asset is missing, so it is marked red.",
    },
  ],
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.RefundSimulationBackground,
    })),
})
