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
