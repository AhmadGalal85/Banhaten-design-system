/**
 * Whether the sidebar shows maintainer-only groups (Internal, Visual QA).
 *
 * Off by default so readers see the docs only. Maintainers turn it on with the
 * sidebar toggle or by opening the site with `?internal` (`?internal=0` turns
 * it off). The choice is remembered per browser.
 */
const storageKey = "banhaten-playground-show-internal"

export function readShowInternalPages(): boolean {
  if (typeof window === "undefined") return false

  try {
    const flag = new URLSearchParams(window.location.search).get("internal")
    if (flag !== null) {
      const enabled = flag !== "0" && flag !== "false" && flag !== "off"
      writeShowInternalPages(enabled)
      return enabled
    }

    return window.localStorage.getItem(storageKey) === "1"
  } catch {
    return false
  }
}

export function writeShowInternalPages(enabled: boolean) {
  try {
    if (enabled) {
      window.localStorage.setItem(storageKey, "1")
    } else {
      window.localStorage.removeItem(storageKey)
    }
  } catch {
    // Storage can be blocked; the toggle still works for this visit.
  }
}
