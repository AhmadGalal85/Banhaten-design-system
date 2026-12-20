#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  accessibilityStatusBlock,
  previewInstall,
  accessibilityStatusEnd,
  accessibilityStatusStart,
  componentStatusBlock,
  componentStatusEnd,
  doDontBlock,
  doDontEnd,
  doDontStart,
  recentChangesBlock,
  recentChangesEnd,
  recentChangesStart,
  componentStatusStart,
  keyboardBlock,
  keyboardEnd,
  keyboardStart,
  registryContractBlock,
  registryContractEnd,
  registryContractStart,
  usageGuidanceBlock,
  usageGuidanceEnd,
  usageGuidanceStart,
} from "./component-doc-contract.mjs";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const registryPath = path.join(repoRoot, "registry", "index.json");
const docsRoot = path.join(repoRoot, "docs", "design-system", "components");
const shouldWrite = process.argv.includes("--write");
const requiredSections = [
  "API",
  "Examples",
  "Token Contract",
  "RTL Rules",
  "Accessibility",
];
const docAliases = {
  "onboarding-step": "onboarding-step-list-item",
};

const registry = JSON.parse(fs.readFileSync(registryPath, "utf8"));
const accessibilityStatus = JSON.parse(
  fs.readFileSync(path.join(repoRoot, "registry", "accessibility-status.json"), "utf8")
);
const componentChanges = JSON.parse(
  fs.readFileSync(path.join(repoRoot, "registry", "component-changes.json"), "utf8")
);
const changes = [];

for (const [componentId, component] of Object.entries(registry.components)) {
  const docId = docAliases[componentId] ?? componentId;
  const docPath = path.join(docsRoot, `${docId}.md`);
  let source = fs.readFileSync(docPath, "utf8").trimEnd();
  let next = source;

  const command = installSection(componentId);
  const preview = component.since === "unreleased";
  if (!hasAnyHeading(next, ["Install", "Installation"])) {
    next = appendSection(next, "Install", preview ? previewInstall : command);
  } else {
    // Restore the command automatically when lifecycle:stamp marks a release.
    next = preview ? next.replace(command, previewInstall) : next.replace(previewInstall, command);
  }

  for (const section of requiredSections) {
    if (!hasHeading(next, section)) {
      next = appendSection(next, section, sectionBody(section, componentId, component));
    }
  }

  next = upsertComponentStatus(next, componentStatusBlock(component));
  next = upsertUsageGuidance(next, usageGuidanceBlock(component));
  next = upsertDoDont(next, doDontBlock(component));
  next = upsertKeyboard(next, keyboardBlock(component));
  next = upsertAccessibilityStatus(
    next,
    accessibilityStatusBlock(accessibilityStatus.components[componentId])
  );
  next = upsertRecentChanges(next, recentChangesBlock(componentChanges.components[componentId]));
  next = upsertRegistryContract(next, registryContractBlock(component));
  next = normalizeSupportedExportSummary(next, component);

  next = `${next}\n`;

  if (next !== `${source}\n`) {
    changes.push(path.relative(repoRoot, docPath));
    if (shouldWrite) fs.writeFileSync(docPath, next, "utf8");
  }
}

if (changes.length === 0) {
  console.log("Component markdown docs are normalized.");
  process.exit(0);
}

if (!shouldWrite) {
  console.error("Component markdown docs need normalization:");
  for (const change of changes) console.error(`- ${change}`);
  console.error("Run `npm run docs:normalize`.");
  process.exit(1);
}

console.log(`Normalized ${changes.length} component markdown doc(s).`);

function hasHeading(source, heading) {
  return new RegExp(`^## ${escapeRegExp(heading)}\\s*$`, "m").test(source);
}

function hasAnyHeading(source, headings) {
  return headings.some((heading) => hasHeading(source, heading));
}

function appendSection(source, heading, body) {
  return `${source}\n\n## ${heading}\n\n${body.trim()}`;
}

// Recent changes close the hand-written page, right before the generated
// registry contract.
function upsertRecentChanges(source, block) {
  const start = source.indexOf(recentChangesStart);
  const end = source.indexOf(recentChangesEnd, start);

  if (start !== -1 && end !== -1) {
    return `${source.slice(0, start)}${block}${source.slice(end + recentChangesEnd.length)}`;
  }
  if (start !== -1 || end !== -1) {
    throw new Error("Malformed generated recent changes block");
  }

  const contract = source.indexOf(registryContractStart);
  if (contract === -1) return `${source}\n\n${block}`;
  return `${source.slice(0, contract)}${block}\n\n${source.slice(contract)}`;
}

