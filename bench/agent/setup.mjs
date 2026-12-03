// Builds the two app templates every benchmark run is copied from.
//
//   node bench/agent/setup.mjs            build both templates (skips finished ones)
//   node bench/agent/setup.mjs --fresh    rebuild from scratch
//
// templates/aided  Vite + React + Tailwind app, banhaten packed from this
//                  working tree, `banhaten init`, every component added,
//                  and the AGENTS.md / CLAUDE.md pointers init writes
// templates/bare   the same app and the same src/components/ui files, with
//                  the banhaten package, .banhaten/, banhaten.config.json,
//                  AGENTS.md and CLAUDE.md removed
import { execFileSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"

import { parseArgs, readJson, repoRoot, templatesRoot, workRoot, writeJson } from "./lib/config.mjs"

const options = parseArgs(process.argv.slice(2))
const npm = process.platform === "win32" ? "npm.cmd" : "npm"

if (options.fresh) fs.rmSync(templatesRoot, { recursive: true, force: true })
fs.mkdirSync(templatesRoot, { recursive: true })

const registry = readJson(path.join(repoRoot, "registry", "index.json"))
const version = readJson(path.join(repoRoot, "package.json")).version
const componentNames = Object.keys(registry.components).sort()

const tarball = packRepository()
buildAided(tarball)
buildBare()
writeJson(path.join(templatesRoot, "templates.json"), {
  builtAt: new Date().toISOString(),
  banhatenVersion: version,
  components: componentNames.length,
  workRoot,
})
console.log(`Templates ready in ${templatesRoot}`)

function run(command, args, cwd) {
  console.log(`> ${command} ${args.join(" ")}  (${path.relative(workRoot, cwd) || "."})`)
  execFileSync(command, args, { cwd, stdio: "inherit", shell: process.platform === "win32" && command.endsWith(".cmd") })
}

function packRepository() {
  const packDir = path.join(templatesRoot, "pack")
  fs.rmSync(packDir, { recursive: true, force: true })
  fs.mkdirSync(packDir, { recursive: true })
  const output = execFileSync(npm, ["pack", "--json", "--pack-destination", packDir], {
    cwd: repoRoot,
    encoding: "utf8",
    shell: process.platform === "win32",
    stdio: ["ignore", "pipe", "inherit"],
  })
  const [pack] = JSON.parse(output)
  const file = path.join(packDir, pack.filename)
  console.log(`Packed ${pack.filename} (${pack.entryCount} files) from the working tree`)
  return file
}

function writeBaseApp(dir) {
  const files = {
    "package.json": `${JSON.stringify({
      name: "bench-app",
      private: true,
      version: "0.0.0",
      type: "module",
      scripts: {
        dev: "vite",
        build: "vite build",
        typecheck: "tsc --noEmit -p tsconfig.app.json",
      },
      dependencies: {
        react: "^19.1.0",
        "react-dom": "^19.1.0",
      },
      devDependencies: {
        "@tailwindcss/vite": "^4.1.8",
        "@types/node": "^22.15.0",
        "@types/react": "^19.1.0",
        "@types/react-dom": "^19.1.0",
        "@vitejs/plugin-react": "^4.6.0",
        tailwindcss: "^4.1.8",
        typescript: "~5.9.3",
        vite: "^6.3.5",
      },
    }, null, 2)}\n`,
    "index.html": `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>App</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`,
    "vite.config.ts": `import { fileURLToPath, URL } from "node:url"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  plugins: [react(), tailwindcss()],
})
`,
    "tsconfig.json": `{
  "files": [],
  "references": [{ "path": "./tsconfig.app.json" }, { "path": "./tsconfig.node.json" }],
  "compilerOptions": {
    "baseUrl": ".",
    "paths": { "@/*": ["./src/*"] }
  }
}
`,
    "tsconfig.app.json": `{
  "compilerOptions": {
    "target": "ES2022",
    "useDefineForClassFields": true,
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "verbatimModuleSyntax": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": false,
    "noUnusedParameters": false,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": { "@/*": ["./src/*"] }
  },
  "include": ["src"]
}
`,
    "tsconfig.node.json": `{
  "compilerOptions": {
    "target": "ES2023",
    "lib": ["ES2023"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "noEmit": true,
    "strict": true
  },
  "include": ["vite.config.ts"]
}
`,
    "src/index.css": `@import "tailwindcss";
`,
    "src/main.tsx": `import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import "./index.css"
import App from "./App"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
`,
    "src/App.tsx": `import Screen from "./screens/Screen"

export default function App() {
  return <Screen />
}
`,
    "src/screens/Screen.tsx": `export default function Screen() {
  return null
}
`,
  }

  for (const [file, content] of Object.entries(files)) {
    const target = path.join(dir, file)
    fs.mkdirSync(path.dirname(target), { recursive: true })
    fs.writeFileSync(target, content)
  }
}

function buildAided(tarballPath) {
  const dir = path.join(templatesRoot, "aided")
  if (fs.existsSync(path.join(dir, ".bench-ready"))) {
    console.log("aided template already built (use --fresh to rebuild)")
    return
  }
  fs.rmSync(dir, { recursive: true, force: true })
  fs.mkdirSync(dir, { recursive: true })
  writeBaseApp(dir)
  run(npm, ["install", "--no-audit", "--no-fund"], dir)
  run(npm, ["install", "--save-dev", "--no-audit", "--no-fund", tarballPath], dir)

  const cli = path.join(dir, "node_modules", "banhaten", "src", "cli", "index.js")
  run(process.execPath, [cli, "init", "--yes"], dir)
  run(process.execPath, [cli, "add", ...componentNames, "--yes"], dir)
  run(npm, ["install", "--no-audit", "--no-fund"], dir)

  // `banhaten init` writes the agent pointers (AGENTS.md, and CLAUDE.md with an
  // @.banhaten/USAGE.md import). Fail loudly if a package without them was packed.
  for (const file of ["AGENTS.md", "CLAUDE.md"]) {
    const target = path.join(dir, file)
    const text = fs.existsSync(target) ? fs.readFileSync(target, "utf8") : ""
    if (!text.includes(".banhaten/USAGE.md")) throw new Error(`banhaten init did not write the ${file} pointer`)
  }

  writeJson(path.join(templatesRoot, "aided-mcp.json"), {
    mcpServers: {
      banhaten: { command: process.execPath, args: [cli, "mcp"] },
    },
  })
  fs.writeFileSync(path.join(dir, ".bench-ready"), new Date().toISOString())
}

function buildBare() {
  const source = path.join(templatesRoot, "aided")
  const dir = path.join(templatesRoot, "bare")
  if (fs.existsSync(path.join(dir, ".bench-ready"))) {
    console.log("bare template already built (use --fresh to rebuild)")
    return
  }
  fs.rmSync(dir, { recursive: true, force: true })
  fs.cpSync(source, dir, {
    recursive: true,
    filter: (file) => {
      const relative = path.relative(source, file).replaceAll("\\", "/")
      return ![
        "node_modules",
        ".banhaten",
        "banhaten.config.json",
        "AGENTS.md",
        "CLAUDE.md",
        ".bench-ready",
        "package-lock.json",
      ].some((skip) => relative === skip || relative.startsWith(`${skip}/`))
    },
  })

  const packageFile = path.join(dir, "package.json")
  const pkg = readJson(packageFile)
  delete pkg.devDependencies.banhaten
  writeJson(packageFile, pkg)
  run(npm, ["install", "--no-audit", "--no-fund"], dir)

  if (fs.existsSync(path.join(dir, "node_modules", "banhaten"))) {
    throw new Error("bare template still has the banhaten package")
  }
  fs.writeFileSync(path.join(dir, ".bench-ready"), new Date().toISOString())
}
