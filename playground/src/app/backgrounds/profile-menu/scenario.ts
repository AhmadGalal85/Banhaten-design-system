import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "profile-menu",
  catalogOrder: 14,
  href: "#background-profile-menu",
  title: "Profile Menu Background",
  aliases: ["sophie-profile-menu"],
  description:
    "Large social profile menu background based on the supplied Sophie Bennett reference image.",
  frame: {
    width: 1180,
    height: 1435,
    source: { width: 2048, height: 2489 },
    compactScale: 0.42,
  },
  referenceImage: "/references/profile-menu-background.jpg",
  gaps: [
    {
      id: "oversized-profile-menu-scene",
      kind: "layout/composition pattern",
      label: "oversized profile menu scene",
      detail:
        "The tall centered menu, offset ghost shells, and cropped reflection are a one-off background composition. The system does not yet have a reusable background/menu-scene pattern for this.",
    },
    {
      id: "large-radius-and-reflection-elevation",
      kind: "token",
      label: "large radius and reflection elevation",
      detail:
        "The reference uses much larger panel radii, double hairline borders, and a soft floor reflection. Banhaten radius and shadow tokens are used, but the red marks show the missing mega-radius/elevation token set.",
    },
    {
      id: "account-header-row",
      kind: "component",
      label: "account header row",
      detail:
        "The profile identity row is assembled locally from Banhaten typography and avatar primitives. There is no large account-summary/menu-header component for this layout.",
    },
    {
      id: "jumbo-menu-item-with-accessories",
      kind: "component",
      label: "jumbo menu item with accessories",
      detail:
        "The selected Profile row, Community plus action, Subscription plan pill, and large divided menu rows are local variants. The current Menu component does not expose this oversized social-profile navigation pattern.",
    },
    {
      id: "reference-icon-family",
      kind: "icon asset",
      label: "reference icon family",
      detail:
        "The badge, community, subscription, settings, help, and sign-out icons are Lucide stand-ins. Exact filled/outlined assets matching the reference are missing.",
    },
    {
      id: "avatar-and-hand-cursor",
      kind: "image asset",
      label: "avatar and hand cursor",
      detail:
        "The blue fuzzy avatar, multicolor avatar ring, and white hand cursor are approximated with CSS and an icon. The final image assets are missing.",
    },
  ],
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.ProfileMenuBackground,
    })),
})
