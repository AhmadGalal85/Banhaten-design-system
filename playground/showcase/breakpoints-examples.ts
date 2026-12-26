import type { ExampleCategoryId } from "@/app/examples/types"

import { arabicText, arabicWeekdays, longText } from "./breakpoints-copy"
import type { Stop } from "./breakpoints-measure"

export type BreakpointExample = {
  /** Used in the address: #breakpoint-ruler/<id>. */
  id: string
  name: string
  category: ExampleCategoryId
  screen: string
  /** Cards stop growing at their own maximum. Screens fill the room they get. */
  kind: "card" | "screen"
  max: number
  min: number
  /** Widths where the example swaps parts in JavaScript instead of CSS. */
  stops?: Stop[]
}

// The app shell reads its own width, so its two changes are named here and measured like the rest.
const shellStops: Stop[] = [
  { before: "Full sidebar", px: 1151, selector: "[data-slot=sidebar]", title: "Sidebar folds to icons" },
  { before: "Icon sidebar", px: 639, selector: "[aria-controls]", title: "Sidebar becomes a menu" },
]

export const breakpointExamples: BreakpointExample[] = [
  { category: "elements", id: "project", kind: "card", max: 768, min: 280, name: "Project", screen: "project-header-filters" },
  { category: "elements", id: "referrals", kind: "card", max: 576, min: 260, name: "Referrals", screen: "referral-rewards" },
  { category: "elements", id: "ticket", kind: "card", max: 448, min: 240, name: "Ticket", screen: "concert-ticket-card" },
  { category: "elements", id: "shipment", kind: "card", max: 450, min: 240, name: "Shipment", screen: "shipment-summary" },
  { category: "elements", id: "wallet", kind: "card", max: 448, min: 240, name: "Wallet", screen: "top-up-wallet" },
  { category: "details", id: "invoice", kind: "screen", max: 720, min: 320, name: "Invoice", screen: "invoice-detail" },
  { category: "details", id: "chalet", kind: "screen", max: 1200, min: 320, name: "Chalet", screen: "holiday-home" },
  { category: "dashboards", id: "store", kind: "screen", max: 1200, min: 320, name: "Store", screen: "online-store-dashboard" },
  { category: "forms", id: "clinic", kind: "screen", max: 1200, min: 320, name: "Clinic", screen: "clinic-appointment-booking" },
  { category: "dashboards", id: "schedule", kind: "screen", max: 1200, min: 320, name: "Schedule", screen: "schedule", stops: shellStops },
]

export const copies = ["default", "long", "arabic"] as const
export type Copy = typeof copies[number]
export const copyNames: Record<Copy, string> = { arabic: "Arabic", default: "Default", long: "Long text" }

/** The text an example shows for a copy, keyed by its original text. */
export function dictionary(example: BreakpointExample, copy: Copy): Record<string, string> {
  if (copy === "arabic") return arabicText
  if (copy === "long") return longText[example.id] ?? {}
  return {}
}

/** A calendar's heading row: seven single letters side by side. */
function weekday(node: Node) {
  if (!/^[SMTWF]$/.test(node.nodeValue!.trim())) return undefined
  let cell = node.parentElement
  while (cell && cell.parentElement?.childElementCount === 1) cell = cell.parentElement
  const row = cell?.parentElement
  return row?.childElementCount === 7 ? arabicWeekdays[[...row.children].indexOf(cell!)] : undefined
}

const attributes = ["placeholder", "aria-label", "alt"]

/** Swaps the text inside a rendered example and keeps it swapped while the example is used. */
export function translate(root: HTMLElement, words: Record<string, string>) {
  if (!Object.keys(words).length) return () => {}
  const written = new WeakMap<Node, string>()

  const swap = () => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
    while (walker.nextNode()) {
      const node = walker.currentNode
      const text = node.nodeValue ?? ""
      if (written.get(node) === text) continue
      const next = words[text.trim()] ?? (words === arabicText ? weekday(node) : undefined)
      if (next === undefined) continue
      const value = text.replace(text.trim(), () => next)
      written.set(node, value)
      node.nodeValue = value
    }
    for (const name of attributes) {
      for (const node of root.querySelectorAll(`[${name}]`)) {
        const next = words[node.getAttribute(name)!.trim()]
        if (next !== undefined && next !== node.getAttribute(name)) node.setAttribute(name, next)
      }
    }
  }

  swap()
  const observer = new MutationObserver(swap)
  observer.observe(root, { attributeFilter: attributes, attributes: true, characterData: true, childList: true, subtree: true })
  return () => observer.disconnect()
}
