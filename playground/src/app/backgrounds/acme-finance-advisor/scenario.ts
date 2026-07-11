import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "acme-finance-advisor",
  catalogOrder: 32,
  href: "#background-acme-finance-advisor",
  title: "Acme Finance Advisor Background",
  aliases: [
    "acme-advisor-background",
    "acme-finance-background",
    "finance-advisor-background",
  ],
  description:
    "Compact Acme monthly finance advisor workspace based on the supplied high-resolution reference image, normalized to a realistic desktop viewport.",
  frame: {
    width: 1365,
    height: 925,
    source: { width: 4096, height: 2774 },
    compactScale: 0.52,
  },
  gapPanelTitle: "What The Red And Purple Mean",
  referenceImage: "/references/acme-finance-advisor-background.png",
  implementationMap: [
    {
      element: "Centered product workspace and main white report panel",
      mapsTo:
        "Local background-test layout composition using Banhaten surface, border, radius, shadow, spacing, and typography tokens",
      tokenFamilies:
        "surface/background, border, radius, shadow, spacing, typography",
      status: "missing",
    },
    {
      element: "Workspace switcher, sidebar navigation, reports row, and utility links",
      mapsTo:
        "Banhaten Menu, MenuItem, MenuItemIcon, MenuItemText, secondary Button, Lucide icons, and the cropped Acme reference logo",
      tokenFamilies:
        "menu, interactive, surface, border, radius, spacing, typography, icon sizing",
      status: "missing",
    },
    {
      element: "Date, greeting, and monthly subheading",
      mapsTo: "Banhaten typography, spacing, and content color tokens",
      tokenFamilies: "typography, spacing, content color",
      status: "implemented",
    },
    {
      element: "Six financial KPI cards with trend indicators",
      mapsTo:
        "Banhaten Card and Badge primitives composed with finance copy and Lucide trend icons",
      tokenFamilies:
        "card, badge, surface, border, radius, shadow, spacing, typography, accent color",
      status: "approximated",
    },
    {
      element: "Inline summary sentence with metric chips",
      mapsTo:
        "Banhaten Badge primitives plus typography and the cropped Acme reference logo",
      tokenFamilies: "badge, typography, spacing, content color, accent color",
      status: "approximated",
    },
    {
      element: "Advisor suggestion pills and prompt composer",
      mapsTo:
        "Banhaten outline Badge and Textarea primitives with icon Buttons arranged in a local composer layout",
      tokenFamilies:
        "badge, button, textarea, interactive, surface, border, radius, shadow, spacing, typography",
      status: "approximated",
    },
    {
      element: "RTL mirrored finance workspace",
      mapsTo:
        "Same Banhaten primitives as LTR with manually translated Arabic copy and mirrored layout placement",
      tokenFamilies:
        "logical layout, typography, spacing, menu, card, badge, button, textarea",
      status: "implemented",
    },
  ],
  gaps: [
    {
      id: "acme-finance-workspace-shell",
      kind: "layout/composition pattern",
      label: "finance advisor workspace shell",
      detail:
        "The centered application frame, fixed sidebar region, rounded report panel, and sparse assistant workspace are assembled as a local background composition. Banhaten does not yet expose this complete finance/advisor workspace shell.",
    },
    {
      id: "acme-sidebar-navigation",
      kind: "component",
      label: "compact app sidebar navigation",
      detail:
        "The workspace switcher, New report action, selected Overview row, grouped navigation rows, Reports disclosure, and bottom utility links use Banhaten Menu and Button primitives, but the full persistent app-sidebar pattern is not a reusable component yet.",
    },
    {
      id: "acme-kpi-card-grid",
      kind: "component",
      severity: "approximation",
      label: "compact finance KPI card grid",
      detail:
        "The six metric cards are composed from the Banhaten Card and Badge primitives with tokenized typography, spacing, radius, borders, and accent colors. The current Card API does not own this compact KPI-card density or trend slot as a first-class variant.",
    },
    {
      id: "acme-summary-narrative",
      kind: "component",
      severity: "approximation",
      label: "inline metric narrative",
      detail:
        "The centered summary sentence uses Banhaten Badge primitives for the inline metrics and tokenized typography for the narrative. A reusable analytics-narrative or inline-metric sentence component is not available yet.",
    },
    {
      id: "acme-advisor-action-pills",
      kind: "component",
      severity: "approximation",
      label: "advisor suggestion action pills",
      detail:
        "The suggested report actions are rendered as native Banhaten outline Badges with leading Lucide icons, which preserves the reference's rounded no-shadow pill treatment. A semantic prompt-suggestion action chip is still not first-class.",
    },
    {
      id: "acme-advisor-composer",
      kind: "component",
      severity: "approximation",
      label: "advisor prompt composer",
      detail:
        "The prompt entry area uses the Banhaten Textarea and icon Button primitives inside a local composer shell. Banhaten does not yet expose an assistant composer with embedded attachment, mention, voice, and send controls.",
    },
  ],
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.AcmeFinanceAdvisorBackground,
    })),
  loadRtlImplementation: () =>
    import("./index").then((module) => ({
      default: module.AcmeFinanceAdvisorRtlBackground,
    })),
})
