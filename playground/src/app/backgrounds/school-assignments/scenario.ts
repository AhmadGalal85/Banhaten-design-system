import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "school-assignments",
  catalogOrder: 25,
  href: "#background-school-assignments",
  title: "School Assignments Background",
  aliases: ["assignments-background"],
  description:
    "Dark school assignments workspace based on the supplied Cypress High School reference image.",
  frame: {
    width: 1440,
    height: 810,
    artboard: { width: 2048, height: 1152 },
    source: { width: 4096, height: 2304 },
    compactScale: 0.64,
  },
  referenceImage: "/references/school-assignments-background.jpg",
  gaps: [
    {
      id: "school-app-workspace-shell",
      kind: "layout/composition pattern",
      label: "school app workspace shell",
      detail:
        "The centered dark application window, fixed sidebar, main header, toolbar, and table area are a local background composition. Banhaten does not yet provide this education workspace shell.",
    },
    {
      id: "warm-dark-backdrop-and-oversized-shadow",
      kind: "token",
      label: "warm dark backdrop and oversized shadow",
      detail:
        "The reference uses a warm charcoal page backdrop, near-black panels, and broad soft elevation. This test mixes existing Banhaten dark tokens, so the shell stays marked until named backdrop/elevation tokens exist.",
    },
    {
      id: "class-switcher-and-student-roster",
      kind: "component",
      label: "class switcher and student roster",
      detail:
        "The class selector, Students count header, keyboard-shortcut search, roster initials, and right-aligned scores are assembled locally from Button, Input, Menu, Avatar, and typography primitives.",
    },
    {
      id: "assignments-table",
      kind: "component",
      label: "assignments table",
      detail:
        "The table uses Banhaten spacing, borders, badges, and typography, but the exact assignment-table composition with status/type icon cells, grade markers, and row actions is not a reusable component.",
    },
    {
      id: "school-subject-and-assignment-glyphs",
      kind: "icon asset",
      label: "school, subject, and assignment glyphs",
      detail:
        "Lucide glyphs stand in for the reference school mark, purple subject icon, navigation icons, status icons, type icons, and toolbar icons. Exact filled assets are missing.",
    },
    {
      id: "teacher-avatar",
      kind: "image asset",
      label: "teacher avatar",
      detail:
        "The bottom account avatar is represented with a Banhaten Avatar fallback because the exact portrait image from the reference is not available.",
    },
  ],
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.SchoolAssignmentsBackground,
    })),
})
