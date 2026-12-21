import { version } from "react"

// React 18 forwards inert as a string attribute. React 19 expects a boolean.
// In both cases the attribute must be absent on the live version of a preview.
export const inertProps: Readonly<Record<string, string | boolean>> = {
  inert: version.startsWith("18.") ? "" : true,
}
