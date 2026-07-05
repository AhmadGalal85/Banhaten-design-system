# Typography

Banhaten exposes text utility classes generated from the design token contract. Use `.bh-text-*` classes when you need token-exact typography without pulling in a React component.

## Usage

```html
<h1 class="bh-text-heading-lg-semibold">Workspace overview</h1>
<p class="bh-text-body-md-regular">Review project status and owners.</p>
```

## Families

The classes mirror token names across Display, Heading, and Body styles. Each class applies font size, line height, font weight, and letter spacing from `registry/styles/globals.css`.

## RTL

Typography classes do not set direction. Use `dir`, `lang`, and logical text alignment on the surrounding element.
