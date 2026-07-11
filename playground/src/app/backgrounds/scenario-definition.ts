import * as React from "react"

import type {
  BackgroundImplementationProps,
  BackgroundTest,
  BackgroundTestMetadata,
} from "./shared"

type BackgroundImplementationModule = {
  default: React.ComponentType<BackgroundImplementationProps>
}

type BackgroundImplementationLoader =
  () => Promise<BackgroundImplementationModule>

export type BackgroundScenario = BackgroundTestMetadata & {
  catalogOrder: number
  loadImplementation: BackgroundImplementationLoader
  loadRtlImplementation?: BackgroundImplementationLoader
}

export function defineBackgroundScenario<
  const Metadata extends BackgroundTestMetadata,
>(
  scenario: Metadata & {
    catalogOrder: number
    loadImplementation: BackgroundImplementationLoader
    loadRtlImplementation?: BackgroundImplementationLoader
  }
) {
  return scenario
}

export function getBackgroundMetadata<const Scenario extends BackgroundScenario>(
  scenario: Scenario
) {
  const {
    catalogOrder: _catalogOrder,
    loadImplementation: _loadImplementation,
    loadRtlImplementation: _loadRtlImplementation,
    ...metadata
  } = scenario

  return metadata
}

export function createBackgroundTest<const Scenario extends BackgroundScenario>(
  scenario: Scenario
): BackgroundTest {
  const metadata = getBackgroundMetadata(scenario)

  return {
    ...metadata,
    Implementation: React.lazy(scenario.loadImplementation),
    ...(scenario.loadRtlImplementation
      ? { RtlImplementation: React.lazy(scenario.loadRtlImplementation) }
      : {}),
  }
}
