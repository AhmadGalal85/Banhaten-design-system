import tokenCatalogJson from "../../../tokens/banhaten.tokens.json"

type TokenPrimitive = {
  type: "color" | "number"
  value: string | number
  alias?: string | null
}

type TokenGroup = Record<string, TokenPrimitive>

type TokenCatalog = {
  modes: {
    color: string[]
    theme: string[]
  }
  tokens: {
    colorMode: Record<string, TokenGroup>
    theme: Record<string, TokenGroup>
  }
}

type RgbaColor = {
  r: number
  g: number
  b: number
  a: number
}

export type ContrastKind = "focus" | "non-text" | "text"

export type ContrastAuditResult = {
  background: string
  backgroundToken: string
  component: string
  deficit: number
  foreground: string
  foregroundOpacity: number
  foregroundToken: string
  id: string
  kind: ContrastKind
  mode: string
  name: string
  ratio: number
  recommendation: string
  renderedForeground: string
  state: string
  suggestedForeground?: {
    ratio: number
    token: string
    value: string
  }
  theme: string
  threshold: number
}

type ContrastScenario = {
  surfaceToken?: string
  backgroundValue?: string
  backgroundToken: string
  component: string
  foregroundValue?: string
  foregroundOpacity?: number
  foregroundToken: string
  id: string
  kind?: ContrastKind
  name: string
  recommendation: string
  state: string
  threshold?: number
}

const tokenCatalog = tokenCatalogJson as unknown as TokenCatalog

const buttonScenarios: ContrastScenario[] = [
  ...buttonStates(
    "primary",
    "Primary button",
    "content/on-brand",
    [
      ["default", "interactive/brand/default"],
      ["hover", "interactive/brand/hover"],
      ["pressed", "interactive/brand/pressed"],
    ]
  ),
  ...buttonStates(
    "danger",
    "Danger button",
    "content/on-color",
    [
      ["default", "interactive/danger/default"],
      ["hover", "interactive/danger/hover"],
      ["pressed", "interactive/danger/pressed"],
    ]
  ),
]

// A transparent control sits on a surface. Checking the text against the
// canvas alone misses the white tint of a dark field and the red tint of a CTA.
const controlScenarios: ContrastScenario[] = ["bg/default", "bg/raised"].flatMap(
  (surfaceToken) => {
    const states = ["default", "hover", "pressed"]
    const variants = [
      ["soft-danger", "content/danger/default", "interactive/danger/soft-"],
      ["ghost-primary", "content/brand/default", "interactive/ghost/"],
      ["link", "content/link", "interactive/ghost/"],
      ["danger-link", "content/danger/default", "interactive/ghost/"],
      ["ghost", "content/default", "interactive/ghost/"],
      ["secondary", "content/default", "interactive/secondary/"],
      ["soft", "content/default", "interactive/soft/"],
      ["outline", "content/default", "interactive/outlined/"],
    ]
    const surface = surfaceToken.slice(3)
    return [
      ...variants.flatMap(([variant, foreground, prefix]) =>
        buttonStates(variant, variant, foreground, states.map((state) => [state, prefix + state]))
      ),
      ...buttonStates("white", "White button", "content/on-light", [["default", "bg/always-white"]]),
      ...["default", "soft"].map((variant) => ({
        component: "Input",
        backgroundToken: "interactive/input/" + variant,
        foregroundToken: "content/muted",
        id: "input-placeholder-" + variant,
        name: "Enabled " + variant + " placeholder",
        recommendation: "Check the placeholder against the composited input surface.",
        state: "placeholder",
      })),
    ].map((scenario) => ({
      ...scenario,
      id: scenario.id + "-on-" + surface,
      name: scenario.name + " on " + surface,
      surfaceToken,
    }))
  }
)

