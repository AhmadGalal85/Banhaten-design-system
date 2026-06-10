#!/usr/bin/env node

import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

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

function definedCustomProperties(css) {
  return new Set([...css.matchAll(/(--[A-Za-z0-9_-]+)\s*:/g)].map((match) => match[1]));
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
    const fontPattern = new RegExp(`--bh-font-family:\\s*${fontFamily.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*;`);
    assert(fontPattern.test(css), `Missing --bh-font-family contract value: ${fontFamily}`, failures);
  }

  for (const [alias, target] of Object.entries(contract.shadcnAliases ?? {})) {
    const aliasPattern = new RegExp(`${alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}:\\s*var\\(${target.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\)\\s*;`);
    assert(aliasPattern.test(css), `Missing shadcn alias ${alias}: var(${target})`, failures);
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

function assertNoKnownTypos(css, failures) {
  for (const tokenName of knownTypoTokens) {
    const typoPattern = new RegExp(`${tokenName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![A-Za-z0-9_-])`);
    assert(!typoPattern.test(css), `Found retired typo token: ${tokenName}`, failures);
  }
}

const tokens = readJson(tokensPath);
const css = readFileSync(cssPath, "utf8");
const failures = [];

assertSourceFilesExist(tokens, failures);
assertSelectors(tokens, css, failures);
assertCssContract(tokens, css, failures);
assertTokenVariables(tokens, css, failures);
assertNoKnownTypos(css, failures);

if (failures.length > 0) {
  console.error("Token contract check failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("Token contract check passed.");
