import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "customer-activity-dashboard",
  catalogOrder: 38,
  href: "#background-customer-activity-dashboard",
  title: "Customer Activity Dashboard",
  aliases: ["customer-dashboard-background", "customer-activity-background"],
  description:
    "A mixed-density customer operations dashboard with a date range, customer table, upload area, contribution metrics, and reusable token-only activity heatmap based on the uploaded reference image.",
  frame: {
    width: 1179,
    height: 887,
    source: { width: 2358, height: 1774 },
    compactScale: 0.58,
  },
  referenceImage: "/references/customer-activity-dashboard-background.png",
  gaps: [],
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.CustomerActivityDashboardBackground,
    })),
  loadRtlImplementation: () =>
    import("./index").then((module) => ({
      default: module.CustomerActivityDashboardRtlBackground,
    })),
})
