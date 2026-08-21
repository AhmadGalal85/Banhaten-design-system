import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "meridian-labs-owners",
  catalogOrder: 31,
  href: "#background-meridian-labs-owners",
  title: "Meridian Labs Owners Background",
  aliases: ["meridian-owners-background", "owners-onboarding-background"],
  description:
    "Meridian Labs account setup owners screen based on the supplied high-resolution reference image, normalized to a desktop viewport with the cropped lower form continued in place.",
  frame: {
    width: 1024,
    height: 768,
    source: { width: 4096, height: 3072 },
    compactScale: 0.62,
  },
  gapPanelTitle: "What The Red, Purple, And Blue Mean",
  referenceImage: "/references/meridian-labs-owners-background.png",
  gaps: [
    {
      id: "meridian-onboarding-shell",
      kind: "layout/composition pattern",
      label: "account setup product shell",
      detail:
        "The centered rounded product frame, topbar, dashed layout guides, sidebar column, and cropped viewport staging are local background composition. Banhaten does not yet expose this full account-setup workspace shell.",
    },
    {
      id: "meridian-brand-and-account-assets",
      kind: "image asset",
      severity: "approximation",
      label: "Meridian brand and account artwork",
      detail:
        "The Meridian Labs mark and bottom account avatar use tokenized CSS and Banhaten Avatar fallback treatments because the exact brand and user artwork are not available as reusable assets.",
    },
    {
      id: "meridian-owner-form-sections",
      kind: "layout/composition pattern",
      severity: "approximation",
      label: "expanded owner form sections",
      detail:
        "The citizenship, stakeholder, phone, and date-of-birth sections use Banhaten Select and Input controls with tokenized dividers and copy hierarchy, but the full expanded-owner form section anatomy is local composition.",
    },
    {
      id: "meridian-phone-country-asset",
      kind: "icon asset",
      severity: "approximation",
      label: "phone country flag asset",
      detail:
        "The phone country selector uses a tokenized CSS flag placeholder inside a Banhaten Select because the exact country flag asset is not in the current design-system asset set.",
    },
    {
      id: "meridian-cropped-date-continuation",
      kind: "layout/composition pattern",
      severity: "approximation",
      label: "cropped date-of-birth continuation",
      detail:
        "The reference cuts off at the date-of-birth fields. The Month, Day, and Year inputs are inferred continuation built from Banhaten Input primitives and marked blue in Missing mode.",
    },
  ],
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.MeridianLabsOwnersBackground,
    })),
  loadRtlImplementation: () =>
    import("./index").then((module) => ({
      default: module.MeridianLabsOwnersRtlBackground,
    })),
})
