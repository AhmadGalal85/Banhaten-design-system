import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "login-card",
  catalogOrder: 35,
  href: "#background-login-card",
  title: "Login Card Rhythm Background",
  aliases: [
    "login-card-background",
    "login-form-background",
    "simple-login-card-background",
  ],
  description:
    "Synthetic login card test for checking Banhaten form controls, card spacing, and vertical rhythm.",
  frame: {
    width: 1024,
    height: 768,
    source: { width: 1024, height: 768 },
    compactScale: 0.72,
  },
  gapPanelTitle: "What The Purple Means",
  referenceImage: "/references/login-card-background.svg",
  gaps: [
    {
      id: "login-card-page-composition",
      kind: "layout/composition pattern",
      severity: "approximation",
      label: "centered login card composition",
      detail:
        "The centered page stage and card-local form layout are a synthetic rhythm test. The visible controls use Banhaten Button, Input, Select, Checkbox, icons, and existing tokens.",
    },
  ],
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.LoginCardBackground,
    })),
  loadRtlImplementation: () =>
    import("./index").then((module) => ({
      default: module.LoginCardRtlBackground,
    })),
})