const badgeColors = [
  ["neutral", "bg/neutral/bold", "content/on-neutral"],
  ["blue", "bg/accent/blue/bold", "content/on-color"],
  ["green", "bg/accent/green/default", "content/on-light"],
  ["amber", "bg/accent/amber/default", "content/on-light"],
  ["danger", "bg/accent/red/default", "content/on-color"],
  ["purple", "bg/accent/purple/default", "content/on-color"],
  ["fuchsia", "bg/accent/fuchsia/default", "content/on-light"],
  ["rose", "bg/accent/rose/bold", "content/on-color"],
  ["sky", "bg/accent/sky/base", "content/on-light"],
  ["golden", "bg/accent/golden/default", "content/on-light"],
] as const

const badgeScenarios: ContrastScenario[] = badgeColors.flatMap(
  ([color, solidBackground, solidForeground]) => {
    const accent = color === "danger" ? "red" : color
    const lightBackground =
      color === "neutral" ? "bg/neutral/subtle" : `bg/accent/${accent}/subtle`
    const lightForeground =
      color === "neutral" ? "content/default" : `content/accent/${accent}/strong`
    const outlineForeground =
      color === "neutral" ? "content/default" : `content/accent/${accent}/strong`

    return [
      {
        backgroundToken: lightBackground,
        component: "Badge",
        foregroundToken: lightForeground,
        id: `badge-${color}-light`,
        name: `${titleCase(color)} light badge`,
        recommendation:
          "Use the stronger accent foreground on the subtle surface, or promote the copy to content/default.",
        state: "light",
      },
      {
        backgroundToken: "bg/default",
        component: "Badge",
        foregroundToken: outlineForeground,
        id: `badge-${color}-outline`,
        name: `${titleCase(color)} outline badge`,
        recommendation:
          "Use the accent strong foreground for small outlined badge copy; do not rely on the border to compensate for low text contrast.",
        state: "outline",
      },
      {
        backgroundToken: solidBackground,
        component: "Badge",
        foregroundToken: solidForeground,
        id: `badge-${color}-solid`,
        name: `${titleCase(color)} solid badge`,
        recommendation:
          "Badge text is 11px. Introduce an accent-specific on-color token, or use the light badge treatment until the pair reaches 4.5:1.",
        state: "solid",
      },
    ]
  }
)

const alertScenarios: ContrastScenario[] = [
  ["danger", "content/danger/strong", "bg/danger/subtle"],
  ["success", "content/success/strong", "bg/success/subtle"],
  ["warning", "content/warning/strong", "bg/warning/subtle"],
  ["info", "content/brand/strong", "bg/info/subtle"],
  ["neutral", "content/default", "bg/neutral/subtle"],
].flatMap(([status, foregroundToken, backgroundToken]) => [
  {
    backgroundToken,
    component: "Alert",
    foregroundToken,
    id: `alert-${status}-description`,
    name: `${titleCase(status)} alert description`,
    recommendation:
      "Remove the extra text opacity and use a semantic foreground that remains at 4.5:1 on the alert surface.",
    state: "description",
  },
])

const contentScenarios: ContrastScenario[] = [
  {
    backgroundToken: "bg/default",
    component: "Typography",
    foregroundToken: "content/subtle",
    id: "content-subtle-default",
    name: "Subtle content on default surface",
    recommendation:
      "Use content/default for essential small text. Keep content/subtle for secondary copy only after it clears 4.5:1.",
    state: "small text",
  },
  {
    backgroundToken: "bg/default",
    component: "Typography",
    foregroundToken: "content/muted",
    id: "content-muted-default",
    name: "Muted content on default surface",
    recommendation:
      "Reserve muted content for nonessential or sufficiently large text; otherwise use content/subtle or content/default.",
    state: "small text",
  },
  {
    backgroundToken: "bg/default",
    component: "Link",
    foregroundToken: "content/link",
    id: "link-default",
    name: "Link on default surface",
    recommendation:
      "Strengthen the link foreground token and retain an underline so the link is not distinguished by color alone.",
    state: "default",
  },
  {
    backgroundToken: "bg/default",
    component: "Link",
    foregroundToken: "content/link-hover",
    id: "link-hover",
    name: "Hovered link on default surface",
    recommendation:
      "Strengthen the hovered link foreground without reducing contrast relative to the default link.",
    state: "hover",
  },
]

