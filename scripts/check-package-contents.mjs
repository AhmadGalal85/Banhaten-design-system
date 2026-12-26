#!/usr/bin/env node

import assert from "node:assert/strict"
import { execFile } from "node:child_process"
import { createHash } from "node:crypto"
import fs from "node:fs/promises"
import path from "node:path"
import process from "node:process"
import { fileURLToPath, pathToFileURL } from "node:url"
import { promisify } from "node:util"

import { createPackedArtifact } from "./package-artifact.mjs"

const execFileAsync = promisify(execFile)
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
// 0.5 adds AI components and ECharts sources; retain a bounded size gate.
// 0.12 ships all ten avatar portraits (about 250 KB packed).
// 0.14 adds five AI components and their docs, and the registry index grows
// with them (1.25 MB packed).
// The Banhaten icon file replaced an icon package: 864 drawings, about 90 KB
// packed (1.43 MB packed).
const maxPackedSize = 1_450_000
const artifact = await createPackedArtifact(repoRoot)

try {
  const { pack, packageRoot } = artifact
  const packedFiles = new Map(pack.files.map((file) => [file.path, file]))
  const packageManifest = await readJson(path.join(packageRoot, "package.json"))
  const cliRelativePath = assertSafePackagePath(
    packageManifest.bin?.banhaten,
    "package bin.banhaten"
  )
  assert.equal(
    cliRelativePath,
    "src/cli/index.js",
    "package bin.banhaten must reference the canonical CLI entry"
  )
  const packedRegistryPath = path.join(packageRoot, "registry", "index.json")
  const packedRegistry = await readJson(packedRegistryPath)
  const canonicalRegistry = await readJson(
    path.join(repoRoot, "registry", "index.json")
  )

  assert.deepEqual(
    packedRegistry,
    canonicalRegistry,
    "packed registry/index.json must match the canonical worktree registry"
  )

  const requiredFiles = await collectRequiredFiles(
    packageRoot,
    packedRegistry,
    cliRelativePath
  )
  const packageRootReal = await fs.realpath(packageRoot)

  for (const [required, owners] of requiredFiles) {
    assert.ok(
      packedFiles.has(required),
      `packed artifact is missing ${required} (${[...owners].join(", ")})`
    )
    await assertExtractedRegularFile(packageRootReal, packageRoot, required)
  }

  for (const relativePath of collectRegistryClosure(packedRegistry).keys()) {
    const [packedSource, canonicalSource] = await Promise.all([
      fs.readFile(path.join(packageRoot, relativePath)),
      fs.readFile(path.join(repoRoot, relativePath)),
    ])
    assert.deepEqual(
      packedSource,
      canonicalSource,
      `packed ${relativePath} differs from the canonical registry source`
    )
  }

  assert.equal(
    [...packedFiles.keys()].some((file) => file.startsWith("playground/")),
    false,
    "packed artifact must not include the playground"
  )
  for (const authoredSourcePrefix of ["registry/catalog/", "tokens/source/"]) {
    assert.equal(
      [...packedFiles.keys()].some((file) =>
        file.startsWith(authoredSourcePrefix)
      ),
      false,
      `packed artifact must publish compiled outputs, not ${authoredSourcePrefix}`
    )
  }
  assert.equal(
    [...packedFiles.keys()].some(
      (file) => file.startsWith("tokens/") && file.endsWith(".zip")
    ),
    false,
    "packed artifact must not include design-source ZIP archives"
  )
  assert.ok(
    pack.size < maxPackedSize,
    `packed artifact exceeds ${maxPackedSize / 1000} KB: ${pack.size}`
  )
  // Windows does not preserve POSIX executable bits. Linux CI verifies the
  // mode; all platforms verify the entry point through the packed CLI smoke.
  if (process.platform !== "win32") {
    assert.ok(
      (packedFiles.get(cliRelativePath)?.mode ?? 0) & 0o100,
      "CLI entry must be executable"
    )
  }

  await linkDeclaredRuntimeDependencies(
    packageRoot,
    packageManifest.dependencies || {}
  )
  await smokeTestPackedCli(
    artifact.tempRoot,
    packageRoot,
    cliRelativePath,
    packageManifest,
    packedRegistry
  )

  const closure = collectRegistryClosure(packedRegistry)
  const exampleCount = [...closure.keys()].filter((file) =>
    file.startsWith("registry/examples/")
  ).length
  console.log(
    [
      `Packed artifact passed: ${pack.entryCount} files, ${pack.size} packed bytes, ${pack.unpackedSize} unpacked bytes.`,
      `Registry closure passed: ${closure.size - exampleCount} owned files and ${exampleCount} examples.`,
      `Packed CLI smoke passed for ${Object.keys(packedRegistry.components).length} component installs.`,
    ].join("\n")
  )
} finally {
  await artifact.cleanup()
}

