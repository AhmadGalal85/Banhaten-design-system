# Sounds

<!-- component-status:start -->
> **Beta** component, available since 0.15.0. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

`SoundProvider` adds optional sound to Banhaten controls. It renders no markup. Each of the 21 sounds is synthesized from short strikes and resonances in the browser. There are no recordings, audio downloads or extra packages.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Optional tactile feedback when dragging a slider, choosing an item or typing
- A short sound alongside a visible confirmation, warning or error

### Avoid

- The user has not opted in or the content is sensitive
- Sound would be the only way to tell whether an action succeeded
<!-- usage-guidance:end -->

## Install

```bash
npx banhaten add sounds
```

In this checkout, run `npm run playground:dev` and open [Foundation → Sounds](http://127.0.0.1:5173/#sounds). Play a sample without turning on automatic feedback, or enable **Interface sounds** and try the slider, text field, dropdown and Save button. Choose a sample and open **Tune sound** to change its pitch, duration or texture, or to mute it in components. The code panel reflects your choices.

## API

```tsx
import { SoundProvider } from "@/components/ui/sounds"
import { Toaster } from "@/components/ui/toast"

<SoundProvider enabled={userPreferences.sound} volume={0.45} emphasis="soft"
  cues={{ type: false, erase: false, success: { emphasis: "full", pitch: -2 } }}>
  <App />
  <Toaster />
</SoundProvider>
```

The provider starts silent. Your application owns the preference. Set `enabled` only after the user opts in. A nested provider defines its own settings, so a plain `<SoundProvider>` silences a subtree. Portals inherit the provider in the React tree.

| Prop | Default | Behavior |
| --- | --- | --- |
| `enabled` | `false` | Allow playback. Turning off releases the audio context. |
| `volume` | `0.55` | Set the overall gain from 0 to 1. Zero mutes playback. |
| `emphasis` | `"medium"` | `soft` plays the contact and base note. `medium` adds an upper resonance. `full` adds a lower note and a short bright attack. |
| `cues` | None | Map any sound name to options or `false` to mute that sound. |
| `automatic` | `true` | Set to `false` to keep only explicit calls through `useSound()`. |
| `onPlay` | None | Receives the sound name and its options when playback starts. |
| `children` | Required | The controls and feedback covered by the preference. |

`useSound()` returns `play(name, options?)`. It does nothing outside a provider, while disabled, in hidden documents or when Web Audio is unavailable. Call it from an interaction or after its result. Browsers can require user activation before audio starts. A blocked cue is discarded instead of replaying later.

`SoundOptions` accepts `emphasis`, `pitch` in semitones (−12 to 12), `duration` as a multiplier (0.5 to 2), `texture` as the contact noise level (0 to 1), and `position` for a slider (0 to 1). Per-call options override the mix for that sound. They cannot override a mute. `renderSound(name, options?)` returns `{ samples, sampleRate }` for a mono waveform without opening an audio device. The module also exports the types `SoundName`, `SoundCues`, `SoundEmphasis` and `SoundProviderProps`.

## Examples

### Built-in feedback

Components report interactions through the shared hook. The synthesis code ships with Sounds. Other components work independently without it. Existing source installations need the updated controls and shared hook to pick up automatic feedback.

| Sounds | Typical triggers |
| --- | --- |
| `press` | Button actions |
| `switchOn`, `switchOff` | Toggle and Toggle Field |
| `check`, `uncheck` | Checkbox, Checkbox Field and Checkbox Card |
| `slider` | Slider, Stepped Slider, Scrubber and Progress Slider |
| `select` | Select, Native Select, Radio Group, Radio Card, Autocomplete, Command, calendar dates and menu items |
| `type`, `erase` | Input, Textarea, Command search and Agent Input |
| `attach`, `remove` | File Upload, Agent Input attachments and removable tags |
| `send` | Agent Input submission |
| `open`, `close` | Dropdowns, Menu, Menubar, Context Menu, click-triggered Popover, Modal, Alert Dialog and Slideout |
| `expand`, `collapse` | Accordion |
| `navigate` | Tabs, Segmented Control, Toggle Group, Carousel, Pagination and calendar month changes |
| `info`, `success`, `warning`, `error` | Default, information, success, warning and danger toasts. Loading stays quiet until the result arrives. |

Place the Toaster under the same provider as its triggers. A selection takes priority over the menu closing. A result takes priority over a simultaneous button press. Avoid adding a second manual cue to an action that already produces feedback.

### A result outside the built-in controls

```tsx
import * as React from "react"
import { Button } from "@/components/ui/button"
import { useSound } from "@/components/ui/sounds"

function CompleteTask() {
  const play = useSound()
  const [done, setDone] = React.useState(false)

  return (
    <>
      <Button disabled={done} onClick={() => {
        setDone(true)
        play("success", { emphasis: "full" })
      }}>
        Finish task
      </Button>
      <p role="status">{done ? "Task complete" : "One task left"}</p>
    </>
  )
}
```

For the full opt-in example see `examples/sounds-demo.tsx`. The playground saves its preferences in local storage when available. Shared links never enable audio.

## Token Contract

The provider adds no visible surface or CSS tokens. The sound definitions specify the material, pitch, level, length and timing of each strike. Control appearance continues to use the component's existing tokens.

## RTL Rules

All sounds are mono. Slider pitch follows the numeric value in LTR and RTL, including when using the keyboard. Changing direction never plays a cue.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Tested, 1 test | `playground/src/test/sounds.test.tsx` (1) |
| Roles, names and states | Tested, 6 tests | `playground/src/test/sounds.test.tsx` (6) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. Plus `playground/src/test/sounds.test.tsx` (1). |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Keep visible labels, focus feedback, status text and live regions. Offer an accessible mute control and a way to adjust volume. Frequent events such as typing and dragging are rate limited. Typing feedback uses the kind of edit, never the value or key pressed. Password fields, one-time codes, credit card autocomplete fields, pastes and intermediate composition events stay quiet. Mute other sensitive fields with a disabled provider.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### Next release

- **Changed:** **Sounds** now have softer taps and gentler notification tones. Slider ticks are shorter and vary with position. Repeated backspaces have the same slight pitch variation as typing.

### 0.15.0 (2026-12-20)

- **Added:** `SoundProvider` (beta) adds 21 original Web Audio cues for controls, typing, navigation and notifications. Sound is off by default. Try the controls in Foundation → Sounds, adjust the mix or mute individual cues.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `beta` |
| `since` | `0.15.0` |
| `supportedExports` | `components/sounds.tsx: SoundProvider, renderSound, useSound` |
| `parts` | `SoundProvider` |
| `registryDependencies` | None |
| `props.enabled` | `boolean; default false; Turn sound on after the user opts in. Turning it off cuts playback and releases the audio context.` |
| `props.volume` | `number; default 0.55; Overall gain from 0 to 1. Zero silences all cues.` |
| `props.emphasis` | `"soft" \| "medium" \| "full"; default "medium"; Soft plays the base strike. Medium adds a higher resonance. Full adds a lower note and a bright attack.` |
| `props.cues` | `SoundCues; default null; Set a sound to false to mute it or change its emphasis, pitch in semitones, duration multiplier and texture.` |
| `props.automatic` | `boolean; default true; Set to false to play only sounds requested through useSound().` |
| `props.onPlay` | `(name: SoundName, options: SoundOptions) => void; default null; Runs when playback starts. Receives the cue and its mix, never text or key data.` |
| `props.children` | `React.ReactNode; default null; Controls and feedback inside the provider, including their React portals.` |
| `features` | `Web Audio synthesis`, `per-cue tuning and mute`, `slider pitch tracking`, `rate-limited typing and dragging`, `manual playback` |
| `modes` | `soft`, `medium`, `full` |
<!-- registry-contract:end -->