const focusScenarios: ContrastScenario[] = [
  {
    backgroundToken: "bg/default",
    component: "Focus indicator",
    foregroundToken: "border/focus",
    id: "focus-ring-default",
    kind: "focus",
    name: "Brand focus ring on default surface",
    recommendation:
      "Increase the visible focus-ring strength or use a dedicated focus color until the rendered ring reaches 3:1 against the adjacent surface.",
    state: "focus",
    threshold: 3,
  },
  {
    backgroundToken: "bg/default",
    component: "Focus indicator",
    foregroundToken: "border/focus-danger",
    id: "focus-ring-danger",
    kind: "focus",
    name: "Danger focus ring on default surface",
    recommendation:
      "Increase the visible danger focus-ring strength or use a dedicated danger-focus color until it reaches 3:1.",
    state: "focus",
    threshold: 3,
  },
]

const checkboxScenarios: ContrastScenario[] = [
  {
    backgroundToken: "interactive/checkbox/default",
    component: "Checkbox",
    foregroundToken: "interactive/checkbox/content",
    id: "checkbox-checked",
    kind: "non-text",
    name: "Checked checkbox indicator",
    recommendation:
      "Use the mode-aware checkbox content token so the checked mark remains visible on every themed fill.",
    state: "checked",
    threshold: 3,
  },
  {
    backgroundToken: "interactive/checkbox/hover",
    component: "Checkbox",
    foregroundToken: "interactive/checkbox/content",
    id: "checkbox-checked-hover",
    kind: "non-text",
    name: "Checked checkbox indicator",
    recommendation:
      "Keep the mode-aware checkbox content token at 3:1 or better on the checked hover fill.",
    state: "checked hover",
    threshold: 3,
  },
]

const implementationScenarios: ContrastScenario[] = [
  {
    backgroundToken: "bg/neutral/bold",
    component: "Tag",
    foregroundToken: "content/on-neutral",
    id: "tag-avatar-fallback",
    name: "Tag avatar fallback",
    recommendation:
      "Keep compact avatar initials on the mode-aware neutral foreground pairing.",
    state: "avatar fallback",
  },
  {
    backgroundToken: "bg/neutral/subtle",
    component: "Avatar",
    foregroundToken: "content/default",
    id: "avatar-fallback",
    name: "Avatar fallback",
    recommendation:
      "Use the default foreground for small initials on the subtle neutral surface.",
    state: "fallback",
  },
  {
    backgroundToken: "bg/default",
    component: "Toggle",
    foregroundToken: "content/subtle",
    id: "toggle-description",
    name: "Toggle description",
    recommendation:
      "Keep supporting copy on the readable subtle foreground even when the control is disabled.",
    state: "description",
  },
  {
    backgroundToken: "bg/brand/bold",
    component: "Date Picker",
    foregroundToken: "content/on-brand",
    id: "date-picker-selected",
    name: "Selected date",
    recommendation:
      "Use the bold brand surface for selected dates so normal-size day text remains readable.",
    state: "selected",
  },
  {
    backgroundToken: "bg/brand/bold",
    component: "Date Picker",
    foregroundToken: "content/on-brand",
    id: "date-picker-selected-hover",
    name: "Selected date hover",
    recommendation:
      "Keep the selected hover state on a strong brand surface with an on-color foreground.",
    state: "selected hover",
  },
  {
    backgroundToken: "bg/brand/bold",
    component: "Banner",
    foregroundToken: "content/on-brand",
    id: "banner-brand",
    name: "Brand banner copy",
    recommendation:
      "Pair brand banners with the theme-owned on-brand foreground.",
    state: "brand",
  },
]