async function collectRequiredFiles(packageRoot, registry, cliRelativePath) {
  const required = new Map()

  for (const file of [
    "package.json",
    "README.md",
    "CHANGELOG.md",
    "CONTRIBUTING.md",
    "SECURITY.md",
    "LICENSE",
    "banhaten.config.example.json",
    cliRelativePath,
    "registry/index.json",
    "registry/component-contract.json",
    "registry/styles/globals.css",
    "registry.json",
    "tokens/banhaten.tokens.json",
    "schema/config.schema.json",
    "schema/registry.schema.json",
    "schema/tokens.schema.json",
  ]) {
    addRequired(required, file, "package runtime")
  }

  for (const [file, owners] of collectRegistryClosure(registry)) {
    for (const owner of owners) addRequired(required, file, owner)
  }

  const registryQueryUrl = pathToFileURL(
    path.join(packageRoot, "src", "cli", "registry-query.js")
  ).href
  const { getComponentDocPath } = await import(registryQueryUrl)
  for (const componentId of Object.keys(registry.components)) {
    addRequired(
      required,
      assertSafePackagePath(getComponentDocPath(componentId), `${componentId} docs`),
      `${componentId} docs`
    )
  }

  return required
}

function collectRegistryClosure(registry) {
  const closure = new Map()

  for (const file of registry.base?.files || []) {
    addRegistryReference(closure, file.source, "registry base")
  }

  for (const [componentId, component] of Object.entries(
    registry.components || {}
  )) {
    const ownedSources = new Set()

    for (const file of component.files || []) {
      ownedSources.add(file.source)
      addRegistryReference(closure, file.source, componentId)
    }
    for (const example of component.examples || []) {
      addRegistryReference(closure, example, `${componentId} example`)
    }
    for (const module of component.supportedExports || []) {
      assert.ok(
        ownedSources.has(module.source),
        `${componentId} supported export module is not owned: ${module.source}`
      )
      addRegistryReference(closure, module.source, `${componentId} exports`)
    }
  }

  return closure
}

function addRegistryReference(required, reference, owner) {
  const safeReference = assertSafePackagePath(reference, owner)
  addRequired(required, `registry/${safeReference}`, owner)
}

function addRequired(required, relativePath, owner) {
  const safePath = assertSafePackagePath(relativePath, owner)
  const owners = required.get(safePath) || new Set()
  owners.add(owner)
  required.set(safePath, owners)
}

function assertSafePackagePath(value, owner) {
  assert.equal(typeof value, "string", `${owner} path must be a string`)
  assert.ok(value.length > 0, `${owner} path must not be empty`)
  assert.equal(
    value.includes("\\"),
    false,
    `${owner} path must use POSIX separators: ${value}`
  )
  assert.equal(
    path.posix.isAbsolute(value),
    false,
    `${owner} path must be relative: ${value}`
  )
  assert.equal(
    path.posix.normalize(value),
    value,
    `${owner} path must be canonical: ${value}`
  )
  assert.equal(
    value.split("/").some((segment) => !segment || segment === ".."),
    false,
    `${owner} path must stay inside the package: ${value}`
  )
  return value
}

async function assertExtractedRegularFile(rootReal, packageRoot, relativePath) {
  const target = path.join(packageRoot, relativePath)
  const [stats, targetReal] = await Promise.all([
    fs.lstat(target),
    fs.realpath(target),
  ])
  const relativeReal = path.relative(rootReal, targetReal)

  assert.ok(stats.isFile(), `${relativePath} must unpack as a regular file`)
  assert.equal(
    relativeReal.startsWith("..") || path.isAbsolute(relativeReal),
    false,
    `${relativePath} escapes the unpacked package root`
  )
}

async function linkDeclaredRuntimeDependencies(packageRoot, dependencies) {
  const packageNodeModules = path.join(packageRoot, "node_modules")
  await fs.mkdir(packageNodeModules, { recursive: true })

  for (const dependency of Object.keys(dependencies)) {
    const source = path.join(repoRoot, "node_modules", dependency)
    const target = path.join(packageNodeModules, dependency)
    await fs.access(path.join(source, "package.json"))
    await fs.mkdir(path.dirname(target), { recursive: true })
    await fs.symlink(
      source,
      target,
      process.platform === "win32" ? "junction" : "dir"
    )
  }
}

