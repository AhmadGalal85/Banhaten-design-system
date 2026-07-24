import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "quran-audio-add-employee",
  catalogOrder: 36,
  href: "#background-quran-audio-add-employee",
  title: "Quran Audio — Add Employee",
  aliases: [
    "quran-audio-background",
    "quran-audio-employee-background",
    "add-new-employee-background",
  ],
  description:
    "People-and-culture employee onboarding workspace from the Quran Audio Figma frame, recreated with Banhaten primitives in English and mirrored Arabic.",
  frame: {
    width: 1440,
    height: 1414,
    source: { width: 1440, height: 1414 },
    compactScale: 0.42,
  },
  gapPanelTitle: "What The Red, Purple, And Blue Mean",
  referenceImage: "/references/quran-audio-add-employee-background.png",
  gaps: [
    {
      id: "quran-audio-workspace-shell",
      kind: "layout/composition pattern",
      label: "people-and-culture workspace shell",
      detail:
        "The paired organization switcher, fixed navigation rail, account header, and long onboarding canvas are assembled locally. Banhaten does not yet expose this complete application-shell pattern as a reusable component.",
    },
    {
      id: "quran-audio-sidebar-navigation",
      kind: "component",
      severity: "approximation",
      label: "employee administration sidebar",
      detail:
        "The selected Employees row, grouped admin destinations, directional chevrons, and logout action are composed from Banhaten surfaces, typography, spacing tokens, and Lucide icons. The composition is close enough to remain purple rather than a missing component.",
    },
    {
      id: "quran-audio-progress-stepper",
      kind: "component",
      severity: "approximation",
      label: "three-step employee progress indicator",
      detail:
        "The numbered steps, connector rules, active state, and labels are a local tokenized composition because the current component set does not include this exact horizontal stepper.",
    },
    {
      id: "quran-audio-employment-form-grid",
      kind: "component",
      severity: "approximation",
      label: "dense employment field grid",
      detail:
        "The four-column employment form uses Banhaten Input, Select, Button, and Button Group primitives with existing semantic colors, spacing, typography, radii, and shadows. Only the responsive field-grid composition is local.",
    },
    {
      id: "quran-audio-inferred-probation-controls",
      kind: "layout/composition pattern",
      severity: "approximation",
      label: "inferred probation choice continuation",
      detail:
        "The reference crop ends while the final probation choice is entering the viewport. Its Exempt and Not Exempt controls are completed from the visible pattern with a Banhaten Button Group and marked light blue in Missing mode.",
    },
  ],
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.QuranAudioAddEmployeeBackground,
    })),
  loadRtlImplementation: () =>
    import("./index").then((module) => ({
      default: module.QuranAudioAddEmployeeRtlBackground,
    })),
})
