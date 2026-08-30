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
        "The full benefits enrollment screen shell, top navigation, progress area, and centered content stage are a local background composition made from Banhaten surfaces, radius, borders, and elevation tokens.",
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
