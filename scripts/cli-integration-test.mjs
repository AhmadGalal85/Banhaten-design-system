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

  const initResult = await runCli("init", "--cwd", tempRoot)
  assert.match(initResult.stdout, /Initialized Banhaten design system/)
  assert.match(initResult.stdout, /updated tsconfig\.app\.json/)
  assert.match(initResult.stdout, /updated vite\.config\.ts/)

  const tsconfig = JSON.parse(await fs.readFile(path.join(tempRoot, "tsconfig.app.json"), "utf8"))
  assert.deepEqual(tsconfig.compilerOptions.paths["@/*"], ["./src/*"])

  const viteConfig = await fs.readFile(path.join(tempRoot, "vite.config.ts"), "utf8")
  const globalCss = await fs.readFile(path.join(tempRoot, "src", "app", "globals.css"), "utf8")
  const packageJson = JSON.parse(await fs.readFile(path.join(tempRoot, "package.json"), "utf8"))

  assert.match(globalCss, /^@import "tailwindcss";/)
  assert.equal(globalCss.match(/@import "tailwindcss";/g).length, 1)
  assert.match(viteConfig, /from "node:url"/)
  assert.match(viteConfig, /from "@tailwindcss\/vite"/)
  assert.match(viteConfig, /"@": fileURLToPath\(new URL\("\.\/src", import\.meta\.url\)\)/)
  assert.match(viteConfig, /plugins: \[react\(\), tailwindcss\(\)\]/)
  assert.equal(packageJson.devDependencies.tailwindcss, "^4.0.0")
  assert.equal(packageJson.devDependencies["@tailwindcss/vite"], "^4.0.0")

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
  assert.match(pageHeaderResult.stdout, /wrote src\/components\/ui\/expanded\/Tabs\.tsx/)
  assert.match(pageHeaderResult.stdout, /wrote src\/components\/ui\/expanded\/PageHeader\.tsx/)

  await fs.access(path.join(tempRoot, "src", "components", "ui", "expanded", "tabs.css"))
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

async function writeMinimalProject(root, { globalCss, tsconfig, viteConfig } = {}) {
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
}
