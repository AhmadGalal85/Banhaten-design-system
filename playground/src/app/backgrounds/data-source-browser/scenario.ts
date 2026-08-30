import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "data-source-browser",
  catalogOrder: 28,
  href: "#background-data-source-browser",
  title: "Data Source Browser Background",
  aliases: ["data-source-background", "programa-background"],
  description:
    "Browser-framed data catalog background based on the supplied Programa reference image.",
  frame: {
    width: 1180,
    height: 885,
    source: { width: 3200, height: 2400 },
    compactScale: 0.5,
  },
  referenceImage: "/references/data-source-browser-background.jpg",
  gaps: [
    {
      id: "desktop-browser-and-app-shell-scene",
      kind: "layout/composition pattern",
      label: "desktop browser and app-shell scene",
      detail:
        "The macOS-style browser chrome, oversized cropped window, sidebar split, and content staging are a local background composition. Banhaten has tokens for the surfaces, but no reusable browser/app-shell background pattern.",
    },
    {
      id: "programa-and-vendor-glyphs",
      kind: "icon asset",
      label: "Programa and vendor glyphs",
      detail:
        "The Programa logo, compact browser controls, data-source vendor glyphs, and folder/tab symbols are Lucide or CSS stand-ins. Exact icon assets are missing.",
    },
    {
      id: "snowflake-logo",
      kind: "image asset",
      label: "Snowflake logo",
      detail:
        "The Snowflake mark is represented with a red-marked icon placeholder. A production-ready vendor logo asset is missing from the design system assets.",
    },
    {
      id: "browser-chrome-radius-and-elevation",
      kind: "token",
      label: "browser chrome radius and elevation",
      detail:
        "Banhaten radius and elevation tokens are used, but the reference has softer browser-specific chrome elevation and pill shadows that are not available as named tokens.",
    },
  ],
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.DataSourceBrowserBackground,
    })),
})
