import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { existsSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { createFilter } from "vite"
import { defineConfig, mergeConfig } from "vitest/config"

import { exampleSourcesPlugin } from "./scripts/example-sources.mjs"
import { agentDocsPlugin } from "./scripts/agent-docs.mjs"
import { splitMaterialIconsPlugin } from "./scripts/split-material-icons.mjs"

const root = path.dirname(fileURLToPath(import.meta.url))
const registryRoot = path.resolve(root, "../registry")
const registryRuntimeUiRoot = path.resolve(
  root,
  ".generated/registry/components/ui"
)
const packageEntryAliases = [
  ["@radix-ui/react-accordion", "dist/index.mjs"],
  ["@radix-ui/react-alert-dialog", "dist/index.mjs"],
  ["@radix-ui/react-avatar", "dist/index.mjs"],
  ["@radix-ui/react-checkbox", "dist/index.mjs"],
  ["@radix-ui/react-collapsible", "dist/index.mjs"],
  ["@radix-ui/react-context-menu", "dist/index.mjs"],
  ["@radix-ui/react-dialog", "dist/index.mjs"],
  ["@radix-ui/react-dropdown-menu", "dist/index.mjs"],
  ["@radix-ui/react-hover-card", "dist/index.mjs"],
  ["@radix-ui/react-menubar", "dist/index.mjs"],
  ["@radix-ui/react-navigation-menu", "dist/index.mjs"],
  ["@radix-ui/react-scroll-area", "dist/index.mjs"],
  ["@radix-ui/react-select", "dist/index.mjs"],
  ["@radix-ui/react-slider", "dist/index.mjs"],
  ["@radix-ui/react-slot", "dist/index.mjs"],
  ["@radix-ui/react-switch", "dist/index.mjs"],
  ["@radix-ui/react-tabs", "dist/index.mjs"],
  ["@radix-ui/react-tooltip", "dist/index.mjs"],
  ["class-variance-authority", "dist/index.mjs"],
  ["clsx", "dist/clsx.mjs"],
  ["cmdk", "dist/index.mjs"],
  ["embla-carousel-react", "esm/embla-carousel-react.esm.js"],
  ["react-resizable-panels", "dist/react-resizable-panels.js"],
  ["recharts", "es6/index.js"],
  ["tailwind-merge", "dist/bundle-mjs.mjs"],
] as const

export const sharedConfig = defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // Build only: one module per Material Symbols icon, so icons ship with the
    // pages that use them instead of all landing in the initial bundle.
    splitMaterialIconsPlugin({
      distRoot: path.resolve(root, "node_modules/@nine-thirty-five/material-symbols-react/dist"),
    }),
  ],
  build: {
    // Load font subsets on demand and share one cacheable logo across guide pages.
    assetsInlineLimit: (filePath) => /(?:\.woff2?|Banhaten logo\.png)$/.test(filePath) ? false : undefined,
    chunkSizeWarningLimit: 550,
    manifest: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Keep the optional chart engine out of the app shell, with its
          // renderer, series, controls, and engine inside the lazy budgets.
          if (/[\\/]node_modules[\\/]zrender[\\/]/.test(id)) {
            return "echarts-renderer"
          }
          const echartsModule = id
            .replaceAll("\\", "/")
            .split("/node_modules/echarts/lib/")[1]
          if (echartsModule && !echartsModule.startsWith("export/")) {
            if (
              /^chart\/(?:line|bar|pictorialBar|pie|radar|sankey|gauge)\//.test(echartsModule)
            ) {
              return "echarts-series"
            }
            if (
              /^component\/(?:dataZoom|legend|graphic|aria|axisPointer|grid|polar|radar)\//.test(echartsModule) ||
              // Polar and radar coordinates ship with their components, which
              // keeps the shared engine chunk clear of its gzip budget.
              /^coord\/(?:polar|radar)\//.test(echartsModule) ||
              /^(?:component\/(?:polar|radar)|layout\/barPolar)\.js$/.test(echartsModule) ||
              /^component\/tooltip\/(?:Tooltip|install)/.test(echartsModule) ||
              /^component\/axis\/\w*AxisView\.js$/.test(echartsModule)
            ) {
              return "echarts-controls"
            }
            // Shared helpers stay with their models. Public export barrels are
            // left to Rollup so they cannot create cycles between vendor chunks.
            return "echarts-engine"
          }
          if (
            /[\\/]node_modules[\\/](?:react|react-dom|scheduler)[\\/]/.test(
              id
            )
          ) {
            return "react-vendor"
          }
        },
      },
    },
  },
  resolve: {
    alias: [
      ...packageEntryAliases.map(([packageName, entrypoint]) => ({
        find: new RegExp(`^${escapeRegExp(packageName)}$`),
        replacement: path.resolve(root, "node_modules", packageName, entrypoint),
      })),
      {
        find: /^react$/,
        replacement: path.resolve(root, "node_modules/react/index.js"),
      },
      {
        find: /^react\/jsx-runtime$/,
        replacement: path.resolve(root, "node_modules/react/jsx-runtime.js"),
      },
      {
        find: /^@nine-thirty-five\/material-symbols-react\/(.+)$/,
        replacement: `${path.resolve(
          root,
          "node_modules/@nine-thirty-five/material-symbols-react/dist"
        )}/$1/index.js`,
      },
      {
        find: /^@nine-thirty-five\/material-symbols-react$/,
        replacement: path.resolve(
          root,
          "node_modules/@nine-thirty-five/material-symbols-react/dist/index.js"
        ),
      },
      {
        find: /^@\/components\/ui\/expanded\/(.+)$/,
        replacement: `${path.resolve(registryRuntimeUiRoot, "expanded")}/$1`,
      },
      {
        find: /^@\/components\/ui\/(.+)$/,
        replacement: `${registryRuntimeUiRoot}/$1`,
      },
      {
        find: /^@\/banban-components\/(.+)$/,
        replacement: `${path.resolve(registryRuntimeUiRoot, "expanded")}/$1`,
      },
      {
        find: /^@\/lib\/utils$/,
        replacement: path.resolve(registryRoot, "utils/cn.ts"),
      },
      {
        find: /^@\/hooks\/use-direction$/,
        replacement: path.resolve(registryRoot, "hooks/use-direction.ts"),
      },
      {
        find: /^@\/hooks\/use-motion-end$/,
        replacement: path.resolve(registryRoot, "hooks/use-motion-end.ts"),
      },
      {
        find: /^@\/hooks\/use-controllable-state$/,
        replacement: path.resolve(registryRoot, "hooks/use-controllable-state.ts"),
      },
      {
        find: /^@\/hooks\/use-interaction-sound$/,
        replacement: path.resolve(registryRoot, "hooks/use-interaction-sound.ts"),
      },
      {
        find: /^@\/hooks\/use-reduced-motion$/,
        replacement: path.resolve(registryRoot, "hooks/use-reduced-motion.ts"),
      },
      {
        find: /^@\/hooks\/use-listbox-navigation$/,
        replacement: path.resolve(registryRoot, "hooks/use-listbox-navigation.ts"),
      },
      {
        find: "@",
        replacement: path.resolve(root, "src"),
      },
    ],
  },
  server: {
    fs: {
      allow: [root, path.resolve(root, "..")],
    },
    watch: {
      // Playwright writes traces to output/ during e2e runs. Skip them so the
      // dev server isn't handling trace files while the pages under test load.
      ignored: ["**/output/**"],
    },
  },
})

