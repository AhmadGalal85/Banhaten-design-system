#!/usr/bin/env node

import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { componentAliasDeclarations } from "./component-token-aliases.mjs";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const tokensPath = path.join(repoRoot, "tokens", "banhaten.tokens.json");
const cssPath = path.join(repoRoot, "registry", "styles", "globals.css");
const args = new Set(process.argv.slice(2));
const lightThemeSectionStart =
  "/* Banhaten brand theme light token modes: generated from tokens/Theme.zip. */";
const lightThemeSectionEnd = "/* End Banhaten brand theme light token modes. */";
const darkThemeSectionStart =
  "/* Banhaten brand theme dark token modes: generated from tokens/Theme.zip. */";
const darkThemeSectionEnd = "/* End Banhaten brand theme dark token modes. */";
const tokenSectionEnd = "/* End Banhaten design system tokens. */";

function readJson(filePath) {
  return JSON.parse(readFileSync(filePath, "utf8"));
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function tokenToCustomProperty(tokenName) {
  const slug = tokenName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return `--bh-${slug}`;
}

function formatNumberToken(tokenName, value) {
  if (tokenName.startsWith("opacity/")) {
    return Number(value / 100).toString();
  }

  return `${value}px`;
}

function formatTokenValue(tokenName, token) {
  if (typeof token?.value === "number") {
    return formatNumberToken(tokenName, token.value);
  }

  return String(token?.value ?? "");
}

function tokenDeclarations(values = {}) {
  return Object.entries(values)
    .map(([tokenName, token]) => [
      tokenToCustomProperty(tokenName),
      formatTokenValue(tokenName, token),
    ])
    .sort(([a], [b]) => a.localeCompare(b));
}

function aliasDeclarations(aliases = {}) {
  return Object.entries(aliases)
    .map(([alias, target]) => [alias, `var(${target})`])
    .sort(([a], [b]) => a.localeCompare(b));
}

function radiusAliasDeclarations() {
  return [
    ["--radius", "var(--bh-control-default)"],
    ["--radius-lg", "var(--bh-radius-lg-8)"],
    ["--radius-md", "var(--bh-radius-md-6)"],
    ["--radius-sm", "var(--bh-radius-sm-4)"],
    ["--radius-xl", "var(--bh-radius-xl-10)"],
  ];
}

function shadcnAliasDeclarations(tokens) {
  return aliasDeclarations(tokens.cssContract?.shadcnAliases);
}

function paginationAliasDeclarations() {
  return [
    ["--bh-pagination-active-bg", "var(--bh-interactive-brand-default)"],
    ["--bh-pagination-active-border", "var(--bh-border-subtle)"],
    ["--bh-pagination-active-content", "var(--bh-content-on-brand)"],
    ["--bh-pagination-caption-content", "var(--bh-content-subtle)"],
    ["--bh-pagination-control-content", "var(--bh-content-default)"],
    ["--bh-pagination-control-ghost-bg", "var(--bh-interactive-ghost-default)"],
    ["--bh-pagination-control-ghost-hover", "var(--bh-interactive-ghost-hover)"],
    ["--bh-pagination-control-ghost-pressed", "var(--bh-interactive-ghost-pressed)"],
    ["--bh-pagination-control-soft-bg", "var(--bh-interactive-soft-default)"],
    ["--bh-pagination-control-soft-hover", "var(--bh-interactive-soft-hover)"],
    ["--bh-pagination-control-soft-pressed", "var(--bh-interactive-soft-pressed)"],
    ["--bh-pagination-page-bg", "var(--bh-interactive-ghost-default)"],
    ["--bh-pagination-page-content", "var(--bh-content-subtle)"],
    ["--bh-pagination-page-hover", "var(--bh-interactive-ghost-hover)"],
    ["--bh-pagination-page-pressed", "var(--bh-interactive-ghost-pressed)"],
  ];
}

function selectAliasDeclarations() {
  return [
    ["--bh-select-check-color", "var(--bh-interactive-indicator-default)"],
    ["--bh-select-item-hover-bg", "var(--bh-interactive-ghost-hover)"],
    ["--bh-select-menu-bg", "var(--bh-bg-raised)"],
    ["--bh-select-menu-border", "var(--bh-border-subtle)"],
    ["--bh-select-trigger-bg", "var(--bh-interactive-input-default)"],
    ["--bh-select-trigger-bg-disabled", "var(--bh-interactive-input-disabled)"],
    ["--bh-select-trigger-bg-soft", "var(--bh-interactive-input-soft)"],
    ["--bh-select-trigger-border", "var(--bh-border-input)"],
    ["--bh-select-trigger-border-disabled", "var(--bh-border-disabled)"],
    ["--bh-select-trigger-border-error", "var(--bh-border-danger-strong)"],
    ["--bh-select-trigger-border-focus", "var(--bh-border-focus)"],
    ["--bh-select-trigger-icon-color", "var(--bh-content-muted)"],
    [
      "--shadow-select-checkbox",
      "inset 0px 0px 0px var(--bh-border-width-default) var(--bh-select-checkbox-border, var(--bh-border-input)), var(--shadow-component-default)",
    ],
    [
      "--shadow-select-danger-focus-ring",
      "var(--shadow-component-danger-focus-stroke)",
    ],
    [
      "--shadow-select-focus-ring",
      "var(--shadow-component-focus-stroke)",
    ],
    [
      "--shadow-select-menu",
      "inset 0px 0px 0px var(--bh-border-width-default) var(--bh-select-menu-border), var(--shadow-component-default)",
    ],
    [
      "--shadow-select-trigger",
      "inset 0px 0px 0px var(--bh-border-width-default) var(--bh-select-trigger-border-current, var(--bh-select-trigger-border)), var(--shadow-component-default)",
    ],
  ];
}

function darkShadowAliasDeclarations() {
  return [
    [
      "--shadow-component-default",
      "0px 1px 2px 0px rgb(0 0 0 / 0.36), inset 0px 1px 0px 0px rgb(255 255 255 / 0.05), inset 0px -1px 0px 0px rgb(0 0 0 / 0.28)",
    ],
    [
      "--shadow-component-danger-focus-ring",
      "0px 0px 0px var(--bh-focus-ring-width) color-mix(in srgb, var(--bh-border-focus-danger) 30%, transparent)",
    ],
    [
      "--shadow-component-danger-focus-stroke",
      "0px 0px 0px var(--bh-border-width-default) var(--bh-border-focus-danger), 0px 0px 0px calc(var(--bh-border-width-default) + var(--bh-focus-ring-width)) color-mix(in srgb, var(--bh-border-focus-danger) 30%, transparent)",
    ],
    [
      "--shadow-component-focus-ring",
      "0px 0px 0px var(--bh-focus-ring-width) color-mix(in srgb, var(--bh-border-focus) 30%, transparent)",
    ],
    [
      "--shadow-component-focus-stroke",
      "0px 0px 0px var(--bh-border-width-default) var(--bh-border-focus), 0px 0px 0px calc(var(--bh-border-width-default) + var(--bh-focus-ring-width)) color-mix(in srgb, var(--bh-border-focus) 30%, transparent)",
    ],
    [
      "--shadow-component-raised",
      "inset 0px 1px 0px 0px rgb(255 255 255 / 0.05), inset 0px -1px 0px 0px rgb(0 0 0 / 0.32), 0px 1px 2px 0px rgb(0 0 0 / 0.32)",
    ],
    [
      "--shadow-component-surface",
      "inset 0px -1px 0px 0px rgb(0 0 0 / 0.32), 0px 1px 2px 0px rgb(0 0 0 / 0.32)",
    ],
    [
      "--shadow-button-raised",
      "var(--shadow-component-raised)",
    ],
    [
      "--shadow-button-surface",
      "var(--shadow-component-surface)",
    ],
    [
      "--shadow-button-secondary",
      "inset 0px 0px 0px var(--bh-border-width-default) var(--bh-button-secondary-border, var(--bh-border-default)), var(--shadow-button-surface)",
    ],
    [
      "--shadow-button-focus",
      "var(--shadow-component-focus-ring)",
    ],
    [
      "--shadow-button-secondary-focus",
      "inset 0px 0px 0px var(--bh-border-width-default) var(--bh-button-secondary-focus-border, var(--bh-border-brand-strong)), var(--shadow-button-surface), var(--shadow-button-focus)",
    ],
    [
      "--shadow-button-danger-focus",
      "var(--shadow-component-danger-focus-ring)",
    ],
    [
      "--shadow-social-button",
      "inset 0px 0px 0px var(--bh-border-width-default) var(--bh-social-button-border, transparent), var(--shadow-component-default)",
    ],
    [
      "--shadow-social-button-focus-ring",
      "var(--shadow-component-focus-ring)",
    ],
    [
      "--shadow-social-button-focus",
      "var(--shadow-social-button), var(--shadow-component-focus-ring)",
    ],
    [
      "--shadow-button-group",
      "inset 0px 0px 0px var(--bh-border-width-default) var(--bh-button-group-border), var(--shadow-component-default)",
    ],
    [
      "--shadow-button-group-focus-ring",
      "var(--shadow-component-focus-ring)",
    ],
    [
      "--shadow-button-group-focus",
      "var(--shadow-button-group), var(--shadow-component-focus-ring)",
    ],
    [
      "--shadow-radio-card",
      "inset 0px 0px 0px var(--bh-radio-card-border-width, var(--bh-border-width-default)) var(--bh-radio-card-border, var(--bh-border-default)), var(--shadow-radio-card-surface)",
    ],
    [
      "--shadow-radio-card-disabled",
      "inset 0px 0px 0px var(--bh-border-width-default) var(--bh-border-disabled)",
    ],
    [
      "--shadow-radio-control",
      "inset 0px 0px 0px var(--bh-border-width-default) var(--bh-radio-control-border, var(--bh-border-input)), var(--shadow-component-default)",
    ],
    [
      "--shadow-checkbox-control",
      "inset 0px 0px 0px var(--bh-border-width-default) var(--bh-checkbox-control-border, var(--bh-border-input)), var(--shadow-component-default)",
    ],
    [
      "--shadow-checkbox-card",
      "inset 0px 0px 0px var(--bh-checkbox-card-border-width, var(--bh-border-width-default)) var(--bh-checkbox-card-border, var(--bh-border-subtle)), var(--shadow-component-default)",
    ],
    [
      "--shadow-input",
      "inset 0px 0px 0px var(--bh-border-width-default) var(--bh-input-border, var(--bh-border-input)), var(--shadow-component-default)",
    ],
    [
      "--shadow-input-focus-ring",
      "var(--shadow-component-focus-stroke)",
    ],
    [
      "--shadow-date-surface",
      "inset 0px 0px 0px var(--bh-border-width-default) var(--bh-date-surface-border), var(--shadow-md)",
    ],
    [
      "--shadow-menu",
      "inset 0px 0px 0px var(--bh-border-width-default) var(--bh-menu-border), var(--shadow-component-default)",
    ],
    [
      "--shadow-slider-thumb-focus",
      "var(--shadow-slider-thumb), var(--shadow-component-focus-ring)",
    ],
    [
      "--shadow-slider-tooltip",
      "var(--shadow-md)",
    ],
    [
      "--shadow-progress-slider-thumb-focus",
      "var(--shadow-component-focus-ring)",
    ],
    [
      "--shadow-textarea",
      "inset 0px 0px 0px var(--bh-border-width-default) var(--bh-textarea-border, var(--bh-border-input)), var(--shadow-component-default)",
    ],
    [
      "--shadow-xs",
      "0px 1px 2px 0px rgb(0 0 0 / 0.36)",
    ],
    [
      "--shadow-sm",
      "0px 1px 3px 0px rgb(0 0 0 / 0.32), 0px 1px 2px -1px rgb(0 0 0 / 0.32)",
    ],
    [
      "--shadow-md",
      "0px 4px 6px -2px rgb(0 0 0 / 0.24), 0px 10px 16px -3px rgb(0 0 0 / 0.28)",
    ],
    [
      "--shadow-lg",
      "0px 10px 15px -3px rgb(0 0 0 / 0.32), 0px 4px 6px -4px rgb(0 0 0 / 0.28)",
    ],
    [
      "--shadow-xl",
      "0px 20px 25px -5px rgb(0 0 0 / 0.36), 0px 8px 10px -6px rgb(0 0 0 / 0.32)",
    ],
  ];
}

function scopedAliasDeclarations(tokens) {
  return mergeDeclarations(
    shadcnAliasDeclarations(tokens),
    paginationAliasDeclarations(),
    selectAliasDeclarations(),
  );
}

function fontDeclarations(tokens) {
  return [
    ["--bh-font-family", tokens.cssContract?.fontFamily ?? "Inter"],
    ["--font-sans", "var(--bh-font-family)"],
  ];
}

function mergeDeclarations(...groups) {
  const merged = new Map();

  for (const group of groups) {
    for (const [name, value] of group) {
      merged.set(name, value);
    }
  }

  return [...merged.entries()].sort(([a], [b]) => a.localeCompare(b));
}

function themeNames(tokens) {
  const themeValues = tokens.tokens?.theme ?? {};
  const modes = tokens.modes?.theme ?? Object.keys(themeValues);
  const missing = modes.filter((theme) => !themeValues[theme]);

  if (missing.length > 0) {
    throw new Error(`Missing token theme definitions: ${missing.join(", ")}`);
  }

  return modes;
}

function resolveThemeAlias(themeValues, alias, seen = new Set()) {
  if (!alias.startsWith("colors/")) {
    return undefined;
  }

  if (seen.has(alias)) {
    throw new Error(`Circular theme color alias: ${[...seen, alias].join(" -> ")}`);
  }

  const token = themeValues[alias];

  if (!token) {
    throw new Error(`Unable to resolve theme color alias: ${alias}`);
  }

  if (typeof token.alias === "string" && token.alias.startsWith("colors/")) {
    return resolveThemeAlias(themeValues, token.alias, new Set([...seen, alias]));
  }

  return formatTokenValue(alias, token);
}

function semanticThemeDeclarations(tokens, theme, colorMode) {
  const themeValues = tokens.tokens?.theme?.[theme] ?? {};
  const modeValues = tokens.tokens?.colorMode?.[colorMode] ?? {};

  return Object.entries(modeValues)
    .filter(([, token]) => typeof token?.alias === "string" && token.alias.startsWith("colors/"))
    .map(([tokenName, token]) => [
      tokenToCustomProperty(tokenName),
      resolveThemeAlias(themeValues, token.alias),
    ]);
}

function formatRule(selector, declarations) {
  return `${selector} {\n${declarations
    .map(([name, value]) => `  ${name}: ${value};`)
    .join("\n")}\n}`;
}

function insertRuleBefore(css, marker, rule) {
  const index = css.indexOf(marker);

  if (index === -1) {
    throw new Error(`Unable to find CSS insertion marker: ${marker}`);
  }

  const before = css.slice(0, index).replace(/\s*$/, "\n\n");
  return `${before}${rule}\n\n${css.slice(index)}`;
}

function findRule(css, selector, options = {}) {
  const marker = `${selector} {`;
  let start = findMarker(css, marker);

  if (!selector.includes("\n")) {
    while (start !== -1) {
      if (!css.slice(0, start).trimEnd().endsWith(",")) {
        break;
      }

      start = findMarker(css, marker, start + marker.length);
    }
  }

  if (start === -1) {
    if (options.optional) return null;
    throw new Error(`Unable to find CSS selector: ${selector}`);
  }

  const open = css.indexOf("{", start);
  const close = css.indexOf("\n}", open);

  if (open === -1 || close === -1) {
    throw new Error(`Unable to parse CSS selector block: ${selector}`);
  }

  return { start, open, close };
}

function findMarker(css, marker, fromIndex = 0) {
  const start = css.indexOf(marker, fromIndex);
  if (start !== -1 || !marker.includes("\n")) return start;

  const normalizedLineEndingMarker = escapeRegExp(marker).replace(/\n/g, "\\r?\\n");
  const match = new RegExp(normalizedLineEndingMarker).exec(css.slice(fromIndex));
  return match ? fromIndex + match.index : -1;
}

function updateRule(css, selector, declarations, options = {}) {
  const rule = findRule(css, selector, { optional: true });

  if (!rule) {
    if (!options.insertBefore) {
      throw new Error(`Unable to find CSS selector: ${selector}`);
    }

    return insertRuleBefore(css, options.insertBefore, formatRule(selector, declarations));
  }

  const { open, close } = rule;
  let body = css.slice(open + 1, close);
  const missing = [];

  for (const [name, value] of declarations) {
    const pattern = new RegExp(`(^\\s*)${escapeRegExp(name)}:\\s*[^;]+;`, "m");
    const declaration = `$1${name}: ${value};`;

    if (pattern.test(body)) {
      body = body.replace(pattern, declaration);
    } else {
      missing.push(`  ${name}: ${value};`);
    }
  }

  if (missing.length > 0) {
    body = `${body.replace(/\s*$/, "")}\n${missing.join("\n")}\n`;
  }

  return `${css.slice(0, open + 1)}${body}${css.slice(close)}`;
}

function removeRuleDeclarations(css, selector, declarationNames) {
  const { open, close } = findRule(css, selector);
  let body = css.slice(open + 1, close);

  for (const name of declarationNames) {
    const pattern = new RegExp(`^\\s*${escapeRegExp(name)}:\\s*[^;]+;\\r?\\n?`, "gm");
    body = body.replace(pattern, "");
  }

  return `${css.slice(0, open + 1)}${body}${css.slice(close)}`;
}

function removeRule(css, selector) {
  const rule = findRule(css, selector, { optional: true });

  if (!rule) {
    return css;
  }

  let end = rule.close + 2;

  while (css[end] === "\r" || css[end] === "\n") {
    end += 1;
  }

  const before = css.slice(0, rule.start).replace(/\s*$/, "\n\n");
  const after = css.slice(end).replace(/^\s*/, "");

  return `${before}${after}`;
}

function themesInSection(css, startMarker, endMarker, pattern) {
  const start = css.indexOf(startMarker);
  const end = css.indexOf(endMarker, start);

  if (start === -1 || end === -1) {
    return [];
  }

  const section = css.slice(start, end);
  return [...new Set([...section.matchAll(pattern)].map((match) => match[1]))];
}

function removeRetiredThemeRules(css, activeThemes) {
  const active = new Set(activeThemes);
  const lightThemes = themesInSection(
    css,
    lightThemeSectionStart,
    lightThemeSectionEnd,
    /(?:^|\n)\[data-theme="([^"]+)"\]\s*\{/g,
  );
  const darkThemes = themesInSection(
    css,
    darkThemeSectionStart,
    darkThemeSectionEnd,
    /(?:^|\n)\.dark\[data-theme="([^"]+)"\],\r?\n\.dark \[data-theme="\1"\]\s*\{/g,
  );

  for (const theme of lightThemes) {
    if (!active.has(theme)) {
      css = removeRule(css, `[data-theme="${theme}"]`);
    }
  }

  for (const theme of darkThemes) {
    if (!active.has(theme)) {
      css = removeRule(css, `.dark[data-theme="${theme}"],\n.dark [data-theme="${theme}"]`);
    }
  }

  return css;
}

