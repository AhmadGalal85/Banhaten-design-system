export function findPackageDependency(packageJson, name) {
  for (const section of [
    "dependencies",
    "devDependencies",
    "peerDependencies",
    "optionalDependencies",
  ]) {
    const version = packageJson[section]?.[name]
    if (version) return { section, version }
  }

  return undefined
}

export function semverRangesOverlap(leftRange, rightRange) {
  const leftIntervals = parseSemverRange(leftRange)
  const rightIntervals = parseSemverRange(rightRange)
  if (!leftIntervals || !rightIntervals) return false

  return leftIntervals.some((left) =>
    rightIntervals.some((right) => intervalsOverlap(left, right))
  )
}

function parseSemverRange(range) {
  if (typeof range !== "string") return undefined

  const intervals = []
  for (const branch of range.split("||")) {
    const value = branch.trim()
    if (value === "*" || value === "latest") {
      intervals.push({ min: [0, 0, 0], max: undefined })
      continue
    }

    const match = value.match(/^(\^|~|>=)?\s*(\d+)(?:\.(\d+))?(?:\.(\d+))?$/)
    if (!match) return undefined

    const operator = match[1] || "="
    const version = [
      Number(match[2]),
      Number(match[3] || 0),
      Number(match[4] || 0),
    ]

    if (operator === ">=") {
      intervals.push({ min: version, max: undefined })
    } else if (operator === "~") {
      intervals.push({ min: version, max: [version[0], version[1] + 1, 0] })
    } else if (operator === "^") {
      intervals.push({ min: version, max: nextCaretBoundary(version) })
    } else {
      intervals.push({ min: version, max: incrementPatch(version) })
    }
  }

  return intervals
}

function nextCaretBoundary([major, minor, patch]) {
  if (major > 0) return [major + 1, 0, 0]
  if (minor > 0) return [0, minor + 1, 0]
  return [0, 0, patch + 1]
}

function incrementPatch([major, minor, patch]) {
  return [major, minor, patch + 1]
}

function intervalsOverlap(left, right) {
  return (
    (!right.max || compareSemver(left.min, right.max) < 0) &&
    (!left.max || compareSemver(right.min, left.max) < 0)
  )
}

function compareSemver(left, right) {
  for (let index = 0; index < 3; index += 1) {
    if (left[index] !== right[index]) return left[index] - right[index]
  }
  return 0
}
