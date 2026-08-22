import { describe, expect, it } from "vitest"

import {
  arabicFontOptions,
  defaultArabicFont,
  getArabicFontOption,
} from "../app/font-options"

describe("Arabic font options", () => {
  it("uses Noto Sans Arabic as the only default", () => {
    expect(defaultArabicFont).toBe("noto-sans-arabic")
    expect(arabicFontOptions.filter((option) => option.isDefault)).toEqual([
      expect.objectContaining({
        id: "noto-sans-arabic",
        label: "Noto Sans Arabic",
      }),
    ])
    expect(getArabicFontOption(defaultArabicFont).cssFamily).toBe(
      '"Noto Sans Arabic", sans-serif'
    )
  })
})
