import * as React from "react"

import type { Mode } from "../Sidebar"
import { PageHead, Section } from "./kit"

type Choice = "light" | "dark" | "system"
const KEY = "omt-se-theme"
const query = "(prefers-color-scheme: dark)"

const systemMode = (): Mode => (window.matchMedia?.(query).matches ? "dark" : "light")

function readChoice(mode: Mode): Choice {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === "system") return "system"
  } catch {
    /* private mode */
  }
  return mode
}

function Preview({ tone }: { tone: "light" | "dark" }) {
  return (
    <span className="omt-se-pv" data-tone={tone} aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  )
}

const choices: { value: Choice; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "Match system" },
]

/** Settings · Appearance: three theme cards (radio group). */
export function AppearancePage({ mode, onSetMode }: { mode: Mode; onSetMode: (mode: Mode) => void }) {
  const [choice, setChoice] = React.useState<Choice>(() => readChoice(mode))
  const id = React.useId()

  React.useEffect(() => {
    if (choice !== "system") return
    const media = window.matchMedia?.(query)
    if (!media) return
    const follow = () => onSetMode(media.matches ? "dark" : "light")
    media.addEventListener("change", follow)
    return () => media.removeEventListener("change", follow)
  }, [choice, onSetMode])

  const pick = (next: Choice) => {
    setChoice(next)
    try {
      localStorage.setItem(KEY, next)
    } catch {
      /* private mode */
    }
    onSetMode(next === "system" ? systemMode() : next)
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0
    if (!step) return
    event.preventDefault()
    const index = choices.findIndex((item) => item.value === choice)
    const next = choices[(index + step + choices.length) % choices.length]
    pick(next.value)
    event.currentTarget.querySelector<HTMLElement>(`[data-choice="${next.value}"]`)?.focus()
  }

  return (
    <>
      <PageHead title="Appearance" sub="How Fieldnote looks on this device. Only you see this." />
      <Section>
        <h2 className="omt-se-h2" id={id}>
          Theme
        </h2>
        <div className="omt-se-themes" role="radiogroup" aria-labelledby={id} onKeyDown={onKeyDown}>
          {choices.map((item) => (
            <button
              key={item.value}
              type="button"
              role="radio"
              aria-checked={item.value === choice}
              tabIndex={item.value === choice ? 0 : -1}
              data-choice={item.value}
              className="omt-se-theme"
              onClick={() => pick(item.value)}
            >
              {item.value === "system" ? (
                <span className="omt-se-pv" data-tone="system" aria-hidden="true">
                  <Preview tone="light" />
                  <Preview tone="dark" />
                </span>
              ) : (
                <Preview tone={item.value} />
              )}
              <span className="omt-se-theme-label">
                <i className="omt-se-radio" aria-hidden="true" />
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </Section>
    </>
  )
}
