import { defineBackgroundScenario } from "../scenario-definition"

export default defineBackgroundScenario({
  id: "mcp-settings",
  catalogOrder: 10,
  href: "#background-mcp-settings",
  title: "MCP Settings Background",
  aliases: ["mcp-background"],
  description:
    "Mobbin MCP settings screen based on the supplied reference image.",
  frame: {
    width: 1440,
    height: 990,
    artboard: { width: 2048, height: 1408 },
    source: { width: 2048, height: 1408 },
    compactScale: 0.52,
  },
  referenceImage: "/references/mcp-settings-background.svg",
  gaps: [
    {
      id: "settings-page-shell",
      kind: "layout/composition pattern",
      label: "settings-page shell",
      detail:
        "The oversized rounded account-settings canvas, side navigation, floating profile control, and central setup flow are a local background composition. Banhaten does not yet provide this complete settings-page pattern.",
    },
    {
      id: "connect-tool-picker",
      kind: "component",
      label: "connect-tool picker",
      detail:
        "The selectable Claude Code, Lovable, Cursor, Codex, and Other cards use Banhaten radius, border, typography, and spacing tokens, but the card picker itself is a temporary local composition.",
    },
    {
      id: "numbered-setup-steps",
      kind: "component",
      label: "numbered setup steps",
      detail:
        "The connected numbered rail, step labels, body copy, and terminal command block are assembled locally. A production setup-steps component is missing.",
    },
    {
      id: "tool-and-navigation-icons",
      kind: "icon asset",
      label: "tool and navigation icons",
      detail:
        "The Mobbin mark, Claude Code burst, Lovable mark, Cursor cube, Codex mark, Other ellipsis, and settings-nav glyphs are CSS or Lucide stand-ins because the exact icon assets are not in the design system.",
    },
    {
      id: "account-avatar-badge",
      kind: "image asset",
      label: "account avatar badge",
      detail:
        "The small profile photo and blue integration badge are approximated with Avatar fallback styles. The final raster/vector assets are missing.",
    },
    {
      id: "reference-shell-border-softness",
      targetId: "settings-page-shell",
      kind: "token",
      label: "reference shell border softness",
      detail:
        "The screenshot uses a very soft page-frame hairline and subtle oversized canvas radius. The closest Banhaten border and radius tokens are used, so the frame remains marked until this exact background-frame token exists.",
    },
  ],
  loadImplementation: () =>
    import("./index").then((module) => ({
      default: module.McpSettingsBackground,
    })),
})
