import assert from "node:assert/strict"
import { execFile } from "node:child_process"
import fs from "node:fs/promises"
import os from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { promisify } from "node:util"

const execFileAsync = promisify(execFile)
const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  ".."
)
const cliPath = path.join(repoRoot, "src", "cli", "index.js")

const tempRoot = await fs.mkdtemp(path.join(os.tmpdir(), "banhaten-cli-"))

try {
  await fs.mkdir(path.join(tempRoot, "src", "app"), { recursive: true })
  await fs.writeFile(
    path.join(tempRoot, "src", "app", "globals.css"),
    "@import \"tailwindcss\";\n",
    "utf8"
  )
  await fs.writeFile(
    path.join(tempRoot, "tsconfig.app.json"),
    `{
  "compilerOptions": {
    "target": "es2022",
    /* Vite projects commonly keep comments in tsconfig files. */
    "moduleResolution": "bundler",
  },
  "include": ["src"],
}
`,
    "utf8"
  )
  await fs.writeFile(
    path.join(tempRoot, "vite.config.ts"),
    `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
`,
    "utf8"
  )

  const versionResult = await runCli("--version")
  const packageJsonSource = JSON.parse(await fs.readFile(path.join(repoRoot, "package.json"), "utf8"))
  assert.equal(versionResult.stdout.trim(), packageJsonSource.version)

  const initResult = await runCli("init", "--cwd", tempRoot)
  assert.match(initResult.stdout, /Initialized Banhaten design system/)
  assert.match(initResult.stdout, /updated tsconfig\.app\.json/)
  assert.match(initResult.stdout, /updated vite\.config\.ts/)

  // init points coding agents at the usage rules: AGENTS.md for most agents, CLAUDE.md imports the file.
  assert.match(initResult.stdout, /wrote AGENTS\.md/)
  assert.match(initResult.stdout, /wrote CLAUDE\.md/)
  assert.match(await fs.readFile(path.join(tempRoot, "AGENTS.md"), "utf8"), /`\.banhaten\/USAGE\.md`/)
  assert.match(await fs.readFile(path.join(tempRoot, "CLAUDE.md"), "utf8"), /^@\.banhaten\/USAGE\.md$/m)

  const pointerRoot = path.join(tempRoot, "..", `${path.basename(tempRoot)}-pointer`)
  await fs.mkdir(pointerRoot, { recursive: true })
  for (const file of ["package.json", "tsconfig.json", "tsconfig.app.json", "vite.config.ts"]) {
    await fs.copyFile(path.join(tempRoot, file), path.join(pointerRoot, file)).catch(() => {})
  }
  await fs.writeFile(path.join(pointerRoot, "CLAUDE.md"), "# Team notes\n\nUse pnpm.\n")
  await runCli("init", "--cwd", pointerRoot, "--force")
  const existingClaude = await fs.readFile(path.join(pointerRoot, "CLAUDE.md"), "utf8")
  assert.match(existingClaude, /^# Team notes\n\nUse pnpm\.\n\n## Banhaten design system\n/)
  const secondInit = await runCli("init", "--cwd", pointerRoot, "--force")
  assert.match(secondInit.stdout, /kept CLAUDE\.md/)
  assert.equal(await fs.readFile(path.join(pointerRoot, "CLAUDE.md"), "utf8"), existingClaude)
  await fs.rm(pointerRoot, { recursive: true, force: true })

  const tsconfigSource = await fs.readFile(
    path.join(tempRoot, "tsconfig.app.json"),
    "utf8"
  )
  assert.match(tsconfigSource, /"@\/\*": \["\.\/src\/\*"\]/)
  assert.match(tsconfigSource, /Vite projects commonly keep comments/)
  assert.match(tsconfigSource, /"moduleResolution": "bundler",/)

  const viteConfig = await fs.readFile(path.join(tempRoot, "vite.config.ts"), "utf8")
  const globalCss = await fs.readFile(path.join(tempRoot, "src", "app", "globals.css"), "utf8")
  const banhatenConfig = JSON.parse(await fs.readFile(path.join(tempRoot, "banhaten.config.json"), "utf8"))
  const packageJson = JSON.parse(await fs.readFile(path.join(tempRoot, "package.json"), "utf8"))

  assert.match(globalCss, /^@import "tailwindcss";/)
  assert.equal(globalCss.match(/@import "tailwindcss";/g).length, 1)
  assert.match(globalCss, /@fontsource\/noto-sans-arabic\/arabic-400\.css/)
  assert.match(globalCss, /@fontsource\/noto-sans-arabic\/arabic-700\.css/)
  assert.equal(banhatenConfig.$schema, ".banhaten/schema/config.schema.json")
  assert.equal("style" in banhatenConfig, false)
  assert.equal("tsx" in banhatenConfig, false)
  await fs.access(path.join(tempRoot, ".banhaten", "schema", "config.schema.json"))
  await fs.access(path.join(tempRoot, ".banhaten", "schema", "registry.schema.json"))
  await fs.access(path.join(tempRoot, ".banhaten", "schema", "tokens.schema.json"))
  assert.match(viteConfig, /from "node:url"/)
  assert.match(viteConfig, /from "@tailwindcss\/vite"/)
  assert.match(viteConfig, /"@": fileURLToPath\(new URL\("\.\/src", import\.meta\.url\)\)/)
  assert.match(viteConfig, /plugins: \[react\(\), tailwindcss\(\)\]/)
  assert.equal(packageJson.devDependencies.tailwindcss, "^4.0.0")
  assert.equal(packageJson.devDependencies["@tailwindcss/vite"], "^4.0.0")
  assert.ok(packageJson.dependencies["@fontsource/noto-sans-arabic"])

  const listJson = JSON.parse((await runCli("list", "--json")).stdout)
  assert.ok(
    listJson.components.some((component) => component.name === "button"),
    "list --json must include button"
  )

  const searchJson = JSON.parse((await runCli("search", "button", "--json")).stdout)
  assert.ok(
    searchJson.matches.some((component) => component.name === "button"),
    "search --json must include button"
  )

  const arabicSearch = JSON.parse((await runCli("search", "زِرّ", "--json")).stdout)
  assert.ok(arabicSearch.matches.some((component) => component.name === "button"))
  const statusDot = JSON.parse((await runCli("docs", "status-dot", "--json")).stdout)
  assert.equal(statusDot.since, "0.15.0")
  assert.equal(statusDot.install, "npx banhaten add status-dot")

  const exportSearchJson = JSON.parse(
    (await runCli("search", "getCalendarCells", "--json")).stdout
  )
  assert.ok(
    exportSearchJson.matches.some(
      (component) => component.name === "date-picker"
    ),
    "search --json must index supported runtime exports outside anatomy parts"
  )

  const propSearchJson = JSON.parse(
    (await runCli("search", "hasLeadingIcon", "--json")).stdout
  )
  assert.ok(
    propSearchJson.matches.some((component) => component.name === "input"),
    "search --json must index machine-readable component props"
  )

  const menubarDocsJson = JSON.parse(
    (await runCli("docs", "menubar", "--json")).stdout
  )
  assert.ok(
    menubarDocsJson.supportedExports.some(
      (module) =>
        module.source === "components/menubar.tsx" &&
        module.values.includes("MenubarPortal")
    ),
    "docs --json must expose the module-aware supported export contract"
  )
  assert.ok(
    menubarDocsJson.parts.includes("Menubar"),
    "docs --json must keep anatomy parts distinct from supported exports"
  )

  const inputDocsJson = JSON.parse(
    (await runCli("docs", "input", "--json")).stdout
  )
  assert.equal(inputDocsJson.props.hasLeadingIcon.type, "boolean")
  assert.equal(inputDocsJson.props.hasLeadingIcon.default, false)
  assert.equal(inputDocsJson.props.hasInformationIcon.default, false)
  assert.equal(inputDocsJson.props.density.default, "default")
  assert.equal(inputDocsJson.defaults.densities, "default")

  const selectDocsJson = JSON.parse(
    (await runCli("docs", "select", "--json")).stdout
  )
  assert.equal(selectDocsJson.props.hasLeadingIcon.default, false)
  assert.equal(selectDocsJson.props.hasTrailingIcon.default, false)
  assert.equal(selectDocsJson.props.expandIcon.default, "chevron-down")
  assert.equal(selectDocsJson.defaults.densities, "default")

  const buttonDocsJson = JSON.parse(
    (await runCli("docs", "button", "--json")).stdout
  )
  assert.equal(buttonDocsJson.props.density.default, "default")
  assert.equal(buttonDocsJson.defaults.densities, "default")

  const toolbarDocsJson = JSON.parse(
    (await runCli("docs", "toolbar", "--json")).stdout
  )
  assert.equal(toolbarDocsJson.props.density.default, "default")
  assert.equal(toolbarDocsJson.defaults.layouts, "inline")

  const docsResult = await runCli("docs", "button")
  assert.match(docsResult.stdout, /Install: npx banhaten add button/)
  assert.match(docsResult.stdout, /docs\/design-system\/components\/button\.md/)

  const viewResult = await runCli("view", "button")
  assert.match(viewResult.stdout, /function Button/)

  const jsoncAliasRoot = path.join(tempRoot, "jsonc-alias")
  await writeMinimalProject(jsoncAliasRoot, {
    tsconfig: `{
  "compilerOptions": {
    "target": "es2022",
    // Banhaten should keep this quoted alias instead of treating /* as a comment.
    "paths": {
      "@/*": ["./src/*"]
    },
    "moduleResolution": "bundler"
  },
  "include": ["src"]
}
`,
  })

  const jsoncAliasResult = await runCli("init", "--cwd", jsoncAliasRoot)
  assert.match(jsoncAliasResult.stdout, /Initialized Banhaten design system/)
  assert.match(jsoncAliasResult.stdout, /kept tsconfig\.app\.json/)

  const jsoncAliasTsconfig = await fs.readFile(
    path.join(jsoncAliasRoot, "tsconfig.app.json"),
    "utf8"
  )
  assert.match(jsoncAliasTsconfig, /"@\/\*": \["\.\/src\/\*"\]/)
  assert.match(jsoncAliasTsconfig, /Banhaten should keep this quoted alias/)

  const addResult = await runCli("add", "button", "--cwd", tempRoot)
  assert.match(addResult.stdout, /Added button/)

  const installReceipt = JSON.parse(
    await fs.readFile(path.join(tempRoot, ".banhaten", "installed.json"), "utf8")
  )
  assert.equal(installReceipt.schemaVersion, 1)
  assert.equal(installReceipt.registryVersion, packageJsonSource.version)
  assert.deepEqual(Object.keys(installReceipt.components).sort(), ["button", "spinner"])
  assert.ok(installReceipt.managedFiles["src/components/ui/button.tsx"])
  assert.equal(installReceipt.tokenCss.target, "src/app/globals.css")
  assert.match(
    installReceipt.components.button.files[0].sha256,
    /^[a-f0-9]{64}$/
  )

  const buttonPath = path.join(tempRoot, "src", "components", "ui", "button.tsx")
  const initialButton = await fs.readFile(buttonPath, "utf8")
  assert.match(initialButton, /function Button/)

  const cssPath = path.join(tempRoot, "src", "app", "globals.css")
  const initialTokenCss = await fs.readFile(cssPath, "utf8")
  await fs.writeFile(
    cssPath,
    initialTokenCss.replace(
      "--bh-font-family: var(--bh-font-family-english), var(--bh-font-family-arabic), var(--bh-font-family-fallback);",
      "--bh-font-family: Stale;"
    ),
    "utf8"
  )

  const tokenDiffResult = await runCli("diff", "button", "--cwd", tempRoot)
  assert.match(tokenDiffResult.stdout, /would update src\/app\/globals\.css/)
  assert.match(tokenDiffResult.stdout, /--- a\/src\/app\/globals\.css/)
  assert.match(tokenDiffResult.stdout, /\+\+\+ b\/src\/app\/globals\.css/)

  const protectedTokenUpdateResult = await runCliFailure(
    "update",
    "button",
    "--cwd",
    tempRoot
  )
  assert.match(protectedTokenUpdateResult.stderr, /local changes inside the generated Banhaten token block/)
  assert.match(await fs.readFile(cssPath, "utf8"), /--bh-font-family: Stale;/)

  const tokenUpdateResult = await runCli(
    "update",
    "button",
    "--cwd",
    tempRoot,
    "--force"
  )
  assert.match(tokenUpdateResult.stdout, /updated src\/app\/globals\.css/)

  const refreshedTokenCss = await fs.readFile(cssPath, "utf8")
  assert.match(
    refreshedTokenCss,
    /--bh-font-family: var\(--bh-font-family-english\), var\(--bh-font-family-arabic\), var\(--bh-font-family-fallback\);/
  )
  assert.doesNotMatch(refreshedTokenCss, /--bh-font-family: Stale;/)

  const cleanUpdateResult = await runCli("update", "button", "--cwd", tempRoot)
  assert.match(cleanUpdateResult.stdout, /kept src\/app\/globals\.css/)

  // Staying on IBM Plex Sans Arabic as the changelog describes: its imports replace the Noto
  // ones, and an unlayered override after the token block sets the family. Update must keep
  // both where they are, so the override still comes after the generated block and wins.
  const cssBeforeOverride = await fs.readFile(cssPath, "utf8")
  const ibmPlexImports = ["400", "500", "600", "700"]
    .map((weight) => `@import "@fontsource/ibm-plex-sans-arabic/arabic-${weight}.css";`)
    .join("\n")
  const overrideCss = `${cssBeforeOverride
    .split("\n")
    .filter((line) => !line.includes("@fontsource/noto-sans-arabic"))
    .join("\n")
    .replace(/(@import "@fontsource\/inter\/700\.css";)/, `$1\n${ibmPlexImports}`)
    .trimEnd()}\n\n:root {\n  --bh-font-family-arabic: "IBM Plex Sans Arabic";\n  --bh-button-lg-height: 44px;\n}\n`
  await fs.writeFile(cssPath, overrideCss, "utf8")

  const overrideUpdateResult = await runCli("update", "button", "--cwd", tempRoot)
  assert.match(overrideUpdateResult.stdout, /kept src\/app\/globals\.css/)
  assert.doesNotMatch(overrideUpdateResult.stdout, /@layer base/)
  const overrideAfterUpdate = await fs.readFile(cssPath, "utf8")
  assert.equal(overrideAfterUpdate, overrideCss)
  assert.ok(
    overrideAfterUpdate.indexOf("--bh-font-family-arabic: \"IBM Plex Sans Arabic\"") >
      overrideAfterUpdate.indexOf("/* End Banhaten design system tokens. */"),
    "token overrides must stay after the generated block"
  )
  assert.doesNotMatch(overrideAfterUpdate, /noto-sans-arabic\/arabic-/)

  // A stale token block is replaced in place: the override after it stays after it.
  await fs.writeFile(
    cssPath,
    overrideCss.replace(
      /--bh-font-family: var\(--bh-font-family-english\)[^;]*;/,
      "--bh-font-family: Stale;"
    ),
    "utf8"
  )
  await runCli("update", "button", "--cwd", tempRoot, "--force")
  assert.equal(await fs.readFile(cssPath, "utf8"), overrideCss)

  // An override placed before the block loses to it, so update says to move it.
  const tokenStart = overrideCss.indexOf("/* Banhaten design system tokens:")
  const misplacedCss = `${overrideCss.slice(0, tokenStart)}:root {\n  --bh-button-md-height: 38px;\n}\n\n${overrideCss.slice(tokenStart)}`
  await fs.writeFile(cssPath, misplacedCss, "utf8")
  const misplacedResult = await runCli("update", "button", "--cwd", tempRoot)
  assert.match(
    misplacedResult.stdout,
    /warning: src[\\/]app[\\/]globals\.css:\d+ `:root` token override sits before the Banhaten token block/
  )
  await fs.writeFile(cssPath, cssBeforeOverride, "utf8")
  assert.match(
    (await runCli("update", "button", "--cwd", tempRoot)).stdout,
    /kept src\/app\/globals\.css/
  )

  await fs.writeFile(buttonPath, `${initialButton}\n// stale local copy\n`, "utf8")

  const diffResult = await runCli("diff", "--cwd", tempRoot)
  assert.match(diffResult.stdout, /would update src\/components\/ui\/button\.tsx/)
  assert.match(diffResult.stdout, /--- a\/src\/components\/ui\/button\.tsx/)
  assert.match(diffResult.stdout, /\+\+\+ b\/src\/components\/ui\/button\.tsx/)

  const staleButton = await fs.readFile(buttonPath, "utf8")
  assert.match(staleButton, /stale local copy/)

  const protectedUpdateResult = await runCliFailure("update", "--cwd", tempRoot)
  assert.match(protectedUpdateResult.stderr, /has local changes since Banhaten installed it/)
  assert.match(await fs.readFile(buttonPath, "utf8"), /stale local copy/)

  const updateResult = await runCli("update", "--cwd", tempRoot, "--force")
  assert.match(updateResult.stdout, /updated src\/components\/ui\/button\.tsx/)

  const updatedButton = await fs.readFile(buttonPath, "utf8")
  assert.equal(updatedButton, initialButton)

  await fs.writeFile(buttonPath, `${initialButton}\n// stale local copy\n`, "utf8")

  const protectedAddResult = await runCliFailure("add", "button", "--cwd", tempRoot)
  assert.match(protectedAddResult.stderr, /has local changes since Banhaten installed it/)

  const addUpdateResult = await runCli(
    "add",
    "button",
    "--cwd",
    tempRoot,
    "--force"
  )
  assert.match(addUpdateResult.stdout, /updated src\/components\/ui\/button\.tsx/)

  const addUpdatedButton = await fs.readFile(buttonPath, "utf8")
  assert.equal(addUpdatedButton, initialButton)

  const pageHeaderResult = await runCli("add", "page-header", "--cwd", tempRoot)
  assert.match(pageHeaderResult.stdout, /Added page-header/)
  assert.match(pageHeaderResult.stdout, /wrote src\/components\/ui\/tabs\.tsx/)
  assert.match(pageHeaderResult.stdout, /wrote src\/components\/ui\/expanded\/PageHeader\.tsx/)

  await fs.access(path.join(tempRoot, "src", "components", "ui", "tabs.css"))
  await fs.access(path.join(tempRoot, "src", "components", "ui", "expanded", "pageHeader.css"))

  const legacyInferenceRoot = path.join(tempRoot, "legacy-inference")
  await writeMinimalProject(legacyInferenceRoot)
  const legacySpinnerPath = path.join(
    legacyInferenceRoot,
    "src",
    "components",
    "ui",
    "spinner.tsx"
  )
  await fs.mkdir(path.dirname(legacySpinnerPath), { recursive: true })
  await fs.copyFile(path.join(repoRoot, "registry", "components", "spinner.tsx"), legacySpinnerPath)

  const legacyDiffResult = await runCli("diff", "--cwd", legacyInferenceRoot)
  assert.match(legacyDiffResult.stdout, /spinner\.tsx/)
  assert.doesNotMatch(legacyDiffResult.stdout, /button\.tsx/)

  const dependencyConflictRoot = path.join(tempRoot, "dependency-conflict")
  await writeMinimalProject(dependencyConflictRoot, {
    packageJson: {
      name: "dependency-conflict",
      private: true,
      dependencies: {
        "@nine-thirty-five/material-symbols-react": "^1.0.0",
      },
    },
  })
  const dependencyConflictResult = await runCliFailure(
    "add",
    "pagination",
    "--cwd",
    dependencyConflictRoot
  )
  assert.match(dependencyConflictResult.stderr, /dependency version conflict for "@nine-thirty-five\/material-symbols-react"/)
  await assertMissing(path.join(dependencyConflictRoot, "banhaten.config.json"))
  await assertMissing(
    path.join(dependencyConflictRoot, "src", "components", "ui", "pagination.tsx")
  )

  const objectConfigRoot = path.join(tempRoot, "object-config")
  await writeMinimalProject(objectConfigRoot, {
    viteConfig: `import { fileURLToPath } from "node:url"

export default {
  resolve: {
    alias: {
      "~": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  plugins: [],
}
`,
  })

  const objectConfigResult = await runCli("init", "--cwd", objectConfigRoot)
  assert.match(objectConfigResult.stdout, /Initialized Banhaten design system/)

  const objectViteConfig = await fs.readFile(
    path.join(objectConfigRoot, "vite.config.ts"),
    "utf8"
  )
  assert.match(objectViteConfig, /import { URL } from "node:url"/)
  assert.match(objectViteConfig, /from "@tailwindcss\/vite"/)
  assert.match(objectViteConfig, /"~": fileURLToPath\(new URL\("\.\/src", import\.meta\.url\)\)/)
  assert.match(objectViteConfig, /"@": fileURLToPath\(new URL\("\.\/src", import\.meta\.url\)\)/)
  assert.match(objectViteConfig, /plugins: \[tailwindcss\(\)\]/)

  const pnpmRoot = path.join(tempRoot, "pnpm-project")
  await writeMinimalProject(pnpmRoot, {
    packageJson: {
      name: "pnpm-project",
      private: true,
      packageManager: "pnpm@10.0.0",
    },
  })
  const pnpmResult = await runCli("init", "--cwd", pnpmRoot)
  assert.match(pnpmResult.stdout, /Next: run pnpm install/)

  for (const packageManager of ["yarn", "bun", "npm"]) {
    const managerRoot = path.join(tempRoot, `${packageManager}-project`)
    await writeMinimalProject(managerRoot, {
      packageJson: {
        name: `${packageManager}-project`,
        private: true,
        packageManager: `${packageManager}@1.0.0`,
      },
    })
    const managerResult = await runCli("init", "--cwd", managerRoot)
    assert.match(managerResult.stdout, new RegExp(`Next: run ${packageManager} install`))
  }

  const nextRoot = path.join(tempRoot, "next-project")
  await writeMinimalProject(nextRoot, {
    packageJson: {
      name: "next-project",
      private: true,
      dependencies: {
        next: "^15.0.0",
        react: "^19.0.0",
        "react-dom": "^19.0.0",
      },
    },
  })
  const nextResult = await runCli("init", "--cwd", nextRoot)
  assert.match(nextResult.stdout, /Initialized Banhaten design system/)
  const nextPackageJson = JSON.parse(
    await fs.readFile(path.join(nextRoot, "package.json"), "utf8")
  )
  assert.equal(nextPackageJson.devDependencies.tailwindcss, "^4.0.0")
  assert.equal(nextPackageJson.devDependencies["@tailwindcss/vite"], undefined)
  assert.equal(nextPackageJson.dependencies.next, "^15.0.0")

  const staleSchemaRoot = path.join(tempRoot, "stale-schema-project")
  await writeMinimalProject(staleSchemaRoot)
  await fs.writeFile(
    path.join(staleSchemaRoot, "banhaten.config.json"),
    `{
  "$schema": "https://banhaten.dev/schema/config.schema.json",
  "style": "default",
  "tsx": true,
  "tailwind": {
    "css": "src/app/globals.css"
  },
  "aliases": {
    "ui": "@/components/ui",
    "utils": "@/lib/utils",
    "hooks": "@/hooks"
  }
}
`,
    "utf8"
  )

  const staleSchemaResult = await runCli("init", "--cwd", staleSchemaRoot)
  assert.match(staleSchemaResult.stdout, /updated banhaten\.config\.json/)

  const migratedConfig = JSON.parse(
    await fs.readFile(path.join(staleSchemaRoot, "banhaten.config.json"), "utf8")
  )
  assert.equal(migratedConfig.$schema, ".banhaten/schema/config.schema.json")
  assert.equal("style" in migratedConfig, false)
  assert.equal("tsx" in migratedConfig, false)

  // Legacy keys migrate away, but the removal must be reported rather than
  // silent — that report is what separates a migration from data loss.
  assert.match(staleSchemaResult.stdout, /removed legacy config keys "style", "tsx"/)

  // An unrecognized top-level key is the user's data, not a legacy artifact.
  // It must fail loudly and leave the file untouched.
  const unknownKeyRoot = path.join(tempRoot, "unknown-config-key")
  await writeMinimalProject(unknownKeyRoot)
  const unknownKeyConfig = `{
  "$schema": ".banhaten/schema/config.schema.json",
  "tailwind": {
    "css": "src/app/globals.css"
  },
  "aliases": {
    "ui": "@/components/ui",
    "utils": "@/lib/utils",
    "hooks": "@/hooks"
  },
  "myTeamSetting": {
    "iconSet": "internal"
  }
}
`
  await fs.writeFile(
    path.join(unknownKeyRoot, "banhaten.config.json"),
    unknownKeyConfig,
    "utf8"
  )

  const unknownKeyResult = await runCliFailure("init", "--cwd", unknownKeyRoot)
  assert.match(
    unknownKeyResult.stderr,
    /banhaten\.config\.json failed schema validation: .*must NOT have additional properties/
  )
  assert.equal(
    await fs.readFile(path.join(unknownKeyRoot, "banhaten.config.json"), "utf8"),
    unknownKeyConfig
  )

  // The function form of a Vite config is documented and common whenever the
  // config depends on `mode` or `command`. It must install like any other.
  const functionConfigRoot = path.join(tempRoot, "function-config")
  await writeMinimalProject(functionConfigRoot, {
    viteConfig: `import { defineConfig } from "vite"

export default defineConfig(({ mode }) => ({
  define: { __MODE__: JSON.stringify(mode) },
  plugins: [],
}))
`,
  })

  const functionConfigResult = await runCli("init", "--cwd", functionConfigRoot)
  assert.match(functionConfigResult.stdout, /updated vite\.config\.ts/)

  const functionConfigSource = await fs.readFile(
    path.join(functionConfigRoot, "vite.config.ts"),
    "utf8"
  )
  // The arrow form and its existing options survive the edit.
  assert.match(functionConfigSource, /defineConfig\(\(\{ mode \}\) => \(\{/)
  assert.match(functionConfigSource, /__MODE__: JSON\.stringify\(mode\)/)
  assert.match(functionConfigSource, /plugins: \[tailwindcss\(\)\]/)
  assert.match(functionConfigSource, /"@": fileURLToPath\(new URL\("\.\/src", import\.meta\.url\)\)/)

  // A block-bodied arrow still cannot be edited safely, but must say so clearly
  // rather than reporting a generic object-literal failure.
  const unsupportedConfigRoot = path.join(tempRoot, "unsupported-config")
  await writeMinimalProject(unsupportedConfigRoot, {
    viteConfig: `import { defineConfig } from "vite"

export default defineConfig(({ mode }) => {
  return { plugins: [] }
})
`,
  })

  const unsupportedConfigResult = await runCliFailure(
    "init",
    "--cwd",
    unsupportedConfigRoot
  )
  assert.match(
    unsupportedConfigResult.stderr,
    /vite\.config\.ts: unsupported Vite config: defineConfig must receive a config object literal or an arrow function returning one/
  )
  assert.equal(unsupportedConfigResult.stdout, "")
  await assertMissing(path.join(unsupportedConfigRoot, "banhaten.config.json"))
  await assertMissing(path.join(unsupportedConfigRoot, "package.json"))
  assert.equal(
    await fs.readFile(path.join(unsupportedConfigRoot, "src", "app", "globals.css"), "utf8"),
    "@import \"tailwindcss\";\n"
  )
  assert.doesNotMatch(
    await fs.readFile(path.join(unsupportedConfigRoot, "tsconfig.app.json"), "utf8"),
    /"paths"/
  )

  // The scanner is shared with the TypeScript config editor, so its errors must
  // never name Vite. Guarding this keeps the two dialects' messages separate.
  const { updateJsoncAliasSource } = await import("../src/cli/jsonc.js")
  assert.throws(
    () =>
      updateJsoncAliasSource(`{\n  "compilerOptions": {\n    "paths": {\n`, {
        aliasPattern: "@/*",
        targetPattern: "./src/*",
      }),
    (error) =>
      /^TypeScript config: /.test(error.message) &&
      !/Vite/.test(error.message)
  )

  const malformedCssRoot = path.join(tempRoot, "malformed-css")
  await writeMinimalProject(malformedCssRoot, {
    globalCss: `@import "tailwindcss";

/* Banhaten design system tokens:
:root {
  --stale-token: red;
}
`,
  })

  const malformedCssResult = await runCliFailure("init", "--cwd", malformedCssRoot)
  assert.match(
    malformedCssResult.stderr,
    /src\/app\/globals\.css: Banhaten token block is missing its end marker/
  )
  await assertMissing(path.join(malformedCssRoot, "banhaten.config.json"))
  await assertMissing(path.join(malformedCssRoot, "package.json"))

  console.log("CLI integration test passed")
} finally {
  await fs.rm(tempRoot, { recursive: true, force: true })
}

async function runCli(...args) {
  return execFileAsync(process.execPath, [cliPath, ...args], {
    cwd: repoRoot,
    maxBuffer: 1024 * 1024 * 8,
    windowsHide: true,
  })
}

async function runCliFailure(...args) {
  try {
    await runCli(...args)
  } catch (error) {
    return {
      stdout: error.stdout || "",
      stderr: error.stderr || "",
    }
  }

  assert.fail(`expected CLI command to fail: ${args.join(" ")}`)
}

async function assertMissing(targetPath) {
  await assert.rejects(fs.access(targetPath), { code: "ENOENT" })
}

async function writeMinimalProject(root, { globalCss, packageJson, tsconfig, viteConfig } = {}) {
  await fs.mkdir(path.join(root, "src", "app"), { recursive: true })
  await fs.writeFile(
    path.join(root, "src", "app", "globals.css"),
    globalCss ?? "@import \"tailwindcss\";\n",
    "utf8"
  )
  await fs.writeFile(
    path.join(root, "tsconfig.app.json"),
    tsconfig ?? `{
  "compilerOptions": {
    "target": "es2022",
    "moduleResolution": "bundler"
  },
  "include": ["src"]
}
`,
    "utf8"
  )

  if (viteConfig) {
    await fs.writeFile(path.join(root, "vite.config.ts"), viteConfig, "utf8")
  }

  if (packageJson) {
    await fs.writeFile(
      path.join(root, "package.json"),
      `${JSON.stringify(packageJson, null, 2)}\n`,
      "utf8"
    )
  }
}
