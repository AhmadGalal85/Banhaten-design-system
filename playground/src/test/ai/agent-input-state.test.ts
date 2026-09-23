import { describe, expect, it } from "vitest"

import {
  attachmentKind,
  chipsOf,
  findSlashQuery,
  matchSkills,
  settleLeavingChip,
  withLeavingChips,
  withoutSlashToken,
} from "@/components/ui/agent-input-state"

describe("AgentInput slash tokens", () => {
  it("finds a slash query at the start or after a space, ending at the caret", () => {
    expect(findSlashQuery("/rev", 4)).toEqual({ end: 4, query: "rev", start: 0 })
    expect(findSlashQuery("Please /rev", 11)).toEqual({ end: 11, query: "rev", start: 7 })
    expect(findSlashQuery("/", 1)).toEqual({ end: 1, query: "", start: 0 })
  })

  it("ignores slashes inside words, paths, and text after the caret", () => {
    expect(findSlashQuery("and/or", 6)).toBeNull()
    expect(findSlashQuery("src/app/page", 12)).toBeNull()
    expect(findSlashQuery("/rev and more", 13)).toBeNull()
  })

  it("matches skill names anywhere, ignoring case", () => {
    const skills = [
      { id: "research", name: "Deep research" },
      { id: "review", name: "Code review" },
    ]
    expect(matchSkills(skills, "RE").map(({ id }) => id)).toEqual(["research", "review"])
    expect(matchSkills(skills, "code").map(({ id }) => id)).toEqual(["review"])
  })

  it("takes the token out and trims the spaces it leaves, no-break spaces included", () => {
    expect(withoutSlashToken("Summarize /rev", { end: 14, start: 10 })).toBe("Summarize")
    expect(withoutSlashToken("Summarize /rev", { end: 14, start: 10 })).toBe("Summarize")
    expect(withoutSlashToken("/rev the diff", { end: 4, start: 0 })).toBe(" the diff")
  })
})

describe("AgentInput chips", () => {
  const attachment = { id: "a1", kind: "file" as const, name: "spec.pdf" }

  it("lists skills before attachments with stable keys", () => {
    expect(chipsOf(["review"], [attachment]).map(({ key }) => key)).toEqual([
      "skill-review",
      "attachment-a1",
    ])
  })

  it("puts leaving copies back where they were, unless the chip is live again", () => {
    const live = chipsOf(["b", "c"], [])
    const alpha = chipsOf(["a"], [])[0]
    const beta = chipsOf(["b"], [])[0]

    const merged = withLeavingChips(live, [
      { chip: alpha, index: 0 },
      { chip: beta, index: 1 },
    ])
    expect(merged.map(({ chip, exiting }) => `${chip.key}:${exiting}`)).toEqual([
      "skill-a:true",
      "skill-b:false",
      "skill-c:false",
    ])
  })

  it("closes the gap a settled copy leaves for the copies after it", () => {
    const [alpha, beta] = chipsOf(["a", "b"], [])
    const leaving = [
      { chip: alpha, index: 0 },
      { chip: beta, index: 1 },
    ]

    expect(settleLeavingChip(leaving, "skill-a")).toEqual([{ chip: beta, index: 0 }])
    expect(settleLeavingChip(leaving, "skill-missing")).toBe(leaving)
  })
})

describe("AgentInput attachment kinds", () => {
  it("follows the file's own type and falls back to the picker for untyped files", () => {
    expect(attachmentKind(new File(["png"], "a.png", { type: "image/png" }), "file")).toBe("image")
    expect(attachmentKind(new File(["pdf"], "b.pdf", { type: "application/pdf" }), "image")).toBe(
      "file"
    )
    expect(attachmentKind(new File(["heic"], "c.heic"), "image")).toBe("image")
    expect(attachmentKind(new File(["bin"], "d.bin"), "file")).toBe("file")
  })
})
