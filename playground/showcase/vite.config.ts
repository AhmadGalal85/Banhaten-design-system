import { defineConfig, mergeConfig } from "vite"
import { sharedConfig } from "../vite.config"

export default mergeConfig(sharedConfig, defineConfig({
  cacheDir: "../node_modules/.vite-showcase",
}))
