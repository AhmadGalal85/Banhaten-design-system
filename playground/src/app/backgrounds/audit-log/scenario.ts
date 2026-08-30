import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "audit-log",
  catalogOrder: 26,
  href: "#background-audit-log",
  title: "Audit Log Background",
  description:
    "Audit-log workspace with a centered log-details modal based on the supplied reference image.",
  frame: {
    width: 1280,
    height: 827,
    source: { width: 1280, height: 827 },
    compactScale: 0.52,
  },
  gapPanelTitle: "What The Red Means",
  referenceImage: "/references/audit-log-background.jpg",
  gaps: [
    {
      id: "audit-browser-workspace-shell",
      kind: "layout/composition pattern",
      label: "audit browser workspace shell",
      detail:
        "The floating browser frame, tab strip, left app sidebar, main audit workspace, backdrop layer, and modal staging are assembled locally. Banhaten does not yet expose this full background/app-shell composition pattern.",
    },
    {
      id: "audit-chrome-and-sidebar-glyphs",
      kind: "icon asset",
      label: "audit chrome and sidebar glyphs",
      detail:
        "Browser tab glyphs, sidebar icons, the activity filter icon, and the close/export symbols use Lucide or CSS stand-ins. Exact product icon assets are missing.",
    },
    {
      id: "audit-author-avatars",
      kind: "image asset",
      label: "audit author avatars",
      detail:
        "The tiny author portraits in the reference are represented with Banhaten Avatar fallbacks because the final raster avatar assets are not in the design system.",
    },
    {
      id: "audit-blur-and-elevation",
      kind: "token",
      label: "audit blur and elevation",
      detail:
        "The reference has a very soft page blur, faded background table, rounded chrome, and modal elevation. Existing background, radius, border, opacity, and elevation tokens are used, but the exact semantic blur/elevation treatment is missing.",
    },
  ],
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.AuditLogBackground,
    })),
})
