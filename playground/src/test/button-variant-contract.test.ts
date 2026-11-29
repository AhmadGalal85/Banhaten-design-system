/// <reference types="vite/client" />

import { describe, expect, it } from "vitest"

import buttonCatalog from "../../../registry/catalog/components/button.json"
import buttonMarkdown from "../../../docs/design-system/components/button.md?raw"
import {
  buttonVariants as runtimeButtonVariants,
  type ButtonProps,
} from "../../../registry/components/button"
import buttonSource from "../../../registry/components/button.tsx?raw"
import buttonDemoSource from "../../../registry/examples/button-demo.tsx?raw"
import registryIndex from "../../../registry/index.json"
import { buttonVariants as documentedButtonVariants } from "../button-spec"
import buttonPageSource from "../pages/ButtonPage.tsx?raw"

const canonicalButtonVariants = [
  "default",
  "secondary",
  "soft",
  "outline",
  "ghost",
  "ghost-primary",
  "danger",
  "soft-danger",
  "white",
  "link",
] as const

const acceptedButtonVariants = [
  ...canonicalButtonVariants,
  "destructive",
  "soft-destructive",
] as const satisfies readonly NonNullable<ButtonProps["variant"]>[]

type AcceptedButtonVariant = (typeof acceptedButtonVariants)[number]
type RuntimeButtonVariant = NonNullable<ButtonProps["variant"]>
type AssertNever<T extends never> = T
type _NoMissingRuntimeVariants = AssertNever<
  Exclude<RuntimeButtonVariant, AcceptedButtonVariant>
>
type _NoUnexpectedRuntimeVariants = AssertNever<
  Exclude<AcceptedButtonVariant, RuntimeButtonVariant>
>

