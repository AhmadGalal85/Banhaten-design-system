import * as React from "react"

/**
 * Reads the live `--bh-*` custom properties off the document root.
 *
 * Pages that already receive the playground's token map can pass it in; every
 * other page gets the same data without threading a prop, and both stay correct
 * when the theme, brand, radius, or direction switches.
 */
export function useLiveTokens(provided?: Record<string, string>) {
  const hasProvided = Boolean(provided && Object.keys(provided).length > 0)
  const [tokens, setTokens] = React.useState<Record<string, string>>({})

  React.useEffect(() => {
    if (hasProvided) return

    const read = () => setTokens(readRootTokens())

    read()

    const observer = new MutationObserver(read)
    observer.observe(document.documentElement, {
      attributeFilter: [
        "class",
        "data-brand-theme",
        "data-radius",
        "data-theme",
        "dir",
        "style",
      ],
      attributes: true,
    })

    return () => observer.disconnect()
  }, [hasProvided])

  return hasProvided ? (provided as Record<string, string>) : tokens
}

function readRootTokens() {
  if (typeof window === "undefined") return {}

  const styles = window.getComputedStyle(document.documentElement)
  const entries: [string, string][] = []

  for (let index = 0; index < styles.length; index += 1) {
    const name = styles.item(index)
    if (!name.startsWith("--bh-")) continue
    entries.push([name, styles.getPropertyValue(name).trim()])
  }

  return Object.fromEntries(entries)
}
