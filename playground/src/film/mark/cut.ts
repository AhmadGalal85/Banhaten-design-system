import type { BrandTheme } from "../../app/types"

// Durations are integer film frames at 30 fps. The edit slows into a 1.4 second signature.
export const cuts = [
  ["drawing", "Vector", 3, "Banhaten", false],
  ["avatars", "Avatar group", 3, "+8", false],
  ["tabs", "Tabs", 4, "Library", false],
  ["swatches", "Palette", 4, "Primary", false],
  ["dock", "App dock", 4, "Banhaten", false],
  ["tools", "Toolbar", 5, "Components", true],
  ["tags", "Tags", 5, "UI kit", true],
  ["command", "Command menu", 6, "Search Banhaten", true],
  ["arabic", "Button", 6, "افتح المكتبة", false],
  ["toast", "Notification", 7, "Library updated", false],
  ["table", "Table", 7, "Banhaten", false],
  ["choice", "Radio cards", 8, "Banhaten", false],
  ["phone", "Profile", 8, "Banhaten", false],
  ["chat", "Chat bubbles", 9, "أكيد!", false],
  ["dial", "Progress", 10, "Syncing assets", true],
  ["menu", "Workspace menu", 10, "بنهاتن", true],
  ["message", "Composer", 11, "Ask Banhaten…", true],
  ["gallery", "Image cards", 13, "Banhaten", true],
  ["type", "Type specimen", 14, "Design", false],
  ["icons", "Icon library", 15, "", false],
  ["signature", "Wordmark", 16, "Banhaten", false],
  ["solo", "Symbol", 42, "", true],
] as const

export type Shot = {
  id: typeof cuts[number][0]
  label: string
  frames: number
  brand: BrandTheme
  dark: boolean
}

export const defaultShots: Shot[] = cuts.map(([id, , frames, label, dark]) => ({ id, frames, label, dark, brand: "blue" }))
export const nameOf = (shot: Shot) => cuts.find(([id]) => shot.id === id)![1]
export const fps = 30
