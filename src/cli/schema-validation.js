import Ajv2020 from "ajv/dist/2020.js"

const ajv = new Ajv2020({ allErrors: true, allowUnionTypes: true, strict: true })
const validators = new WeakMap()

export function assertSchema(data, schema, label) {
  let validate = validators.get(schema)
  if (!validate) {
    validate = ajv.compile(schema)
    validators.set(schema, validate)
  }

  if (validate(data)) return

  const details = (validate.errors || [])
    .map((error) => `${error.instancePath || "/"} ${error.message}`)
    .join("; ")
  throw new Error(`${label} failed schema validation: ${details}`)
}
