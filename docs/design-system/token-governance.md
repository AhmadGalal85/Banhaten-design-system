# Token Governance

Banhaten components must be built from Banhaten tokens. Component source may use:

- Generated `--bh-*` semantic tokens.
- Component aliases emitted by `scripts/component-token-aliases.mjs`.
- shadcn alias bridge variables such as `--background`, `--foreground`, and `--ring` only when they point back to Banhaten tokens.
- Documented exception-ledger values when the value is external, brand-owned, or required by a third-party primitive API.

Do not add raw component styling literals directly to `registry/components`:

- Raw color literals.
- Raw `px`, `rem`, or `ms` values outside approved media-query breakpoints.
- Raw opacity utilities such as `opacity-0` or `opacity-100`.
- Raw z-index, ring width, duration, icon size, or compact spacing utilities.
- Component-local `color-mix()` percentages.
- Legacy `--ds-*` fallbacks.

`npm run tokens:check` enforces the generated CSS contract and component token usage.

## Exception Ledger

The following exceptions are allowed only in token generation or documented alias source, not directly in component implementation:

| Exception | Reason | Owner |
| --- | --- | --- |
| Social provider marks | Apple, Facebook, Google, LinkedIn, Twitter, and WhatsApp colors and icon geometry must preserve provider identity; color must still flow through `currentColor` and Banhaten social variables. | Component alias source and social button source |
| Payment or illustrative mark geometry | Some Figma-matched marks use fractional geometry that cannot be expressed cleanly through the global spacing scale. | Component alias source |
| Effect and shadow stops | The supplied token zips do not include effect tokens, so component shadow aliases document those values. | Component alias source |
| Media-query breakpoints | CSS custom properties are not reliable in media-query conditions. | Component CSS with local comment |
| Radix numeric offsets | Some Radix APIs require JavaScript numbers instead of CSS variables; comments must pair each number with its matching token. | Component source |
| Expanded composition widths | Larger app compositions may expose public layout aliases or documentation-only layout aliases. | Expanded component docs |

If a new literal is needed, add it to an alias or the exception ledger before using it.

## Public Override Surface

Stable override points are CSS variables emitted in `registry/styles/globals.css`. Prefer overriding component aliases rather than editing installed component source. Product teams should use local wrapper components for behavior and keep Banhaten files generated-owned.