async function smokeTestPackedCli(
  tempRoot,
  packageRoot,
  cliRelativePath,
  packageManifest,
  registry
) {
  const cliPath = path.join(packageRoot, cliRelativePath)
  const smokeCwd = path.join(tempRoot, "smoke-cwd")
  const projectRoot = path.join(tempRoot, "consumer-project")
  await Promise.all([
    fs.mkdir(smokeCwd, { recursive: true }),
    writeConsumerFixture(projectRoot),
  ])

  const directVersion = await execFileAsync(
    process.execPath,
    [cliPath, "--version"],
    cliOptions(smokeCwd)
  )
  assert.equal(directVersion.stdout.trim(), packageManifest.version)

  const version = await runPackedCli(cliPath, ["--version"], smokeCwd)
  assert.equal(version.stdout.trim(), packageManifest.version)

  const componentIds = Object.keys(registry.components)
  const list = JSON.parse(
    (await runPackedCli(cliPath, ["list", "--json"], smokeCwd)).stdout
  )
  assert.deepEqual(
    list.components.map((component) => component.name).sort(),
    [...componentIds].sort(),
    "packed CLI list must expose every packed registry component"
  )

  const search = JSON.parse(
    (
      await runPackedCli(
        cliPath,
        ["search", "MenubarGroup", "--json"],
        smokeCwd
      )
    ).stdout
  )
  assert.ok(
    search.matches.some((component) => component.name === "menubar"),
    "packed CLI search must index supported runtime exports"
  )

  const docs = JSON.parse(
    (
      await runPackedCli(
        cliPath,
        ["docs", "onboarding-step", "--json"],
        smokeCwd
      )
    ).stdout
  )
  assert.equal(docs.name, "onboarding-step")
  assert.equal(
    docs.docsPath,
    "docs/design-system/components/onboarding-step-list-item.md"
  )

  const bannerView = JSON.parse(
    (
      await runPackedCli(
        cliPath,
        [
          "view",
          "banner",
          "--file",
          "components/expanded/Banner.tsx",
          "--json",
        ],
        smokeCwd
      )
    ).stdout
  )
  assert.match(bannerView.content, /function Banner/)

  const avatarView = JSON.parse(
    (
      await runPackedCli(
        cliPath,
        [
          "view",
          "avatar",
          "--file",
          "assets/avatars/avatar-01.jpg",
          "--json",
        ],
        smokeCwd
      )
    ).stdout
  )
  const avatarSource = await fs.readFile(
    path.join(packageRoot, "registry", "assets", "avatars", "avatar-01.jpg")
  )
  assert.deepEqual(Buffer.from(avatarView.content, "base64"), avatarSource)

  const init = JSON.parse(
    (
      await runPackedCli(
        cliPath,
        ["init", "--cwd", projectRoot, "--json"],
        smokeCwd
      )
    ).stdout
  )
  assert.equal(init.dryRun, false)

  const add = JSON.parse(
    (
      await runPackedCli(
        cliPath,
        ["add", ...componentIds, "--cwd", projectRoot, "--json"],
        smokeCwd
      )
    ).stdout
  )
  assert.equal(add.dryRun, false)
  assert.equal(add.install.required, true)

  await assertCleanInstalledReceipt(
    cliPath,
    smokeCwd,
    projectRoot,
    packageRoot,
    packageManifest,
    registry,
    componentIds
  )
}

async function writeConsumerFixture(projectRoot) {
  await fs.mkdir(path.join(projectRoot, "src", "app"), { recursive: true })
  await Promise.all([
    fs.writeFile(
      path.join(projectRoot, "package.json"),
      `${JSON.stringify(
        { name: "packed-banhaten-smoke", private: true, version: "0.0.0" },
        null,
        2
      )}\n`,
      "utf8"
    ),
    fs.writeFile(
      path.join(projectRoot, "src", "app", "globals.css"),
      '@import "tailwindcss";\n',
      "utf8"
    ),
    fs.writeFile(
      path.join(projectRoot, "tsconfig.app.json"),
      `${JSON.stringify(
        {
          compilerOptions: {
            moduleResolution: "bundler",
            strict: true,
            target: "es2022",
          },
          include: ["src"],
        },
        null,
        2
      )}\n`,
      "utf8"
    ),
  ])
}

