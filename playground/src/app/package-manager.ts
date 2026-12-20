import * as React from "react"

export const managers = [
  { name: "npm", runner: "npx", install: "npm install" },
  { name: "pnpm", runner: "pnpm dlx", install: "pnpm install" },
  { name: "Yarn", runner: "yarn dlx", install: "yarn install" },
  { name: "Bun", runner: "bunx", install: "bun install" },
]

const key = "banhaten-package-manager"
let sessionChoice: string | undefined

function readManager() {
  try {
    sessionChoice ??= window.localStorage.getItem(key) ?? undefined
  } catch {
    // Keep the in-memory choice when storage is unavailable.
  }
  return managers.find((m) => m.name === sessionChoice) ?? managers[0]
}

export function usePackageManager() {
  const [manager, setManager] = React.useState(readManager)
  function choose(next: typeof manager) {
    setManager(next)
    sessionChoice = next.name
    try {
      window.localStorage.setItem(key, next.name)
    } catch {
      // The selection still works for the duration of the visit.
    }
  }
  return { manager, choose, cli: `${manager.runner} banhaten` }
}
