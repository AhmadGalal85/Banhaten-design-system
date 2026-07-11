import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "sku-management",
  catalogOrder: 23,
  href: "#background-sku-management",
  title: "SKU Management Background",
  aliases: ["skus-background", "sku-table-background", "products-sku-background"],
  description:
    "Compact SKU management table with import/export actions and an AI assistant panel based on the uploaded reference image.",
  frame: {
    width: 1440,
    height: 1080,
    source: { width: 4096, height: 3072 },
    compactScale: 0.5,
  },
  gapPanelTitle: "What The Red And Purple Mean",
  referenceImage: "/references/sku-management-background.png",
  gaps: [
    {
      id: "sku-management-workspace-shell",
      kind: "layout/composition pattern",
      label: "SKU management workspace shell",
      detail:
        "The cropped side rail, rounded data workspace, assistant panel, large empty top margin, and shadowed presentation staging are assembled as a local background composition. Banhaten does not yet expose this complete operational workspace shell.",
    },
    {
      id: "sku-sidebar-navigation",
      kind: "component",
      label: "cropped app sidebar navigation",
      detail:
        "The partially visible workspace switcher, selected row, utility rows, and footer actions use tokens and Lucide icons, but a reusable compact app-sidebar navigation pattern is still missing.",
    },
    {
      id: "sku-table-workflow",
      kind: "component",
      severity: "approximation",
      label: "SKU toolbar and workflow controls",
      detail:
        "The titlebar actions, status tabs, search field, filters, refresh action, and create button are composed from Banhaten Button, Input, Badge, typography, spacing, and border tokens.",
    },
    {
      id: "sku-data-table",
      kind: "component",
      severity: "approximation",
      label: "SKU data table and pagination",
      detail:
        "The selectable SKU rows, blue SKU chips, type badges, table header, row dividers, and pagination footer are a local table composition built from Checkbox, Badge, Button, and tokenized table spacing.",
    },
    {
      id: "sku-ai-assistant-panel",
      kind: "component",
      label: "AI assistant side panel",
      detail:
        "The right-side AI analysis panel, prompt suggestions, product context pill, composer controls, and disabled send action are assembled locally. A reusable assistant side-panel/composer component is not available yet.",
    },
    {
      id: "sku-product-icons",
      kind: "icon asset",
      severity: "approximation",
      label: "product and assistant icon set",
      detail:
        "The reference uses a specific thin product icon family. This test uses Lucide icons inside Banhaten token wrappers, so the icon differences are purple approximations rather than true component gaps.",
    },
  ],
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.SkuManagementBackground,
    })),
  loadRtlImplementation: () =>
    import("./index").then((module) => ({
      default: module.SkuManagementRtlBackground,
    })),
})
