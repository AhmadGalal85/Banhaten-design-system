import assert from "node:assert/strict"
import fs from "node:fs/promises"
import os from "node:os"
import path from "node:path"
import semver from "semver"

import {
  createPackageDependencyPlan,
  mergeDependencyRequirements,
} from "../src/cli/package-plan.js"
import { inspectNpmLock } from "../src/cli/package-install-state.js"
import { reconcileDependencyRange } from "../src/cli/package-version.js"
import {
  assertFileUnchanged,
  runFileTransaction,
  writeFile,
} from "../src/cli/file-transaction.js"
import {
  repoRoot,
  runCliFailureFrom,
  runCliFrom,
  snapshotDirectory,
  writeMinimalProject,
} from "./cli-test-helpers.mjs"

const registry = JSON.parse(
  await fs.readFile(path.join(repoRoot, "registry", "index.json"), "utf8")
)
const requiredRange = registry.components["context-menu"].dependencies["@radix-ui/react-context-menu"]
const tempRoot = await fs.mkdtemp(
  path.join(os.tmpdir(), "banhaten-cli-dependencies-")
)

// Range rules are checked against a fixed sample, apart from any real dependency.
const sampleRange = "^2.7.0"

try {
  for (const declared of [
    "2.7.0",
    "2.7",
    "~2.7.0",
    ">=2.7.0 <3.0.0-0",
    "2.7.x",
    "2.7.0 - 2.99.0",
    "^2.7.0 || ~2.10.0",
    "2.7.0+build.2",
  ]) {
    assert.deepEqual(
      reconcileDependencyRange(declared, sampleRange),
      { status: "satisfied", range: declared }
    )
  }

  for (const declared of [
    "*",
    "2",
    "2.x",
    "~2",
    "^2.0.0",
    ">=2",
    ">=2.7.0 <3.0.0",
    "^2.7.0 || ^3",
    "^2.7.0-beta.1",
  ]) {
    assert.deepEqual(
      reconcileDependencyRange(declared, sampleRange),
      { status: "strengthened", range: sampleRange }
    )
  }

  assert.equal(
    reconcileDependencyRange("1.2", "^1.2.3").status,
    "partial-overlap"
  )
  assert.equal(
    reconcileDependencyRange(">=2.10.0", sampleRange).status,
    "partial-overlap"
  )
  assert.equal(
    reconcileDependencyRange("^3.0.0", sampleRange).status,
    "conflict"
  )
  assert.equal(
    reconcileDependencyRange("2.7.0-beta.1", sampleRange).status,
    "conflict"
  )
  assert.equal(
    reconcileDependencyRange(">2 <1", sampleRange).status,
    "conflict"
  )
  assert.equal(
    reconcileDependencyRange(sampleRange, ">2 <1").status,
    "invalid-required"
  )
  assert.equal(
    reconcileDependencyRange("~0.7.1", "^0.7.1").status,
    "satisfied"
  )
  assert.deepEqual(
    reconcileDependencyRange("0.7.x", "^0.7.1"),
    { status: "strengthened", range: "^0.7.1" }
  )
  assert.deepEqual(
    reconcileDependencyRange("^0", "^0.7.1"),
    { status: "strengthened", range: "^0.7.1" }
  )

  for (const declared of [
    "latest",
    "",
    "workspace:*",
    "npm:other-package@^1",
    "file:../local-package",
    "git+https://example.com/package.git",
  ]) {
    assert.equal(
      reconcileDependencyRange(declared, requiredRange).status,
      "unsupported"
    )
  }

  const mergedRequirements = { example: "^1.17.0" }
  mergeDependencyRequirements(
    mergedRequirements,
    { example: "1.17.x" },
    "test registry component"
  )
  assert.equal(mergedRequirements.example, "1.17.x")
  assert.throws(
    () =>
      mergeDependencyRequirements(
        mergedRequirements,
        { example: ">=1.20.0" },
        "test registry component"
      ),
    /cannot be combined safely/
  )
  assert.throws(
    () =>
      createPackageDependencyPlan([], {
        dependencies: { example: "^1.0.0" },
      }),
    /package\.json root must be an object/
  )

  const lockManifest = {
    dependencies: { example: "1.x" },
  }
  for (const lockfileVersion of [2, 3]) {
    const lockState = inspectNpmLock({
      cwd: "/workspace",
      lock: {
        lockfileVersion,
        packages: {
          "": { dependencies: lockManifest.dependencies },
          "node_modules/example": { version: "1.5.0" },
        },
      },
      lockRoot: "/workspace",
      packageJson: lockManifest,
      requirements: [{ name: "example", range: "^1.2.3" }],
    })
    assert.equal(lockState.compatible, true)
    assert.equal(lockState.lockedVersions.get("example"), "1.5.0")
  }
  assert.equal(
    inspectNpmLock({
      cwd: "/workspace",
      lock: {
        lockfileVersion: 4,
        packages: {
          "": { dependencies: lockManifest.dependencies },
          "node_modules/example": { version: "1.5.0" },
        },
      },
      lockRoot: "/workspace",
      packageJson: lockManifest,
      requirements: [{ name: "example", range: "^1.2.3" }],
    }).compatible,
    false
  )
  assert.equal(
    inspectNpmLock({
      cwd: "/workspace/packages/app",
      lock: {
        lockfileVersion: 3,
        packages: {
          "packages/app": { dependencies: lockManifest.dependencies },
          "packages/app/node_modules/example": {
            link: true,
            resolved: "packages/example",
          },
          "node_modules/example": { version: "1.5.0" },
        },
      },
      lockRoot: "/workspace",
      packageJson: lockManifest,
      requirements: [{ name: "example", range: "^1.2.3" }],
    }).compatible,
    false,
    "a nearer link entry must not fall through to a hoisted version"
  )

  const preconditionRoot = path.join(tempRoot, "package-precondition")
  const guardedPackage = path.join(preconditionRoot, "package.json")
  const stagedFile = path.join(preconditionRoot, "staged.txt")
  await fs.mkdir(preconditionRoot, { recursive: true })
  await fs.writeFile(guardedPackage, "{\"safe\":true}\n", "utf8")
  await assert.rejects(
    runFileTransaction(async () => {
      await assertFileUnchanged(guardedPackage, "{\"safe\":true}\n")
      await writeFile(stagedFile, "planned\n", { force: true })
      await fs.writeFile(guardedPackage, "{\"external\":true}\n", "utf8")
    }),
    /package\.json changed while Banhaten was preparing the install plan/
  )
  await assert.rejects(fs.access(stagedFile), { code: "ENOENT" })
  assert.equal(
    await fs.readFile(guardedPackage, "utf8"),
    "{\"external\":true}\n"
  )

  const stagingGuardRoot = path.join(tempRoot, "staging-precondition")
  const stagingGuard = path.join(stagingGuardRoot, "guarded.json")
  const stagedDuringRace = path.join(stagingGuardRoot, "staged.txt")
  await fs.mkdir(stagingGuardRoot, { recursive: true })
  await fs.writeFile(stagingGuard, "{\"safe\":true}\n", "utf8")
  const originalWriteFile = fs.writeFile
  let changedDuringStaging = false
  fs.writeFile = async (...args) => {
    const result = await originalWriteFile(...args)
    if (
      !changedDuringStaging &&
      String(args[0]).includes(".banhaten-") &&
      String(args[0]).endsWith(".tmp")
    ) {
      changedDuringStaging = true
      await originalWriteFile(stagingGuard, "{\"external\":true}\n", "utf8")
    }
    return result
  }
  try {
    await assert.rejects(
      runFileTransaction(async () => {
        await assertFileUnchanged(stagingGuard, "{\"safe\":true}\n")
        await writeFile(stagedDuringRace, "planned\n", { force: true })
      }),
      /guarded\.json changed while Banhaten was preparing the install plan/
    )
  } finally {
    fs.writeFile = originalWriteFile
  }
  await assert.rejects(fs.access(stagedDuringRace), { code: "ENOENT" })

  const absenceGuardRoot = path.join(tempRoot, "absence-precondition")
  const absentLock = path.join(absenceGuardRoot, "package-lock.json")
  const stagedDirectory = path.join(absenceGuardRoot, "new", "nested")
  const stagedWithAbsentLock = path.join(stagedDirectory, "staged.txt")
  await fs.mkdir(absenceGuardRoot, { recursive: true })
  const writeBeforeLockRace = fs.writeFile
  let lockCreatedDuringStaging = false
  fs.writeFile = async (...args) => {
    const result = await writeBeforeLockRace(...args)
    if (
      !lockCreatedDuringStaging &&
      String(args[0]).includes(".banhaten-") &&
      String(args[0]).endsWith(".tmp")
    ) {
      lockCreatedDuringStaging = true
      await writeBeforeLockRace(absentLock, "{}\n", "utf8")
    }
    return result
  }
  try {
    await assert.rejects(
      runFileTransaction(async () => {
        await assertFileUnchanged(absentLock, null)
        await writeFile(stagedWithAbsentLock, "planned\n", { force: true })
      }),
      /package-lock\.json changed while Banhaten was preparing the install plan/
    )
  } finally {
    fs.writeFile = writeBeforeLockRace
  }
  await assert.rejects(fs.access(stagedWithAbsentLock), { code: "ENOENT" })
  await assert.rejects(
    fs.access(path.join(absenceGuardRoot, "new")),
    { code: "ENOENT" }
  )

  const broadRoot = path.join(tempRoot, "broad-with-stale-lock")
  await prepareDependencyProject(broadRoot, { declaredRange: ">=2.0.0" })
  const staleLockBefore = await fs.readFile(
    path.join(broadRoot, "package-lock.json"),
    "utf8"
  )
  const broadResult = await runCliFrom(broadRoot, "add", "context-menu")
  const broadPackage = JSON.parse(
    await fs.readFile(path.join(broadRoot, "package.json"), "utf8")
  )
  assert.equal(broadPackage.dependencies["@radix-ui/react-context-menu"], requiredRange)
  assert.match(broadResult.stdout, /updated package\.json/)
  assert.match(broadResult.stdout, /Next: run npm install/)
  assert.match(broadResult.stdout, /install the dependency changes/)
  assert.equal(
    await fs.readFile(path.join(broadRoot, "package-lock.json"), "utf8"),
    staleLockBefore,
    "the CLI must leave lockfile reconciliation to the package manager"
  )

  const safeRoot = path.join(tempRoot, "safe-range")
  await prepareDependencyProject(safeRoot, {
    installDependencies: true,
    lockedVersion: "2.7.4",
    declaredRange: "2.7.x",
  })
  const safePackageBefore = await fs.readFile(
    path.join(safeRoot, "package.json"),
    "utf8"
  )
  const safeResult = await runCliFrom(safeRoot, "add", "context-menu")
  assert.match(safeResult.stdout, /kept package\.json/)
  assert.doesNotMatch(safeResult.stdout, /Next: run/)
  assert.equal(
    await fs.readFile(path.join(safeRoot, "package.json"), "utf8"),
    safePackageBefore
  )

  const missingInstallRoot = path.join(tempRoot, "missing-install")
  await prepareDependencyProject(missingInstallRoot, {
    lockedVersion: "2.7.4",
    declaredRange: "2.7.x",
  })
  const missingInstallResult = await runCliFrom(
    missingInstallRoot,
    "add",
    "context-menu"
  )
  assert.match(missingInstallResult.stdout, /kept package\.json/)
  assert.match(missingInstallResult.stdout, /Next: run npm install/)

  const staleInstallRoot = path.join(tempRoot, "stale-install")
  await prepareDependencyProject(staleInstallRoot, {
    installDependencies: true,
    installedVersions: { "@radix-ui/react-context-menu": "2.0.0" },
    lockedVersion: "2.7.4",
    declaredRange: "2.7.x",
  })
  const staleInstallResult = await runCliFrom(
    staleInstallRoot,
    "add",
    "context-menu"
  )
  assert.match(staleInstallResult.stdout, /kept package\.json/)
  assert.match(staleInstallResult.stdout, /Next: run npm install/)

  const staleLockRoot = path.join(tempRoot, "stale-lock-compatible-install")
  await prepareDependencyProject(staleLockRoot, {
    installDependencies: true,
    installedVersions: { "@radix-ui/react-context-menu": "2.7.4" },
    lockedVersion: "2.0.0",
    declaredRange: "2.7.x",
  })
  const staleLockResult = await runCliFrom(
    staleLockRoot,
    "add",
    "context-menu"
  )
  assert.match(staleLockResult.stdout, /kept package\.json/)
  assert.match(staleLockResult.stdout, /Next: run npm install/)

  const staleLockSpecRoot = path.join(tempRoot, "stale-lock-spec")
  await prepareDependencyProject(staleLockSpecRoot, {
    installDependencies: true,
    lockedVersion: "2.7.4",
    declaredRange: "2.7.x",
  })
  const staleSpecLockPath = path.join(staleLockSpecRoot, "package-lock.json")
  const staleSpecLock = JSON.parse(await fs.readFile(staleSpecLockPath, "utf8"))
  staleSpecLock.packages[""].dependencies["@radix-ui/react-context-menu"] = "^2.7.0"
  await fs.writeFile(
    staleSpecLockPath,
    `${JSON.stringify(staleSpecLock, null, 2)}\n`
  )
  const staleLockSpecResult = await runCliFrom(
    staleLockSpecRoot,
    "add",
    "context-menu"
  )
  assert.match(staleLockSpecResult.stdout, /Next: run npm install/)

  const noLockRoot = path.join(tempRoot, "compatible-without-lock")
  await prepareDependencyProject(noLockRoot, {
    installDependencies: true,
    lockedVersion: "2.7.4",
    declaredRange: "2.7.x",
  })
  await fs.rm(path.join(noLockRoot, "package-lock.json"))
  const noLockResult = await runCliFrom(noLockRoot, "add", "context-menu")
  assert.doesNotMatch(noLockResult.stdout, /Next: run/)

  const duplicateRoot = path.join(tempRoot, "duplicate-sections")
  await prepareDependencyProject(duplicateRoot, {
    declaredRange: ">=2.0.0",
    extraSections: {
      peerDependencies: {
        "@radix-ui/react-context-menu": "2.7.x",
      },
    },
  })
  await runCliFrom(duplicateRoot, "add", "context-menu")
  const duplicatePackage = JSON.parse(
    await fs.readFile(path.join(duplicateRoot, "package.json"), "utf8")
  )
  assert.equal(
    duplicatePackage.dependencies["@radix-ui/react-context-menu"],
    requiredRange
  )
  assert.equal(duplicatePackage.peerDependencies["@radix-ui/react-context-menu"], "2.7.x")

  const dryRunRoot = path.join(tempRoot, "dry-run-strengthening")
  await prepareDependencyProject(dryRunRoot, { declaredRange: "2.x" })
  const dryRunBefore = await snapshotDirectory(dryRunRoot)
  const dryRunResult = await runCliFrom(
    dryRunRoot,
    "add",
    "context-menu",
    "--dry-run"
  )
  assert.match(dryRunResult.stdout, /would update package\.json/)
  assert.doesNotMatch(dryRunResult.stdout, /Next: run/)
  assert.deepEqual(await snapshotDirectory(dryRunRoot), dryRunBefore)

  const jsonRoot = path.join(tempRoot, "json-install-action")
  await prepareDependencyProject(jsonRoot, { declaredRange: "2.x" })
  const jsonResult = JSON.parse(
    (await runCliFrom(jsonRoot, "add", "context-menu", "--json")).stdout
  )
  assert.deepEqual(jsonResult.install, {
    command: "npm install",
    cwd: await fs.realpath(jsonRoot),
    required: true,
  })

  const safeJsonResult = JSON.parse(
    (await runCliFrom(safeRoot, "add", "context-menu", "--json")).stdout
  )
  assert.deepEqual(safeJsonResult.install, {
    command: null,
    cwd: null,
    required: false,
  })

  const pnpmRoot = path.join(tempRoot, "pnpm-lock-only")
  await prepareDependencyProject(pnpmRoot, {
    installDependencies: true,
    lockedVersion: "2.7.4",
    declaredRange: "2.7.x",
  })
  await fs.rm(path.join(pnpmRoot, "package-lock.json"))
  await fs.writeFile(
    path.join(pnpmRoot, "pnpm-lock.yaml"),
    "lockfileVersion: '9.0'\n",
    "utf8"
  )
  const pnpmResult = await runCliFrom(pnpmRoot, "add", "context-menu")
  assert.match(pnpmResult.stdout, /Next: run pnpm install/)

  for (const [lockfile, packageManager] of [
    ["yarn.lock", "yarn"],
    ["bun.lock", "bun"],
    ["bun.lockb", "bun"],
  ]) {
    const managerRoot = path.join(tempRoot, `${packageManager}-${lockfile}`)
    await prepareDependencyProject(managerRoot, {
      lockedVersion: "2.7.4",
      declaredRange: "2.7.x",
    })
    await fs.rm(path.join(managerRoot, "package-lock.json"))
    await fs.writeFile(path.join(managerRoot, lockfile), "opaque lock\n")
    const managerResult = await runCliFrom(
      managerRoot,
      "add",
      "context-menu"
    )
    assert.match(
      managerResult.stdout,
      new RegExp(`Next: run ${packageManager} install`)
    )
  }

  const workspaceRoot = path.join(tempRoot, "pnpm-workspace")
  const workspaceApp = path.join(workspaceRoot, "packages", "app")
  await fs.mkdir(workspaceRoot, { recursive: true })
  await fs.writeFile(
    path.join(workspaceRoot, "package.json"),
    `${JSON.stringify({
      name: "pnpm-workspace",
      packageManager: "pnpm@10.0.0",
      private: true,
    }, null, 2)}\n`,
    "utf8"
  )
  await fs.writeFile(
    path.join(workspaceRoot, "pnpm-lock.yaml"),
    "lockfileVersion: '9.0'\n",
    "utf8"
  )
  await fs.writeFile(
    path.join(workspaceRoot, "pnpm-workspace.yaml"),
    "packages:\n  - 'packages/*'\n",
    "utf8"
  )
  await prepareDependencyProject(workspaceApp, {
    lockedVersion: "2.7.4",
    declaredRange: "2.7.x",
  })
  await fs.rm(path.join(workspaceApp, "package-lock.json"))
  const workspaceResult = await runCliFrom(
    workspaceApp,
    "add",
    "context-menu"
  )
  assert.match(workspaceResult.stdout, /Next: run pnpm install/)
  assert.match(
    workspaceResult.stdout,
    new RegExp(escapeRegExp(await fs.realpath(workspaceRoot)))
  )

  const excludedWorkspaceRoot = path.join(tempRoot, "excluded-pnpm-workspace")
  const excludedWorkspaceApp = path.join(
    excludedWorkspaceRoot,
    "tools",
    "app"
  )
  await fs.mkdir(excludedWorkspaceRoot, { recursive: true })
  await fs.writeFile(
    path.join(excludedWorkspaceRoot, "package.json"),
    `${JSON.stringify({
      name: "excluded-pnpm-workspace",
      packageManager: "pnpm@10.0.0",
      private: true,
    }, null, 2)}\n`
  )
  await fs.writeFile(
    path.join(excludedWorkspaceRoot, "pnpm-lock.yaml"),
    "lockfileVersion: '9.0'\n"
  )
  await fs.writeFile(
    path.join(excludedWorkspaceRoot, "pnpm-workspace.yaml"),
    "packages:\n  - 'packages/*'\n  - '!tools/**'\n"
  )
  await prepareDependencyProject(excludedWorkspaceApp, {
    lockedVersion: "2.7.4",
    declaredRange: "2.7.x",
  })
  await fs.rm(path.join(excludedWorkspaceApp, "package-lock.json"))
  const excludedWorkspaceResult = JSON.parse(
    (await runCliFrom(
      excludedWorkspaceApp,
      "add",
      "context-menu",
      "--json"
    )).stdout
  )
  assert.deepEqual(excludedWorkspaceResult.install, {
    command: "npm install",
    cwd: await fs.realpath(excludedWorkspaceApp),
    required: true,
  })

  const managerConflictRoot = path.join(tempRoot, "manager-conflict-workspace")
  const managerConflictApp = path.join(
    managerConflictRoot,
    "packages",
    "app"
  )
  await fs.mkdir(managerConflictRoot, { recursive: true })
  await fs.writeFile(
    path.join(managerConflictRoot, "package.json"),
    `${JSON.stringify({
      name: "manager-conflict-workspace",
      packageManager: "pnpm@10.0.0",
      private: true,
    }, null, 2)}\n`
  )
  await fs.writeFile(
    path.join(managerConflictRoot, "pnpm-lock.yaml"),
    "lockfileVersion: '9.0'\n"
  )
  await fs.writeFile(
    path.join(managerConflictRoot, "pnpm-workspace.yaml"),
    "packages:\n  - 'packages/*'\n"
  )
  await prepareDependencyProject(managerConflictApp, {
    lockedVersion: "2.7.4",
    declaredRange: "2.7.x",
  })
  const managerConflictPackagePath = path.join(
    managerConflictApp,
    "package.json"
  )
  const managerConflictPackage = JSON.parse(
    await fs.readFile(managerConflictPackagePath, "utf8")
  )
  managerConflictPackage.packageManager = "npm@10.0.0"
  await fs.writeFile(
    managerConflictPackagePath,
    `${JSON.stringify(managerConflictPackage, null, 2)}\n`
  )
  const managerConflictBefore = await snapshotDirectory(managerConflictRoot)
  const managerConflictResult = await runCliFailureFrom(
    managerConflictApp,
    "add",
    "context-menu"
  )
  assert.match(
    managerConflictResult.stderr,
    /declares packageManager "npm", but its workspace root uses "pnpm"/
  )
  assert.deepEqual(
    await snapshotDirectory(managerConflictRoot),
    managerConflictBefore
  )

  const npmWorkspaceRoot = path.join(tempRoot, "npm-workspace")
  const npmWorkspaceApp = path.join(npmWorkspaceRoot, "packages", "app")
  await fs.mkdir(npmWorkspaceRoot, { recursive: true })
  await fs.writeFile(
    path.join(npmWorkspaceRoot, "package.json"),
    `${JSON.stringify({
      name: "npm-workspace",
      private: true,
      workspaces: ["packages/*"],
    }, null, 2)}\n`
  )
  await prepareDependencyProject(npmWorkspaceApp, {
    lockedVersion: "2.7.4",
    declaredRange: "2.7.x",
  })
  const workspacePackage = JSON.parse(
    await fs.readFile(path.join(npmWorkspaceApp, "package.json"), "utf8")
  )
  workspacePackage.packageManager = "npm@10.0.0"
  await fs.writeFile(
    path.join(npmWorkspaceApp, "package.json"),
    `${JSON.stringify(workspacePackage, null, 2)}\n`
  )
  const workspaceVersions = resolvePackageVersions(workspacePackage, {
    "@radix-ui/react-context-menu": "2.7.4",
  })
  await fs.rm(path.join(npmWorkspaceApp, "package-lock.json"))
  await writeNpmLock(npmWorkspaceRoot, workspacePackage, workspaceVersions, {
    importerKey: "packages/app",
  })
  await writeInstalledPackages(npmWorkspaceRoot, workspaceVersions)
  const npmWorkspaceResult = await runCliFrom(
    npmWorkspaceApp,
    "add",
    "context-menu"
  )
  assert.doesNotMatch(npmWorkspaceResult.stdout, /Next: run/)
  await fs.rm(
    path.join(npmWorkspaceRoot, "node_modules", "@radix-ui/react-context-menu"),
    { recursive: true }
  )
  const npmWorkspaceMissingResult = await runCliFrom(
    npmWorkspaceApp,
    "add",
    "context-menu"
  )
  assert.match(npmWorkspaceMissingResult.stdout, /Next: run npm install/)
  assert.match(
    npmWorkspaceMissingResult.stdout,
    new RegExp(escapeRegExp(await fs.realpath(npmWorkspaceRoot)))
  )

  const boundaryRoot = path.join(tempRoot, "repository-boundary")
  const boundaryProject = path.join(boundaryRoot, "standalone")
  await prepareDependencyProject(boundaryProject, {
    lockedVersion: "2.7.4",
    declaredRange: "2.7.x",
  })
  const boundaryPackage = JSON.parse(
    await fs.readFile(path.join(boundaryProject, "package.json"), "utf8")
  )
  await fs.rm(path.join(boundaryProject, "package-lock.json"))
  await fs.mkdir(path.join(boundaryProject, ".git"))
  await writeInstalledPackages(
    boundaryRoot,
    resolvePackageVersions(boundaryPackage, { "@radix-ui/react-context-menu": "2.7.4" })
  )
  const boundaryResult = await runCliFrom(
    boundaryProject,
    "add",
    "context-menu"
  )
  assert.match(boundaryResult.stdout, /Next: run npm install/)

  const malformedParent = path.join(tempRoot, "malformed-parent")
  const malformedChild = path.join(malformedParent, "child")
  await fs.mkdir(malformedParent, { recursive: true })
  await fs.writeFile(path.join(malformedParent, "package.json"), "{broken\n")
  await prepareDependencyProject(malformedChild, { declaredRange: "2.x" })
  await fs.rm(path.join(malformedChild, "package-lock.json"))
  const malformedParentResult = await runCliFrom(
    malformedChild,
    "add",
    "context-menu"
  )
  assert.match(malformedParentResult.stdout, /updated package\.json/)
  assert.match(malformedParentResult.stdout, /Next: run npm install/)

  const unrelatedCaller = path.join(tempRoot, "unrelated-caller")
  const cwdTarget = path.join(tempRoot, "cwd-target")
  await fs.mkdir(unrelatedCaller, { recursive: true })
  await prepareDependencyProject(cwdTarget, { declaredRange: "2.x" })
  const cwdResult = await runCliFrom(
    unrelatedCaller,
    "add",
    "context-menu",
    "--cwd",
    cwdTarget
  )
  assert.match(cwdResult.stdout, /Next: run npm install/)
  assert.match(cwdResult.stdout, new RegExp(escapeRegExp(cwdTarget)))

  const mixedLockRoot = path.join(tempRoot, "mixed-lockfiles")
  await prepareDependencyProject(mixedLockRoot, {
    lockedVersion: "2.7.4",
    declaredRange: "2.7.x",
  })
  await fs.writeFile(
    path.join(mixedLockRoot, "pnpm-lock.yaml"),
    "lockfileVersion: '9.0'\n"
  )
  const mixedLockBefore = await snapshotDirectory(mixedLockRoot)
  const mixedLockResult = await runCliFailureFrom(
    mixedLockRoot,
    "add",
    "context-menu"
  )
  assert.match(mixedLockResult.stderr, /lockfiles for multiple package managers/)
  assert.deepEqual(await snapshotDirectory(mixedLockRoot), mixedLockBefore)

  const failures = [
    {
      name: "partial-overlap",
      declaredRange: ">=2.10.0",
      error: /only partially overlaps/,
      args: ["add", "context-menu"],
    },
    {
      name: "disjoint-force",
      declaredRange: "^3.0.0",
      error: /dependency version conflict/,
      args: ["add", "context-menu", "--force"],
    },
    {
      name: "opaque-workspace",
      declaredRange: "workspace:*",
      error: /unsupported non-semver spec/,
      args: ["add", "context-menu"],
    },
  ]

  for (const testCase of failures) {
    const projectRoot = path.join(tempRoot, testCase.name)
    await prepareDependencyProject(projectRoot, {
      declaredRange: testCase.declaredRange,
    })
    const before = await snapshotDirectory(projectRoot)
    const result = await runCliFailureFrom(projectRoot, ...testCase.args)

    assert.equal(result.stdout, "")
    assert.match(result.stderr, testCase.error)
    assert.deepEqual(await snapshotDirectory(projectRoot), before)
  }

  const incompatibleDuplicateRoot = path.join(
    tempRoot,
    "incompatible-duplicate"
  )
  await prepareDependencyProject(incompatibleDuplicateRoot, {
    declaredRange: ">=2.0.0",
    extraSections: {
      optionalDependencies: {
        "@radix-ui/react-context-menu": "^3.0.0",
      },
    },
  })
  const duplicateBefore = await snapshotDirectory(incompatibleDuplicateRoot)
  const duplicateFailure = await runCliFailureFrom(
    incompatibleDuplicateRoot,
    "add",
    "context-menu"
  )
  assert.match(duplicateFailure.stderr, /optionalDependencies declares/)
  assert.deepEqual(
    await snapshotDirectory(incompatibleDuplicateRoot),
    duplicateBefore
  )

  console.log("CLI dependency compatibility test passed")
} finally {
  await fs.rm(tempRoot, { recursive: true, force: true })
}

