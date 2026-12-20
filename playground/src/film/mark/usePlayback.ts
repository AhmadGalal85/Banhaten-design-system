import { useEffect, useRef, useState } from "react"
import { fps, type Shot } from "./cut"
import { sampleRate, score } from "./sound"

export type Frame = Shot & { hidden?: boolean }

export function usePlayback(shots: Frame[], sound: boolean) {
  const [selected, select] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [loop, setLoop] = useState(true)
  const audio = useRef<AudioContext | null>(null)
  const player = useRef<AudioBufferSourceNode | null>(null)
  const progress = useRef<HTMLDivElement>(null)
  const loopRef = useRef(loop)
  const start = useRef(0)
  useEffect(() => {
    loopRef.current = loop
    if (player.current) player.current.loop = loop
  }, [loop])

  function go(index: number) {
    setPlaying(false)
    select(index)
  }

  function play(from = selected) {
    if (playing) return setPlaying(false)
    if (sound) {
      audio.current ??= new AudioContext()
      void audio.current.resume()
    }
    start.current = from
    setPlaying(true)
  }

  useEffect(() => () => { void audio.current?.close() }, [])
  useEffect(() => {
    if (!playing) return
    const timeline: { index: number; end: number }[] = []
    let length = 0
    let offset = 0
    shots.forEach((shot, index) => {
      if (shot.hidden) return
      length += shot.frames
      timeline.push({ index, end: length })
      if (index < start.current) offset = length
    })
    if (offset === length) offset = 0

    const ctx = sound ? audio.current : null
    const source = ctx?.createBufferSource()
    if (ctx && source) {
      const samples = score(timeline.map(({ index }) => shots[index].frames))
      const buffer = ctx.createBuffer(1, samples.length, sampleRate)
      buffer.getChannelData(0).set(samples)
      source.buffer = buffer
      player.current = source
      source.loop = loopRef.current
      source.connect(ctx.destination)
      source.start(0, offset / fps)
    }
    // Use the audio clock when playing sound, so rendering delays never accumulate.
    const time = () => ctx ? ctx.currentTime : performance.now() / 1000
    const origin = time()
    let raf = 0
    let cycle = 0
    const draw = () => {
      const elapsed = (time() - origin) * fps + offset
      if (elapsed >= (cycle + 1) * length && !loopRef.current) {
        go(timeline[0].index)
        return
      }
      cycle = Math.floor(elapsed / length)
      const position = elapsed % length
      select(timeline.find(item => position < item.end)!.index)
      if (progress.current) progress.current.style.transform = `scaleX(${position / length})`
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      cancelAnimationFrame(raf)
      player.current = null
      source?.stop()
      source?.disconnect()
    }
  }, [playing, shots, sound])

  return { playing, selected, play, go, loop, setLoop, progress }
}