function updateHeader(css, tokens) {
  const sourceFiles = tokens.sourceFiles ?? [];
  const sourceText =
    sourceFiles.length > 1
      ? `${sourceFiles.slice(0, -1).join(", ")}, and ${sourceFiles.at(-1)}`
      : sourceFiles[0] ?? tokensPath;

  return css.replace(
    /^\/\* Banhaten design system tokens: generated from .* \*\/\r?\n/,
    `/* Banhaten design system tokens: generated from ${sourceText}. */\n`,
  );
}

function detectLineEnding(value) {
  return value.includes("\r\n") ? "\r\n" : "\n";
}

function normalizeLineEndings(value, lineEnding) {
  return value.replace(/\r?\n/g, lineEnding);
}

function generateCss(currentCss, tokens) {
  const defaultTheme = tokens.cssContract?.defaultTheme ?? "blue";
  const defaultRadius = tokens.cssContract?.defaultRadius ?? "default";
  const themes = themeNames(tokens);
  let css = updateHeader(currentCss, tokens);
  const rootSelector = `:root,\n[data-theme="${defaultTheme}"]`;

  css = removeRetiredThemeRules(css, themes);

  const rootDeclarations = mergeDeclarations(
    fontDeclarations(tokens),
    tokenDeclarations(tokens.tokens?.colorMode?.light),
    tokenDeclarations(tokens.tokens?.numbers),
    tokenDeclarations(tokens.tokens?.radius?.[defaultRadius]),
    shadcnAliasDeclarations(tokens),
    radiusAliasDeclarations(),
    componentAliasDeclarations(),
  );

  css = removeRuleDeclarations(
    css,
    rootSelector,
    tokenDeclarations(tokens.tokens?.theme?.[defaultTheme]).map(([name]) => name),
  );
  css = updateRule(css, rootSelector, rootDeclarations);

  for (const theme of themes) {
    const values = tokens.tokens?.theme?.[theme] ?? {};
    const declarations =
      theme === defaultTheme
        ? mergeDeclarations(tokenDeclarations(values), scopedAliasDeclarations(tokens))
        : [
            ...tokenDeclarations(values),
            ...semanticThemeDeclarations(tokens, theme, "light"),
            ...scopedAliasDeclarations(tokens),
          ];

    css = updateRule(css, `[data-theme="${theme}"]`, declarations, {
      insertBefore: lightThemeSectionEnd,
    });
  }

  css = updateRule(
    css,
    `.dark,\n.dark[data-theme="${defaultTheme}"],\n.dark [data-theme="${defaultTheme}"]`,
    mergeDeclarations(
      tokenDeclarations(tokens.tokens?.colorMode?.dark),
      darkShadowAliasDeclarations(),
      scopedAliasDeclarations(tokens),
    ),
  );

  for (const theme of themes.filter((theme) => theme !== defaultTheme)) {
    css = updateRule(
      css,
      `.dark[data-theme="${theme}"],\n.dark [data-theme="${theme}"]`,
      mergeDeclarations(
        semanticThemeDeclarations(tokens, theme, "dark"),
        scopedAliasDeclarations(tokens),
      ),
      { insertBefore: darkThemeSectionEnd },
    );
  }

  for (const [radius, values] of Object.entries(tokens.tokens?.radius ?? {})) {
    css = updateRule(
      css,
      `[data-radius="${radius}"]`,
      mergeDeclarations(tokenDeclarations(values), radiusAliasDeclarations()),
      { insertBefore: tokenSectionEnd },
    );
  }

  return css;
}

const tokens = readJson(tokensPath);
const currentCss = readFileSync(cssPath, "utf8");
const generatedCss = normalizeLineEndings(
  generateCss(currentCss, tokens),
  detectLineEnding(currentCss),
);

if (args.has("--check")) {
  if (generatedCss !== currentCss) {
    console.error("Generated token CSS is out of date. Run npm run tokens:build.");
    process.exit(1);
  }

  console.log("Generated token CSS is current.");
} else if (args.has("--write")) {
  writeFileSync(cssPath, generatedCss);
  console.log(`Generated ${path.relative(repoRoot, cssPath)}.`);
} else {
  process.stdout.write(generatedCss);
}
