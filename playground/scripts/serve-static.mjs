import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";

const root = resolve(process.cwd(), process.argv[2] || "dist");
const port = Number(process.env.PORT || 8080);
const host = "0.0.0.0";

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".gif": "image/gif",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2"
};

function resolveRequestPath(requestUrl) {
  const url = new URL(requestUrl || "/", "http://localhost");
  const decodedPath = decodeURIComponent(url.pathname);
  const normalizedPath = normalize(decodedPath).replace(/^(\.\.[/\\])+/, "");
  const candidate = resolve(root, `.${sep}${normalizedPath}`);

  if (!candidate.startsWith(root)) {
    return null;
  }

  return candidate;
}

async function findFile(pathname) {
  if (!pathname) {
    return null;
  }

  try {
    const fileStat = await stat(pathname);
    return fileStat.isDirectory() ? join(pathname, "index.html") : pathname;
  } catch {
    return join(root, "index.html");
  }
}

function sendFile(response, filename) {
  response.writeHead(200, {
    "Cache-Control": "no-cache",
    "Content-Type": contentTypes[extname(filename)] || "application/octet-stream"
  });

  createReadStream(filename).pipe(response);
}

createServer(async (request, response) => {
  try {
    const pathname = resolveRequestPath(request.url);
    const filename = await findFile(pathname);
    await stat(filename);
    sendFile(response, filename);
  } catch {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
  }
}).listen(port, host, () => {
  console.log(`Banhaten playground serving ${root} on ${host}:${port}`);
});
