import { fireEvent, render, screen } from "@testing-library/react"
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { renderSound, SoundProvider, useSound } from "@/components/ui/sounds"

const opened = vi.fn()
const started = vi.fn()
const closed = vi.fn(async () => {})

class AudioDevice {
  constructor() { opened() }
  state = "running"
  close = closed
  createGain() { return { gain: { value: 0 }, connect() {} } }
  createBuffer(_: number, length: number) { return { getChannelData: () => new Float32Array(length) } }
  createBufferSource() { return { detune: { value: 0 }, connect() {}, start: started } }
}

function Complete() {
  const play = useSound()
  return <Button onClick={() => play("success")}>Complete</Button>
}

describe("Sounds", () => {
  beforeAll(() => { vi.stubGlobal("AudioContext", AudioDevice) })
  afterAll(() => { vi.unstubAllGlobals() })
  beforeEach(() => {
    vi.clearAllMocks()
  })
  afterEach(() => {
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  it("creates no audio device before opt-in, reuses it, and closes it on mute", () => {
    const { rerender } = render(<SoundProvider><Complete /></SoundProvider>)
    const complete = screen.getByRole("button", { name: "Complete" })
    fireEvent.click(complete)
    rerender(<SoundProvider enabled volume={0}><Complete /></SoundProvider>)
    fireEvent.click(complete)
    rerender(<SoundProvider enabled><Complete /><Input /></SoundProvider>)
    expect(opened).not.toHaveBeenCalled()
    fireEvent.click(complete)
    fireEvent.input(screen.getByRole("textbox"), { inputType: "insertText", target: { value: "z" } })
    expect(started).toHaveBeenCalledTimes(2)
    expect(opened).toHaveBeenCalledTimes(1)
    rerender(<SoundProvider><Complete /></SoundProvider>)
    expect(closed).toHaveBeenCalledTimes(1)
  })

  it("plays a single result instead of a button press and honors per-sound mutes", () => {
    vi.useFakeTimers()
    const onPlay = vi.fn()
    const { rerender } = render(
      <SoundProvider enabled onPlay={onPlay} cues={{ success: { pitch: -2 } }}><Complete /></SoundProvider>
    )
    const complete = screen.getByRole("button")
    fireEvent.click(complete)
    vi.advanceTimersByTime(100)
    expect(onPlay.mock.calls).toEqual([["success", { emphasis: "medium", pitch: -2 }]])
    rerender(<SoundProvider enabled onPlay={onPlay} cues={{ success: false }}><Complete /></SoundProvider>)
    fireEvent.click(complete)
    vi.advanceTimersByTime(100)
    expect(onPlay).toHaveBeenCalledTimes(1)
  })

  it("allows an explicit sample with automatic feedback turned off", () => {
    const onPlay = vi.fn()
    render(<SoundProvider enabled automatic={false} onPlay={onPlay}><Input /><Complete /></SoundProvider>)
    fireEvent.input(screen.getByRole("textbox"), { inputType: "insertText", target: { value: "a" } })
    fireEvent.click(screen.getByRole("button"))
    expect(onPlay.mock.calls.map(([name]) => name)).toEqual(["success"])
  })

  it("uses the numeric slider value for pitch in RTL and limits rapid keyboard ticks", () => {
    vi.useFakeTimers()
    const onPlay = vi.fn()
    render(
      <SoundProvider enabled onPlay={onPlay}>
        <Slider dir="rtl" min={10} max={20} defaultValue={[15]} aria-label="Amount" />
      </SoundProvider>
    )
    const thumb = screen.getByRole("slider")
    thumb.focus()
    fireEvent.keyDown(thumb, { key: "ArrowLeft" })
    fireEvent.keyDown(thumb, { key: "ArrowLeft" })
    vi.advanceTimersByTime(50)
    fireEvent.keyDown(thumb, { key: "ArrowLeft" })
    expect(thumb).toHaveAttribute("aria-valuenow", "18")
    expect(onPlay.mock.calls.map(([name, mix]) => [name, mix.position])).toEqual([["slider", 0.6], ["slider", 0.8]])
  })

  it("keeps sensitive edits, paste and composition silent without changing the input events", () => {
    const onPlay = vi.fn()
    const onChange = vi.fn()
    render(
      <SoundProvider enabled onPlay={onPlay}>
        <Input aria-label="Password" type="password" clearable />
        <Input aria-label="Code" autoComplete="one-time-code" />
        <Input aria-label="Card" autoComplete="cc-number" />
        <Input aria-label="Message" onChange={onChange} />
      </SoundProvider>
    )
    for (const label of ["Password", "Code", "Card"]) {
      fireEvent.input(screen.getByLabelText(label), { inputType: "insertText", target: { value: "1" } })
    }
    fireEvent.click(screen.getByRole("button", { name: "Clear" }))
    const message = screen.getByLabelText("Message")
    fireEvent.input(message, { inputType: "insertFromPaste", target: { value: "ab" } })
    fireEvent.input(message, { inputType: "insertText", isComposing: true, target: { value: "abc" } })
    expect(opened).not.toHaveBeenCalled()
    fireEvent.input(message, { inputType: "deleteContentBackward", target: { value: "ab" } })
    fireEvent.input(message, { inputType: "insertText", target: { value: "abc" } })
    expect(onChange).toHaveBeenCalledTimes(4)
    expect(onPlay.mock.calls).toEqual([["erase", { emphasis: "medium" }], ["type", { emphasis: "medium" }]])
  })

  it("preserves the interaction if audio is unavailable", () => {
    vi.spyOn(AudioDevice.prototype, "createGain").mockImplementation(() => { throw new Error("Unavailable") })
    const onChange = vi.fn()
    render(<SoundProvider enabled><Input onChange={onChange} /></SoundProvider>)
    fireEvent.input(screen.getByRole("textbox"), { inputType: "insertText", target: { value: "a" } })
    expect(onChange).toHaveBeenCalledOnce()
    expect(closed).toHaveBeenCalledOnce()
    expect(started).not.toHaveBeenCalled()
  })

  it("renders repeatable samples with distinct resonance layers and silent endpoints", () => {
    const soft = renderSound("success", { emphasis: "soft" })
    const full = renderSound("success", { emphasis: "full" })
    expect(full.samples).toEqual(renderSound("success", { emphasis: "full" }).samples)
    expect(full.samples).toHaveLength(soft.samples.length)
    expect(full.samples.some((sample, i) => sample !== soft.samples[i])).toBe(true)
    expect(full.samples.every((value) => Math.abs(value) < 1)).toBe(true)
    expect(full.samples[0]).toBe(0)
    expect(full.samples[full.samples.length - 1]).toBe(0)
  })
})
