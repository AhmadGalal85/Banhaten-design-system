import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

function isMusl() {
  try {
    return readFileSync("/usr/bin/ldd", "utf8").includes("musl");
  } catch {
    const report = process.report?.getReport?.();
    return Boolean(
      report &&
        !report.header?.glibcVersionRuntime &&
        report.sharedObjects?.some((path) => path.includes("libc.musl-") || path.includes("ld-musl-"))
    );
  }
}

function getNativePackageName() {
  if (process.platform !== "linux") {
    return null;
  }

  if (process.arch === "x64") {
    return isMusl() ? "@tailwindcss/oxide-linux-x64-musl" : "@tailwindcss/oxide-linux-x64-gnu";
  }

  if (process.arch === "arm64") {
    return isMusl() ? "@tailwindcss/oxide-linux-arm64-musl" : "@tailwindcss/oxide-linux-arm64-gnu";
  }

  if (process.arch === "arm") {
    return isMusl() ? "@tailwindcss/oxide-linux-arm-musleabihf" : "@tailwindcss/oxide-linux-arm-gnueabihf";
  }

  return null;
}

function getOxideVersion() {
  const packageLock = JSON.parse(readFileSync(resolve(projectRoot, "package-lock.json"), "utf8"));
  const oxidePackage = packageLock.packages?.["node_modules/@tailwindcss/oxide"];

  if (!oxidePackage?.version) {
    throw new Error("Could not find @tailwindcss/oxide in package-lock.json");
  }

  return oxidePackage.version;
}

const nativePackageName = getNativePackageName();

if (!nativePackageName) {
  process.exit(0);
}

try {
  require.resolve(`${nativePackageName}/package.json`);
} catch {
  const version = getOxideVersion();
  console.log(`Installing missing Tailwind native package ${nativePackageName}@${version}`);
  execFileSync(
    process.platform === "win32" ? "npm.cmd" : "npm",
    ["install", "--no-save", "--package-lock=false", "--ignore-scripts", "--include=optional", `${nativePackageName}@${version}`],
    { cwd: projectRoot, stdio: "inherit" }
  );
}

require.resolve(`${nativePackageName}/package.json`);