describe("Button variant contract", () => {
  it("publishes every canonical treatment and accepted compatibility alias", () => {
    expect(buttonCatalog.variants).toEqual(canonicalButtonVariants)
    expect(registryIndex.components.button.variants).toEqual(
      canonicalButtonVariants
    )
    expect(documentedButtonVariants.map(({ id }) => id)).toEqual(
      canonicalButtonVariants
    )

    expect(extractQuotedValues(buttonCatalog.props.variant.type)).toEqual(
      acceptedButtonVariants
    )
    expect(
      extractQuotedValues(registryIndex.components.button.props.variant.type)
    ).toEqual(acceptedButtonVariants)
    expect(buttonCatalog.props.variant.description).toContain(
      "destructive and soft-destructive compatibility aliases"
    )
  })

  it("keeps canonical recipes distinct and compatibility aliases exact", () => {
    const canonicalRecipes = canonicalButtonVariants.map((variant) =>
      runtimeButtonVariants({ variant })
    )

    expect(canonicalRecipes.every(Boolean)).toBe(true)
    expect(new Set(canonicalRecipes)).toHaveLength(
      canonicalButtonVariants.length
    )
    expect(runtimeButtonVariants({ variant: "destructive" })).toBe(
      runtimeButtonVariants({ variant: "danger" })
    )
    expect(runtimeButtonVariants({ variant: "soft-destructive" })).toBe(
      runtimeButtonVariants({ variant: "soft-danger" })
    )
    expect(runtimeButtonVariants({ variant: "link" })).toContain(
      "--bh-content-link"
    )
    expect(runtimeButtonVariants({ variant: "link" })).not.toContain(
      "--bh-content-brand-default"
    )
  })

  it("has no success or warning treatment, as the Figma Button set has none", () => {
    expect(buttonCatalog.variants).not.toContain("success")
    expect(buttonCatalog.variants).not.toContain("warning")
    expect(buttonSource).not.toMatch(/interactive-(success|warning)|content-on-(success|warning)/)
    expect(buttonDemoSource).not.toMatch(/variant="(success|warning)"/)
  })

  it("offers the Figma Icon Button xs (28px) size and pill form", () => {
    expect(runtimeButtonVariants({ size: "icon-xs" })).toContain(
      "size-[var(--bh-button-xs-height)]"
    )
    expect(runtimeButtonVariants({ size: "icon", shape: "pill" })).toContain(
      "rounded-[var(--bh-radius-full)]"
    )
    expect(runtimeButtonVariants({ size: "icon" })).not.toContain(
      "rounded-[var(--bh-radius-full)]"
    )
  })

  it("keeps the box-sized link by default and opts into the Figma Link Button with inline", () => {
    const boxLink = runtimeButtonVariants({ variant: "link" })
    expect(boxLink).toContain("h-[var(--bh-button-md-height)]")
    expect(boxLink).not.toContain("--bh-button-link-md-height")

    // <Button variant="link" inline> resolves an unset size to "default" so it stays 24px.
    expect(buttonSource).toContain('(isLink && inline ? "default" : undefined)')
    const inlineLink = runtimeButtonVariants({ variant: "link", inline: true, size: "default" })
    expect(inlineLink).toContain("h-[var(--bh-button-link-md-height)]")
    expect(inlineLink).toContain("gap-[var(--bh-button-link-gap)]")
    expect(inlineLink).toContain("hover:underline")
    expect(inlineLink).toContain("hover:text-[var(--bh-content-link-hover)]")
    expect(
      runtimeButtonVariants({ variant: "link", inline: true, size: "md" })
    ).toContain("h-[var(--bh-button-link-sm-height)]")
    expect(
      runtimeButtonVariants({ variant: "link", inline: true, size: "xl" })
    ).toContain("--bh-text-body-lg-medium-font-size")

    // Link Button xs: 16px tall, 12/16 text and a 16px icon, for sm Item rows.
    const xsLink = runtimeButtonVariants({ variant: "link", inline: true, size: "xs" })
    expect(xsLink).toContain("h-[var(--bh-button-link-xs-height)]")
    expect(xsLink).toContain("--bh-text-body-2xs-medium-font-size")
    expect(xsLink).toContain("[--bh-button-icon-size:var(--bh-button-link-xs-height)]")
    // Outside the inline link, xs is the sm button.
    expect(runtimeButtonVariants({ variant: "outline", size: "xs" })).toBe(
      runtimeButtonVariants({ variant: "outline", size: "sm" })
    )
    expect(buttonSource).toContain('requestedSize === "xs" && !(isLink && inline) ? "sm" : requestedSize')

    expect(
      runtimeButtonVariants({ variant: "link", linkStyle: "neutral" })
    ).toContain("text-[var(--bh-content-default)]")
    expect(
      runtimeButtonVariants({ variant: "link", linkStyle: "danger" })
    ).toContain("text-[var(--bh-content-danger-default)]")
    expect(
      runtimeButtonVariants({ variant: "link", linkStyle: "white" })
    ).toContain("text-[var(--bh-content-on-color)]")
    expect(
      runtimeButtonVariants({ variant: "link", underline: true })
    ).toContain("underline")

    // Link-only options never leak into other variants.
    expect(
      runtimeButtonVariants({ variant: "ghost", inline: true, linkStyle: "danger", underline: true })
    ).toBe(runtimeButtonVariants({ variant: "ghost" }))
  })

  it("keeps the hand-authored API and examples on the canonical list", () => {
    const apiValuesCell = buttonMarkdown.match(
      /^\| `variant` \| (?<values>[^|]+) \|/m
    )?.groups?.values
    const variantsCode = buttonPageSource.match(
      /const variantsCode = `(?<code>[\s\S]*?)`/
    )?.groups?.code
    const registryVariantRow = buttonDemoSource.match(
      /<div className="flex flex-wrap items-center gap-\[var\(--bh-space-xl-12\)\]">(?<code>[\s\S]*?)<\/div>/
    )?.groups?.code

    expect(extractBacktickValues(apiValuesCell)).toEqual(
      canonicalButtonVariants
    )
    expect(extractButtonVariants(variantsCode)).toEqual(
      canonicalButtonVariants
    )
    expect(extractButtonVariants(registryVariantRow)).toEqual(
      canonicalButtonVariants
    )
  })
})

function extractQuotedValues(type: string) {
  return Array.from(type.matchAll(/"([^"]+)"/g), ([, value]) => value)
}

function extractBacktickValues(source: string | undefined) {
  return Array.from(source?.matchAll(/`([^`]+)`/g) ?? [], ([, value]) => value)
}

function extractButtonVariants(source: string | undefined) {
  return Array.from(
    source?.matchAll(/<Button(?:\s+variant="([^"]+)")?[^>]*>/g) ?? [],
    ([, variant]) => variant ?? "default"
  )
}
