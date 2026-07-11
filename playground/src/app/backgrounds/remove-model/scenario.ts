import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "remove-model",
  catalogOrder: 9,
  href: "#background-remove-model",
  title: "Remove Model Background",
  aliases: ["remove-model-confirmation", "deepseek-remove-model-background"],
  description:
    "Centered destructive remove-model confirmation dialog based on the supplied square reference image.",
  frame: {
    width: 1024,
    height: 1024,
    source: { width: 1920, height: 1920 },
    compactScale: 0.68,
  },
  gapPanelTitle: "What The Red And Purple Mean",
  referenceImage: "/references/remove-model-background.png",
  implementationMap: [
    {
      element: "Square dimmed backdrop and centered modal placement",
      mapsTo:
        "Local background-test framing using Banhaten backdrop, muted surface, spacing, and layout tokens",
      tokenFamilies:
        "background, surface, spacing, z-index, viewport framing",
      status: "approximated",
    },
    {
      element: "Destructive confirmation dialog shell",
      mapsTo:
        "Banhaten ModalSurface with large size, modal surface, border, radius, and shadow tokens",
      tokenFamilies: "modal, surface, border, radius, shadow",
      status: "approximated",
    },
    {
      element: "Title and description copy",
      mapsTo: "Banhaten typography and content color tokens",
      tokenFamilies: "typography, content color, spacing",
      status: "implemented",
    },
    {
      element: "Recent usage summary strip with overlapping user/provider marks",
      mapsTo:
        "Banhaten AvatarGroup, AvatarImage, AvatarFallback, and tokenized local usage-summary composition",
      tokenFamilies:
        "avatar, surface, border, radius, spacing, typography, content color",
      status: "approximated",
    },
    {
      element: "Disable, cancel, and remove actions",
      mapsTo:
        "Banhaten Button ghost, outline, and soft-danger variants; destructive outline remains a documented variant gap",
      tokenFamilies: "button, interactive, danger color, spacing",
      status: "approximated",
    },
    {
      element: "RTL mirrored confirmation dialog",
      mapsTo:
        "Same Banhaten ModalSurface, AvatarGroup, and Button primitives with manually translated Arabic copy and logical layout",
      tokenFamilies: "logical direction, typography, modal, avatar, button",
      status: "implemented",
    },
  ],
  gaps: [
    {
      id: "remove-model-modal-anatomy",
      kind: "component",
      severity: "approximation",
      label: "wide destructive confirmation modal anatomy",
      detail:
        "The dialog uses the existing Banhaten ModalSurface for the owned surface, radius, border, and shadow. The reference's extra-wide confirmation anatomy with a custom usage strip and split footer action rhythm is a local composition.",
    },
    {
      id: "remove-model-usage-summary",
      kind: "component",
      severity: "approximation",
      label: "recent usage summary strip",
      detail:
        "The usage row is a tokenized local composition around Banhaten AvatarGroup and Avatar primitives. Banhaten does not yet expose this exact centered usage-warning strip, but the structure is close enough for a purple mark.",
    },
    {
      id: "remove-model-provider-assets",
      kind: "image asset",
      severity: "approximation",
      label: "user and provider avatar crops",
      detail:
        "The small person and provider marks are cropped from the uploaded reference and loaded through Banhaten AvatarImage. They are source-backed assets, but not reusable design-system avatar or provider-logo assets.",
    },
    {
      id: "remove-model-destructive-outline-action",
      kind: "component",
      label: "destructive outline button variant",
      detail:
        "The reference uses a white raised outline button with danger-colored text for the destructive action. Existing Banhaten Button variants include danger and soft-danger, so this test uses soft-danger as the nearest real component variant and marks the missing destructive-outline variant red.",
    },
  ],
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.RemoveModelBackground,
    })),
  loadRtlImplementation: () =>
    import("./index").then((module) => ({
      default: module.RemoveModelRtlBackground,
    })),
})
