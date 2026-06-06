# Activity Feed

`ActivityFeed` renders a vertical timeline of activity items with avatars, status dots, captions or slot content, timestamps, and action buttons.

Figma reference: `Design system 3.0 Copy / ActivityFeed`, component set node `587:19445`.

## Variants

The Figma component defines these top-level variants:

| Direction | Node |
| --- | --- |
| LTR | `587:19381` |
| RTL | `587:19711` |

`ActivityFeedItem` also supports `caption` and `slot` item types through the `type` prop.

## API

```tsx
<ActivityFeed
  rtl={false}
  items={[
    {
      label: "Label",
      supportText: "Support Text",
      link: "#Link",
      caption: "Caption text",
      timestamp: "Mar 15. 2050",
      type: "caption",
    },
  ]}
/>
```

| Prop | Values | Default |
| --- | --- | --- |
| `rtl` | `boolean` | `false` |
| `items` | `ActivityFeedItemProps[]` | ten caption items |
| `avatarSrc` | `string` | local Figma avatar asset |
| `type` | `caption`, `slot` | `caption` |
| `hasStatus` | `boolean` | `true` |
| `hasActionButtons` | `boolean` | `true` |
| `hasTwoActionButtons` | `boolean` | `true` |
| `showLine` | `boolean` | `true` |
| `showPaddingBottom` | `boolean` | `true` |

## Token Contract

The component consumes semantic CSS custom properties with Figma fallbacks:

- `--bg-raised`: `#ffffff`
- `--bg-success-default`: `#0bae45`
- `--border-default`: `rgba(22, 64, 112, 0.15)`
- `--border-subtle`: `rgba(55, 83, 122, 0.13)`
- `--content-default`: `#101b2e`
- `--content-link`: `#245ded`
- `--content-on-brand`: `#ffffff`
- `--content-subtle`: `#4e596e`
- `--interactive-brand-default`: `#3276ff`
- `--interactive-secondary-default`: `#f9fbfc`
- `--radius-full`: `9999px`
- `--radius-sm-4`: `4px`
- `--control-default`: `8px`
- `--space-xxs-2`: `2px`
- `--space-xs-4`: `4px`
- `--space-md-8`: `8px`
- `--space-lg-10`: `10px`
- `--space-xl-12`: `12px`

## Pixel Rules

- Feed width is `600px`.
- Items use a `12px` gap between the indicator rail and content.
- Avatar is `32px` square with a full radius and subtle border.
- The status dot renders in a `16px` box with a `6px` success fill.
- Body text is Inter `15px / 24px`; timestamps are `14px / 20px`.
- Captions use `12px` padding, subtle border, white raised fill, and `4px` radius.
- Slot content is `76px` high with purple dashed border and subtle purple fill.
- Actions use `8px` top padding, `8px` button gap, and `36px` tall buttons.
- The repeated-item default uses a `22px` decorative bottom spacer so ten items fit the `2000px` Figma feed frame.
- RTL mirrors the avatar rail to the right and right-aligns text content.

## Accessibility

- The feed uses a labelled `section`; provide `ariaLabel` when the surrounding context is not explicit.
- Status dots and connector lines are decorative. Use item copy or parent-level announcements for meaningful state.
- Action buttons are real `button` or `a` elements and support `ariaLabel`, `disabled`, `href`, and `onClick`.
