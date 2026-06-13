# Attribute

Attribute is a semantic description-list component for key-value information. It supports card headers, inline rows, right-aligned values, stacked mobile rows, two-column summaries, row dividers, bordered row groups, compact density, and RTL direction.

The implementation follows the Figma component at `Design system 3.0 Copy / Attribute Card` (`255:123238`) and uses only existing Banhaten tokens.

## API

Use `AttributeCard` for the surface, `AttributeHeader` for optional title and description content, `AttributeList` for the `dl`, and `AttributeItem` for each `dt`/`dd` pair.

```tsx
<AttributeCard>
  <AttributeHeader
    title="Company profile"
    description="Key-value information in a scannable card."
  />
  <AttributeList>
    <AttributeItem label="Name">Acme Corporation</AttributeItem>
    <AttributeItem label="Type">Business</AttributeItem>
    <AttributeItem label="Industry">Software</AttributeItem>
  </AttributeList>
</AttributeCard>
```

## Variants

| Prop | Values |
| --- | --- |
| `AttributeCard padding` | `default`, `compact` |
| `AttributeList layout` | `inline`, `end`, `stacked`, `two-column` |
| `AttributeList density` | `compact`, `default`, `comfortable` |
| `AttributeList dividers` | `boolean` |
| `AttributeList bordered` | `boolean` |
| `AttributeList labelWidth` | CSS length, default `220px` |
| `AttributeItem fullSpan` | `boolean`, useful in `two-column` layouts |
| `AttributeItem truncate` | `boolean` |

## Composition

Values are open React slots. Compose existing primitives for status badges, copy buttons, file rows, progress bars, skeleton bars, links, and custom details.

```tsx
<AttributeList layout="end" dividers>
  <AttributeItem label="Subscription">
    <Badge color="green" type="dot">Active</Badge>
  </AttributeItem>
  <AttributeItem label="API key" truncate>
    sk_live_************1234
    <Button aria-label="Copy API key" size="icon-xs" variant="outline">
      <CopyIcon />
    </Button>
  </AttributeItem>
</AttributeList>
```

## RTL

Attribute inherits direction from any parent. The component uses logical text alignment and `dir="auto"` wrappers for string labels and values, so Arabic and English content can sit in the same card without manual left/right classes.
