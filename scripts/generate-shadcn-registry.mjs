#!/usr/bin/env node

import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourcePath = path.join(repoRoot, "registry", "index.json");
const packagePath = path.join(repoRoot, "package.json");
const outputPath = path.join(repoRoot, "registry.json");
const shouldWrite = process.argv.includes("--write");

const source = JSON.parse(readFileSync(sourcePath, "utf8"));
const packageJson = JSON.parse(readFileSync(packagePath, "utf8"));
const shadcnRegistry = buildShadcnRegistry(source, packageJson);
const next = `${JSON.stringify(shadcnRegistry, null, 2)}\n`;

if (shouldWrite) {
  writeFileSync(outputPath, next, "utf8");
  console.log("Wrote shadcn-compatible registry.json.");
} else {
  const current = readFileSync(outputPath, "utf8");

  if (current !== next) {
    console.error("registry.json is out of date. Run `npm run registry:export`.");
    process.exit(1);
  }

  console.log("shadcn-compatible registry.json is current.");
}

function buildShadcnRegistry(registry, packageJson) {
  const items = [buildBaseItem(registry.base, packageJson)];

  for (const [name, component] of Object.entries(registry.components)) {
    items.push(buildComponentItem(name, component, packageJson));
  }

  return {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: registry.name,
    homepage: packageJson.homepage,
    items,
  };
}

function buildBaseItem(base, packageJson) {
  return {
    name: "base",
    type: "registry:block",
    title: "Banhaten Base",
    description:
      "Banhaten base utilities, direction hook, and generated token stylesheet required by registry components.",
    author: packageJson.author || undefined,
    dependencies: dependencyList(base.dependencies),
    files: [
      ...fileList(base.files),
      {
        path: "registry/styles/globals.css",
        type: "registry:style",
        target: "app/globals.css",
      },
    ],
  };
}

function buildComponentItem(name, component, packageJson) {
  const registryDependencies = ["base", ...(component.registryDependencies || [])];

  return {
    name,
    type: component.status === "expanded" ? "registry:block" : "registry:component",
    title: titleCase(name),
    description: component.description,
    author: packageJson.author || undefined,
    registryDependencies,
    dependencies: dependencyList(component.dependencies),
    files: fileList(component.files),
  };
}

function dependencyList(dependencies = {}) {
  return Object.entries(dependencies).map(([name, version]) => `${name}@${version}`);
}

function fileList(files = []) {
  return files.map((file) => ({
    path: `registry/${file.source}`,
    type: inferFileType(file.source),
    target: convertTarget(file.target),
  }));
}

function inferFileType(filePath) {
  if (filePath.startsWith("hooks/")) return "registry:hook";
  if (filePath.startsWith("utils/")) return "registry:lib";
  if (filePath.endsWith(".css")) return "registry:style";
  if (/\.(ts|tsx)$/.test(filePath)) return "registry:component";

  return "registry:file";
}

function convertTarget(target) {
  return target
    .replaceAll("{{ui}}", "@ui")
    .replaceAll("{{utils}}", "@lib/utils")
    .replaceAll("{{hooks}}", "@hooks");
}

function titleCase(value) {
  return value
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}
