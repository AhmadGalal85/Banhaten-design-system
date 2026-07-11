import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "email-compose",
  catalogOrder: 16,
  href: "#background-email-compose",
  title: "Compose Email Background",
  aliases: ["compose-email-background"],
  description:
    "Centered compose-email background based on the supplied reference image.",
  frame: {
    width: 1180,
    height: 839,
    source: { width: 3420, height: 2432 },
    compactScale: 0.58,
  },
  referenceImage: "/references/compose-email-background.jpg",
  gaps: [
    {
      id: "compose-modal-shell",
      kind: "layout/composition pattern",
      label: "compose modal shell",
      detail:
        "The centered composer window, address area, editor body, and footer command bar are a local background composition. Banhaten does not yet provide this app-shell pattern.",
    },
    {
      id: "person-chip",
      kind: "component",
      label: "person chip",
      detail:
        "The sender and recipient pills combine an avatar, name, and status badge locally. Banhaten has Tag and Avatar pieces, but not this email-address chip component.",
    },
    {
      id: "contact-avatars",
      kind: "image asset",
      label: "contact avatars",
      detail:
        "The reference uses real avatar imagery. This test uses Banhaten Avatar fallbacks with marked local color treatments until the image assets are supplied.",
    },
    {
      id: "verified-badge-and-model-mark",
      kind: "icon asset",
      label: "verified badge and model mark",
      detail:
        "The blue verified badge and Sonnet 4.5 starburst are local icon stand-ins. The exact production icon assets are not in the design system.",
    },
    {
      id: "inline-template-variable",
      kind: "component",
      label: "inline template variable",
      detail:
        "The colored {prospect...} placeholders are local inline text chips. Banhaten needs a reusable variable-token component for composer and editor surfaces.",
    },
    {
      id: "large-composer-radius-elevation",
      targetId: "compose-modal-shell",
      kind: "token",
      label: "large composer radius/elevation",
      detail:
        "The reference uses a large modal radius and soft oversized elevation. The closest Banhaten radius and shadow tokens are used, and the container stays marked until matching semantic tokens exist.",
    },
    {
      id: "split-send-button",
      kind: "component",
      label: "split send button",
      detail:
        "The Send button plus attached chevron menu is assembled locally from Button primitives. A production split-button component is missing.",
    },
  ],
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.ComposeEmailBackground,
    })),
})
