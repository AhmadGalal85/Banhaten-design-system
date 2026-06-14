import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { defineConfig } from "vitest/config"

const root = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      {
        find: /^react$/,
        replacement: path.resolve(root, "node_modules/react/index.js"),
      },
      {
        find: /^react\/jsx-runtime$/,
        replacement: path.resolve(root, "node_modules/react/jsx-runtime.js"),
      },
      {
        find: /^lucide-react$/,
        replacement: path.resolve(
          root,
          "node_modules/lucide-react/dist/esm/lucide-react.js"
        ),
      },
      {
        find: /^@\/components\/ui\/expanded\/(.+)$/,
        replacement: `${path.resolve(root, "src/banban-components")}/$1`,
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
  },
  test: {
    css: true,
    environment: "jsdom",
    include: ["src/test/**/*.test.{ts,tsx}"],
    setupFiles: ["./src/test/setup.ts"],
  },
})
