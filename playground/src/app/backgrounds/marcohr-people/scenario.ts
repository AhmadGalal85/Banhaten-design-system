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
      id: "marcohr-sidebar-navigation",
      kind: "component",
      label: "HR sidebar navigation",
      detail:
        "The logo row, selected people row, grouped navigation links, support/settings links, and account switcher are composed locally. A reusable app-sidebar navigation pattern is still missing.",
    },
    {
      id: "marcohr-people-tabs-toolbar",
      kind: "component",
      severity: "approximation",
      label: "people status tabs and controls",
      detail:
        "The Active/Onboarding/Offboarding/Dismissed tabs, search field, filter action, and sort action are composed from Banhaten ButtonGroup, Input, Button, spacing, border, and icon primitives. This is close enough for the test and marked purple.",
    },
    {
      id: "marcohr-employee-table",
      kind: "component",
      severity: "approximation",
      label: "employee policy table",
      detail:
        "The employee table uses Banhaten Checkbox, Avatar fallback, typography, row dividers, icon buttons, and surface tokens inside a local table layout. It is a practical approximation while a richer people-table component remains outside the component set.",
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
