/**
 * Whether the sidebar shows the maintainer-only Internal group.
 *
 * On by default, so pages like the Coverage Matrix are listed right away.
 * Readers can hide the group with the sidebar toggle or by opening the site
 * with `?internal=0` (`?internal` turns it back on). The choice is remembered
 * per browser.
 */
const storageKey = "banhaten-playground-show-internal"

export function readShowInternalPages(): boolean {
  if (typeof window === "undefined") return true

  try {
    const flag = new URLSearchParams(window.location.search).get("internal")
    if (flag !== null) {
      const enabled = flag !== "0" && flag !== "false" && flag !== "off"
      writeShowInternalPages(enabled)
      return enabled
    }

    return window.localStorage.getItem(storageKey) !== "0"
  } catch {
    return true
  }
}

export function writeShowInternalPages(enabled: boolean) {
  try {
    if (enabled) {
      window.localStorage.removeItem(storageKey)
    } else {
      window.localStorage.setItem(storageKey, "0")
    }
  } catch {
    // Storage can be blocked; the toggle still works for this visit.
  }
}