const socialButtonScenarios: ContrastScenario[] = [
  ["apple", "Apple", "bg/always-dark"],
  ["facebook", "Facebook", "#1465CE"],
  ["google", "Google", "bg/always-dark"],
  ["linkedin", "LinkedIn", "#0077B7"],
  ["twitter", "Twitter", "bg/always-dark"],
  ["whatsapp", "WhatsApp", "#087D34"],
].map(([id, name, background]) => ({
  ...(background.startsWith("#") ? { backgroundValue: background } : {}),
  backgroundToken: background.startsWith("#")
    ? `social/${id}/default`
    : background,
  component: "Social Button",
  foregroundToken: "content/on-color",
  id: `social-button-${id}`,
  name: `${name} solid button`,
  recommendation:
    "Use a provider fill that preserves the brand identity while keeping normal button text at 4.5:1.",
  state: "solid",
}))

export const contrastScenarios: readonly ContrastScenario[] = [
  ...contentScenarios,
  ...buttonScenarios,
  ...controlScenarios,
  ...badgeScenarios,
  ...alertScenarios,
  ...focusScenarios,
  ...checkboxScenarios,
  ...implementationScenarios,
  ...socialButtonScenarios,
]

/** Contrast on the page surface, including any alpha in the control fill or text. */
export function pairContrast(text: string, fill: string, theme: string, mode: string) {
  const surface = resolveColorToken("bg/default", theme, mode)
  const background = composite(resolveColorToken(fill, theme, mode), surface)
  return contrastRatio(composite(resolveColorToken(text, theme, mode), background), background)
}

export function buildContrastAudit(): ContrastAuditResult[] {
  const results: ContrastAuditResult[] = []

  for (const theme of tokenCatalog.modes.theme) {
    for (const mode of tokenCatalog.modes.color) {
      const backgroundCanvas = resolveColorToken("bg/default", theme, mode)

      for (const scenario of contrastScenarios) {
        const backgroundRaw = scenario.backgroundValue
          ? parseColor(scenario.backgroundValue)
          : resolveColorToken(scenario.backgroundToken, theme, mode)
        const foregroundRaw = scenario.foregroundValue
          ? parseColor(scenario.foregroundValue)
          : resolveColorToken(scenario.foregroundToken, theme, mode)
        const surface = scenario.surfaceToken
          ? composite(resolveColorToken(scenario.surfaceToken, theme, mode), backgroundCanvas)
          : backgroundCanvas
        const background = composite(backgroundRaw, surface)
        const foregroundOpacity = scenario.foregroundOpacity ?? 1
        const renderedForeground = composite(
          { ...foregroundRaw, a: foregroundRaw.a * foregroundOpacity },
          background
        )
        const ratio = contrastRatio(renderedForeground, background)
        const threshold = scenario.threshold ?? 4.5
        const suggestedForeground = getSuggestedForeground(
          background,
          theme,
          mode
        )

        results.push({
          background: toCssColor(backgroundRaw),
          backgroundToken: toCssVariable(scenario.backgroundToken),
          component: scenario.component,
          deficit: Math.max(0, threshold - ratio),
          foreground: toCssColor(foregroundRaw),
          foregroundOpacity,
          foregroundToken: toCssVariable(scenario.foregroundToken),
          id: `${scenario.id}-${theme}-${mode}`,
          kind: scenario.kind ?? "text",
          mode,
          name: scenario.name,
          ratio,
          recommendation: scenario.recommendation,
          renderedForeground: toCssColor(renderedForeground),
          state: scenario.state,
          suggestedForeground,
          theme,
          threshold,
        })
      }
    }
  }

  return results.sort(
    (a, b) =>
      a.ratio - b.ratio ||
      a.component.localeCompare(b.component) ||
      a.name.localeCompare(b.name) ||
      a.theme.localeCompare(b.theme) ||
      a.mode.localeCompare(b.mode)
  )
}

function buttonStates(
  id: string,
  name: string,
  foregroundToken: string,
  states: readonly (readonly [string, string])[]
): ContrastScenario[] {
  return states.map(([state, backgroundToken]) => ({
    backgroundToken,
    component: "Button",
    foregroundToken,
    id: `button-${id}-${state}`,
    name,
    recommendation:
      "Create a context-specific on-color foreground token for this intent, or adjust the fill until normal button text reaches 4.5:1.",
    state,
  }))
}

