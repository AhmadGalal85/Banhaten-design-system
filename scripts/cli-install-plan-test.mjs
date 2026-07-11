import assert from "node:assert/strict"
import fs from "node:fs/promises"
import os from "node:os"
import path from "node:path"

import { parseJsonc } from "../src/cli/config-editors.js"
import {
  assertMissing,
  runCliFailureFrom,
  runCliFrom,
  snapshotDirectory,
  writeMinimalProject,
} from "./cli-test-helpers.mjs"

const tempRoot = await fs.mkdtemp(
  path.join(os.tmpdir(), "banhaten-cli-plan-")
)

try {
  const canonicalRoot = path.join(tempRoot, "canonical-app")
  await writeMinimalProject(canonicalRoot, {
    tsconfig: typescriptAliasConfig("./app/*"),
    viteConfig: viteAliasConfig("./app"),
  })

  const canonicalResult = await runCliFrom(
    canonicalRoot,
    "add",
    "button"
  )
  assert.match(canonicalResult.stdout, /Added button/)
  await assertAppInstall(canonicalRoot)

  const canonicalTsconfig = parseJsonc(
    await fs.readFile(path.join(canonicalRoot, "tsconfig.app.json"), "utf8")
  )
  assert.deepEqual(canonicalTsconfig.compilerOptions.paths["@/*"], ["./app/*"])

  const canonicalVite = await fs.readFile(
    path.join(canonicalRoot, "vite.config.ts"),
    "utf8"
  )
  assert.match(canonicalVite, viteAliasPattern("app"))
  assert.doesNotMatch(canonicalVite, viteAliasPattern("src"))

  const canonicalReceiptPath = path.join(
    canonicalRoot,
    ".banhaten",
    "installed.json"
  )
  const canonicalReceipt = JSON.parse(
    await fs.readFile(canonicalReceiptPath, "utf8")
  )
  assert.equal(canonicalReceipt.installPlan.aliasRoots["@"], "app")
  assert.equal(
    canonicalReceipt.installPlan.destinations.ui,
    "app/components/ui"
  )
  assert.equal(
    canonicalReceipt.components.button.files[0].target,
    "app/components/ui/button.tsx"
  )

  const canonicalUpdate = await runCliFrom(
    canonicalRoot,
    "update",
    "button"
  )
  assert.match(canonicalUpdate.stdout, /app\/components\/ui\/button\.tsx/)

  const legacyReceipt = structuredClone(canonicalReceipt)
  delete legacyReceipt.installPlan
  legacyReceipt.managedFiles = Object.fromEntries(
    Object.entries(legacyReceipt.managedFiles).map(([target, record]) => [
      target.replaceAll("/", "\\"),
      record,
    ])
  )
  for (const component of Object.values(legacyReceipt.components)) {
    for (const file of component.files) {
      file.target = file.target.replaceAll("/", "\\")
    }
  }
  legacyReceipt.tokenCss.target = legacyReceipt.tokenCss.target.replaceAll(
    "/",
    "\\"
  )
  await fs.writeFile(
    canonicalReceiptPath,
    `${JSON.stringify(legacyReceipt, null, 2)}\n`,
    "utf8"
  )

  await runCliFrom(canonicalRoot, "init")
  const normalizedReceipt = JSON.parse(
    await fs.readFile(canonicalReceiptPath, "utf8")
  )
  assert.equal(normalizedReceipt.installPlan.aliasRoots["@"], "app")
  assert.ok(
    Object.keys(normalizedReceipt.managedFiles).every(
      (target) => !target.includes("\\")
    )
  )
  normalizedReceipt.installPlan.destinations = {}
  await fs.writeFile(
    canonicalReceiptPath,
    `${JSON.stringify(normalizedReceipt, null, 2)}\n`,
    "utf8"
  )

  await fs.writeFile(
    path.join(canonicalRoot, "tsconfig.app.json"),
    (await fs.readFile(
      path.join(canonicalRoot, "tsconfig.app.json"),
      "utf8"
    )).replace("./app/*", "./src/*"),
    "utf8"
  )
  await fs.writeFile(
    path.join(canonicalRoot, "vite.config.ts"),
    (await fs.readFile(
      path.join(canonicalRoot, "vite.config.ts"),
      "utf8"
    )).replace('new URL("./app"', 'new URL("./src"'),
    "utf8"
  )
  const receiptConflictBefore = await snapshotDirectory(canonicalRoot)
  const receiptConflict = await runCliFailureFrom(
    canonicalRoot,
    "add",
    "button"
  )
  assert.match(
    receiptConflict.stderr,
    /existing Banhaten receipt conflicts with the canonical install plan/
  )
  assert.deepEqual(
    await snapshotDirectory(canonicalRoot),
    receiptConflictBefore
  )

  const typescriptOnlyRoot = path.join(tempRoot, "typescript-only-app")
  await writeMinimalProject(typescriptOnlyRoot, {
    tsconfig: typescriptAliasConfig("./app/*"),
    viteConfig: viteWithoutAlias(),
  })
  await runCliFrom(typescriptOnlyRoot, "add", "button")
  await assertAppInstall(typescriptOnlyRoot)
  assert.match(
    await fs.readFile(path.join(typescriptOnlyRoot, "vite.config.ts"), "utf8"),
    viteAliasPattern("app")
  )

  const viteOnlyRoot = path.join(tempRoot, "vite-only-app")
  await writeMinimalProject(viteOnlyRoot, {
    viteConfig: viteAliasConfig("./app"),
  })
  await runCliFrom(viteOnlyRoot, "add", "button")
  await assertAppInstall(viteOnlyRoot)
  const viteOnlyTsconfig = parseJsonc(
    await fs.readFile(path.join(viteOnlyRoot, "tsconfig.app.json"), "utf8")
  )
  assert.deepEqual(viteOnlyTsconfig.compilerOptions.paths["@/*"], ["./app/*"])

  const baseUrlRoot = path.join(tempRoot, "base-url-wildcard")
  await writeMinimalProject(baseUrlRoot, {
    tsconfig: `{
  "compilerOptions": {
    "baseUrl": "./app",
    "paths": {
      "@/*": ["*"]
    }
  }
}
`,
  })
  await runCliFrom(baseUrlRoot, "add", "button")
  await assertAppInstall(baseUrlRoot)

  const pathResolveRoot = path.join(tempRoot, "path-resolve-app")
  await writeMinimalProject(pathResolveRoot, {
    tsconfig: typescriptAliasConfig("./app/*"),
    viteConfig: vitePathResolveAliasConfig("./app"),
  })
  await runCliFrom(pathResolveRoot, "add", "button")
  await assertAppInstall(pathResolveRoot)
  assert.doesNotMatch(
    await fs.readFile(path.join(pathResolveRoot, "vite.config.ts"), "utf8"),
    /from "node:url"/
  )

  const customUiRoot = path.join(tempRoot, "custom-ui-alias")
  await writeMinimalProject(customUiRoot)
  await fs.writeFile(
    path.join(customUiRoot, "banhaten.config.json"),
    `${JSON.stringify({
      $schema: ".banhaten/schema/config.schema.json",
      tailwind: { css: "src/app/globals.css" },
      aliases: {
        ui: "@/lib/utils/ui",
        utils: "@/shared/cn",
        hooks: "@/hooks",
      },
    }, null, 2)}\n`,
    "utf8"
  )
  await runCliFrom(customUiRoot, "add", "carousel")
  const customCarousel = await fs.readFile(
    path.join(customUiRoot, "src", "lib", "utils", "ui", "carousel.tsx"),
    "utf8"
  )
  assert.match(customCarousel, /from "@\/lib\/utils\/ui\/button"/)
  assert.match(customCarousel, /from "@\/shared\/cn"/)
  assert.doesNotMatch(customCarousel, /from "@\/components\/ui\/button"/)

  const directDestinationsRoot = path.join(tempRoot, "direct-destinations")
  await writeMinimalProject(directDestinationsRoot, {
    viteConfig: viteWithoutAlias(),
  })
  await fs.writeFile(
    path.join(directDestinationsRoot, "banhaten.config.json"),
    `${JSON.stringify({
      $schema: ".banhaten/schema/config.schema.json",
      tailwind: { css: "src/app/globals.css" },
      aliases: {
        ui: "./src/components/ui",
        utils: "./src/lib/utils",
        hooks: "./src/hooks",
      },
    }, null, 2)}\n`,
    "utf8"
  )
  await runCliFrom(directDestinationsRoot, "add", "carousel")
  const directVite = await fs.readFile(
    path.join(directDestinationsRoot, "vite.config.ts"),
    "utf8"
  )
  assert.match(directVite, /from "@tailwindcss\/vite"/)
  assert.match(directVite, /plugins: \[tailwindcss\(\)\]/)
  assert.doesNotMatch(directVite, /alias:/)
  assert.doesNotMatch(directVite, /from "node:url"/)
  const directCarousel = await fs.readFile(
    path.join(
      directDestinationsRoot,
      "src",
      "components",
      "ui",
      "carousel.tsx"
    ),
    "utf8"
  )
  assert.match(directCarousel, /from "\.\/button"/)
  assert.match(directCarousel, /from "\.\.\/\.\.\/lib\/utils"/)
  assert.match(
    directCarousel,
    /from "\.\.\/\.\.\/hooks\/use-direction"/
  )
  assert.doesNotMatch(directCarousel, /from "@\//)

  const specificAliasRoot = path.join(tempRoot, "specific-project-alias")
  await writeMinimalProject(specificAliasRoot, {
    tsconfig: `{
  "compilerOptions": {
    "paths": {
      "@/features/*": ["./app/features/*"]
    }
  }
}
`,
    viteConfig: `import { fileURLToPath, URL } from "node:url"
import { defineConfig } from "vite"

export default defineConfig({
  resolve: {
    alias: {
      "@/features": fileURLToPath(new URL("./app/features", import.meta.url)),
    },
  },
  plugins: [],
})
`,
  })
  const dryRunBefore = await snapshotDirectory(specificAliasRoot)
  await runCliFrom(specificAliasRoot, "init", "--dry-run")
  assert.deepEqual(await snapshotDirectory(specificAliasRoot), dryRunBefore)
  await runCliFrom(specificAliasRoot, "init")
  const specificVite = await fs.readFile(
    path.join(specificAliasRoot, "vite.config.ts"),
    "utf8"
  )
  assert.ok(
    specificVite.indexOf('"@/features"') < specificVite.indexOf('"@"'),
    "the generated root alias must not shadow an existing specific alias"
  )

  const outsideRoot = path.join(tempRoot, "outside-destination")
  const outsideTarget = path.join(tempRoot, "escaped.css")
  await writeMinimalProject(outsideRoot)
  await fs.writeFile(
    path.join(outsideRoot, "banhaten.config.json"),
    `${JSON.stringify({
      $schema: ".banhaten/schema/config.schema.json",
      tailwind: { css: "../escaped.css" },
      aliases: {
        ui: "@/components/ui",
        utils: "@/lib/utils",
        hooks: "@/hooks",
      },
    }, null, 2)}\n`,
    "utf8"
  )
  const outsideBefore = await snapshotDirectory(outsideRoot)
  const outsideResult = await runCliFailureFrom(
    outsideRoot,
    "add",
    "button"
  )
  assert.match(outsideResult.stderr, /tailwind\.css resolves outside the project/)
  assert.deepEqual(await snapshotDirectory(outsideRoot), outsideBefore)
  await assertMissing(outsideTarget)

  const unsafePlans = [
    {
      name: "conflicting-roots",
      tsconfig: typescriptAliasConfig("./app/*"),
      viteConfig: viteAliasConfig("./src"),
      error: /alias conflict for "@".*resolves to \.\/app.*resolves to \.\/src/s,
    },
    {
      name: "relative-vite-string",
      tsconfig: typescriptAliasConfig("./app/*"),
      viteConfig: viteLiteralAliasConfig("./app"),
      error: /a string alias must be absolute/,
    },
    {
      name: "overlapping-typescript-alias",
      tsconfig: `{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"],
      "@/components/*": ["./app/components/*"]
    }
  }
}
`,
      error: /alias "@\/components\/\*" overlaps a configured Banhaten destination/,
    },
    {
      name: "descendant-typescript-alias",
      tsconfig: `{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"],
      "@/components/ui/button": ["./app/special-button.tsx"]
    }
  }
}
`,
      error: /alias "@\/components\/ui\/button" overlaps a configured Banhaten destination/,
    },
    {
      name: "ambiguous-typescript-targets",
      tsconfig: `{
  "compilerOptions": {
    "paths": {
      "@/*": ["./app/*", "./src/*"]
    }
  }
}
`,
      error: /must contain exactly one static target/,
    },
    {
      name: "invalid-typescript-wildcard",
      tsconfig: typescriptAliasConfig("app*"),
      error: /must contain one terminal \*/,
    },
    {
      name: "inherited-typescript-alias",
      tsconfig: `{
  "extends": "./tsconfig.base.json",
  "compilerOptions": {
    "target": "es2022"
  }
}
`,
      error: /effective aliases cannot be validated safely/,
    },
    {
      name: "vite-config-spread",
      viteConfig: `import { defineConfig } from "vite"

const shared = {}
export default defineConfig({
  ...shared,
  plugins: [],
})
`,
      error: /config cannot contain spread properties/,
    },
    {
      name: "duplicate-vite-alias",
      viteConfig: `import { fileURLToPath, URL } from "node:url"
import { defineConfig } from "vite"

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./app", import.meta.url)),
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
})
`,
      error: /resolve\.alias contains duplicate property "@"/,
    },
    {
      name: "dynamic-vite-alias",
      viteConfig: `import { defineConfig } from "vite"

const getRoot = () => "/tmp/app"
export default defineConfig({
  resolve: {
    alias: {
      "@": getRoot(),
    },
  },
})
`,
      error: /resolve\.alias\["@"\] must use a static string/,
    },
  ]

  for (const testCase of unsafePlans) {
    const projectRoot = path.join(tempRoot, testCase.name)
    await writeMinimalProject(projectRoot, testCase)
    const before = await snapshotDirectory(projectRoot)
    const result = await runCliFailureFrom(projectRoot, "add", "button")

    assert.equal(result.stdout, "")
    assert.match(result.stderr, testCase.error)
    assert.deepEqual(await snapshotDirectory(projectRoot), before)
  }

  console.log("CLI install plan test passed")
} finally {
  await fs.rm(tempRoot, { recursive: true, force: true })
}

function typescriptAliasConfig(target) {
  return `{
  "compilerOptions": {
    "target": "es2022",
    "moduleResolution": "bundler",
    "paths": {
      "@/*": [${JSON.stringify(target)}]
    }
  },
  "include": ["app", "src"]
}
`
}

function viteAliasConfig(sourceRoot) {
  return `import { fileURLToPath, URL } from "node:url"
import { defineConfig } from "vite"

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL(${JSON.stringify(sourceRoot)}, import.meta.url)),
    },
  },
  plugins: [],
})
`
}

function viteLiteralAliasConfig(sourceRoot) {
  return `import { defineConfig } from "vite"

export default defineConfig({
  resolve: {
    alias: {
      "@": ${JSON.stringify(sourceRoot)},
    },
  },
})
`
}

function viteWithoutAlias() {
  return `import { defineConfig } from "vite"

export default defineConfig({
  plugins: [],
})
`
}

function vitePathResolveAliasConfig(sourceRoot) {
  return `import path from "node:path"
import { defineConfig } from "vite"

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname, ${JSON.stringify(sourceRoot)}),
    },
  },
  plugins: [],
})
`
}

function viteAliasPattern(sourceRoot) {
  return new RegExp(
    `"@": fileURLToPath\\(new URL\\("\\./${sourceRoot}", import\\.meta\\.url\\)\\)`
  )
}

async function assertAppInstall(projectRoot) {
  for (const target of [
    "app/components/ui/button.tsx",
    "app/components/ui/spinner.tsx",
    "app/hooks/use-direction.ts",
    "app/lib/utils.ts",
  ]) {
    await fs.access(path.join(projectRoot, target))
    await assertMissing(path.join(projectRoot, "src", target.slice(4)))
  }
}
