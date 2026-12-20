"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { SoundProvider, useSound } from "@/components/ui/sounds"
import { ToggleField } from "@/components/ui/toggle"

export function SoundsDemo() {
  const [enabled, setEnabled] = React.useState(false)
  return (
    <div className="grid gap-[var(--bh-space-3xl-16)]">
      <ToggleField label="Play sounds" checked={enabled} onCheckedChange={setEnabled} />
      <SoundProvider enabled={enabled} cues={{ type: false, erase: false }}>
        <CompleteTask />
      </SoundProvider>
    </div>
  )
}

function CompleteTask() {
  const play = useSound()
  const [done, setDone] = React.useState(false)

  return (
    <>
      <Button type="button" onClick={() => {
        setDone(!done)
        play(done ? "remove" : "success")
      }}>
        {done ? "Undo" : "Complete task"}
      </Button>
      <p role="status">{done ? "Task complete" : "One task left"}</p>
    </>
  )
}
