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
