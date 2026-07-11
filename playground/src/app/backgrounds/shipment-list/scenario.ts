import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "shipment-list",
  catalogOrder: 22,
  href: "#background-shipment-list",
  title: "Shipment List Background",
  aliases: ["shipment-management-background", "shipment-table-background"],
  description:
    "Banhaten shipment-management list workspace with filters, shipment event progress, status badges, carrier chips, and pagination based on the uploaded reference image.",
  frame: {
    width: 1440,
    height: 932,
    source: { width: 1735, height: 1123 },
    compactScale: 0.52,
  },
  gapPanelTitle: "What The Red And Purple Mean",
  referenceImage: "/references/shipment-list-background.png",
  gaps: [
    {
      id: "shipment-list-workspace-shell",
      kind: "layout/composition pattern",
      label: "shipment management workspace shell",
      detail:
        "The oversized rounded app frame, fixed navigation sidebar, content canvas, header action area, and shipment-list page structure are assembled as a local background composition. Banhaten does not yet expose this full operational workspace shell.",
    },
    {
      id: "shipment-sidebar-navigation",
      kind: "component",
      label: "shipment sidebar navigation",
      detail:
        "The logo row, grouped navigation labels, selected shipment row, count pill, and settings links are composed locally from typography, badge-like styling, spacing, borders, and icon primitives until an app-sidebar component exists.",
    },
    {
      id: "shipment-carrier-brand-mark",
      kind: "icon asset",
      severity: "approximation",
      label: "carrier brand mark",
      detail:
        "The small carrier/brand flower mark is approximated with token-colored CSS dots inside a badge-like chip. Exact brand icon assets are intentionally treated as purple approximations rather than true missing components.",
    },
  ],
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.ShipmentListBackground,
    })),
  loadRtlImplementation: () =>
    import("./index").then((module) => ({
      default: module.ShipmentListRtlBackground,
    })),
})
