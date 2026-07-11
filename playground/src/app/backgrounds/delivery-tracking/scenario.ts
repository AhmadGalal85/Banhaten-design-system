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
      id: "shipment-detail-card-stack",
      kind: "component",
      severity: "approximation",
      label: "shipment detail card stack",
      detail:
        "The item list, totals card, address rows, carbon-neutral notice, and help panel are composed from Banhaten typography, surfaces, borders, radius, Button, Badge, and icon primitives inside local card layouts.",
    },
    {
      id: "notification-toggle-stack",
      kind: "component",
      severity: "approximation",
      label: "notification toggle stack",
      detail:
        "The notification preference rows and switches are locally sized around the reference, using Banhaten color, radius, and spacing tokens. This is close enough for the test while a fuller preferences-list pattern remains outside the component set.",
    },
    {
      id: "consumer-delivery-timeline",
      kind: "component",
      label: "consumer delivery timeline",
      detail:
        "The oversized vertical delivery rail, completed green milestones, active red halo, future delivered state, and inline status badge are a delivery-specific timeline variant that is not yet reusable in the design system.",
    },
    {
      id: "delivery-rating-control",
      kind: "component",
      label: "delivery rating control",
      detail:
        "The five-star delivery feedback control is recreated locally with Lucide stars and Banhaten color tokens. A reusable rating input/display component is not currently available.",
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
