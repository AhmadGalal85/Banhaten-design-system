import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "accounting-workspace-setup",
  catalogOrder: 1,
  href: "#background-accounting-workspace-setup",
  title: "Accounting Workspace Setup Background",
  aliases: ["accountingos-setup", "workspace-setup-background"],
  description:
    "Completed AccountingOS workspace setup form based on the cropped onboarding reference image.",
  frame: {
    width: 1180,
    height: 1200,
    source: { width: 4096, height: 2913 },
    compactScale: 0.48,
  },
  gapPanelTitle: "What The Marks Mean",
  referenceImage: "/references/accounting-workspace-setup-background.jpg",
  gaps: [
    {
      id: "setup-onboarding-shell",
      kind: "layout/composition pattern",
      label: "onboarding workspace shell",
      detail:
        "The oversized rounded product frame, fixed topbar, gradient setup canvas, and dotted background treatment are a local background composition. This is marked red because the design system does not expose a reusable onboarding-workspace shell pattern.",
    },
    {
      id: "setup-progress-indicator",
      kind: "component",
      severity: "approximation",
      label: "step progress indicator",
      detail:
        "The centered step label and five rounded progress bars are composed from Banhaten spacing, radius, neutral, and brand tokens. It is close enough for this test and is marked purple rather than red.",
    },
    {
      id: "setup-form-step-card",
      kind: "layout/composition pattern",
      severity: "approximation",
      label: "setup form step card",
      detail:
        "The setup form card and two-column field layout are a local page composition, but the controls inside it use the actual Banhaten Input, Select, Textarea, RadioCard, and Button primitives.",
    },
    {
      id: "setup-cropped-continuation",
      kind: "layout/composition pattern",
      severity: "approximation",
      label: "inferred cropped continuation",
      detail:
        "The reference cuts off after the address field. The lower country, timezone, chart-template, accounting-method, and action rows are inferred continuation built only with Banhaten Select, RadioCard, and Button primitives.",
    },
  ],
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.AccountingWorkspaceSetupBackground,
    })),
  loadRtlImplementation: () =>
    import("./index").then((module) => ({
      default: module.AccountingWorkspaceSetupBackgroundRtl,
    })),
})