async function prepareDependencyProject(
  root,
  {
    extraSections = {},
    installDependencies = false,
    installedVersions = {},
    lockedVersion = "2.0.0",
    declaredRange,
  }
) {
  const packageJson = {
    name: path.basename(root),
    version: "0.0.0",
    private: true,
    dependencies: {
      ...registry.base.dependencies,
      ...registry.components["context-menu"].dependencies,
      "@radix-ui/react-context-menu": declaredRange,
    },
    devDependencies: {
      tailwindcss: "^4.0.0",
    },
    ...extraSections,
  }
  await writeMinimalProject(root, { packageJson })
  const resolvedVersions = resolvePackageVersions(packageJson, {
    "@radix-ui/react-context-menu": lockedVersion,
  })
  await writeNpmLock(root, packageJson, resolvedVersions)

  if (installDependencies) {
    await writeInstalledPackages(root, {
      ...resolvedVersions,
      ...installedVersions,
    })
  }
}

async function writeNpmLock(
  root,
  packageJson,
  resolvedVersions,
  { importerKey = "" } = {}
) {
  const importer = {
    name: packageJson.name,
    version: packageJson.version,
  }
  for (const section of [
    "dependencies",
    "devDependencies",
    "peerDependencies",
    "optionalDependencies",
  ]) {
    if (packageJson[section]) importer[section] = packageJson[section]
  }

  const packages = {
    [importerKey]: importer,
    ...Object.fromEntries(
      Object.entries(resolvedVersions).map(([name, version]) => [
        `node_modules/${name}`,
        { version },
      ])
    ),
  }
  if (importerKey) {
    packages[""] = {
      name: path.basename(root),
      version: "0.0.0",
    }
  }

  await fs.writeFile(
    path.join(root, "package-lock.json"),
    `${JSON.stringify({
      name: path.basename(root),
      version: "0.0.0",
      lockfileVersion: 3,
      requires: true,
      packages,
    }, null, 2)}\n`,
    "utf8"
  )
}

function resolvePackageVersions(packageJson, overrides) {
  const versions = {}

  for (const section of ["dependencies", "devDependencies"]) {
    for (const [name, range] of Object.entries(packageJson[section] || {})) {
      if (semver.validRange(range) === null) continue
      const minimum = semver.minVersion(range)
      if (minimum) versions[name] = minimum.version
    }
  }

  return { ...versions, ...overrides }
}

async function writeInstalledPackages(root, versions) {
  for (const [name, version] of Object.entries(versions)) {
    const packagePath = path.join(
      root,
      "node_modules",
      ...name.split("/"),
      "package.json"
    )
    await fs.mkdir(path.dirname(packagePath), { recursive: true })
    await fs.writeFile(
      packagePath,
      `${JSON.stringify({ name, version }, null, 2)}\n`,
      "utf8"
    )
  }
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}
