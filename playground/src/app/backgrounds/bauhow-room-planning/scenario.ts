import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "bauhow-room-planning",
  catalogOrder: 2,
  href: "#background-bauhow-room-planning",
  title: "Bauhow Room Planning Background",
  aliases: ["bauhow-room-planning-background", "room-planning-background"],
  description:
    "Compact Bauhow room-by-room planning workspace based on the supplied high-resolution reference image, normalized to a realistic desktop viewport and lightly completed below the visible crop.",
  frame: {
    width: 1024,
    height: 768,
    source: { width: 4096, height: 3072 },
    compactScale: 0.62,
  },
  gapPanelTitle: "What The Red, Purple, And Blue Mean",
  referenceImage: "/references/bauhow-room-planning-background.png",
  gaps: [
    {
      id: "room-planning-workspace-shell",
      kind: "layout/composition pattern",
      label: "room-planning workspace shell",
      detail:
        "The cropped product window, fixed sidebar, top breadcrumb bar, page header, and content canvas are assembled as a local background composition. Banhaten does not yet expose this complete operational workspace shell.",
    },
    {
      id: "room-planning-brand-glyphs",
      kind: "icon asset",
      severity: "approximation",
      label: "Bauhow brand and navigation glyphs",
      detail:
        "The exact Bauhow mark and specialty navigation icons are represented with Lucide stand-ins inside tokenized icon wrappers, so this stays a purple asset approximation instead of a missing component gap.",
    },
    {
      id: "room-planning-inferred-continuation",
      kind: "layout/composition pattern",
      severity: "approximation",
      label: "inferred room-envelope continuation",
      detail:
        "The reference image cuts off at the bottom of the geometry section. The lower room-envelope fields and save action are an inferred completion built from Banhaten Select, Input, and Button primitives and marked blue in Missing mode.",
    },
  ],
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.BauhowRoomPlanningBackground,
    })),
  loadRtlImplementation: () =>
    import("./index").then((module) => ({
      default: module.BauhowRoomPlanningRtlBackground,
    })),
})
