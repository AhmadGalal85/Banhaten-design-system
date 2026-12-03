import assert from "node:assert/strict"
import fs from "node:fs/promises"
import os from "node:os"
import path from "node:path"

import {
  runCliFailureFrom,
  runCliFrom,
  snapshotDirectory,
  writeMinimalProject,
} from "./cli-test-helpers.mjs"

const tempRoot = await fs.mkdtemp(
  path.join(os.tmpdir(), "banhaten-cli-arguments-")
)

try {
  const invalidInvocations = [
    {
      name: "unknown-init-option",
      args: ["init", "--cwdd", tempRoot],
      error: /unknown option "--cwdd"/,
    },
    {
      name: "empty-command",
      args: [""],
      error: /unknown command ""/,
    },
    {
      name: "unknown-add-option",
      args: ["add", "button", "--cwdd", tempRoot],
      error: /unknown option "--cwdd"/,
    },
    {
      name: "missing-update-cwd",
      args: ["update", "button", "--cwd"],
      error: /option "--cwd" requires a value/,
    },
    {
      name: "empty-init-cwd",
      args: ["init", "--cwd="],
      error: /option "--cwd" requires a non-empty value/,
    },
    {
      name: "boolean-option-value",
      args: ["add", "button", "--force=false"],
      error: /option "--force" does not take a value/,
    },
    {
      name: "unexpected-init-argument",
      args: ["init", "unexpected"],
      error: /unexpected argument "unexpected" for command "init"/,
    },
    {
      name: "unexpected-list-argument",
      args: ["list", "unexpected"],
      error: /unexpected argument "unexpected" for command "list"/,
    },
    {
      name: "unexpected-version-argument",
      args: ["version", "unexpected"],
      error: /unexpected argument "unexpected" for command "version"/,
    },
    {
      name: "end-of-options-bypass",
      args: ["init", "--", "--cwdd"],
      error: /unexpected argument "--cwdd" for command "init"/,
    },
    {
      name: "duplicate-option",
      args: ["init", "--force", "--force"],
      error: /option "--force" was provided more than once/,
    },
    {
      name: "unknown-short-option",
      args: ["init", "-f"],
      error: /unknown option "-f"/,
    },
    {
      name: "missing-view-file",
      args: ["view", "button", "--file"],
      error: /option "--file" requires a value/,
    },
    {
      name: "unsupported-list-option",
      args: ["list", "--cwd", tempRoot],
      error: /option "--cwd" is not valid for command "list"/,
    },
  ]

  for (const testCase of invalidInvocations) {
    const projectRoot = path.join(tempRoot, testCase.name)
    await writeMinimalProject(projectRoot)
    const before = await snapshotDirectory(projectRoot)
    const result = await runCliFailureFrom(projectRoot, ...testCase.args)

    assert.equal(result.stdout, "")
    assert.match(result.stderr, testCase.error)
    assert.deepEqual(await snapshotDirectory(projectRoot), before)
  }

  // docs takes several names and prints each page, so an agent needs one call, not a loop.
  const multiDocs = (await runCliFrom(tempRoot, "docs", "button", "alert")).stdout
  assert.match(multiDocs, /^button \[/m)
  assert.match(multiDocs, /^alert \[/m)
  const multiJson = JSON.parse((await runCliFrom(tempRoot, "docs", "button", "alert", "--json")).stdout)
  assert.deepEqual(multiJson.map((entry) => entry.name), ["button", "alert"])

  // One unknown name (here a file name) still prints the known pages, then fails with a hint.
  const partial = await runCliFailureFrom(tempRoot, "docs", "button", "table-elements", "alert")
  assert.match(partial.stdout, /^button \[/m)
  assert.match(partial.stdout, /^alert \[/m)
  assert.match(partial.stderr, /unknown component "table-elements" \(did you mean "table"\?\)/)

  const decoyRoot = path.join(tempRoot, "cwd-typo-decoy")
  const intendedRoot = path.join(tempRoot, "cwd-typo-intended")
  await writeMinimalProject(decoyRoot)
  await writeMinimalProject(intendedRoot)
  const decoyBefore = await snapshotDirectory(decoyRoot)
  const intendedBefore = await snapshotDirectory(intendedRoot)
  const typoResult = await runCliFailureFrom(
    decoyRoot,
    "init",
    "--cwdd",
    intendedRoot
  )

  assert.equal(typoResult.stdout, "")
  assert.match(typoResult.stderr, /unknown option "--cwdd"/)
  assert.deepEqual(await snapshotDirectory(decoyRoot), decoyBefore)
  assert.deepEqual(await snapshotDirectory(intendedRoot), intendedBefore)

  console.log("CLI argument safety test passed")
} finally {
  await fs.rm(tempRoot, { recursive: true, force: true })
}
