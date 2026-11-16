import * as React from "react"

/**
 * Documentation-only forced states. A state matrix shows hover, pressed and focus side by side, but the
 * browser applies those pseudo-classes to one element at a time. This copies every stylesheet rule that
 * uses `:hover`, `:active` or `:focus-visible` into a twin keyed on `data-force-state`, so a preview renders
 * the component's own styles for a state without the component knowing about it.
 */
export type ForcedState = "hover" | "pressed" | "focused"

// The lookbehind skips escaped colons, which are part of a Tailwind class name (`.hover\:bg-x`), not a
// pseudo-class.
const forcedStates: ReadonlyArray<readonly [pseudo: RegExp, attribute: string]> = [
  [/(?<!\\):focus-visible/g, '[data-force-state="focused"]'],
  [/(?<!\\):hover/g, '[data-force-state="hover"]'],
  [/(?<!\\):active/g, '[data-force-state="pressed"]'],
]

const processed = new WeakSet<CSSStyleSheet>()

type RuleParent = CSSStyleSheet | CSSGroupingRule | CSSStyleRule

/** The selector with each state pseudo-class swapped for its attribute, or null when it has none. */
export function forceStateSelector(selector: string) {
  if (selector.includes("data-force-state")) return null
  let next = selector
  for (const [pseudo, attribute] of forcedStates) {
    next = next.replace(pseudo, attribute)
  }
  return next === selector ? null : next
}

// Tailwind v4 nests its variants (`.focus-visible\:x { &:focus-visible { … } }`), so nested rules are
// walked too, and a twin copies the whole rule body, nested at-rules included.
function cloneRules(rules: CSSRuleList, parent: RuleParent) {
  for (let index = rules.length - 1; index >= 0; index -= 1) {
    const rule = rules[index]
    if (rule instanceof CSSStyleRule) {
      const selector = forceStateSelector(rule.selectorText)
      if (selector) {
        try {
          parent.insertRule(`${selector} ${rule.cssText.slice(rule.cssText.indexOf("{"))}`, index + 1)
        } catch {
          // A rewritten rule the engine rejects is skipped.
        }
        continue
      }
    }
    const children = (rule as CSSGroupingRule).cssRules
    if (children?.length) cloneRules(children, rule as CSSGroupingRule | CSSStyleRule)
  }
}

export function installForcedStates() {
  if (typeof document === "undefined" || typeof CSSStyleRule === "undefined") return
  for (const sheet of Array.from(document.styleSheets)) {
    if (processed.has(sheet)) continue
    let rules: CSSRuleList
    try {
      rules = sheet.cssRules
    } catch {
      continue
    }
    processed.add(sheet)
    cloneRules(rules, sheet)
  }
}

/** Installs the twins now and again whenever a stylesheet is added or replaced (lazy pages, hot reload). */
export function useForcedStates() {
  React.useEffect(() => {
    installForcedStates()
    if (typeof MutationObserver === "undefined") return
    const observer = new MutationObserver(() => installForcedStates())
    observer.observe(document.head, { characterData: true, childList: true, subtree: true })
    return () => observer.disconnect()
  }, [])
}
