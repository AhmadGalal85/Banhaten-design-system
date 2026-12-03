import crypto from "node:crypto"
import fs from "node:fs"
import path from "node:path"

// sha1 of every project file except installed packages and build output.
export function hashTree(root) {
  const hashes = {}
  visit(root)
  return hashes

  function visit(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === "node_modules" || entry.name === "dist") continue
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) visit(full)
      else if (entry.isFile()) {
        const relative = path.relative(root, full).replaceAll("\\", "/")
        hashes[relative] = crypto.createHash("sha1").update(fs.readFileSync(full)).digest("hex")
      }
    }
  }
}

// Files the agent added or changed, and files it deleted.
export function diffTrees(before, after) {
  const changed = Object.keys(after).filter((file) => before[file] !== after[file]).sort()
  const deleted = Object.keys(before).filter((file) => !(file in after)).sort()
  return { changed, deleted }
}