// Keep the local showcase outside the docs server and its production bundle.
const showcaseFiles = [
  "**/playground/showcase/**",
  "**/playground/src/{cole,covers,craft,dimensional,film,landing,morph,one-more-test,reveal,wall,wireframe}/**",
]
const isShowcaseFile = createFilter(showcaseFiles)

export default mergeConfig(sharedConfig, defineConfig({
  plugins: [
    agentDocsPlugin(),
    exampleSourcesPlugin(),
    {
      name: "playground-only",
      apply: "build",
      buildStart() {
        if (existsSync(path.join(root, "public/showcase"))) {
          this.error("Showcase media belongs in showcase/public, outside the playground's public directory.")
        }
      },
      generateBundle() {
        for (const id of this.getModuleIds()) {
          if (isShowcaseFile(id)) {
            this.error(`Showcase module in playground build: ${id}`)
          }
        }
      },
    },
  ],
  // The shared test runner also exercises the standalone showcase.
  server: process.env.VITEST ? {} : {
    fs: {
      // Preserve Vite's defaults when extending the deny list.
      deny: [".env", ".env.*", "*.{crt,pem}", "**/.git/**", ...showcaseFiles],
    },
  },
  test: {
    css: true,
    environment: "jsdom",
    include: ["src/test/**/*.test.{ts,tsx}"],
    setupFiles: ["./src/test/setup.ts"],
  },
}))

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}
