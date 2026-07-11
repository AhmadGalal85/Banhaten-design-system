import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "investor-profile",
  catalogOrder: 15,
  href: "#background-investor-profile",
  title: "Investor Profile Background",
  aliases: ["sam-altman-profile"],
  description:
    "Centered investor profile card based on the supplied Sam Altman reference image.",
  frame: {
    width: 1180,
    height: 840,
    source: { width: 3420, height: 2432 },
    compactScale: 0.58,
  },
  referenceImage: "/references/investor-profile-background.jpg",
  gaps: [
    {
      id: "investor-profile-scene",
      kind: "layout/composition pattern",
      label: "investor profile scene",
      detail:
        "The centered background stage, outer profile shell, nested profile card, and action row are a local composition for this test. There is no reusable investor/profile-card background pattern yet.",
    },
    {
      id: "large-card-radius-and-soft-elevation",
      kind: "token",
      label: "large card radius and soft elevation",
      detail:
        "The reference uses larger rounded corners, layered hairline borders, and softer elevation than the current radius and shadow tokens provide. The red outer marks show this needs explicit production tokens.",
    },
    {
      id: "profile-summary-card",
      kind: "component",
      label: "profile summary card",
      detail:
        "The Past Company, School, and AI Summary area is assembled locally from Banhaten typography, border, radius, and spacing tokens. A reusable profile-summary component is missing.",
    },
    {
      id: "avatar-artwork",
      kind: "image asset",
      label: "avatar artwork",
      detail:
        "The teal abstract avatar is approximated with CSS inside the Avatar primitive. The final avatar artwork is missing as an image asset.",
    },
    {
      id: "verification-and-brand-marks",
      kind: "icon asset",
      label: "verification and brand marks",
      detail:
        "The verified badge, OpenAI mark, YC mark, and Stanford mark are local approximations. Exact icon/brand assets are missing from the design system.",
    },
  ],
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.InvestorProfileBackground,
    })),
})
