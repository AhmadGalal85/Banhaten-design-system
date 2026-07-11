import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "benefits-enrollment",
  catalogOrder: 6,
  href: "#background-benefits-enrollment",
  title: "Benefits Enrollment Background",
  aliases: ["personal-info-benefits-background", "benefits-personal-info"],
  description:
    "Benefits-enrollment personal information review screen based on the supplied reference image.",
  frame: {
    width: 1440,
    height: 958,
    source: { width: 4096, height: 2725 },
    compactScale: 0.5,
  },
  gapPanelTitle: "Composed Approximation Notes",
  referenceImage: "/references/benefits-enrollment-background.jpg",
  gaps: [
    {
      id: "angled-benefits-screen-shell",
      kind: "layout/composition pattern",
      label: "benefits enrollment screen shell",
      detail:
        "The full benefits enrollment screen shell, top navigation, progress area, and centered content stage are a local background composition made from Banhaten surfaces, radius, borders, and shadow tokens.",
    },
    {
      id: "enrollment-progress-header",
      kind: "component",
      label: "enrollment progress header",
      detail:
        "The completed step, active step, disabled numbered steps, and connector rail are locally composed from existing typography, icon, spacing, color, and radius tokens.",
    },
    {
      id: "personal-details-review-card",
      kind: "component",
      label: "personal details review card",
      detail:
        "The gray section shell, edit action, rounded white review panel, and subtle elevation are assembled as a test-only composition from Banhaten primitives.",
    },
    {
      id: "definition-list-review-rows",
      kind: "component",
      severity: "approximation",
      label: "definition-list review rows",
      detail:
        "The read-only label/value rows can now be composed with the Banhaten Attribute primitive inside the local review card surface.",
    },
  ],
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.BenefitsEnrollmentBackground,
    })),
  loadRtlImplementation: () =>
    import("./index").then((module) => ({
      default: module.BenefitsEnrollmentRtlBackground,
    })),
})