function upsertRegistryContract(source, block) {
  const start = source.indexOf(registryContractStart);
  const end = source.indexOf(registryContractEnd, start);

  if (start === -1 && end === -1) {
    return `${source}\n\n${block}`;
  }
  if (start === -1 || end === -1) {
    throw new Error("Malformed generated registry contract block");
  }

  return `${source.slice(0, start)}${block}${source.slice(end + registryContractEnd.length)}`;
}

// The status line sits directly under the H1 title.
function upsertComponentStatus(source, block) {
  const start = source.indexOf(componentStatusStart);
  const end = source.indexOf(componentStatusEnd, start);

  if (start !== -1 && end !== -1) {
    return `${source.slice(0, start)}${block}${source.slice(end + componentStatusEnd.length)}`;
  }
  if (start !== -1 || end !== -1) {
    throw new Error("Malformed generated component status block");
  }

  const titleEnd = source.indexOf("\n");
  if (titleEnd === -1) return `${source}\n\n${block}`;
  const rest = source.slice(titleEnd).replace(/^(\r?\n)+/, "");
  return `${source.slice(0, titleEnd)}\n\n${block}\n\n${rest}`;
}

// The Keyboard block sits right before the Accessibility section, and is
// removed when the contract no longer documents keyboard interactions.
function upsertKeyboard(source, block) {
  const start = source.indexOf(keyboardStart);
  const end = source.indexOf(keyboardEnd, start);

  if (start !== -1 && end !== -1) {
    const after = source.slice(end + keyboardEnd.length);
    if (block) return `${source.slice(0, start)}${block}${after}`;
    return `${source.slice(0, start).replace(/\s+$/, "")}\n\n${after.replace(/^\s+/, "")}`;
  }
  if (start !== -1 || end !== -1) {
    throw new Error("Malformed generated keyboard block");
  }
  if (!block) return source;

  const accessibility = source.search(/^## Accessibility\s*$/m);
  if (accessibility === -1) return `${source}\n\n${block}`;
  return `${source.slice(0, accessibility)}${block}\n\n${source.slice(accessibility)}`;
}

// The Accessibility status block sits right before the hand-written
// Accessibility section, after the Keyboard table when there is one.
function upsertAccessibilityStatus(source, block) {
  const start = source.indexOf(accessibilityStatusStart);
  const end = source.indexOf(accessibilityStatusEnd, start);

  if (start !== -1 && end !== -1) {
    return `${source.slice(0, start)}${block}${source.slice(end + accessibilityStatusEnd.length)}`;
  }
  if (start !== -1 || end !== -1) {
    throw new Error("Malformed generated accessibility status block");
  }

  const accessibility = source.search(/^## Accessibility\s*$/m);
  if (accessibility === -1) return `${source}\n\n${block}`;
  return `${source.slice(0, accessibility)}${block}\n\n${source.slice(accessibility)}`;
}

// The When to use block sits right after the page's opening description,
// before the first section, so it is the first thing readers meet.
function upsertUsageGuidance(source, block) {
  const start = source.indexOf(usageGuidanceStart);
  const end = source.indexOf(usageGuidanceEnd, start);

  if (start !== -1 && end !== -1) {
    return `${source.slice(0, start)}${block}${source.slice(end + usageGuidanceEnd.length)}`;
  }
  if (start !== -1 || end !== -1) {
    throw new Error("Malformed generated usage guidance block");
  }

  const firstSection = source.search(/^## /m);
  if (firstSection === -1) return `${source}

${block}`;
  return `${source.slice(0, firstSection)}${block}

${source.slice(firstSection)}`;
}

// Do and don't follows the When to use block, and goes away when the
// contract drops its pairs.
function upsertDoDont(source, block) {
  const start = source.indexOf(doDontStart);
  const end = source.indexOf(doDontEnd, start);

  if (start !== -1 && end !== -1) {
    const after = source.slice(end + doDontEnd.length);
    if (block) return `${source.slice(0, start)}${block}${after}`;
    return `${source.slice(0, start).replace(/\s+$/, "")}\n\n${after.replace(/^\s+/, "")}`;
  }
  if (start !== -1 || end !== -1) {
    throw new Error("Malformed generated do and don't block");
  }
  if (!block) return source;

  const guidanceEnd = source.indexOf(usageGuidanceEnd);
  if (guidanceEnd === -1) return `${source}\n\n${block}`;
  const insertAt = guidanceEnd + usageGuidanceEnd.length;
  return `${source.slice(0, insertAt)}\n\n${block}${source.slice(insertAt)}`;
}

function installSection(componentId) {
  return `\`\`\`bash
npx banhaten add ${componentId}
\`\`\``;
}

function sectionBody(section, componentId, component) {
  if (section === "API") return apiSection(componentId, component);
  if (section === "Examples") return examplesSection(componentId, component);
  if (section === "Token Contract") return tokenSection(component);
  if (section === "RTL Rules") return rtlSection(component);
  if (section === "Accessibility") return accessibilitySection(component);

  return "";
}

function apiSection(componentId, component) {
  const parts = component.parts?.length ? component.parts : [pascalCase(componentId)];
  const contractRows = [
    ...Object.entries(component.props ?? {}).map(
      ([name, prop]) =>
        `| \`${name}\` | \`${escapeTableCell(prop.type)}\` | \`${formatDefaultValue(prop.default)}\` | ${escapeTableCell(prop.description)} |`
    ),
    ...capabilityKeys(component).map(
      (key) =>
        `| \`${key}\` | ${component[key].map((value) => `\`${value}\``).join(", ")} | - | Supported values |`
    ),
  ].join("\n");

  return [
    supportedExportsSummary(component),
    `Documented composition parts: ${parts.map((part) => `\`${part}\``).join(", ")}.`,
    "",
    contractRows
      ? [
          "| Contract | Type / values | Default | Description |",
          "| --- | --- | --- | --- |",
          contractRows,
        ].join("\n")
      : "Use the live registry docs for the generated API table and source-backed examples.",
  ].join("\n");
}

function examplesSection(componentId, component) {
  const example = component.examples?.[0];

  return [
    example
      ? `Primary registry example: \`${example}\`.`
      : "This component is rendered in the live playground docs from registry metadata.",
    "",
    `Open the live component page or run \`npx banhaten docs ${componentId}\` to inspect source files, install command, and examples.`,
  ].join("\n");
}

function tokenSection(component) {
  const files = component.files?.map((file) => `\`${file.source}\``).join(", ");

  return [
    "Component styles must resolve through Banhaten semantic tokens, component aliases, or documented exception-ledger values.",
    "Do not add raw colors, pixel values, opacity utilities, z-index values, durations, or shadow literals directly to component source.",
    files ? `Covered source files: ${files}.` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

function rtlSection(component) {
  if (!component.rtl) {
    return "This component has no special RTL contract beyond inherited document direction and logical spacing.";
  }

  return Object.entries(component.rtl)
    .map(([key, value]) => `- \`${key}\`: ${value}`)
    .join("\n");
}

function accessibilitySection(component) {
  const dependencyNames = Object.keys(component.dependencies || {});
  const radixDependency = dependencyNames.find((name) => name.startsWith("@radix-ui/"));

  if (radixDependency) {
    return `This component relies on \`${radixDependency}\` for its base accessibility behavior. Keep required labels, titles, descriptions, and focusable trigger/content relationships intact when composing it.`;
  }

  return "Keep native semantics, accessible names, keyboard reachability, focus-visible treatment, and status/error announcements intact when composing this component.";
}

function capabilityKeys(component) {
  return Object.keys(component).filter(
    (key) =>
      ![
        "parts",
        "supportedExports",
        "files",
        "examples",
        "registryDependencies",
        "recommendedFor",
        "avoidWhen",
        "doDont",
        "keyboard",
      ].includes(key) &&
      Array.isArray(component[key]) &&
      component[key].length > 0
  );
}

function normalizeSupportedExportSummary(source, component) {
  return source.replace(
    /^(?:Public exports|Supported runtime exports):.*$/gm,
    supportedExportsSummary(component)
  );
}

function supportedExportsSummary(component) {
  const exports = [
    ...new Set(
      (component.supportedExports || []).flatMap((module) => module.values)
    ),
  ];

  return `Supported runtime exports: ${exports
    .map((exportName) => `\`${exportName}\``)
    .join(", ")}.`;
}

function formatDefaultValue(value) {
  return value === null ? "null" : String(value);
}

function escapeTableCell(value) {
  return String(value).replaceAll("|", "\\|");
}

function pascalCase(value) {
  return value
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
