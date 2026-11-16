import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import { FlightWidget, MoodBoardWidget, QuickNoteWidget, UpNextWidget, WeatherWidget } from "../app/templates/widgets/everyday"
import { MusicWidget } from "../app/templates/widgets/music"

const originalURL = globalThis.URL
afterEach(() => { vi.restoreAllMocks(); globalThis.URL = originalURL })

it("converts current conditions and the whole forecast between Celsius and Fahrenheit", () => {
  render(<WeatherWidget />)
  fireEvent.click(screen.getByRole("button", { name: "°F" }))
  expect(screen.getByLabelText("Current temperature 66°F")).toBeVisible()
  expect(screen.getByRole("list", { name: "Five-day forecast in Fahrenheit" })).toHaveTextContent("73°")
  fireEvent.click(screen.getByRole("button", { name: "°C" }))
  expect(screen.getByLabelText("Current temperature 19°C")).toBeVisible()
})

it("shows boarding details only when requested", () => {
  render(<FlightWidget />)
  expect(screen.queryByText("D12")).not.toBeInTheDocument()
  fireEvent.click(screen.getByRole("button", { name: "Flight details" }))
  expect(screen.getByText("D12")).toBeVisible()
  fireEvent.click(screen.getByRole("button", { name: "Hide details" }))
  expect(screen.queryByText("D12")).not.toBeInTheDocument()
})

it("distinguishes edited, saved, and empty notes", () => {
  render(<QuickNoteWidget />)
  const save = screen.getByRole("button", { name: "Save note" })
  expect(save).toBeDisabled()
  fireEvent.change(screen.getByRole("textbox", { name: "Your quick note" }), { target: { value: "One good idea." } })
  expect(screen.getByText(/Unsaved changes/)).toHaveTextContent("14/500")
  fireEvent.click(save)
  expect(screen.getByRole("status")).toHaveTextContent("Note saved for this preview.")
  expect(save).toBeDisabled()
  fireEvent.change(screen.getByRole("textbox"), { target: { value: "   " } })
  expect(save).toBeDisabled()
})

it("opens a selected artwork and closes its preview", () => {
  render(<MoodBoardWidget />)
  fireEvent.click(screen.getByRole("button", { name: "Preview Soft light" }))
  expect(screen.getByText("Nature · 01")).toBeVisible()
  fireEvent.click(screen.getByRole("button", { name: "Close preview" }))
  expect(screen.queryByText("Nature · 01")).not.toBeInTheDocument()
})

it("toggles the local reminder and reveals the venue", () => {
  render(<UpNextWidget />)
  fireEvent.click(screen.getByRole("button", { name: "Remind me" }))
  expect(screen.getByRole("button", { name: "Reminder on" })).toHaveAttribute("aria-pressed", "true")
  expect(screen.getByRole("status")).toHaveTextContent("7:15 PM")
  fireEvent.click(screen.getByRole("button", { name: "Nile corniche" }))
  expect(screen.getByText("Riverside terrace · Table 12")).toBeVisible()
})

it("loads local audio, clamps seeking, and releases its object URL", async () => {
  const revoke = vi.fn()
  vi.stubGlobal("URL", { createObjectURL: vi.fn(() => "blob:local-audio"), revokeObjectURL: revoke })
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {})
  const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue()
  const { container, unmount } = render(<MusicWidget />)
  expect(screen.getByRole("button", { name: "Play audio" })).toBeDisabled()
  fireEvent.change(screen.getByLabelText("Choose an audio file"), { target: { files: [new File(["audio"], "Focus.mp3", { type: "audio/mpeg" })] } })
  const audio = container.querySelector("audio")!
  Object.defineProperty(audio, "duration", { configurable: true, value: 12 })
  fireEvent.loadedMetadata(audio)
  expect(screen.getByText("Focus")).toBeVisible()
  await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Play audio" })) })
  expect(play).toHaveBeenCalledOnce()
  fireEvent.play(audio)
  expect(screen.getByRole("button", { name: "Pause audio" })).toBeEnabled()
  fireEvent.click(screen.getByRole("button", { name: "Forward 10 seconds" }))
  fireEvent.click(screen.getByRole("button", { name: "Forward 10 seconds" }))
  expect(audio.currentTime).toBe(12)
  fireEvent.click(screen.getByRole("button", { name: "Back 10 seconds" }))
  fireEvent.click(screen.getByRole("button", { name: "Back 10 seconds" }))
  expect(audio.currentTime).toBe(0)
  unmount()
  expect(revoke).toHaveBeenCalledWith("blob:local-audio")
})