async function assertCleanInstalledReceipt(
  cliPath,
  smokeCwd,
  projectRoot,
  packageRoot,
  packageManifest,
  registry,
  componentIds
) {
  const receipt = await readJson(
    path.join(projectRoot, ".banhaten", "installed.json")
  )
  assert.equal(receipt.registryVersion, packageManifest.version)
  assert.deepEqual(
    Object.keys(receipt.components).sort(),
    [...componentIds].sort(),
    "packed CLI must install every registry component"
  )

  const expectedTargets = new Map()
  for (const file of registry.base.files || []) {
    await addExpectedTarget(file, "base")
  }
  for (const componentId of componentIds) {
    for (const file of registry.components[componentId].files || []) {
      await addExpectedTarget(file, componentId)
    }
  }

  assert.equal(
    Object.keys(receipt.managedFiles).length,
    expectedTargets.size,
    "receipt must own every derived registry target exactly once"
  )
  for (const [target, expected] of expectedTargets) {
    const record = receipt.managedFiles[target]
    assert.ok(record, `receipt is missing ${target}`)
    assert.equal(
      record.owner,
      expected.owner,
      `${target} has the wrong receipt owner`
    )
    assert.equal(
      record.sha256,
      expected.sha256,
      `${target} receipt hash does not match the installed bytes`
    )
  }

  for (const componentId of componentIds) {
    const expectedComponentTargets = (registry.components[componentId].files || [])
      .map((file) => resolveDefaultTarget(file.target))
      .sort()
    const componentFiles = receipt.components[componentId].files
    assert.ok(
      Array.isArray(componentFiles),
      `${componentId} receipt files must be an array`
    )
    const componentFilesByTarget = new Map(
      componentFiles.map((record) => [
        assertSafePackagePath(record.target, `${componentId} receipt`),
        record,
      ])
    )
    assert.equal(
      componentFilesByTarget.size,
      componentFiles.length,
      `${componentId} receipt must not repeat file targets`
    )
    assert.deepEqual(
      [...componentFilesByTarget.keys()].sort(),
      expectedComponentTargets,
      `${componentId} receipt files must match its derived registry targets`
    )
    for (const target of expectedComponentTargets) {
      const record = componentFilesByTarget.get(target)
      assert.equal(
        record.sha256,
        expectedTargets.get(target).sha256,
        `${componentId} receipt hash does not match ${target}`
      )
    }
  }

  for (const schema of ["config", "registry", "tokens"]) {
    await fs.access(
      path.join(projectRoot, ".banhaten", "schema", `${schema}.schema.json`)
    )
  }
  assert.equal(
    receipt.tokenCss?.target,
    "src/app/globals.css",
    "receipt token CSS target must match the canonical install plan"
  )
  const packedTokenCss = await fs.readFile(
    path.join(packageRoot, "registry", "styles", "globals.css"),
    "utf8"
  )
  assert.equal(
    receipt.tokenCss.sha256,
    hashNormalizedText(packedTokenCss),
    "receipt token CSS hash must match the packed registry source"
  )
  await fs.access(path.join(projectRoot, receipt.tokenCss.target))

  await assertCleanDiff([
    "diff",
    ...componentIds,
    "--cwd",
    projectRoot,
    "--json",
  ])
  const inferredDiff = await assertCleanDiff([
    "diff",
    "--cwd",
    projectRoot,
    "--json",
  ])
  assert.equal(
    inferredDiff.title,
    "Checked installed components for updates",
    "packed CLI must infer installed components from the receipt"
  )

  async function addExpectedTarget(file, owner) {
    const target = resolveDefaultTarget(file.target)
    assert.equal(
      expectedTargets.has(target),
      false,
      `registry target collision at ${target}`
    )
    const installed = await fs.readFile(path.join(projectRoot, target))
    expectedTargets.set(target, {
      owner,
      sha256: createHash("sha256").update(installed).digest("hex"),
    })
  }

  async function assertCleanDiff(args) {
    const diff = JSON.parse(
      (await runPackedCli(cliPath, args, smokeCwd)).stdout
    )
    assert.equal(diff.dryRun, true)
    const dirtyWrites = diff.writes.filter(
      (write) =>
        !write.startsWith("would keep ") && !write.startsWith("kept ")
    )
    assert.deepEqual(
      dirtyWrites,
      [],
      `packed install must be clean immediately after installation: ${dirtyWrites.join(", ")}`
    )
    return diff
  }
}

function resolveDefaultTarget(target) {
  const resolved = target
    .replaceAll("{{ui}}", "src/components/ui")
    .replaceAll("{{utils}}", "src/lib/utils")
    .replaceAll("{{hooks}}", "src/hooks")
  assert.equal(
    resolved.includes("{{"),
    false,
    `unsupported registry target template: ${target}`
  )
  return resolved
}

function runPackedCli(cliPath, args, cwd) {
  return process.platform === "win32"
    ? execFileAsync(process.execPath, [cliPath, ...args], cliOptions(cwd))
    : execFileAsync(cliPath, args, cliOptions(cwd))
}

function cliOptions(cwd) {
  return {
    cwd,
    encoding: "utf8",
    maxBuffer: 1024 * 1024 * 32,
  }
}

function hashNormalizedText(content) {
  return createHash("sha256")
    .update(String(content).replace(/\r\n/g, "\n").trim())
    .digest("hex")
}

async function readJson(filePath) {
  return JSON.parse(await fs.readFile(filePath, "utf8"))
}