function resolveColorToken(path: string, theme: string, mode: string) {
  const modeToken = tokenCatalog.tokens.colorMode[mode]?.[path]
  if (!modeToken) throw new Error(`Missing color-mode token: ${mode}.${path}`)

  if (typeof modeToken.alias === "string" && modeToken.alias.startsWith("colors/")) {
    return resolveThemeColor(modeToken.alias, theme)
  }

  return parseColor(String(modeToken.value))
}

function resolveThemeColor(path: string, theme: string, seen = new Set<string>()) {
  if (seen.has(path)) {
    throw new Error(`Circular theme color alias: ${[...seen, path].join(" -> ")}`)
  }

  const token = tokenCatalog.tokens.theme[theme]?.[path]
  if (!token) throw new Error(`Missing theme token: ${theme}.${path}`)

  if (typeof token.alias === "string" && token.alias.startsWith("colors/")) {
    return resolveThemeColor(token.alias, theme, new Set([...seen, path]))
  }

  return parseColor(String(token.value))
}

function getSuggestedForeground(
  background: RgbaColor,
  theme: string,
  mode: string
) {
  const candidates = ["content/on-light", "content/on-color"].map((path) => {
    const color = resolveColorToken(path, theme, mode)
    return {
      ratio: contrastRatio(composite(color, background), background),
      token: toCssVariable(path),
      value: toCssColor(color),
    }
  })

  return candidates.sort((a, b) => b.ratio - a.ratio)[0]
}

function parseColor(value: string): RgbaColor {
  const hex = value.trim().match(/^#([\da-f]{3}|[\da-f]{6}|[\da-f]{8})$/i)
  if (hex) {
    const expanded =
      hex[1].length === 3
        ? hex[1]
            .split("")
            .map((part) => `${part}${part}`)
            .join("")
        : hex[1]
    return {
      r: Number.parseInt(expanded.slice(0, 2), 16),
      g: Number.parseInt(expanded.slice(2, 4), 16),
      b: Number.parseInt(expanded.slice(4, 6), 16),
      a:
        expanded.length === 8
          ? Number.parseInt(expanded.slice(6, 8), 16) / 255
          : 1,
    }
  }

  const rgb = value
    .trim()
    .match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)$/i)
  if (rgb) {
    return {
      r: Number(rgb[1]),
      g: Number(rgb[2]),
      b: Number(rgb[3]),
      a: rgb[4] === undefined ? 1 : Number(rgb[4]),
    }
  }

  throw new Error(`Unsupported contrast-audit color value: ${value}`)
}

function composite(foreground: RgbaColor, background: RgbaColor): RgbaColor {
  const alpha = foreground.a + background.a * (1 - foreground.a)
  if (alpha === 0) return { r: 0, g: 0, b: 0, a: 0 }

  return {
    r:
      (foreground.r * foreground.a +
        background.r * background.a * (1 - foreground.a)) /
      alpha,
    g:
      (foreground.g * foreground.a +
        background.g * background.a * (1 - foreground.a)) /
      alpha,
    b:
      (foreground.b * foreground.a +
        background.b * background.a * (1 - foreground.a)) /
      alpha,
    a: alpha,
  }
}

function contrastRatio(foreground: RgbaColor, background: RgbaColor) {
  const lighter = Math.max(luminance(foreground), luminance(background))
  const darker = Math.min(luminance(foreground), luminance(background))
  return (lighter + 0.05) / (darker + 0.05)
}

function luminance(color: RgbaColor) {
  const channels = [color.r, color.g, color.b].map((channel) => {
    const normalized = channel / 255
    return normalized <= 0.04045
      ? normalized / 12.92
      : ((normalized + 0.055) / 1.055) ** 2.4
  })
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722
}

function toCssVariable(path: string) {
  return `--bh-${path
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`
}

function toCssColor(color: RgbaColor) {
  const r = Math.round(color.r)
  const g = Math.round(color.g)
  const b = Math.round(color.b)
  if (color.a >= 0.999) return `rgb(${r} ${g} ${b})`
  return `rgb(${r} ${g} ${b} / ${Number(color.a.toFixed(3))})`
}

function titleCase(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1)
}
