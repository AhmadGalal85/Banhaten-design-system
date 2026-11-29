import { act, fireEvent, render, screen, within } from "@testing-library/react"
import { useState } from "react"
import { afterEach, describe, expect, it, vi } from "vitest"

import {
  AgentInput,
  AgentInputNotice,
  AgentInputNoticeLink,
  type AgentInputAttachment,
} from "@/components/ui/agent-input"

import { deferred, simulateMotion } from "./helpers"

afterEach(() => {
  vi.useRealTimers()
})

const field = () => screen.getByRole("textbox", { name: "Ask AI Agent" })
const addMenuName = "Add photos or files"

async function openMenuOf(trigger: HTMLElement) {
  trigger.focus()
  fireEvent.keyDown(trigger, { key: "ArrowDown" })
  return screen.findByRole("menu")
}

async function openAddMenu() {
  const trigger = screen.getByRole("button", { name: addMenuName })
  trigger.focus()
  fireEvent.keyDown(trigger, { key: "ArrowDown" })
  return screen.findByRole("menu")
}

const pickFiles = (container: HTMLElement, files: File[]) =>
  fireEvent.change(container.querySelector('input[type="file"]')!, { target: { files } })

describe("AgentInput", () => {
  const skills = [
    { id: "code-review", name: "Code review" },
    { id: "web-search", name: "Web search" },
  ]

  it("opens the slash palette, inserts a skill chip, and sends the prompt", () => {
    const onSend = vi.fn()
    render(<AgentInput onSend={onSend} skills={skills} />)

    expect(screen.getByRole("button", { name: "Send" })).toBeDisabled()

    fireEvent.change(field(), { target: { value: "/co" } })
    expect(screen.getByRole("listbox", { name: "Skills" })).toBeInTheDocument()
    fireEvent.click(screen.getByRole("option", { name: "Code review" }))

    expect(screen.queryByRole("listbox")).toBeNull()
    expect(screen.getByRole("button", { name: "Remove Code review" })).toBeInTheDocument()

    fireEvent.change(field(), { target: { value: "Review the auth middleware" } })
    expect(screen.getByRole("button", { name: "Send" })).toBeEnabled()
    fireEvent.keyDown(field(), { key: "Enter" })

    expect(onSend).toHaveBeenCalledWith({
      attachments: [],
      model: undefined,
      skills: ["code-review"],
      text: "Review the auth middleware",
    })
    expect(field()).toHaveValue("")
  })

  it("sends with Enter and leaves Shift+Enter and IME confirmations to the editor", () => {
    const onSend = vi.fn()
    render(<AgentInput defaultValue="日本語で説明して" onSend={onSend} />)

    fireEvent.keyDown(field(), { key: "Enter", shiftKey: true })
    fireEvent.keyDown(field(), { isComposing: true, key: "Enter" })
    // Safari ends the composition before the keydown and reports keyCode 229.
    fireEvent.keyDown(field(), { key: "Enter", keyCode: 229 })
    expect(onSend).not.toHaveBeenCalled()

    fireEvent.keyDown(field(), { key: "Enter" })
    expect(onSend).toHaveBeenCalledTimes(1)
  })

  it("leaves '/' as text and offers no enhance or models when none are configured", async () => {
    render(<AgentInput />)

    fireEvent.change(field(), { target: { selectionStart: 1, value: "/" } })
    expect(screen.queryByRole("listbox")).toBeNull()
    expect(screen.queryByRole("button", { name: "Enhance prompt" })).toBeNull()

    // With no skills and no models the toolbar holds only add and send.
    expect(screen.queryByRole("button", { name: "Tools" })).toBeNull()
    expect(screen.queryByRole("button", { name: /^Model/ })).toBeNull()
    expect(screen.queryByRole("button", { name: "Dictate" })).toBeNull()

    const menu = await openAddMenu()
    expect(within(menu).getAllByRole("menuitem").map((item) => item.textContent)).toEqual([
      "Add photos",
      "Attach files",
    ])
  })

  it("disables every control when disabled", () => {
    render(
      <AgentInput
        defaultSelectedSkills={["code-review"]}
        defaultValue="Draft"
        disabled
        onEnhance={async (prompt) => prompt}
        skills={skills}
      />
    )

    expect(field()).toBeDisabled()
    expect(screen.getByRole("button", { name: "Send" })).toBeDisabled()
    expect(screen.getByRole("button", { name: addMenuName })).toBeDisabled()
    expect(screen.getByRole("button", { name: "Tools" })).toBeDisabled()
    expect(screen.getByRole("button", { name: "Remove Code review" })).toBeDisabled()
    expect(screen.queryByRole("button", { name: "Enhance prompt" })).toBeNull()
  })
})

