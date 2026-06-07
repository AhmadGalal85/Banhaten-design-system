# Button Group

Button Group is a connected set of related button actions. It supports text buttons and icon-only buttons, three sizes, inherited LTR/RTL direction, logical dividers, and tokenized interaction states.

The implementation follows the Figma component at `Design system 3.0 Copy / Button Group Item 1.2` (`390:12399`).

## API

Use `ButtonGroup` as the connected container and `ButtonGroupItem` for each action.

```tsx
<ButtonGroup aria-label="View options" size="md">
  <ButtonGroupItem>
    <PlusIcon data-icon="inline-start" />
    Button
    <PlusIcon data-icon="inline-end" />
  </ButtonGroupItem>
  <ButtonGroupItem aria-pressed>
    <PlusIcon data-icon="inline-start" />
    Active
    <PlusIcon data-icon="inline-end" />
  </ButtonGroupItem>
</ButtonGroup>
```

## Variants

| Prop | Values |
| --- | --- |
| `size` | `md`, `sm`, `xs` |
| `mode` | `default`, `iconOnly` |
| `ButtonGroupItem.state` | `default`, `hover`, `focused`, `pressed`, `active`, `disabled` |

`state` is for controlled previews and test surfaces. Real interaction styling is also applied through CSS pseudo states: `:hover`, `:active`, `:focus-visible`, `:disabled`, and `aria-pressed="true"`.

## States

| State | Background | Content |
| --- | --- | --- |
| Default | `--bh-button-group-item-bg` | `--bh-button-group-content-default` |
| Hover | `--bh-button-group-item-hover-bg` | `--bh-button-group-content-default` |
| Pressed | `--bh-button-group-item-pressed-bg` | `--bh-button-group-content-default` |
| Active | `--bh-button-group-item-active-bg` | `--bh-button-group-content-active` |
| Disabled | `--bh-button-group-item-disabled-bg` | `--bh-button-group-content-disabled` |

## Dimensions

| Size | Height | LTR text item | RTL text item | Icon-only item |
| --- | ---: | ---: | ---: | ---: |
| `md` | 40px | 128px | 124px | 40px |
| `sm` | 36px | 120px | 116px | 36px |
| `xs` | 32px | 112px | 108px | 32px |

Text buttons use the design-system button typography tokens. Icon-only buttons require an accessible label.
