// Build a portable presentation with no network requests. Run after render-both-ways.mjs.
// node playground/scripts/package-both-ways.mjs
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { build, loadConfigFromFile } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

const root = fileURLToPath(new URL("../", import.meta.url))
const destination = path.resolve(root, "../output/banhaten/presentation")
const { config } = await loadConfigFromFile({ command: "build", mode: "production" }, path.join(root, "vite.config.ts"))
const result = await build({
  configFile: false,
  root, publicDir: false,
  resolve: config.resolve,
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  plugins: [
    {
      name: "presentation-fonts",
      enforce: "pre",
      transform(code, id) {
        if (!id.endsWith("/src/index.css")) return
        // The film is already typeset. Only the controls need webfonts.
        return code.replace(/^@import "@fontsource\/([^/]+)\/(.+)";$/gm, (line, family, file) => {
          if (family === "inter" || family === "geist-mono") return line.replace(file, "latin-" + file)
          if (family === "noto-sans-arabic" && /[4567]00/.test(file)) return line
          return ""
        })
      },
    },
    react(), tailwindcss(),
  ],
  build: {
    write: false,
    lib: { entry: path.join(root, "src/film/both-ways/presentation.tsx"), formats: ["iife"], name: "Banhaten" },
  },
})
const files = (Array.isArray(result) ? result[0] : result).output
const script = files.find(file => file.type === "chunk" && file.isEntry).code
const styles = files.find(file => file.fileName.endsWith(".css")).source
const encode = extension => readFileSync(path.join(root, "showcase/public/showcase/both-ways." + extension), "base64")
const html = `<!doctype html>
<html lang="en" data-theme="blue" data-radius="default">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Banhaten · One system. Both ways. · نظام واحد في الاتجاهين</title>
<style>${styles}</style>
<div id="root"></div>
<script type="application/octet-stream" id="movie">${encode("mp4")}</script>
<script type="application/octet-stream" id="poster">data:image/webp;base64,${encode("webp")}</script>
<script>${script.replace(/<\/script/gi, "<\\/script")}</script>
</html>`
mkdirSync(destination, { recursive: true })
const file = path.join(destination, "Banhaten.html")
writeFileSync(file, html)
copyFileSync(path.join(root, "showcase/public/showcase/both-ways.mp4"), path.join(destination, "Banhaten.mp4"))
copyFileSync(path.join(root, "src/film/both-ways/Presenter.md"), path.join(destination, "Presenter.md"))
console.log(file)
