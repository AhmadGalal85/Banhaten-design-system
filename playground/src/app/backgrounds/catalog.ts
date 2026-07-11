import { backgroundScenarioTuple } from "./catalog.generated"
import type { BackgroundScenario } from "./scenario-definition"

export const backgroundScenarios = validateBackgroundScenarios(
  backgroundScenarioTuple
)

function validateBackgroundScenarios<
  const Scenarios extends readonly BackgroundScenario[],
>(scenarios: Scenarios): Scenarios {
  const ids = new Set<string>()
  const orders = new Set<number>()

  scenarios.forEach((scenario, index) => {
    if (ids.has(scenario.id)) {
      throw new Error(`Duplicate background scenario id "${scenario.id}"`)
    }
    if (orders.has(scenario.catalogOrder)) {
      throw new Error(
        `Duplicate background catalogOrder ${scenario.catalogOrder}`
      )
    }
    if (scenario.catalogOrder !== index + 1) {
      throw new Error(
        `Background catalogOrder must be contiguous; expected ${index + 1}, found ${scenario.catalogOrder}`
      )
    }

    ids.add(scenario.id)
    orders.add(scenario.catalogOrder)
  })

  return scenarios
}
