# Token Governance

Banhaten components must be built from Banhaten tokens. Component source may use:

- Generated `--bh-*` semantic tokens.
- System, typography, effect, and component variables compiled from their owned
  fragments under `tokens/source/` into the published `cssVariables` contract.
- shadcn alias bridge variables such as `--background`, `--foreground`, and `--ring` only when they point back to Banhaten tokens.
- Documented exception-ledger values when the value is external, brand-owned, or required by a third-party primitive API.

Do not add raw component styling literals directly to `registry/components`:

- Raw color literals.
- Raw `px`, `rem`, or `ms` values outside approved media-query breakpoints.
- Raw opacity utilities such as `opacity-0` or `opacity-100`.
- Raw z-index, ring width, duration, icon size, or compact spacing utilities.
- Component-local `color-mix()` percentages.
- Legacy `--ds-*` fallbacks.

`npm run tokens:check` enforces the public token schema, generated CSS contract,
and component token usage. `schema/tokens.schema.json#/$defs/cssVariableName`
owns the naming rule for published variables and alias targets: `--bh-*` and
`--elevation-*`. The compiler, CSS generator, component metadata scanner, and CSS
reference checks share that contract through `scripts/token-schema.mjs`.
Compilation and direct CSS generation validate the full catalog before comparing
or writing artifacts, so schema failures stop both `tokens:check` and
`contracts:check`.

Structured tokens and aliases are authored in the domain and component-owned
fragments under `tokens/source/`. `tokens/banhaten.tokens.json` is output-only
and deterministically compiled from that manifest. Authored Tailwind mappings,
keyframes, global and accessibility rules, and typography utilities live in
`tokens/banhaten.utilities.css`. The distributable
`registry/styles/globals.css` is regenerated from the compiled token catalog and
that authored CSS source.

Each theme boundary emits its complete palette, semantic aliases, effects, and
dependent component aliases. Dark mode rebinds the semantic and component graph
both on `.dark` elements and on themed descendants. CSS custom properties inherit
computed values, so identical `var()` declarations must be repeated at these
boundaries to resolve against the local theme. Other typography and layout tokens
retain their existing inheritance behavior. The token contract check verifies
these graphs for every supported light and dark theme scope.

The default appearance uses `gray` for both brand roles and the neutral ramp.
As a result, product surfaces, links, focus states, and primary actions are
monochrome by default. `cssContract.defaultTheme` and
`cssContract.defaultNeutralTheme` record that composition. `npm run
tokens:build` synchronizes it into the authored default theme and semantic
color-mode values before compiling the public artifacts. Alternate brand themes
keep their reviewed neutral ramps unless their source is explicitly changed.

Color values are design-owned. The contrast audit (`playground/src/app/color-contrast-audit.ts`, checked by its unit test) measures component color combinations, but automation must not silently change source colors. A color change requires an explicit design review.

## Exception Ledger

The following exceptions are allowed only in token generation or documented alias source, not directly in component implementation:

| Exception | Reason | Owner |
| --- | --- | --- |
| Social provider marks | Apple, Facebook, Google, LinkedIn, Twitter, and WhatsApp colors and icon geometry must preserve provider identity; color must still flow through `currentColor` and Banhaten social variables. | Component alias source and social button source |
| Payment or illustrative mark geometry | Some Figma-matched marks use fractional geometry that cannot be expressed cleanly through the global spacing scale. | Component alias source |
| Effect and shadow stops | The supplied token zips do not include effect tokens, so component shadow aliases document those values. | Component alias source |
| Media-query breakpoints | CSS custom properties are not reliable in media-query conditions. The literal must be a `--bh-breakpoint-*` value (`min-width: 640px`) or one just below it (`max-width: 639.98px`); see [Layout](./layout.md). | Component CSS with local comment |
| Radix numeric offsets | Some Radix APIs require JavaScript numbers instead of CSS variables; comments must pair each number with its matching token. | Component source |
| Expanded composition widths | Larger app compositions may expose public layout aliases or documentation-only layout aliases. | Expanded component docs |

If a new literal is needed, add it to an alias or the exception ledger before using it.

## Public Override Surface

Stable override points are CSS variables emitted in `registry/styles/globals.css`. Prefer overriding component aliases rather than editing installed component source. Product teams should use local wrapper components for behavior and keep Banhaten files generated-owned.
