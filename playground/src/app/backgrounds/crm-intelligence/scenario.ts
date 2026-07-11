import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "crm-intelligence",
  catalogOrder: 7,
  href: "#background-crm-intelligence",
  title: "CRM Intelligence Background",
  aliases: ["crm-background"],
  description:
    "CRM settings and deal-intelligence background based on the supplied reference image.",
  frame: {
    width: 1180,
    height: 860,
    source: { width: 4096, height: 4096 },
    compactScale: 0.58,
  },
  referenceImage: "/references/crm-intelligence-background.jpg",
  gaps: [
    {
      id: "background-shell",
      kind: "layout/composition pattern",
      label: "background shell",
      detail:
        "The cropped multi-column background scene is local to this test; there is no reusable background-composition primitive yet.",
    },
    {
      id: "deal-card",
      kind: "layout/composition pattern",
      label: "deal card",
      detail:
        "The CRM deal card layout is a local composition built from Banhaten typography, badges, avatar, and colors.",
    },
    {
      id: "icon-tile",
      kind: "component",
      label: "icon tile",
      detail:
        "The red icon boxes mean the tile container is missing as a component. Some glyphs are also Lucide stand-ins, so icon accuracy should be reviewed separately.",
    },
    {
      id: "brand-logo-mark",
      kind: "icon asset",
      label: "brand logo mark",
      detail:
        "The WorkOS-style logo mark from the reference is not in the design system; a red placeholder glyph is used.",
    },
    {
      id: "media-upload",
      kind: "component",
      label: "media upload",
      detail:
        "The dashed logo upload area is a local fallback. The system has inputs, but not this media-upload/drop-zone pattern.",
    },
    {
      id: "segmented-control",
      kind: "component",
      label: "segmented control",
      detail:
        "The reference control is implemented locally here. It should become a first-class tabs/segment variant before the red marker is removed.",
    },
    {
      id: "switch",
      kind: "component",
      severity: "approximation",
      label: "switch",
      detail:
        "The Banhaten Toggle and ToggleField primitives now cover this switch-style binary control; this background keeps local sizing around the reference layout.",
    },
    {
      id: "meeting-thumbnails",
      kind: "image asset",
      label: "meeting thumbnails",
      detail:
        "The person thumbnail, Google Meet mark, and transcript preview are approximated with existing primitives instead of exact image assets.",
    },
    {
      id: "checklist-panel",
      kind: "layout/composition pattern",
      label: "checklist panel",
      detail:
        "Checkbox is from the design system, but the larger checklist row and panel composition is local to this background test.",
    },
  ],
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.CrmIntelligenceBackground,
    })),
})
