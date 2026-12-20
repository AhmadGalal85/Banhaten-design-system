/**
 * Whether the sidebar shows the maintainer-only Internal group.
 *
 * Maintainers opt in using the sidebar or ?internal=1. A stored choice
 * survives reloads. ?internal=0 always switches it off.
 */
const storageKey = "banhaten-playground-show-internal"

export function readShowInternalPages(): boolean {
  if (typeof window === "undefined") return false

  try {
    const flag = new URLSearchParams(window.location.search).get("internal")
    if (flag !== null) {
      const enabled = flag === "1" || flag === "true" || flag === "on"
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
