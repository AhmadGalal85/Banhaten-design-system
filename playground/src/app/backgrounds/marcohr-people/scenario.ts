import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "marcohr-people",
  catalogOrder: 29,
  href: "#background-marcohr-people",
  title: "MarcoHR People Background",
  aliases: [
    "hr-people-policy-background",
    "sick-leave-policy-background",
  ],
  description:
    "MarcoHR people and sick-leave policy workspace based on the uploaded reference image.",
  frame: {
    width: 1440,
    height: 900,
    source: { width: 3201, height: 2001 },
    compactScale: 0.5,
  },
  gapPanelTitle: "What The Red And Purple Mean",
  referenceImage: "/references/marcohr-people-background.png",
  gaps: [
    {
      id: "marcohr-workspace-shell",
      kind: "layout/composition pattern",
      label: "HR workspace shell",
      detail:
        "The centered gray stage, rounded product frame, fixed sidebar, content canvas, and policy-table page structure are assembled as a local background composition. Banhaten does not yet expose this complete operational workspace shell.",
    },
    {
      id: "marcohr-logo-mark",
      kind: "image asset",
      severity: "approximation",
      label: "MarcoHR logo mark",
      detail:
        "The employee portraits now use the playground's local AvatarImage assets. Only the MarcoHR brand mark remains a tokenized CSS approximation because the exact product logo asset is not in the current asset set.",
    },
  ],
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.MarcoHrPeopleBackground,
    })),
  loadRtlImplementation: () =>
    import("./index").then((module) => ({
      default: module.MarcoHrPeopleRtlBackground,
    })),
})
