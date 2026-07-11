import path from "node:path"
import process from "node:process"

import { inspectPackageManagerContext } from "./package-manager.js"

export function printResult(
  title,
  writes,
  dryRun,
  runtimeOptions,
  install = { command: null, cwd: null, required: false }
) {
  if (runtimeOptions.json) {
    console.log(JSON.stringify({ dryRun, title, writes, install }, null, 2))
    return
  }

  if (runtimeOptions.silent) return

  console.log(`${dryRun ? "Dry run: " : ""}${title}`)
  for (const write of writes) {
    console.log(write.startsWith("--- ") ? write : `- ${write}`)
  }
}

export function printInstallHint(install, dryRun, runtimeOptions) {
  if (dryRun || runtimeOptions.json || runtimeOptions.silent) return

  if (install.required) {
    const location = path.resolve(process.cwd()) === install.cwd
      ? ""
      : ` in ${install.cwd}`
    console.log(`\nNext: run ${install.command}${location} to install the dependency changes.`)
  }
}

export async function resolveInstallAction(cwd, required) {
  if (!required) {
    return {
      evidence: [],
      install: { command: null, cwd: null, required: false },
    }
  }

  const managerState = await inspectPackageManagerContext(cwd)
  const { context } = managerState
  return {
    evidence: managerState.evidence,
    install: {
      command: `${context.manager} install`,
      cwd: context.root,
      required: true,
    },
  }
}
