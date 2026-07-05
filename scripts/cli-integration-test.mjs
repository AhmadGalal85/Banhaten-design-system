import assert from "node:assert/strict"
import { execFile } from "node:child_process"
import fs from "node:fs/promises"
import os from "node:os"
import path from "node:path"
import { promisify } from "node:util"

const execFileAsync = promisify(execFile)
const repoRoot = path.resolve(import.meta.dirname, "..")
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
    "moduleResolution": "bundler"
  },
  "include": ["src"]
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

  const tsconfig = JSON.parse(await fs.readFile(path.join(tempRoot, "tsconfig.app.json"), "utf8"))
  assert.deepEqual(tsconfig.compilerOptions.paths["@/*"], ["./src/*"])

  const viteConfig = await fs.readFile(path.join(tempRoot, "vite.config.ts"), "utf8")
  const globalCss = await fs.readFile(path.join(tempRoot, "src", "app", "globals.css"), "utf8")
  const banhatenConfig = JSON.parse(await fs.readFile(path.join(tempRoot, "banhaten.config.json"), "utf8"))
  const packageJson = JSON.parse(await fs.readFile(path.join(tempRoot, "package.json"), "utf8"))

  assert.match(globalCss, /^@import "tailwindcss";/)
  assert.equal(globalCss.match(/@import "tailwindcss";/g).length, 1)
  assert.equal(banhatenConfig.$schema, ".banhaten/schema/config.schema.json")
  await fs.access(path.join(tempRoot, ".banhaten", "schema", "config.schema.json"))
  await fs.access(path.join(tempRoot, ".banhaten", "schema", "registry.schema.json"))
  await fs.access(path.join(tempRoot, ".banhaten", "schema", "tokens.schema.json"))
  assert.match(viteConfig, /from "node:url"/)
  assert.match(viteConfig, /from "@tailwindcss\/vite"/)
  assert.match(viteConfig, /"@": fileURLToPath\(new URL\("\.\/src", import\.meta\.url\)\)/)
  assert.match(viteConfig, /plugins: \[react\(\), tailwindcss\(\)\]/)
  assert.equal(packageJson.devDependencies.tailwindcss, "^4.0.0")
  assert.equal(packageJson.devDependencies["@tailwindcss/vite"], "^4.0.0")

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

  const addResult = await runCli("add", "button", "--cwd", tempRoot)
  assert.match(addResult.stdout, /Added button/)

  const buttonPath = path.join(tempRoot, "src", "components", "ui", "button.tsx")
  const initialButton = await fs.readFile(buttonPath, "utf8")
  assert.match(initialButton, /function Button/)

  const cssPath = path.join(tempRoot, "src", "app", "globals.css")
  const initialTokenCss = await fs.readFile(cssPath, "utf8")
  await fs.writeFile(
    cssPath,
    initialTokenCss.replace("--bh-font-family: Inter;", "--bh-font-family: Stale;"),
    "utf8"
  )

  const tokenDiffResult = await runCli("diff", "button", "--cwd", tempRoot)
  assert.match(tokenDiffResult.stdout, /would update src\/app\/globals\.css/)

  const tokenUpdateResult = await runCli("update", "button", "--cwd", tempRoot)
  assert.match(tokenUpdateResult.stdout, /updated src\/app\/globals\.css/)

  const refreshedTokenCss = await fs.readFile(cssPath, "utf8")
  assert.match(refreshedTokenCss, /--bh-font-family: Inter;/)
  assert.doesNotMatch(refreshedTokenCss, /--bh-font-family: Stale;/)

  const cleanUpdateResult = await runCli("update", "button", "--cwd", tempRoot)
  assert.match(cleanUpdateResult.stdout, /kept src\/app\/globals\.css/)

  await fs.writeFile(buttonPath, `${initialButton}\n// stale local copy\n`, "utf8")

  const diffResult = await runCli("diff", "--cwd", tempRoot)
  assert.match(diffResult.stdout, /would update src\/components\/ui\/button\.tsx/)

  const staleButton = await fs.readFile(buttonPath, "utf8")
  assert.match(staleButton, /stale local copy/)

  const updateResult = await runCli("update", "--cwd", tempRoot)
  assert.match(updateResult.stdout, /updated src\/components\/ui\/button\.tsx/)

  const updatedButton = await fs.readFile(buttonPath, "utf8")
  assert.equal(updatedButton, initialButton)

  await fs.writeFile(buttonPath, `${initialButton}\n// stale local copy\n`, "utf8")

  const addUpdateResult = await runCli("add", "button", "--cwd", tempRoot)
  assert.match(addUpdateResult.stdout, /updated src\/components\/ui\/button\.tsx/)

  const addUpdatedButton = await fs.readFile(buttonPath, "utf8")
  assert.equal(addUpdatedButton, initialButton)

  const pageHeaderResult = await runCli("add", "page-header", "--cwd", tempRoot)
  assert.match(pageHeaderResult.stdout, /Added page-header/)
  assert.match(pageHeaderResult.stdout, /wrote src\/components\/ui\/tabs\.tsx/)
  assert.match(pageHeaderResult.stdout, /wrote src\/components\/ui\/expanded\/PageHeader\.tsx/)

  await fs.access(path.join(tempRoot, "src", "components", "ui", "tabs.css"))
  await fs.access(path.join(tempRoot, "src", "components", "ui", "expanded", "pageHeader.css"))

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

  const unsupportedConfigRoot = path.join(tempRoot, "unsupported-config")
  await writeMinimalProject(unsupportedConfigRoot, {
    viteConfig: `import { defineConfig } from "vite"

export default defineConfig(({ mode }) => ({
  plugins: [],
}))
`,
  })

  const unsupportedConfigResult = await runCliFailure(
    "init",
    "--cwd",
    unsupportedConfigRoot
  )
  assert.match(
    unsupportedConfigResult.stderr,
    /vite\.config\.ts: unsupported Vite config: defineConfig must receive a config object literal/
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
