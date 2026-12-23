# Shape shift

Run `npm --prefix playground run showcase:dev` from the repository root. [Shape shift](http://127.0.0.1:5174/#morph) shows the interactive control inspired by [Kevin’s motion study](https://x.com/keviduk/status/2115445879725256843). [Library](http://127.0.0.1:5174/#morph/library) opens the original inspector for the individual Banhaten components.

## Reuse the control

Keep the same `MorphingControl` mounted. Update its `state` prop to change the shape or value. The track, fill and thumb continue moving from their current positions, even when a new shape interrupts a transition.

```tsx
import { useState } from "react"
import { MorphingControl, type MorphState } from "@/morph/MorphingControl"

export function Example() {
  const [state, setState] = useState<MorphState>({ shape: "switch", value: true })
  return (
    <>
      <button type="button" onClick={() => setState({ shape: "switch", value: true })}>Switch</button>
      <button type="button" onClick={() => setState({ shape: "stepper", value: 2 })}>Stepper</button>
      <MorphingControl state={state} onChange={setState} label="Notifications" />
    </>
  )
}
```

| Shape | Value |
| --- | --- |
| `checkbox`, `switch`, `radio` | Boolean. Selecting the radio sets it to true. |
| `stepper` | Integer from 0 to 99 |
| `segments` | Selected index, 0 to 2 |
| `slider`, `scrubber` | 0 to 100 in steps of 20 or 1 respectively |
| `chips` | Array of selected indices, 0 to 2 |

The control uses Banhaten tokens. Set `--morph-height` (default `36px`) and `--morph-accent` on a parent to customize it. Use three short labels for `segments` or `chips`. The optional `low`, `high`, `decrease` and `increase` props localize the other labels. Leave room above the stepped slider for its end labels.

Playback, example values, the pointer and the guides live in `ShapeShift.tsx`. The standalone control only responds to its props and user input.