describe("AgentInput enhance", () => {
  it("shows the enhance action only with a handler and text", () => {
    const { rerender } = render(<AgentInput defaultValue="Draft" />)
    expect(screen.queryByRole("button", { name: "Enhance prompt" })).toBeNull()

    rerender(<AgentInput defaultValue="Draft" onEnhance={async () => "Better draft"} />)
    expect(screen.getByRole("button", { name: "Enhance prompt" })).toBeInTheDocument()
  })

  it("rewrites the prompt and reverts to the original", async () => {
    const result = deferred<string>()
    const onEnhance = vi.fn(() => result.promise)
    render(<AgentInput defaultValue="Fix auth" onEnhance={onEnhance} />)

    fireEvent.click(screen.getByRole("button", { name: "Enhance prompt" }))
    expect(onEnhance).toHaveBeenCalledWith("Fix auth", expect.any(AbortSignal))
    await result.resolve("Enhanced: Fix auth")
    expect(field()).toHaveValue("Enhanced: Fix auth")

    fireEvent.click(screen.getByRole("button", { name: "Revert" }))
    expect(field()).toHaveValue("Fix auth")
    expect(screen.getByRole("button", { name: "Enhance prompt" })).toBeInTheDocument()
  })

  it("offers Enhance again, not Revert, once the enhanced prompt is edited", async () => {
    const result = deferred<string>()
    render(<AgentInput defaultValue="Fix auth" onEnhance={() => result.promise} />)

    fireEvent.click(screen.getByRole("button", { name: "Enhance prompt" }))
    await result.resolve("Enhanced: Fix auth")
    fireEvent.change(field(), { target: { value: "Enhanced: Fix auth today" } })

    expect(screen.queryByRole("button", { name: "Revert" })).toBeNull()
    expect(screen.getByRole("button", { name: "Enhance prompt" })).toBeInTheDocument()
  })

  it("locks the field while enhancing and restores the original when it fails", async () => {
    const result = deferred<string>()
    const onEnhance = vi.fn(() => result.promise)
    const onSend = vi.fn()
    const { container } = render(
      <AgentInput defaultValue="Fix auth" onEnhance={onEnhance} onSend={onSend} />
    )
    const root = container.querySelector('[data-slot="agent-input"]')
    // The status region is there before the request, so the text it gains
    // is an update screen readers announce.
    const status = screen.getByRole("status")
    expect(status).toBeEmptyDOMElement()

    fireEvent.click(screen.getByRole("button", { name: "Enhance prompt" }))
    expect(root).toHaveAttribute("data-phase", "enhancing")
    expect(screen.queryByRole("textbox")).toBeNull()
    expect(screen.getByRole("status")).toBe(status)
    expect(status).toHaveTextContent("Enhancing prompt")
    expect(screen.getByRole("button", { name: "Send" })).toBeDisabled()
    expect(screen.getByRole("button", { name: addMenuName })).toBeDisabled()

    await result.reject(new Error("offline"))
    expect(status).toBeEmptyDOMElement()
    expect(root).toHaveAttribute("data-phase", "idle")
    expect(field()).toHaveValue("Fix auth")
    expect(screen.getByRole("button", { name: "Enhance prompt" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Send" })).toBeEnabled()
  })

  it("aborts a pending enhancement when the field unmounts and ignores its result", async () => {
    const result = deferred<string>()
    let signal: AbortSignal | undefined
    const onValueChange = vi.fn()
    const { unmount } = render(
      <AgentInput
        defaultValue="Fix auth"
        onEnhance={(_prompt, abort) => {
          signal = abort
          return result.promise
        }}
        onValueChange={onValueChange}
      />
    )

    fireEvent.click(screen.getByRole("button", { name: "Enhance prompt" }))
    expect(signal?.aborted).toBe(false)
    unmount()
    expect(signal?.aborted).toBe(true)

    await result.resolve("Too late")
    expect(onValueChange).not.toHaveBeenCalled()
  })
})

describe("AgentInput controlled props", () => {
  it("shows the host's value and reports edits without applying them", () => {
    const onValueChange = vi.fn()
    const { rerender } = render(<AgentInput onValueChange={onValueChange} value="Controlled draft" />)
    expect(field()).toHaveValue("Controlled draft")

    fireEvent.change(field(), { target: { value: "Typed" } })
    expect(onValueChange).toHaveBeenCalledWith("Typed")
    expect(field()).toHaveValue("Controlled draft")

    rerender(<AgentInput onValueChange={onValueChange} value="Replaced from outside" />)
    expect(field()).toHaveValue("Replaced from outside")
  })

  it("asks the host to clear a controlled value after sending", () => {
    const onValueChange = vi.fn()
    const onSend = vi.fn()
    render(<AgentInput onSend={onSend} onValueChange={onValueChange} value="Ship it" />)

    fireEvent.click(screen.getByRole("button", { name: "Send" }))
    expect(onSend).toHaveBeenCalledWith(expect.objectContaining({ text: "Ship it" }))
    expect(onValueChange).toHaveBeenLastCalledWith("")
  })

  it("reports a model pick without applying it while the host controls the model", async () => {
    const onModelChange = vi.fn()
    render(
      <AgentInput
        model="xl"
        models={[{ id: "xl", name: "Reasoning XL" }, { id: "pro", name: "General Pro" }]}
        onModelChange={onModelChange}
      />
    )

    // The trigger names the model in use; the host still owns it after a pick.
    const trigger = () => screen.getByRole("button", { name: "Model: Reasoning XL" })
    const menu = await openMenuOf(trigger())
    fireEvent.click(within(menu).getByRole("menuitemradio", { name: "General Pro" }))
    expect(onModelChange).toHaveBeenCalledWith("pro")

    const reopened = await openMenuOf(trigger())
    expect(within(reopened).getByRole("menuitemradio", { name: "Reasoning XL" })).toHaveAttribute(
      "aria-checked",
      "true"
    )
  })
})

describe("AgentInput toolbar", () => {
  it("offers photos and files, skills under Tools, and a model selector, and sends with the picked model", async () => {
    const onModelChange = vi.fn()
    const onSend = vi.fn()
    render(
      <AgentInput
        defaultValue="Plan the migration"
        models={[
          { id: "xl", name: "Reasoning XL" },
          { description: "Fast all-rounder.", id: "pro", name: "General Pro" },
        ]}
        onModelChange={onModelChange}
        onSend={onSend}
        skills={[{ id: "review", name: "Code review" }]}
      />
    )

    const add = await openAddMenu()
    expect(within(add).getByRole("menuitem", { name: "Add photos" })).toBeInTheDocument()
    expect(within(add).getByRole("menuitem", { name: "Attach files" })).toBeInTheDocument()
    fireEvent.keyDown(add, { key: "Escape" })

    const tools = await openMenuOf(screen.getByRole("button", { name: "Tools" }))
    fireEvent.click(within(tools).getByRole("menuitemcheckbox", { name: "Code review" }))
    expect(screen.getByRole("button", { name: "Remove Code review" })).toBeInTheDocument()

    const models = await openMenuOf(screen.getByRole("button", { name: "Model: Reasoning XL" }))
    expect(within(models).getByRole("menuitemradio", { name: "Reasoning XL" })).toHaveAttribute(
      "aria-checked",
      "true"
    )
    fireEvent.click(within(models).getByRole("menuitemradio", { name: /General Pro/ }))
    expect(onModelChange).toHaveBeenCalledWith("pro")
    expect(screen.getByRole("button", { name: "Model: General Pro" })).toBeInTheDocument()

    fireEvent.click(screen.getByRole("button", { name: "Send" }))
    expect(onSend).toHaveBeenCalledWith(
      expect.objectContaining({ model: "pro", skills: ["review"] })
    )
  })

  it("shows a pinned skill as a toggle that adds no chip", () => {
    const onSend = vi.fn()
    render(
      <AgentInput
        defaultValue="Find the latest prices"
        onSend={onSend}
        skills={[
          { id: "search", name: "Search", pinned: true },
          { id: "review", name: "Code review" },
        ]}
      />
    )

    const search = screen.getByRole("button", { name: "Search" })
    expect(search).toHaveAttribute("aria-pressed", "false")
    fireEvent.click(search)
    expect(search).toHaveAttribute("aria-pressed", "true")
    expect(screen.queryByRole("button", { name: "Remove Search" })).toBeNull()

    fireEvent.click(screen.getByRole("button", { name: "Send" }))
    expect(onSend).toHaveBeenCalledWith(expect.objectContaining({ skills: ["search"] }))
  })

  it("keeps a folded label as the accessible name", () => {
    render(
      <AgentInput skills={[{ id: "review", name: "Code review" }]} toolLabels="hide" />
    )

    const tools = screen.getByRole("button", { name: "Tools" })
    expect(tools).toHaveAttribute("data-icon-only", "true")
  })

  it("renders extra controls at both ends of the toolbar", () => {
    const { container } = render(
      <AgentInput
        toolbarEnd={<span data-testid="meter" />}
        toolbarStart={<span data-testid="extra" />}
      />
    )

    expect(
      container.querySelector('[data-slot="agent-input-tools"] [data-testid="extra"]')
    ).not.toBeNull()
    expect(
      container.querySelector('[data-slot="agent-input-actions"] [data-testid="meter"]')
    ).not.toBeNull()
  })

  it("swaps Send for Stop while an answer streams", () => {
    const onSend = vi.fn()
    const onStop = vi.fn()
    render(<AgentInput defaultValue="And the March numbers" onSend={onSend} onStop={onStop} streaming />)

    expect(screen.queryByRole("button", { name: "Send" })).toBeNull()
    // Enter must not send a second prompt into a running answer.
    fireEvent.keyDown(field(), { key: "Enter" })
    expect(onSend).not.toHaveBeenCalled()

    fireEvent.click(screen.getByRole("button", { name: "Stop" }))
    expect(onStop).toHaveBeenCalledTimes(1)
  })

  it("opens the photo picker and types each picked file by its own MIME type", async () => {
    const click = vi.spyOn(HTMLInputElement.prototype, "click").mockImplementation(() => {})
    try {
      const onAttachmentsChange = vi.fn()
      const { container } = render(<AgentInput onAttachmentsChange={onAttachmentsChange} />)

      const menu = await openAddMenu()
      fireEvent.click(within(menu).getByRole("menuitem", { name: "Add photos" }))
      const input = container.querySelector('input[type="file"]')!
      expect(click).toHaveBeenCalledTimes(1)
      expect(input).toHaveAttribute("accept", "image/*")

      pickFiles(container, [
        new File(["png"], "chart.png", { type: "image/png" }),
        new File(["pdf"], "spec.pdf", { type: "application/pdf" }),
        // No type: the photo picker it came from decides.
        new File(["heic"], "photo.heic"),
      ])
      const [picked] = onAttachmentsChange.mock.lastCall!
      expect(picked.map(({ kind, name }: AgentInputAttachment) => `${name}:${kind}`)).toEqual([
        "chart.png:image",
        "spec.pdf:file",
        "photo.heic:image",
      ])
    } finally {
      click.mockRestore()
    }
  })
})

describe("AgentInput attachments", () => {
  it("holds Send back while a file uploads and reads each state aloud", () => {
    const { rerender } = render(
      <AgentInput
        attachments={[
          { id: "a", kind: "image", name: "team.jpg", status: "uploading" },
          { id: "b", kind: "file", name: "scan.pdf", status: "failed" },
        ]}
        defaultValue="Here are the files"
      />
    )

    expect(screen.getByRole("button", { name: "Send" })).toBeDisabled()
    const chipOf = (name: string) => screen.getByText(name).closest('[data-slot="agent-input-chip"]')
    expect(chipOf("team.jpg")).toHaveTextContent("team.jpg, uploading")
    expect(chipOf("team.jpg")).toHaveAttribute("data-status", "uploading")
    expect(chipOf("scan.pdf")).toHaveTextContent("scan.pdf, upload failed")
    expect(chipOf("scan.pdf")).toHaveAttribute("data-status", "failed")

    // A failed file does not block sending once nothing is uploading.
    rerender(
      <AgentInput
        attachments={[{ id: "b", kind: "file", name: "scan.pdf", status: "failed" }]}
        defaultValue="Here are the files"
      />
    )
    expect(screen.getByRole("button", { name: "Send" })).toBeEnabled()
  })

  it("turns into a drop zone while files are dragged over it and attaches what is dropped", () => {
    const onAttachmentsChange = vi.fn()
    const { container } = render(
      <AgentInput
        labels={{ dropHint: "Up to 25 MB each" }}
        onAttachmentsChange={onAttachmentsChange}
      />
    )
    const root = container.querySelector('[data-slot="agent-input"]')!
    const frame = container.querySelector('[data-slot="agent-input-frame"]')!
    const brief = new File(["pdf"], "brief.pdf", { type: "application/pdf" })
    const dataTransfer = { files: [brief], types: ["Files"] }

    // Dragged text is not a file, so nothing changes.
    fireEvent.dragEnter(frame, { dataTransfer: { files: [], types: ["text/plain"] } })
    expect(root).toHaveAttribute("data-dragging", "false")

    fireEvent.dragEnter(frame, { dataTransfer })
    expect(root).toHaveAttribute("data-dragging", "true")
    expect(screen.getByText("Drop files to attach")).toBeInTheDocument()
    expect(screen.getByText("Up to 25 MB each")).toBeInTheDocument()

    fireEvent.drop(frame, { dataTransfer })
    expect(root).toHaveAttribute("data-dragging", "false")
    const [dropped] = onAttachmentsChange.mock.lastCall!
    expect(dropped.map(({ file, kind, name }: AgentInputAttachment) => ({ file, kind, name }))).toEqual([
      { file: brief, kind: "file", name: "brief.pdf" },
    ])
  })
})

describe("AgentInput voice", () => {
  it("shows the microphone, then the dictation layout while recording", () => {
    const voice = { onCancel: vi.fn(), onConfirm: vi.fn(), onStart: vi.fn(), recording: false }
    const { container, rerender } = render(<AgentInput voice={voice} />)

    fireEvent.click(screen.getByRole("button", { name: "Dictate" }))
    expect(voice.onStart).toHaveBeenCalledTimes(1)

    rerender(
      <AgentInput voice={{ ...voice, elapsed: "0:12", recording: true, transcript: "Remind me to call Nour" }} />
    )
    expect(container.querySelector('[data-slot="agent-input"]')).toHaveAttribute("data-recording", "true")
    expect(screen.queryByRole("textbox")).toBeNull()
    expect(screen.getByText("Remind me to call Nour")).toHaveAttribute("aria-live", "polite")
    expect(screen.getByText("0:12")).toBeInTheDocument()
    expect(screen.queryByRole("button", { name: "Send" })).toBeNull()

    fireEvent.click(screen.getByRole("button", { name: "Use dictation" }))
    expect(voice.onConfirm).toHaveBeenCalledTimes(1)
    fireEvent.click(screen.getByRole("button", { name: "Cancel dictation" }))
    expect(voice.onCancel).toHaveBeenCalledTimes(1)
  })

  it("says it is listening until something is heard", () => {
    render(
      <AgentInput voice={{ onCancel: vi.fn(), onConfirm: vi.fn(), onStart: vi.fn(), recording: true }} />
    )
    expect(screen.getByText("Listening")).toBeInTheDocument()
  })
})

describe("AgentInput payload", () => {
  it("falls back to the first model and does not report unchanged chips on send", () => {
    const onSend = vi.fn()
    const onSelectedSkillsChange = vi.fn()
    const onAttachmentsChange = vi.fn()
    render(
      <AgentInput
        defaultValue="Ship it"
        models={[{ id: "xl", name: "XL" }, { id: "pro", name: "Pro" }]}
        onAttachmentsChange={onAttachmentsChange}
        onSelectedSkillsChange={onSelectedSkillsChange}
        onSend={onSend}
      />
    )

    fireEvent.click(screen.getByRole("button", { name: "Send" }))
    expect(onSend).toHaveBeenCalledWith({ attachments: [], model: "xl", skills: [], text: "Ship it" })
    expect(onSelectedSkillsChange).not.toHaveBeenCalled()
    expect(onAttachmentsChange).not.toHaveBeenCalled()
  })

  it("hands the picked files to the host on change and on send", () => {
    const onAttachmentsChange = vi.fn()
    const onSend = vi.fn()
    const { container } = render(
      <AgentInput defaultValue="Summarize these" onAttachmentsChange={onAttachmentsChange} onSend={onSend} />
    )
    const chart = new File(["png"], "chart.png", { type: "image/png" })
    const spec = new File(["pdf"], "spec.pdf", { type: "application/pdf" })

    pickFiles(container, [chart, spec])
    const [picked] = onAttachmentsChange.mock.lastCall!
    expect(picked.map(({ file, kind, name }: AgentInputAttachment) => ({ file, kind, name }))).toEqual([
      { file: chart, kind: "image", name: "chart.png" },
      { file: spec, kind: "file", name: "spec.pdf" },
    ])
    expect(screen.getByRole("button", { name: "Remove chart.png" })).toBeInTheDocument()

    fireEvent.click(screen.getByRole("button", { name: "Send" }))
    const [payload] = onSend.mock.lastCall!
    expect(payload.attachments.map(({ file }: AgentInputAttachment) => file)).toEqual([chart, spec])
  })

  it("keeps picked attachment ids unique when the field remounts", () => {
    const onAttachmentsChange = vi.fn()
    const { container, rerender } = render(
      <AgentInput attachments={[]} key="first" onAttachmentsChange={onAttachmentsChange} />
    )

    pickFiles(container, [new File(["a"], "a.txt")])
    const [[first]] = onAttachmentsChange.mock.lastCall!
    rerender(<AgentInput attachments={[first]} key="second" onAttachmentsChange={onAttachmentsChange} />)
    pickFiles(container, [new File(["b"], "b.txt")])
    const [[, second]] = onAttachmentsChange.mock.lastCall!

    expect(second.name).toBe("b.txt")
    expect(second.id).not.toBe(first.id)
  })
})

describe("AgentInput chip removal", () => {
  const skills = [
    { id: "a", name: "Alpha" },
    { id: "b", name: "Beta" },
    { id: "c", name: "Gamma" },
  ]
  const removeButtons = () =>
    screen
      .queryAllByRole("button", { name: /^Remove / })
      .map((button) => button.getAttribute("aria-label"))

  it("removes from the latest value, even in quick succession", () => {
    const onSelectedSkillsChange = vi.fn()
    render(
      <AgentInput
        defaultSelectedSkills={["a", "b", "c"]}
        onSelectedSkillsChange={onSelectedSkillsChange}
        skills={skills}
      />
    )

    fireEvent.click(screen.getByRole("button", { name: "Remove Alpha" }))
    fireEvent.click(screen.getByRole("button", { name: "Remove Beta" }))

    expect(onSelectedSkillsChange.mock.calls).toEqual([[["b", "c"]], [["c"]]])
    expect(removeButtons()).toEqual(["Remove Gamma"])
  })

  it("keeps attachments the host adds right after a removal", () => {
    vi.useFakeTimers()
    function Host() {
      const [attachments, setAttachments] = useState<AgentInputAttachment[]>([
        { id: "a", kind: "file", name: "a.txt" },
        { id: "b", kind: "file", name: "b.txt" },
      ])
      const addC = () =>
        setAttachments((current) => [...current, { id: "c", kind: "file", name: "c.txt" }])
      return (
        <>
          <AgentInput attachments={attachments} onAttachmentsChange={setAttachments} />
          <button onClick={addC} type="button">
            Host adds c.txt
          </button>
        </>
      )
    }
    render(<Host />)

    fireEvent.click(screen.getByRole("button", { name: "Remove a.txt" }))
    fireEvent.click(screen.getByRole("button", { name: "Host adds c.txt" }))
    act(() => {
      vi.advanceTimersByTime(1000)
    })

    expect(removeButtons()).toEqual(["Remove b.txt", "Remove c.txt"])
  })

  it("keeps removed chips in place until their own exit animation ends", async () => {
    const motion = simulateMotion('[data-slot="agent-input-chip"][data-exit="true"]')
    try {
      const onSelectedSkillsChange = vi.fn()
      const { container } = render(
        <AgentInput
          defaultSelectedSkills={["a", "b", "c"]}
          onSelectedSkillsChange={onSelectedSkillsChange}
          skills={skills}
        />
      )
      const slots = () =>
        Array.from(
          container.querySelectorAll('[data-slot="agent-input-chip"]'),
          (slot) => `${slot.textContent}:${slot.getAttribute("data-exit")}`
        )
      const endExit = (name: string) =>
        motion.finish(
          Array.from(container.querySelectorAll('[data-exit="true"]')).find(
            (element) => element.textContent === name
          )!
        )

      fireEvent.click(screen.getByRole("button", { name: "Remove Alpha" }))
      fireEvent.click(screen.getByRole("button", { name: "Remove Beta" }))
      expect(onSelectedSkillsChange).toHaveBeenLastCalledWith(["c"])
      expect(slots()).toEqual(["Alpha:true", "Beta:true", "Gamma:false"])

      await endExit("Alpha")
      expect(slots()).toEqual(["Beta:true", "Gamma:false"])
      await endExit("Beta")
      expect(slots()).toEqual(["Gamma:false"])
    } finally {
      motion.restore()
    }
  })
})

describe("AgentInputNotice", () => {
  it("stacks notices before the frame and dismisses them one at a time", () => {
    function Host() {
      const [notify, setNotify] = useState(true)
      const [model, setModel] = useState(true)
      return (
        <AgentInput
          notices={
            <>
              {notify && (
                <AgentInputNotice
                  action={<button type="button">Notify</button>}
                  onDismiss={() => setNotify(false)}
                >
                  Get notified when the agent replies.
                </AgentInputNotice>
              )}
              {model && (
                <AgentInputNotice
                  action={<AgentInputNoticeLink href="/models">Learn more</AgentInputNoticeLink>}
                  dismissLabel="Dismiss model notice"
                  onDismiss={() => setModel(false)}
                  tone="subtle"
                >
                  Reasoning XL is currently unavailable.
                </AgentInputNotice>
              )}
            </>
          }
        />
      )
    }

    const { container } = render(<Host />)
    const tray = container.querySelector('[data-slot="agent-input-notices"]')!
    const frame = container.querySelector('[data-slot="agent-input-frame"]')!
    expect(tray.compareDocumentPosition(frame) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()

    const notices = tray.querySelectorAll('[data-slot="agent-input-notice"]')
    expect([...notices].map((notice) => notice.getAttribute("data-tone"))).toEqual(["muted", "subtle"])
    expect(screen.getByRole("link", { name: "Learn more" })).toHaveAttribute("href", "/models")
    expect(screen.getByRole("button", { name: "Notify" })).toBeInTheDocument()

    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }))
    expect(screen.queryByText("Get notified when the agent replies.")).toBeNull()

    fireEvent.click(screen.getByRole("button", { name: "Dismiss model notice" }))
    expect(container.querySelector('[data-slot="agent-input-notices"]')).toBeNull()
  })

  it("renders no tray for falsy notices and no dismiss button without onDismiss", () => {
    const { container, rerender } = render(<AgentInput notices={false} />)
    expect(container.querySelector('[data-slot="agent-input-notices"]')).toBeNull()

    rerender(<AgentInput notices={<AgentInputNotice>Read only</AgentInputNotice>} />)
    expect(screen.getByText("Read only")).toBeInTheDocument()
    expect(screen.queryByRole("button", { name: "Dismiss" })).toBeNull()
  })
})
