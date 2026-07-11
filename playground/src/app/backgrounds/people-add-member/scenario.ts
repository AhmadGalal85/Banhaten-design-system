import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "people-add-member",
  catalogOrder: 30,
  href: "#background-people-add-member",
  title: "People Add Member Background",
  aliases: ["marcohr-add-member-background", "hr-add-member-background"],
  description:
    "MarcoHR people-management workspace with a dimmed table and add-member side panel based on the uploaded reference image.",
  frame: {
    width: 1440,
    height: 900,
    source: { width: 3201, height: 2001 },
    compactScale: 0.52,
  },
  gapPanelTitle: "What The Red And Purple Mean",
  referenceImage: "/references/people-add-member-background.png",
  gaps: [
    {
      id: "people-hr-workspace-shell",
      kind: "layout/composition pattern",
      label: "HR workspace shell",
      detail:
        "The centered product frame, dimmed workspace backdrop, people page layout, and side-panel staging are assembled as a local background composition. Banhaten does not yet expose this full HR admin workspace shell.",
    },
    {
      id: "people-sidebar-navigation",
      kind: "component",
      label: "HR sidebar navigation",
      detail:
        "The branded sidebar, selected people row, utility links, and account switcher use Banhaten tokens and Lucide icons, but the grouped app-sidebar navigation pattern is not a reusable component yet.",
    },
    {
      id: "people-table-and-status-rows",
      kind: "component",
      severity: "approximation",
      label: "people table with status rows",
      detail:
        "The onboarding table, avatar/name cells, checkboxes, date columns, sort indicators, and status badges are composed from existing Banhaten primitives and table-like spacing.",
    },
    {
      id: "add-member-side-panel",
      kind: "component",
      severity: "approximation",
      label: "add-member side panel",
      detail:
        "The right-side step panel is a local composition. Its form controls and actions use Banhaten Input, Select, RadioGroup, and Button primitives with tokenized color, typography, radius, border, and shadow styling, but the full side-panel pattern is not a reusable production component yet.",
    },
    {
      id: "worker-type-radio-stack",
      kind: "component",
      severity: "approximation",
      label: "worker-type radio stack",
      detail:
        "The worker-type selection group uses the Banhaten RadioGroup primitive with compact token-based local sizing and copy hierarchy to match the reference closely.",
    },
  ],
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.PeopleAddMemberBackground,
    })),
  loadRtlImplementation: () =>
    import("./index").then((module) => ({
      default: module.PeopleAddMemberRtlBackground,
    })),
})
