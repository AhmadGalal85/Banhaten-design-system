import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "publish-project",
  catalogOrder: 34,
  href: "#background-publish-project",
  title: "Publish Project Background",
  aliases: [
    "publish-store-background",
    "publish-project-form-background",
    "reframed-publish-background",
  ],
  description:
    "Two-pane ReFramed project publishing form with live store preview based on the supplied high-resolution reference image.",
  frame: {
    width: 1440,
    height: 960,
    source: { width: 3600, height: 2400 },
    compactScale: 0.5,
  },
  gapPanelTitle: "What The Red And Purple Mean",
  referenceImage: "/references/publish-project-background.png",
  implementationMap: [
    {
      element: "Centered rounded two-column publish shell on the neutral desktop stage",
      mapsTo:
        "Local background-test layout composition using Banhaten surface, border, radius, shadow, neutral background, spacing, and typography tokens",
      tokenFamilies:
        "surface/background, border, radius, shadow, spacing, typography",
      status: "missing",
    },
    {
      element: "Go back affordance",
      mapsTo:
        "Banhaten ghost Button with a Lucide directional chevron icon and RTL mirroring",
      tokenFamilies: "button, icon sizing, interactive color, spacing",
      status: "implemented",
    },
    {
      element: "Publish title, explanatory copy, field labels, and preview text",
      mapsTo: "Banhaten typography, spacing, and content color tokens",
      tokenFamilies: "typography, spacing, content color",
      status: "implemented",
    },
    {
      element: "Name of store and Domain fields",
      mapsTo:
        "Banhaten Input primitives in filled state with existing md control sizing",
      tokenFamilies:
        "input, surface, border, radius, shadow, spacing, typography",
      status: "implemented",
    },
    {
      element: "Copy-products decision rows",
      mapsTo:
        "Banhaten RadioCard radio-label primitives arranged in a local stacked group",
      tokenFamilies:
        "radio-card, radio control, surface, border, radius, shadow, spacing, typography, brand color",
      status: "approximated",
    },
    {
      element: "Publish primary action",
      mapsTo: "Banhaten default Button primitive",
      tokenFamilies:
        "button, interactive brand, radius, shadow, spacing, typography",
      status: "implemented",
    },
    {
      element: "Loading status and store preview card",
      mapsTo:
        "Banhaten DynamicSpinner and Card primitives with the extracted ReFramed preview image asset",
      tokenFamilies:
        "spinner, card, image slot, surface, border, radius, shadow, spacing, typography",
      status: "approximated",
    },
    {
      element: "RTL mirrored publish flow",
      mapsTo:
        "Same Banhaten primitives with manually translated Arabic copy and mirrored pane placement",
      tokenFamilies:
        "logical layout, typography, spacing, button, input, radio-card, card",
      status: "implemented",
    },
  ],
  gaps: [
    {
      id: "publish-project-shell",
      kind: "layout/composition pattern",
      label: "two-pane publish workflow shell",
      detail:
        "The centered rounded desktop window, exact two-column split, neutral presentation stage, divider, and preview-pane staging are assembled as local background composition. Banhaten does not yet expose this publish/onboarding review shell as a reusable pattern.",
    },
    {
      id: "publish-form-composition",
      kind: "layout/composition pattern",
      severity: "approximation",
      label: "compact publish form stack",
      detail:
        "The form rhythm, dotted divider, and centered narrow column are local composition. The visible controls inside it use Banhaten Button, Input, RadioCard, spacing, typography, surface, border, and radius tokens.",
    },
    {
      id: "publish-copy-products-choice",
      kind: "component",
      severity: "approximation",
      label: "copy-products decision rows",
      detail:
        "The decision rows use the existing Banhaten RadioCard radio-label primitive. This is marked purple because the reference uses a tighter radio-list row density than the current RadioCard component owns.",
    },
    {
      id: "publish-store-preview-card",
      kind: "component",
      severity: "approximation",
      label: "live store preview card",
      detail:
        "The preview area uses Banhaten DynamicSpinner and Card primitives plus the extracted ReFramed image from the reference. It remains purple because the exact publish-preview card anatomy and loading-status placement are local to this test.",
    },
  ],
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.PublishProjectBackground,
    })),
  loadRtlImplementation: () =>
    import("./index").then((module) => ({
      default: module.PublishProjectRtlBackground,
    })),
})
