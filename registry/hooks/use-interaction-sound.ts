"use client"

import * as React from "react"

// Shared by the controls. Only the optional Sounds module knows about Web Audio.
export type InteractionSound =
  | "press" | "check" | "uncheck" | "switchOn" | "switchOff" | "select" | "slider"
  | "type" | "erase" | "remove" | "attach" | "send"
  | "open" | "close" | "expand" | "collapse" | "navigate"
  | "success" | "info" | "warning" | "error"

type PlayInteraction = (name: InteractionSound, position?: number) => void
export const InteractionSoundContext = React.createContext<PlayInteraction | null>(null)

export function useInteractionSound() {
  return React.useContext(InteractionSoundContext)
}

export function useSoundChange<T>(
  onChange: ((value: T) => void) | undefined,
  cue: InteractionSound | ((value: T) => InteractionSound | undefined)
) {
  const play = useInteractionSound()
  if (!play) return onChange
  return (value: T) => {
    onChange?.(value)
    const name = typeof cue === "function" ? cue(value) : cue
    if (name) play(name)
  }
}

export function useOpenSound(onChange?: (open: boolean) => void) {
  return useSoundChange(onChange, (open) => open ? "open" : "close")
}

export function isSensitiveField(field: HTMLInputElement | HTMLTextAreaElement) {
  return field.type === "password" || /password|one-time-code|cc-/i.test(field.autocomplete)
}

// Listen to edits, not keys. Never read the contents, key codes or clipboard.
export function useTypingSound<E extends React.SyntheticEvent<HTMLInputElement | HTMLTextAreaElement>>(
  onChange?: (event: E) => void
) {
  const play = useInteractionSound()
  return play ? (event: E) => {
    const { inputType, isComposing } = event.nativeEvent as InputEvent
    const field = event.currentTarget
    const silent = isComposing || field.disabled || field.readOnly || isSensitiveField(field)
    onChange?.(event)
    if (silent || event.defaultPrevented) return
    if (inputType === "insertText" || inputType === "insertLineBreak" || inputType === "insertParagraph") {
      play("type")
    } else if (inputType === "deleteContentBackward" || inputType === "deleteContentForward") {
      play("erase")
    }
  } : onChange
}
