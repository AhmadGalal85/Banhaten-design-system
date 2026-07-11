import semver from "semver"

const DEPENDENCY_SECTIONS = [
  "dependencies",
  "devDependencies",
  "peerDependencies",
  "optionalDependencies",
]

export function findPackageDependencies(packageJson, name) {
  const declarations = []

  for (const section of DEPENDENCY_SECTIONS) {
    const dependencies = packageJson[section]
    if (
      dependencies &&
      typeof dependencies === "object" &&
      !Array.isArray(dependencies) &&
      Object.hasOwn(dependencies, name)
    ) {
      declarations.push({
        section,
        version: dependencies[name],
      })
    }
  }

  return declarations
}

export function reconcileDependencyRange(declaredRange, requiredRange) {
  const required = parseRange(requiredRange)
  if (required.status !== "valid") {
    return {
      status: "invalid-required",
      range: requiredRange,
    }
  }

  const declared = parseRange(declaredRange)
  if (declared.status === "invalid") {
    return {
      status: "unsupported",
      range: declaredRange,
    }
  }
  if (declared.status === "empty") {
    return {
      status: "conflict",
      range: declaredRange,
    }
  }

  if (semver.subset(declared.range, required.range)) {
    return {
      status: "satisfied",
      range: declaredRange,
    }
  }

  if (semver.subset(required.range, declared.range)) {
    return {
      status: "strengthened",
      range: requiredRange.trim(),
    }
  }

  if (semver.intersects(declared.range, required.range)) {
    return {
      status: "partial-overlap",
      range: declaredRange,
    }
  }

  return {
    status: "conflict",
    range: declaredRange,
  }
}

export function dependencyVersionSatisfies(version, requiredRange) {
  if (typeof version !== "string" || semver.valid(version) === null) return false
  const required = parseRange(requiredRange)
  if (required.status !== "valid") return false
  return semver.satisfies(version, required.range)
}

function parseRange(value) {
  if (typeof value !== "string" || value.trim().length === 0) {
    return { status: "invalid" }
  }
  if (semver.validRange(value) === null) return { status: "invalid" }

  const range = new semver.Range(value)
  if (semver.minVersion(range) === null) return { status: "empty" }
  return { range, status: "valid" }
}
