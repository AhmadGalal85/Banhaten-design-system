import { backgroundScenarios } from "./catalog"
import { createBackgroundTest } from "./scenario-definition"
import type { BackgroundTest } from "./shared"

export {
  backgroundPageAliases,
  backgroundPageItems,
  backgroundTestingNavItems,
  backgroundTestingPageIds,
  getBackgroundIdFromPageId,
  getBackgroundPageId,
  isBackgroundPageId,
} from "./manifest"
export type {
  BackgroundPageId,
  BackgroundPageNavItem,
  BackgroundTestingNavItem,
  BackgroundTestingPageId,
  BackgroundTestId,
} from "./manifest"

export const backgroundTests: BackgroundTest[] = backgroundScenarios.map(
  createBackgroundTest
)
