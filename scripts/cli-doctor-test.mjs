import assert from "node:assert/strict"
import fs from "node:fs/promises"
import os from "node:os"
import path from "node:path"

import { findUnlayeredGlobalRules } from "../src/cli/global-css.js"

import {
  runCliFrom,
  writeMinimalProject,
} from "./cli-test-helpers.mjs"

const tempRoot = await fs.mkdtemp(
  path.join(os.tmpdir(), "banhaten-cli-doctor-")
)

try {
  const layeredCss = [
    ":root { --brand: red; }",
    "/* Banhaten design system tokens: generated */",
    "body { color: blue; }",
    "/* End Banhaten design system tokens. */",
    "@layer base { body { color: black; } }",
    "@media screen {",
    "  /* override */ button,",
    "  a:hover { color: red; }",
    "}",
    ":root { --brand: green; }",
    "  #root { display: flex; }",
  ].join("\r\n")
  assert.deepEqual(findUnlayeredGlobalRules(layeredCss), [
    { line: 1, selector: ":root", kind: "token-override-before-block" },
    { line: 7, selector: "button, a:hover", kind: "style" },
    { line: 11, selector: "#root", kind: "style" },
  ])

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
      <Button size="icon" aria-label="Add">+</Button>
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
    "ambiguous-icon-button-size",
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
  assert.match(textReport, /0 errors, 8 warnings, 0 info\./)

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

  const cssPath = path.join(tempRoot, "src", "app", "globals.css")
  await fs.appendFile(cssPath, "\nbody {\n  font: 18px/145% system-ui;\n}\n", "utf8")
  const cssReport = JSON.parse(
    (await runCliFrom(tempRoot, "doctor", "--json")).stdout
  )
  const unlayered = cssReport.diagnostics.find(
    (item) => item.code === "unlayered-global-css"
  )
  assert.ok(unlayered, "doctor must report unlayered global CSS rules")
  assert.equal(unlayered.file, "src/app/globals.css")
  assert.match(unlayered.message, /`body`/)

  // Token overrides belong unlayered after the generated block: no warning there, but one
  // with its own code when they sit before the block and lose to it.
  const overrideCss = await fs.readFile(cssPath, "utf8")
  await fs.writeFile(cssPath, `${overrideCss}\n:root {\n  --bh-button-lg-height: 44px;\n}\n`, "utf8")
  const overrideReport = JSON.parse((await runCliFrom(tempRoot, "doctor", "--json")).stdout)
  assert.ok(
    !overrideReport.diagnostics.some(
      (item) => /`:root`/.test(item.message || "")
    ),
    "doctor must not flag token overrides after the token block"
  )
  const blockStart = overrideCss.indexOf("/* Banhaten design system tokens:")
  await fs.writeFile(
    cssPath,
    `${overrideCss.slice(0, blockStart)}:root {\n  --bh-button-lg-height: 44px;\n}\n${overrideCss.slice(blockStart)}`,
    "utf8"
  )
  const misplacedReport = JSON.parse((await runCliFrom(tempRoot, "doctor", "--json")).stdout)
  const misplaced = misplacedReport.diagnostics.find(
    (item) => item.code === "token-override-before-block"
  )
  assert.ok(misplaced, "doctor must report token overrides placed before the token block")
  assert.match(misplaced.recommendation, /End Banhaten design system tokens/)
  await fs.writeFile(cssPath, overrideCss, "utf8")

  // init adopts an untouched create-vite starter stylesheet by dropping its unlayered rules,
  // and keeps (but warns about) a project's own global rules.
  const starterRoot = path.join(tempRoot, "starter")
  await writeMinimalProject(starterRoot, {
    globalCss: `@import "./fonts.css";
:root {
  --accent: #aa3bff;
  color-scheme: light dark;
  font: 18px/145% system-ui;
}

#root {
  width: 1126px;
  margin: 0 auto;
}
`,
  })
  const starterInit = (await runCliFrom(starterRoot, "init")).stdout
  assert.match(starterInit, /removed the create-vite starter styles from src[\\/]app[\\/]globals\.css/)
  const starterCss = await fs.readFile(path.join(starterRoot, "src", "app", "globals.css"), "utf8")
  assert.doesNotMatch(starterCss, /#root \{/)
  assert.doesNotMatch(starterCss, /#aa3bff/)
  assert.match(starterCss, /@import "\.\/fonts\.css";/)
  assert.match(starterCss, /^@import "tailwindcss";/)

  const customRoot = path.join(tempRoot, "custom")
  await writeMinimalProject(customRoot, {
    globalCss: `@import "tailwindcss";
body {
  background: white;
}
`,
  })
  const customInit = (await runCliFrom(customRoot, "init")).stdout
  assert.match(customInit, /warning: src[\\/]app[\\/]globals\.css:\d+ unlayered `body` rule/)
  const customCss = await fs.readFile(path.join(customRoot, "src", "app", "globals.css"), "utf8")
  assert.match(customCss, /body \{\n  background: white;/)

  console.log("CLI doctor test passed")
} finally {
  await fs.rm(tempRoot, { recursive: true, force: true })
}
