import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "ai-node-detail",
  catalogOrder: 13,
  href: "#background-ai-node-detail",
  title: "AI Node Detail Background",
  aliases: ["node-detail-background", "embedding-node-background"],
  description:
    "Cropped AI workflow node canvas with an Embedding v3 detail panel based on the uploaded 2x reference image.",
  frame: {
    width: 800,
    height: 904,
    source: { width: 1600, height: 1808 },
    compactScale: 0.72,
  },
  gapPanelTitle: "Implementation Map And Gaps",
  implementationMap: [
    {
      element: "Outer crop, rounded product frame, topbar, and dotted canvas",
      mapsTo: "local background layout composition",
      tokenFamilies: "background, border, radius, shadow, spacing",
      status: "missing",
    },
    {
      element: "Active nodes toolbar count",
      mapsTo: "Lucide Database icon with Banhaten typography and spacing tokens",
      tokenFamilies: "content, icon, spacing, typography",
      status: "approximated",
    },
    {
      element: "Publish action",
      mapsTo: "Banhaten Button with Lucide ArrowUpRight icon",
      tokenFamilies: "button, interactive, icon, spacing",
      status: "implemented",
    },
    {
      element: "Embedding v3 detail panel",
      mapsTo: "local side-panel layout containing Banhaten Card, Badge, ButtonGroup, Button, and Attribute primitives",
      tokenFamilies: "surface, border, radius, shadow, spacing, typography",
      status: "approximated",
    },
    {
      element: "Warning status pill",
      mapsTo: "Banhaten Badge light danger dot",
      tokenFamilies: "badge, danger accent, radius, spacing",
      status: "implemented",
    },
    {
      element: "Overview, Traces, and Connections tabs",
      mapsTo: "Banhaten ButtonGroup and ButtonGroupItem",
      tokenFamilies: "button-group, interactive, radius, typography",
      status: "implemented",
    },
    {
      element: "Key metrics, quick actions, and metadata sections",
      mapsTo: "Banhaten Card sections with Badge trend pills, Button action rows, and Attribute metadata rows",
      tokenFamilies: "card, badge, button, attribute, spacing, typography",
      status: "approximated",
    },
    {
      element: "Workflow graph nodes and connector rails",
      mapsTo: "local marked fallback with Banhaten Badge status chips and Lucide icons",
      tokenFamilies: "surface, border, radius, badge, icon, spacing",
      status: "missing",
    },
  ],
  referenceImage: "/references/ai-node-detail-background.png",
  gaps: [
    {
      id: "node-graph-workspace-shell",
      kind: "layout/composition pattern",
      label: "node graph workspace shell",
      detail:
        "The cropped gray stage, rounded product frame, fixed topbar, and dotted graph canvas are assembled locally from Banhaten surface, border, radius, shadow, and spacing tokens. The design system does not yet expose this workflow-editor shell.",
    },
    {
      id: "node-graph-canvas-and-nodes",
      kind: "component",
      label: "node canvas and node cards",
      detail:
        "The connector rails, partially cropped node cards, active node styling, and node status chips need a reusable workflow-canvas or node-card component. This test only uses local layout plus Banhaten Badge chips as a visible fallback.",
    },
    {
      id: "node-detail-panel-composition",
      kind: "component",
      severity: "approximation",
      label: "AI node detail side panel",
      detail:
        "The side-panel shell is local, but the visible reusable pieces are Banhaten Card, Badge, ButtonGroup, Button, Attribute rows, Lucide icons, and existing spacing, radius, surface, border, and typography tokens.",
    },
    {
      id: "node-detail-metric-and-action-sections",
      kind: "component",
      severity: "approximation",
      label: "metric and action section cards",
      detail:
        "The section labels, metric grid, trend chips, quick-action rows, and metadata list are composed from Banhaten Card, Badge, Button, Attribute, icon, spacing, border, radius, and typography primitives. A first-class node-details panel component is still absent.",
    },
    {
      id: "node-directional-provider-icons",
      kind: "icon asset",
      severity: "approximation",
      label: "node and action icon assets",
      detail:
        "Database, chart, history, alert, external-link, and directional icons use Lucide stand-ins inside Banhaten component slots. The exact product icon family is intentionally treated as a purple asset approximation.",
    },
    {
      id: "node-metadata-cropped-continuation",
      kind: "layout/composition pattern",
      severity: "approximation",
      label: "cropped metadata continuation",
      detail:
        "The reference cuts off at the first metadata row. The lower provider and updated rows are inferred continuation using Banhaten Attribute rows and are marked light blue in Missing mode.",
    },
  ],
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.AiNodeDetailBackground,
    })),
  loadRtlImplementation: () =>
    import("./index").then((module) => ({
      default: module.AiNodeDetailRtlBackground,
    })),
})
