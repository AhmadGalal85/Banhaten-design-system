# Accordion

Accordion is the disclosure primitive for grouped details, settings, FAQs, and compact content sections. It is backed by Radix Accordion and supports single or multiple expansion, size variants, visual treatments, animation, and RTL-safe copy.

## API

```tsx
<Accordion type="single" collapsible>
  <AccordionItem value="billing">
    <AccordionTrigger>Billing</AccordionTrigger>
    <AccordionContent>Invoice and payment details.</AccordionContent>
  </AccordionItem>
</Accordion>
```

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `default`, `bordered`, `cards`, `soft` | `default` |
| `size` | `sm`, `default`, `lg` | `default` |
| `type` | Radix `single`, `multiple` | required |
| `collapsible` | `boolean` | Radix default |

## Token Contract

Accordion uses Banhaten spacing, border, radius, content, interactive, typography, and animation tokens. Avoid raw colors or pixel values in local variants.

## RTL

Accordion inherits direction from its parent. Triggers and content use logical spacing and `text-start`; text labels use `dir="auto"` where the component renders string copy.

## Accessibility

Radix provides button semantics, `aria-expanded`, roving state, and keyboard behavior. Keep trigger content concise and do not put nested interactive controls inside `AccordionTrigger`.
