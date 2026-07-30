// Facade over the config editors. Kept so callers have one import site while
// the JSONC, Vite, and scanner concerns stay in separate modules.

export { parseJsonc, updateJsoncAliasSource } from "./jsonc.js"
export {
  readViteAliasKeys,
  readViteAliasSourceRoot,
  updateViteConfigSource,
} from "./vite-config.js"
