import { execFile } from "node:child_process"
import fs from "node:fs/promises"
import os from "node:os"
import path from "node:path"
import process from "node:process"
import { promisify } from "node:util"

const execFileAsync = promisify(execFile)

export async function createPackedArtifact(repoRoot) {
  const tempRoot = await fs.mkdtemp(path.join(os.tmpdir(), "banhaten-pack-"))
  const packRoot = path.join(tempRoot, "pack")
  const unpackRoot = path.join(tempRoot, "unpacked")

  try {
    await Promise.all([
      fs.mkdir(packRoot, { recursive: true }),
      fs.mkdir(unpackRoot, { recursive: true }),
    ])

    // Windows cannot execute npm.cmd through execFile. Run npm's JS entry
    // directly so paths remain arguments and never pass through a shell.
    const npmCli = process.env.npm_execpath ??
      path.join(path.dirname(process.execPath), "node_modules", "npm", "bin", "npm-cli.js")
    const { stdout } = await execFileAsync(
      process.platform === "win32" ? process.execPath : "npm",
      [
        ...(process.platform === "win32" ? [npmCli] : []),
        "pack",
        "--json",
        "--ignore-scripts",
        "--pack-destination",
        packRoot,
      ],
      {
        cwd: repoRoot,
        encoding: "utf8",
        maxBuffer: 1024 * 1024 * 16,
      }
    )
    const results = JSON.parse(stdout)
    if (!Array.isArray(results) || results.length !== 1) {
      throw new Error("npm pack must produce exactly one artifact")
    }

    const [pack] = results
    if (
      typeof pack.filename !== "string" ||
      pack.filename !== path.basename(pack.filename)
    ) {
      throw new Error(`npm pack returned an unsafe filename: ${pack.filename}`)
    }

    const tarballPath = path.join(packRoot, pack.filename)
    await execFileAsync("tar", ["-xzf", tarballPath, "-C", unpackRoot], {
      encoding: "utf8",
      maxBuffer: 1024 * 1024 * 8,
    })

    const packageRoot = path.join(unpackRoot, "package")
    await fs.access(path.join(packageRoot, "package.json"))

    return {
      cleanup: () => fs.rm(tempRoot, { force: true, recursive: true }),
      pack,
      packageRoot,
      tarballPath,
      tempRoot,
    }
  } catch (error) {
    await fs.rm(tempRoot, { force: true, recursive: true })
    throw error
  }
}
