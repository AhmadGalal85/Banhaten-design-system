import { values } from "../../../../../tokens/source/foundations/numbers.json"

// Recharts geometry props require numbers, so read the canonical spacing tokens.
export const chartSpace = {
  none: values["space/none"].value,
  gap: values["space/xs-4"].value,
  inset: values["space/md-8"].value,
  tick: values["space/xl-12"].value,
  bar: values["space/3xl-16"].value,
  axis: values["space/7xl-40"].value,
}
