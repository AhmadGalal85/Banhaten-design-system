#!/usr/bin/env node

import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { isTokenCustomProperty } from "./token-schema.mjs";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const tokensPath = path.join(repoRoot, "tokens", "banhaten.tokens.json");
const cssPath = path.join(repoRoot, "registry", "styles", "globals.css");

const knownTypoTokens = [
  "--bh-bg-danger-suble",
  "--bh-border-danger-suble",
  "--bh-interactive-indicator-defaul",
  "--bh-border-accent-golden-sutle",
  "--bh-bg-dime-hover",
  "--bh-space-16xl-226",
];
// The lemon "yellow" theme was retired; "yellow" came back on 2026-11-20 with the golden palette.
const retiredThemes = [];

function readJson(filePath) {
  return JSON.parse(readFileSync(filePath, "utf8"));
}

function tokenToCustomProperty(tokenName) {
  const slug = tokenName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return `--bh-${slug}`;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function definedCustomProperties(css) {
  return new Set([...css.matchAll(/(--[A-Za-z0-9_-]+)\s*:/g)].map((match) => match[1]));
}

function assertCustomPropertyClosure(css, failures) {
  const defined = definedCustomProperties(css);
  const missing = new Set();

  for (const match of css.matchAll(/var\(\s*(--[A-Za-z0-9_-]+)\s*(,)?/g)) {
    const [, customProperty, hasFallback] = match;
    if (isTokenCustomProperty(customProperty) && !hasFallback && !defined.has(customProperty)) {
      missing.add(customProperty);
    }
  }

  for (const customProperty of [...missing].sort()) {
    failures.push(`Undefined custom property reference without fallback: ${customProperty}`);
  }
}

function assert(condition, message, failures) {
  if (!condition) failures.push(message);
}

function assertSourceFilesExist(tokens, failures) {
  for (const sourceFile of tokens.sourceFiles ?? []) {
    assert(existsSync(path.join(repoRoot, sourceFile)), `Missing token source file: ${sourceFile}`, failures);
  }
}

function assertSelectors(tokens, css, failures) {
  for (const theme of tokens.modes?.theme ?? []) {
    assert(css.includes(`[data-theme="${theme}"]`), `Missing theme selector: [data-theme="${theme}"]`, failures);
  }

  for (const radius of tokens.modes?.radius ?? []) {
    assert(css.includes(`[data-radius="${radius}"]`), `Missing radius selector: [data-radius="${radius}"]`, failures);
  }

  assert(css.includes(".dark"), "Missing dark mode selector", failures);
}

function assertCssContract(tokens, css, failures) {
  const contract = tokens.cssContract ?? {};
  const fontFamily = contract.fontFamily;

  if (fontFamily) {
    const fontPattern = new RegExp(`--bh-font-family:\\s*${escapeRegExp(fontFamily)}\\s*;`);
    assert(fontPattern.test(css), `Missing --bh-font-family contract value: ${fontFamily}`, failures);
  }

  for (const [alias, target] of Object.entries(contract.shadcnAliases ?? {})) {
    const aliasPattern = new RegExp(`${escapeRegExp(alias)}:\\s*var\\(${escapeRegExp(target)}\\)\\s*;`);
    assert(aliasPattern.test(css), `Missing shadcn alias ${alias}: var(${target})`, failures);
  }
}

function scopedAliasDeclarations(tokens) {
  const definitions = Object.assign({}, ...["system", "typography", "components"].map(
    (group) => tokens.cssVariables?.[group] ?? {},
  ));
  const scopeTokens = new Set([
    ...[tokens.tokens?.theme, tokens.tokens?.colorMode].flatMap((modes) =>
      Object.values(modes ?? {}).flatMap((values) => Object.keys(values).map(tokenToCustomProperty)),
    ),
    ...Object.keys(tokens.cssVariables?.effects ?? {}),
    ...Object.keys(tokens.cssVariables?.darkEffects ?? {}),
    ...Object.keys(tokens.cssContract?.shadcnAliases ?? {}),
  ]);

  function dependsOnScope(value, visited = new Set()) {
    return [...value.matchAll(/var\(\s*(--[a-z0-9-]+)/gi)].some(([, reference]) => {
      if (scopeTokens.has(reference)) return true;
      if (visited.has(reference) || !definitions[reference]) return false;
      return dependsOnScope(definitions[reference].value, new Set([...visited, reference]));
    });
  }

  return [
    ...Object.entries(tokens.cssContract?.shadcnAliases ?? {}).map(
      ([name, target]) => [name, `var(${target})`],
    ),
    ...Object.entries(tokens.cssVariables?.scopedAliases ?? {}).map(
      ([name, token]) => [name, token.value],
    ),
    ...Object.entries(definitions)
      .filter(([, token]) => dependsOnScope(token.value))
      .map(([name, token]) => [name, token.value]),
  ];
}

function declarationsForSelectors(css, selectors) {
  const declarations = new Map();
  const withoutComments = css.replace(/\/\*[\s\S]*?\*\//g, "");
  for (const [, selectorList, body] of withoutComments.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (!selectorList.split(",").some((selector) => selectors.includes(selector.trim()))) continue;
    for (const [, name, value] of body.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/gi)) {
      declarations.set(name, value.trim());
    }
  }
  return declarations;
}

function assertThemeScopedTokenGraphs(tokens, css, failures) {
  const aliases = scopedAliasDeclarations(tokens);
  for (const theme of tokens.modes?.theme ?? []) {
    const themeSelector = `[data-theme="${theme}"]`;
    for (const mode of ["light", "dark"]) {
      const expected = [
        ...aliases,
        ...Object.entries({
          ...tokens.tokens.theme[theme],
          ...tokens.tokens.colorMode[mode],
        }).map(([name, token]) => [
          tokenToCustomProperty(name),
          token.alias ? `var(${tokenToCustomProperty(token.alias)})` : String(token.value),
        ]),
        ...Object.entries({
          ...tokens.cssVariables.effects,
          ...(mode === "dark" ? tokens.cssVariables.darkEffects : {}),
        }).map(([name, token]) => [name, token.value]),
      ];
      const scopes = mode === "light"
        ? [[themeSelector]]
        : [[themeSelector, ".dark", `.dark${themeSelector}`], [themeSelector, `.dark ${themeSelector}`]];

      for (const selectors of scopes) {
        const declarations = declarationsForSelectors(css, selectors);
        for (const [name, value] of expected) {
          assert(
            declarations.get(name) === value,
            `Missing or incorrect ${mode} scoped token ${name} in ${selectors.join(" + ")}; expected ${value}`,
            failures,
          );
        }
      }
    }
  }
}

function assertTokenVariables(tokens, css, failures) {
  const defined = definedCustomProperties(css);
  const tokenSets = [];

  for (const [mode, values] of Object.entries(tokens.tokens?.colorMode ?? {})) {
    tokenSets.push([`colorMode.${mode}`, values]);
  }

  for (const [theme, values] of Object.entries(tokens.tokens?.theme ?? {})) {
    tokenSets.push([`theme.${theme}`, values]);
  }

  tokenSets.push(["numbers", tokens.tokens?.numbers ?? {}]);

  for (const [radius, values] of Object.entries(tokens.tokens?.radius ?? {})) {
    tokenSets.push([`radius.${radius}`, values]);
  }

  for (const [groupName, values] of tokenSets) {
    for (const tokenName of Object.keys(values)) {
      const customProperty = tokenToCustomProperty(tokenName);
      assert(defined.has(customProperty), `Missing ${customProperty} from ${groupName}`, failures);
    }
  }
}

function assertComponentAliases(tokens, css, failures) {
  const defaultTheme = tokens.cssContract?.defaultTheme ?? "gray";
  const actual = declarationsForSelectors(css, [":root", `[data-theme="${defaultTheme}"]`]);

  const declarations = ["system", "typography", "effects", "components"].flatMap(
    (group) =>
      Object.entries(tokens.cssVariables?.[group] ?? {}).map(([name, token]) => [
        name,
        token.value,
      ]),
  );

  for (const [alias, value] of declarations) {
    assert(actual.get(alias) === value, `Missing component alias ${alias}: ${value}`, failures);
  }
}

function assertLiveAliasGraph(tokens, css, failures) {
  const groups = [
    ...Object.entries(tokens.tokens?.colorMode ?? {}).map(([name, values]) => [
      `colorMode.${name}`,
      values,
    ]),
    ...Object.entries(tokens.tokens?.theme ?? {}).map(([name, values]) => [
      `theme.${name}`,
      values,
    ]),
  ];

  for (const [groupName, values] of groups) {
    const aliasValues = new Map();

    for (const [tokenName, token] of Object.entries(values)) {
      if (typeof token.alias !== "string") continue;

      const previous = aliasValues.get(token.alias);
      if (previous !== undefined && previous !== token.value) {
        failures.push(
          `Alias ${token.alias} resolves to conflicting values in ${groupName}: ${previous} and ${token.value}`,
        );
      } else {
        aliasValues.set(token.alias, token.value);
      }

      const customProperty = tokenToCustomProperty(tokenName);
      const target = tokenToCustomProperty(token.alias);
      const aliasPattern = new RegExp(
        `${escapeRegExp(customProperty)}:\\s*var\\(${escapeRegExp(target)}\\)\\s*;`,
      );
      assert(
        aliasPattern.test(css),
        `Flattened alias in ${groupName}: expected ${customProperty}: var(${target})`,
        failures,
      );
    }
  }
}

function assertColorModeIndicatorAliases(tokens, failures) {
  const lightIndicator =
    tokens.tokens?.colorMode?.light?.["interactive/indicator/default"];
  const darkIndicator =
    tokens.tokens?.colorMode?.dark?.["interactive/indicator/default"];

  assert(
    lightIndicator?.alias === "colors/brand/indicator",
    "Light interactive indicator must resolve through colors/brand/indicator",
    failures,
  );
  assert(
    darkIndicator?.alias === "colors/brand/indicator-dark",
    "Dark interactive indicator must resolve through colors/brand/indicator-dark",
    failures,
  );

  for (const theme of tokens.modes?.theme ?? []) {
    const themeTokens = tokens.tokens?.theme?.[theme] ?? {};
    assert(
      themeTokens["colors/brand/indicator-dark"] !== undefined,
      `Theme ${theme} must define colors/brand/indicator-dark`,
      failures,
    );
  }
}

function assertNoKnownTypos(css, failures) {
  for (const tokenName of knownTypoTokens) {
    const typoPattern = new RegExp(`${tokenName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![A-Za-z0-9_-])`);
    assert(!typoPattern.test(css), `Found retired typo token: ${tokenName}`, failures);
  }
}

function assertNoRetiredThemeSelectors(css, failures) {
  for (const theme of retiredThemes) {
    const selectorPattern = new RegExp(`\\[data-theme="${theme.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"\\]`);
    assert(!selectorPattern.test(css), `Found retired theme selector: [data-theme="${theme}"]`, failures);
  }
}

function assertAdaptiveSystemModes(css, failures) {
  assert(
    css.includes("@media (prefers-reduced-motion: reduce)"),
    "Missing prefers-reduced-motion system contract",
    failures,
  );
  assert(
    css.includes("@media (forced-colors: active), (prefers-contrast: more)"),
    "Missing forced-colors and higher-contrast focus contract",
    failures,
  );
  assert(
    css.includes("--default-border-width: var(--bh-border-width-default)"),
    "Tailwind default border width must resolve through --bh-border-width-default",
    failures,
  );
  assert(
    css.includes("--default-transition-duration: var(--bh-duration-default)"),
    "Tailwind default transition duration must resolve through --bh-duration-default",
    failures,
  );
}

function assertDefaultIconGeometry(tokens, failures) {
  const system = tokens.cssVariables?.system ?? {};
  const components = tokens.cssVariables?.components ?? {};
  const expectedSystemValues = {
    "--bh-icon-size-default": "18px",
    "--bh-icon-slot-inset-default":
      "calc((var(--bh-icon-slot-size-default) - var(--bh-icon-size-default)) / 2)",
    "--bh-icon-slot-size-default": "var(--bh-space-4xl-20)",
  };
  const defaultGlyphAliases = [
    "--bh-alert-icon-size",
    "--bh-avatar-icon-size-lg",
    "--bh-avatar-icon-size-md",
    "--bh-button-group-icon-size",
    "--bh-button-icon-size",
    "--bh-date-nav-icon-size",
    "--bh-date-trigger-icon-size",
    "--bh-item-icon-size",
    "--bh-menu-leading-icon-size",
    "--bh-pagination-icon-size",
    "--bh-sidebar-icon-size",
    "--bh-sidebar-icon-size-collapsed",
  ];
  const defaultSlotAliases = [
    "--bh-alert-icon-slot-size",
    "--bh-button-group-icon-slot-size",
    "--bh-button-icon-slot-size",
    "--bh-date-nav-icon-slot-size",
    "--bh-date-trigger-icon-slot-size",
    "--bh-item-icon-slot-size",
    "--bh-menu-leading-icon-slot-size",
    "--bh-pagination-icon-slot-size",
    "--bh-sidebar-icon-slot-size",
  ];

  for (const [name, expectedValue] of Object.entries(expectedSystemValues)) {
    assert(
      system[name]?.value === expectedValue,
      `Default icon geometry token ${name} must resolve to ${expectedValue}`,
      failures,
    );
  }

  for (const name of defaultGlyphAliases) {
    assert(
      components[name]?.value === "var(--bh-icon-size-default)",
      `Default icon glyph alias ${name} must resolve through --bh-icon-size-default`,
      failures,
    );
  }

  for (const name of defaultSlotAliases) {
    assert(
      components[name]?.value === "var(--bh-icon-slot-size-default)",
      `Default icon slot alias ${name} must resolve through --bh-icon-slot-size-default`,
      failures,
    );
  }
}

const tokens = readJson(tokensPath);
const css = readFileSync(cssPath, "utf8");
const failures = [];

assertSourceFilesExist(tokens, failures);
assertSelectors(tokens, css, failures);
assertCssContract(tokens, css, failures);
assertThemeScopedTokenGraphs(tokens, css, failures);
assertTokenVariables(tokens, css, failures);
assertComponentAliases(tokens, css, failures);
assertLiveAliasGraph(tokens, css, failures);
assertColorModeIndicatorAliases(tokens, failures);
assertCustomPropertyClosure(css, failures);
assertNoKnownTypos(css, failures);
assertNoRetiredThemeSelectors(css, failures);
assertAdaptiveSystemModes(css, failures);
assertDefaultIconGeometry(tokens, failures);

if (failures.length > 0) {
  console.error("Token contract check failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("Token contract check passed.");
