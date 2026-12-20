# Model Selector

<!-- component-status:start -->
> **Beta** component, available since 0.14.0. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6780-106383), main components [Model selector](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=7914-6690).
<!-- component-status:end -->

`ModelSelector` is a compact trigger that names the model in use and opens a short list of models. Each row has the model name, an optional one-word hint at its end, and a check on the chosen one. Rows without the check keep its place, so the hints end on one line.

[Agent Input](./agent-input.md) shows it in its toolbar when it gets `models`. Use it on its own wherever a person picks a model.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Choosing the model inside or beside an AI prompt field
- A short list of two to five models, each with a one-word hint

### Avoid

- Long or searchable lists of models; use Autocomplete or Command
- General single-choice settings; use Select
<!-- usage-guidance:end -->

## API

```tsx
import { ModelSelector, type ModelSelectorModel } from "@/components/ui/model-selector"

const models: ModelSelectorModel[] = [
  { hint: "Fastest", id: "atlas-2-mini", name: "Atlas 2 Mini" },
  { hint: "Everyday", id: "atlas-2", name: "Atlas 2" },
  { hint: "Smartest", id: "atlas-2-pro", name: "Atlas 2 Pro" },
]

<ModelSelector models={models} onValueChange={setModel} value={model}>
  <MenuItem onSelect={openAllModels}>More models</MenuItem>
</ModelSelector>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `models` | `readonly ModelSelectorModel[]` | – | Models with `id`, `name`, and an optional `hint`, `icon`, and `disabled`. |
| `value` / `defaultValue` / `onValueChange` | `string` | first model | Selected model id. |
| `label` | `string` | `"Model"` | Label above the list. It also opens the trigger's accessible name, for example "Model: Atlas 2". |
| `children` | `React.ReactNode` | – | Extra menu items under the list, after a separator. |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"top"` | Side of the trigger the menu opens on. It opens upward by default because it usually sits at the bottom of a composer. |
| `align` | `"start" \| "center" \| "end"` | `"end"` | Where the menu lines up with the trigger. |
| `disabled`, `iconOnly`, … | – | – | Every other [Tool Button](./tool-button.md) prop reaches the trigger. |

Keep the list to a handful of models. For a long or searchable list, open your own surface from an item passed as `children`.

## Install

```bash
npx banhaten add model-selector
```

## Examples

Primary registry example: `examples/model-selector-demo.tsx`.

## Token Contract

The trigger is a Tool Button and the list is a Menu, so both use their tokens. The component's own rule reserves the place of the check on unchosen rows: `--bh-menu-trailing-icon-size` plus `--bh-menu-item-gap`.

Covered source files: `components/model-selector.tsx`, `components/model-selector.css`, and the `menu` and `tool-button` registry dependencies.

## RTL Rules

- The trigger and the rows inherit direction; hints sit at the reading end and the check after them.
- Menu resolves arrow-key direction through its own boundary.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 6 tests | `playground/src/test/ai/model-selector.test.tsx` (6) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

The trigger is a button named by the label and the chosen model, for example "Model: Atlas 2", and its visible text is part of that name. The list is a Radix menu: arrow keys move, Enter or Space picks, Escape closes and returns focus to the trigger. Rows are `menuitemradio` with `aria-checked`, so the chosen model is announced and never shown by the check alone.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.14.0 (2026-11-30)

- **Added:** `ModelSelector` (beta): a Tool Button that names the model in use and opens a short menu of models, each with an optional one-word `hint` and a check on the chosen one. Rows without the check keep its place, so the hints line up. `value` / `defaultValue` / `onValueChange`, a `label`, and `children` for extra items such as "More models".
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `beta` |
| `since` | `0.14.0` |
| `supportedExports` | `components/model-selector.tsx: ModelSelector` |
| `parts` | `ModelSelector` |
| `registryDependencies` | `menu`, `tool-button` |
| `props.models` | `readonly ModelSelectorModel[]; default null; Models with id, name, and an optional hint, icon, and disabled flag.` |
| `props.value` | `string; default null; Controlled model id; use defaultValue for uncontrolled usage. Falls back to the first model.` |
| `props.onValueChange` | `(id: string) => void; default null; Called with the id of the picked model.` |
| `props.label` | `string; default "Model"; Label above the list; it also opens the trigger's accessible name.` |
| `props.children` | `React.ReactNode; default null; Extra menu items under the list, after a separator, such as More models.` |
| `props.side` | `"top" \| "right" \| "bottom" \| "left"; default "top"; Side of the trigger the menu opens on.` |
| `props.align` | `"start" \| "center" \| "end"; default "end"; Where the menu lines up with the trigger.` |
| `features` | `controlled state`, `uncontrolled state`, `RTL` |
| `tokens` | `--bh-menu-item-gap`, `--bh-menu-trailing-icon-size` |
<!-- registry-contract:end -->
