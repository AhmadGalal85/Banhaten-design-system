import { describe, expect, it } from "vitest"

import registryIndex from "../../../registry/index.json"
import {
  buildRegistryImportSnippet,
  getSupportedRuntimeExportNames,
  resolveCompositionExportModules,
} from "../pages/shared/registry-export-contract"

describe("registry supported export contract", () => {
  it("maps every anatomy part to an owned runtime export module", () => {
    for (const [componentId, component] of Object.entries(
      registryIndex.components
    )) {
      const supportedNames = new Set(getSupportedRuntimeExportNames(component))

      for (const part of component.parts) {
        expect(part, `${componentId}:${part}`).toMatch(/^[A-Z]/)
        expect(supportedNames.has(part), `${componentId}:${part}`).toBe(true)
      }

      for (const module of component.supportedExports) {
        expect(
          component.files.some((file) => file.source === module.source),
          `${componentId}:${module.source}`
        ).toBe(true)
      }

      expect(() => resolveCompositionExportModules(component)).not.toThrow()
    }
  })

  it("keeps the complete Menubar runtime surface in the supported manifest", () => {
    const names = getSupportedRuntimeExportNames(
      registryIndex.components.menubar
    )

    expect(names).toEqual(
      expect.arrayContaining([
        "MenubarGroup",
        "MenubarPortal",
        "MenubarRadioGroup",
        "MenubarSub",
      ])
    )
  })

  it("keeps callable helpers out of composition anatomy", () => {
    expect(registryIndex.components.button.parts).toEqual(["Button"])
    expect(registryIndex.components.toast.parts).toEqual(["Toaster"])
    expect(
      getSupportedRuntimeExportNames(registryIndex.components.button)
    ).toContain("buttonVariants")
    expect(
      getSupportedRuntimeExportNames(registryIndex.components.toast)
    ).toContain("toast")
  })

  it.each([
    [
      "banner",
      [
        'import { Banner } from "@/components/ui/expanded/Banner"',
        'import { BannerBoard } from "@/components/ui/expanded/BannerBoard"',
      ],
    ],
    [
      "catalog-components",
      [
        'import { CatalogComponentsShowcase } from "@/components/ui/expanded/CatalogComponentsShowcase"',
        'import { CatalogContentDivider, CatalogDivider } from "@/components/ui/expanded/CatalogDivider"',
        'import { CatalogTag } from "@/components/ui/expanded/CatalogTag"',
      ],
    ],
    [
      "timeline",
      [
        'import { Timeline, TimelineItem } from "@/components/ui/expanded/Timeline"',
        'import { TimelineShowcase } from "@/components/ui/expanded/TimelineShowcase"',
      ],
    ],
  ] as const)("generates source-correct imports for %s", (componentId, imports) => {
    const component = registryIndex.components[componentId]
    const snippet = buildRegistryImportSnippet(component)

    for (const expectedImport of imports) {
      expect(snippet).toContain(expectedImport)
    }
  })
})
