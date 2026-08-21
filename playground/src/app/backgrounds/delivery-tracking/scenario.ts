import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "delivery-tracking",
  catalogOrder: 24,
  href: "#background-delivery-tracking",
  title: "Delivery Tracking Background",
  aliases: ["delivery-status-background", "consumer-delivery-tracking"],
  description:
    "Consumer delivery tracking detail page with map, shipment items, notification preferences, and fulfillment timeline based on the uploaded reference image.",
  frame: {
    width: 1440,
    height: 1080,
    source: { width: 3200, height: 2400 },
    compactScale: 0.5,
  },
  gapPanelTitle: "What The Red And Purple Mean",
  referenceImage: "/references/delivery-tracking-background.png",
  gaps: [
    {
      id: "delivery-tracking-dashboard-shell",
      kind: "layout/composition pattern",
      label: "delivery tracking dashboard shell",
      detail:
        "The three-column delivery detail page, stacked rounded card rhythm, map/status areas, and right-side tracking rail are assembled as a local background composition. Banhaten does not yet expose this full consumer delivery-tracking shell.",
    },
    {
      id: "delivery-map-and-route-visual",
      kind: "image asset",
      severity: "approximation",
      label: "map tile and delivery pin visual",
      detail:
        "The street-map image, park/water details, route feel, and delivery pin are approximated with tokenized CSS layers and a Lucide map pin. Missing map imagery is treated as a purple visual approximation rather than a true reusable component gap.",
    },
    {
      id: "delivery-courier-avatar-asset",
      kind: "image asset",
      severity: "approximation",
      label: "courier avatar asset",
      detail:
        "The courier portrait is represented with an Avatar fallback treatment. Exact profile imagery is intentionally recorded as a purple approximation.",
    },
  ],
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.DeliveryTrackingBackground,
    })),
  loadRtlImplementation: () =>
    import("./index").then((module) => ({
      default: module.DeliveryTrackingRtlBackground,
    })),
})
