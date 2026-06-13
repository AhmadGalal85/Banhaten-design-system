#!/usr/bin/env node

import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { componentAliasDeclarations } from "./component-token-aliases.mjs";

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
const retiredThemes = ["yellow"];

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

function ruleBody(css, selector) {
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

  if (start === -1) return null;

  const open = css.indexOf("{", start);
  const close = css.indexOf("\n}", open);

  if (open === -1 || close === -1) return null;

  return css.slice(open + 1, close);
}

function findMarker(css, marker, fromIndex = 0) {
  const start = css.indexOf(marker, fromIndex);
  if (start !== -1 || !marker.includes("\n")) return start;

  const normalizedLineEndingMarker = escapeRegExp(marker).replace(/\n/g, "\\r?\\n");
  const match = new RegExp(normalizedLineEndingMarker).exec(css.slice(fromIndex));
  return match ? fromIndex + match.index : -1;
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
      "inset 0px 0px 0px var(--bh-border-width-default) var(--bh-select-trigger-border-error, var(--bh-border-danger-strong)), 0px 0px 0px var(--bh-focus-ring-width) color-mix(in srgb, var(--bh-border-focus-danger) 30%, transparent)",
    ],
    [
      "--shadow-select-focus-ring",
      "inset 0px 0px 0px var(--bh-border-width-default) var(--bh-select-trigger-border-focus, var(--bh-border-focus)), 0px 0px 0px var(--bh-focus-ring-width) color-mix(in srgb, var(--bh-border-focus) 30%, transparent)",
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

function scopedAliasDeclarations(tokens) {
  return [
    ...Object.entries(tokens.cssContract?.shadcnAliases ?? {}),
    ...paginationAliasDeclarations(),
    ...selectAliasDeclarations(),
  ];
}

function aliasDeclarationValue(target) {
  return target.startsWith("--") ? `var(${target})` : target;
}

function assertThemeScopedShadcnAliases(tokens, css, failures) {
  const aliases = scopedAliasDeclarations(tokens);
  const defaultTheme = tokens.cssContract?.defaultTheme ?? "blue";

  for (const theme of tokens.modes?.theme ?? []) {
    const selectors = [
      `[data-theme="${theme}"]`,
      theme === defaultTheme
        ? `.dark,\n.dark[data-theme="${theme}"],\n.dark [data-theme="${theme}"]`
        : `.dark[data-theme="${theme}"],\n.dark [data-theme="${theme}"]`,
    ];

    for (const selector of selectors) {
      const body = ruleBody(css, selector);

      assert(body !== null, `Missing selector body for shadcn aliases: ${selector}`, failures);
      if (body === null) continue;

      for (const [alias, target] of aliases) {
        const value = aliasDeclarationValue(target);
        const aliasPattern = new RegExp(`${escapeRegExp(alias)}:\\s*${escapeRegExp(value)}\\s*;`);
        assert(
          aliasPattern.test(body),
          `Missing scoped alias ${alias}: ${value} in ${selector}`,
          failures,
        );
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
  const defaultTheme = tokens.cssContract?.defaultTheme ?? "blue";
  const rootSelector = `:root,\n[data-theme="${defaultTheme}"]`;
  const body = ruleBody(css, rootSelector);

  assert(body !== null, `Missing selector body for component aliases: ${rootSelector}`, failures);
  if (body === null) return;

  for (const [alias, value] of componentAliasDeclarations()) {
    const aliasPattern = new RegExp(`${escapeRegExp(alias)}:\\s*${escapeRegExp(value)}\\s*;`);
    assert(aliasPattern.test(body), `Missing component alias ${alias}: ${value}`, failures);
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

const tokens = readJson(tokensPath);
const css = readFileSync(cssPath, "utf8");
const failures = [];

assertSourceFilesExist(tokens, failures);
assertSelectors(tokens, css, failures);
assertCssContract(tokens, css, failures);
assertThemeScopedShadcnAliases(tokens, css, failures);
assertTokenVariables(tokens, css, failures);
assertComponentAliases(tokens, css, failures);
assertNoKnownTypos(css, failures);
assertNoRetiredThemeSelectors(css, failures);

if (failures.length > 0) {
  console.error("Token contract check failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("Token contract check passed.");
