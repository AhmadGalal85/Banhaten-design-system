import assert from "node:assert/strict"
import fs from "node:fs/promises"
import os from "node:os"
import path from "node:path"

import {
  runCliFrom,
  writeMinimalProject,
} from "./cli-test-helpers.mjs"

const tempRoot = await fs.mkdtemp(
  path.join(os.tmpdir(), "banhaten-cli-doctor-")
)

try {
  await writeMinimalProject(tempRoot)

  const beforeInit = JSON.parse(
    (await runCliFrom(tempRoot, "doctor", "--json")).stdout
  )
  assert.ok(
    beforeInit.diagnostics.some(
      (item) => item.code === "setup-not-initialized"
    )
  )
  assert.ok(
    beforeInit.diagnostics.some(
      (item) => item.code === "agent-guidance-missing"
    )
  )

  await runCliFrom(tempRoot, "init")
  const usage = await fs.readFile(
    path.join(tempRoot, ".banhaten", "USAGE.md"),
    "utf8"
  )
  assert.match(usage, /semantic `density`/)
  assert.match(usage, /banhaten doctor/)

  await fs.writeFile(
    path.join(tempRoot, "src", "App.tsx"),
    `export function App() {
  return (
    <>
      <Input hasLeadingIcon hasInformationIcon shortcut="K" className="h-8 px-2" />
      <Button variant="warning">Review</Button>
      <select><option>Everything</option></select>
      <input type="date" />
    </>
  )
}
`,
    "utf8"
  )

  const adoptionReport = JSON.parse(
    (await runCliFrom(tempRoot, "doctor", "--json")).stdout
  )
  const adoptionCodes = new Set(
    adoptionReport.diagnostics.map((item) => item.code)
  )
  for (const code of [
    "ambiguous-input-information-icon",
    "ambiguous-input-leading-icon",
    "legacy-input-shortcut",
    "native-date-control",
    "native-select-control",
    "raw-control-geometry",
    "removed-button-variant",
  ]) {
    assert.ok(adoptionCodes.has(code), `doctor must report ${code}`)
  }
  assert.equal(adoptionReport.summary.errors, 0)

  const textReport = (await runCliFrom(tempRoot, "doctor")).stdout
  assert.match(textReport, /Banhaten doctor/)
  assert.match(textReport, /WARNING raw-control-geometry/)
  assert.match(textReport, /0 errors, 7 warnings, 0 info\./)

  await runCliFrom(tempRoot, "add", "button")
  const buttonPath = path.join(
    tempRoot,
    "src",
    "components",
    "ui",
    "button.tsx"
  )
  await fs.appendFile(buttonPath, "\n// intentional local drift\n", "utf8")

  const driftReport = JSON.parse(
    (await runCliFrom(tempRoot, "doctor", "--json")).stdout
  )
  assert.ok(
    driftReport.diagnostics.some(
      (item) =>
        item.code === "managed-file-modified" &&
        item.file === "src/components/ui/button.tsx"
    )
  )

  console.log("CLI doctor test passed")
} finally {
  await fs.rm(tempRoot, { recursive: true, force: true })
}
