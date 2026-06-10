#!/usr/bin/env node

import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const tokensPath = path.join(repoRoot, "tokens", "banhaten.tokens.json");
const cssPath = path.join(repoRoot, "registry", "styles", "globals.css");
const args = new Set(process.argv.slice(2));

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

function findRule(css, selector) {
  const marker = `${selector} {`;
  let start = css.indexOf(marker);

  if (!selector.includes("\n")) {
    while (start !== -1) {
      if (!css.slice(0, start).trimEnd().endsWith(",")) {
        break;
      }

      start = css.indexOf(marker, start + marker.length);
    }
  }

  if (start === -1) {
    throw new Error(`Unable to find CSS selector: ${selector}`);
  }

  const open = css.indexOf("{", start);
  const close = css.indexOf("\n}", open);

  if (open === -1 || close === -1) {
    throw new Error(`Unable to parse CSS selector block: ${selector}`);
  }

  return { open, close };
}

function updateRule(css, selector, declarations) {
  const { open, close } = findRule(css, selector);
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

function generateCss(currentCss, tokens) {
  const defaultTheme = tokens.cssContract?.defaultTheme ?? "blue";
  const defaultRadius = tokens.cssContract?.defaultRadius ?? "default";
  let css = updateHeader(currentCss, tokens);
  const rootSelector = `:root,\n[data-theme="${defaultTheme}"]`;

  const rootDeclarations = mergeDeclarations(
    fontDeclarations(tokens),
    tokenDeclarations(tokens.tokens?.colorMode?.light),
    tokenDeclarations(tokens.tokens?.numbers),
    tokenDeclarations(tokens.tokens?.radius?.[defaultRadius]),
    aliasDeclarations(tokens.cssContract?.shadcnAliases),
    radiusAliasDeclarations(),
  );

  css = removeRuleDeclarations(
    css,
    rootSelector,
    tokenDeclarations(tokens.tokens?.theme?.[defaultTheme]).map(([name]) => name),
  );
  css = updateRule(css, rootSelector, rootDeclarations);

  for (const [theme, values] of Object.entries(tokens.tokens?.theme ?? {})) {
    css = updateRule(css, `[data-theme="${theme}"]`, tokenDeclarations(values));
  }

  css = updateRule(
    css,
    `.dark,\n.dark[data-theme="${defaultTheme}"],\n.dark [data-theme="${defaultTheme}"]`,
    mergeDeclarations(
      tokenDeclarations(tokens.tokens?.colorMode?.dark),
      aliasDeclarations(tokens.cssContract?.shadcnAliases),
    ),
  );

  for (const [radius, values] of Object.entries(tokens.tokens?.radius ?? {})) {
    css = updateRule(
      css,
      `[data-radius="${radius}"]`,
      mergeDeclarations(tokenDeclarations(values), radiusAliasDeclarations()),
    );
  }

  return css;
}

const tokens = readJson(tokensPath);
const currentCss = readFileSync(cssPath, "utf8");
const generatedCss = generateCss(currentCss, tokens);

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
