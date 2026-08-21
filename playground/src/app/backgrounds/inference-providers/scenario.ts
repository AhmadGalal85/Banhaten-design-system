import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "inference-providers",
  catalogOrder: 12,
  href: "#background-inference-providers",
  title: "Inference Providers Background",
  aliases: ["provider-configuration-background", "inference-provider-settings"],
  description:
    "Provider configuration table and expanded OpenAI settings based on the uploaded reference image.",
  frame: {
    width: 1440,
    height: 1080,
    artboard: { width: 2048, height: 1536 },
    source: { width: 4096, height: 3072 },
    compactScale: 0.48,
  },
  gapPanelTitle: "Red And Purple Review",
  referenceImage: "/references/inference-providers-background.jpg",
  gaps: [
    {
      id: "settings-workspace-shell",
      kind: "layout/composition pattern",
      label: "inference settings workspace shell",
      detail:
        "The cropped model top bar, side rail, large rounded settings panel, and table staging are assembled locally. Banhaten does not yet provide this full settings workspace/background shell.",
    },
    {
      id: "top-navigation-and-sidebar",
      kind: "layout/composition pattern",
      label: "top navigation and side rail",
      severity: "approximation",
      detail:
        "The cropped breadcrumb, user controls, tabs, and collapsed side rail are close local compositions from Banhaten surfaces, typography, spacing, and icons. They are purple because they do not block a reusable component test.",
    },
    {
      id: "provider-brand-marks",
      kind: "icon asset",
      label: "provider brand marks",
      severity: "approximation",
      detail:
        "Provider logos are represented with Lucide or tokenized CSS marks. Exact brand assets are intentionally treated as purple approximations instead of red Missing items.",
    },
  ],
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.InferenceProvidersBackground,
    })),
  loadRtlImplementation: () =>
    import("./index").then((module) => ({
      default: module.InferenceProvidersRtlBackground,
    })),
})
