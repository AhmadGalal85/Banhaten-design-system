import assert from "node:assert/strict"
import { execFile } from "node:child_process"
import { createHash } from "node:crypto"
import fs from "node:fs/promises"
import os from "node:os"
import path from "node:path"
import { pathToFileURL } from "node:url"
import { promisify } from "node:util"
import { runFileTransaction, writeFile } from "../src/cli/file-transaction.js"
import {
  cliPath,
  runCliFrom,
  snapshotDirectory,
  writeMinimalProject,
} from "./cli-test-helpers.mjs"

const execFileAsync = promisify(execFile)
const tempRoot = await fs.realpath(
  await fs.mkdtemp(path.join(os.tmpdir(), "banhaten-transaction-"))
)
const changedWhilePlanning = /changed while Banhaten was preparing the install plan/

try {
  for (const scenario of [
    { name: "updated", initial: "installed\n", next: "updated\n", edit: "local edit\n" },
    { name: "created", initial: null, next: "new file\n", edit: "local file\n" },
    { name: "kept", initial: "same\n", next: "same\n", edit: "local edit\n" },
    { name: "deleted", initial: "installed\n", next: "updated\n", edit: null },
    { name: "binary", initial: Buffer.from([0, 255]), next: Buffer.from([1, 254]), edit: Buffer.from([2, 253]) },
  ]) {
    for (const phase of ["planning", "staging"]) {
      const root = path.join(tempRoot, `${scenario.name}-${phase}`)
      const targetPath = path.join(root, "managed-file")
      await fs.mkdir(root)
      if (scenario.initial !== null) await fs.writeFile(targetPath, scenario.initial)
      const expected = await snapshotDirectory(root)
      if (scenario.edit === null) delete expected["managed-file"]
      else expected["managed-file"] = Buffer.from(scenario.edit).toString("base64")

      const originalWriteFile = fs.writeFile
      let edited = false
      async function editTarget() {
        edited = true
        if (scenario.edit === null) await fs.rm(targetPath)
        else await originalWriteFile(targetPath, scenario.edit)
      }
      if (phase === "staging") {
        fs.writeFile = async (...args) => {
          const result = await originalWriteFile(...args)
          if (!edited && isStagedFile(args[0])) await editTarget()
          return result
        }
      }
      try {
        await assert.rejects(
          runFileTransaction(async () => {
            // No expectedCurrent: every write must guard its own preimage,
            // including a kept file and an explicitly forced replacement.
            await writeFile(targetPath, scenario.next, { force: true })
            await writeFile(path.join(root, "new", "nested", "sibling"), "planned\n", {})
            if (phase === "planning") await editTarget()
          }),
          changedWhilePlanning,
          `${scenario.name} file changed during ${phase} must abort the transaction`
        )
      } finally {
        fs.writeFile = originalWriteFile
      }
      assert.ok(edited, "the race injection must run")
      assert.deepEqual(await snapshotDirectory(root), expected,
        "abort must preserve the external change without writes or staging debris")
    }
  }

  const explicitPath = path.join(tempRoot, "explicit-preimage")
  await fs.writeFile(explicitPath, "edited before staging\n")
  await assert.rejects(
    runFileTransaction(() => writeFile(explicitPath, "planned\n", {
      expectedCurrent: "original planning input\n",
    })),
    changedWhilePlanning,
    "automatic guards must still honor a caller's earlier planning preimage"
  )
  assert.equal(await fs.readFile(explicitPath, "utf8"), "edited before staging\n")

  const fixtureRoot = path.join(tempRoot, "installed-project")
  await writeMinimalProject(fixtureRoot)
  await runCliFrom(fixtureRoot, "add", "button")
  const componentTarget = "src/components/ui/button.tsx"
  const cssTarget = "src/app/globals.css"
  const receiptTarget = ".banhaten/installed.json"
  const componentPath = path.join(fixtureRoot, componentTarget)
  const previousComponent = `${await fs.readFile(componentPath, "utf8")}\n// Previous installed revision.\n`
  await fs.writeFile(componentPath, previousComponent)
  const receiptPath = path.join(fixtureRoot, receiptTarget)
  const receipt = JSON.parse(await fs.readFile(receiptPath, "utf8"))
  const previousHash = createHash("sha256").update(previousComponent).digest("hex")
  receipt.registryVersion = "0.0.0"
  receipt.managedFiles[componentTarget].sha256 = previousHash
  receipt.components.button.files.find((file) => file.target === componentTarget).sha256 = previousHash
  await fs.writeFile(receiptPath, `${JSON.stringify(receipt, null, 2)}\n`)

  // Inject a real filesystem edit into the CLI process after an ownership or
  // merge input has been read, or while temporary files are being staged.
  const hookPath = path.join(tempRoot, "edit-during-install.mjs")
  await fs.writeFile(hookPath, `
import fs from "node:fs/promises"
const race = JSON.parse(await fs.readFile(process.env.BANHATEN_TEST_RACE_PATH, "utf8"))
const originalReadFile = fs.readFile
const originalWriteFile = fs.writeFile
const isStagedFile = ${isStagedFile.toString()}
let reads = 0
let edited = false
process.on("beforeExit", () => {
  if (!edited) {
    console.error("Test race was not injected")
    process.exitCode = 2
  }
})
async function edit() {
  edited = true
  await originalWriteFile(race.targetPath, race.edit)
}
fs.readFile = async (...args) => {
  try {
    return await originalReadFile(...args)
  } finally {
    if (race.phase === "read" && String(args[0]) === race.targetPath) {
      reads += 1
      if (!edited && reads === race.readNumber) await edit()
    }
  }
}
fs.writeFile = async (...args) => {
  const result = await originalWriteFile(...args)
  if (race.phase === "staging" && !edited && isStagedFile(args[0])) await edit()
  return result
}
`)

  for (const scenario of [
    { name: "component-ownership", target: componentTarget, phase: "read" },
    { name: "component-force", target: componentTarget, phase: "read", force: true },
    { name: "css-merge", target: cssTarget, phase: "read" },
    { name: "receipt-ownership", target: receiptTarget, phase: "read" },
    { name: "receipt-merge", target: receiptTarget, phase: "read", readNumber: 2 },
    { name: "component-staging", target: componentTarget, phase: "staging" },
    { name: "css-staging", target: cssTarget, phase: "staging", force: true },
    { name: "receipt-staging", target: receiptTarget, phase: "staging" },
  ]) {
    const root = path.join(tempRoot, scenario.name)
    await fs.cp(fixtureRoot, root, { recursive: true })
    const targetPath = path.join(root, scenario.target)
    const current = await fs.readFile(targetPath, "utf8")
    const edit = scenario.target === receiptTarget
      ? `${JSON.stringify({ ...JSON.parse(current), localNote: "Concurrent receipt edit" }, null, 2)}\n`
      : `${current}\n/* Concurrent local edit */\n`
    const expected = await snapshotDirectory(root)
    expected[scenario.target] = Buffer.from(edit).toString("base64")
    // The generated stylesheet can exceed Linux's per-environment-value limit.
    const racePath = path.join(tempRoot, "race.json")
    await fs.writeFile(racePath, JSON.stringify({
      targetPath, edit, phase: scenario.phase, readNumber: scenario.readNumber ?? 1,
    }))
    await assert.rejects(
      execFileAsync(process.execPath, [
        "--import", pathToFileURL(hookPath).href,
        cliPath, "update", "button", ...(scenario.force ? ["--force"] : []),
      ], {
        cwd: root,
        env: {
          ...process.env,
          BANHATEN_TEST_RACE_PATH: racePath,
        },
        maxBuffer: 1024 * 1024 * 8,
        windowsHide: true,
      }),
      (error) => {
        assert.equal(error.code, 1)
        assert.ok(error.stderr.includes(`${targetPath} changed while Banhaten was preparing the install plan`),
          `${scenario.name} must report the intervening edit: ${error.stderr}`)
        assert.equal(error.stdout, "", "aborted installs must not report successful writes")
        return true
      },
      `${scenario.name} must reject an edit during installation`
    )
    assert.deepEqual(await snapshotDirectory(root), expected,
      `${scenario.name} must preserve the external edit and all other project files`)
  }

  console.log("CLI file transaction tests passed (10 transaction races, 8 managed-install races).")
} finally {
  await fs.rm(tempRoot, { recursive: true, force: true })
}

function isStagedFile(filePath) {
  return String(filePath).includes(".banhaten-") && String(filePath).endsWith(".tmp")
}
