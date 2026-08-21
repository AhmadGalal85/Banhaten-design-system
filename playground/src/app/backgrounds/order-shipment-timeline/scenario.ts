import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "order-shipment-timeline",
  catalogOrder: 27,
  href: "#background-order-shipment-timeline",
  title: "Order Shipment Timeline Background",
  aliases: ["shipment-timeline-background"],
  description:
    "Order fulfillment workspace with shipment timeline based on the supplied reference image.",
  frame: {
    width: 1180,
    height: 885,
    source: { width: 6000, height: 4500 },
    compactScale: 0.58,
  },
  referenceImage: "/references/order-shipment-timeline-background.jpg",
  gaps: [
    {
      id: "cropped-order-workspace-shell",
      kind: "layout/composition pattern",
      label: "cropped order workspace shell",
      detail:
        "The full-bleed cropped order-detail workspace is local to this test; the design system does not yet expose this background composition pattern.",
    },
    {
      id: "vertical-shipment-timeline",
      kind: "layout/composition pattern",
      label: "vertical shipment timeline",
      detail:
        "The rail, nested shipment branches, status grouping, timestamps, and hidden-items row are locally composed because the existing timeline does not cover this order-fulfillment variant.",
    },
    {
      id: "carrier-mark",
      kind: "icon asset",
      label: "carrier mark",
      detail:
        "The Royal Mail carrier mark is represented with a red placeholder because the exact carrier logo/icon asset is not in the current asset set.",
    },
    {
      id: "document-preview",
      kind: "image asset",
      label: "document preview",
      detail:
        "The blank label/attachment preview area is a red placeholder because the matching shipment document/image asset is not available.",
    },
    {
      id: "soft-viewport-fade",
      kind: "token",
      label: "soft viewport fade",
      detail:
        "The reference uses a broad white viewport fade. This test approximates it locally because there is no named background-fade or foreground-mask token.",
    },
  ],
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.OrderShipmentTimelineBackgroundDetailed,
    })),
})
