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
  ".mp4": "video/mp4",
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

// A chapter jump can be the first interaction, before the browser has
// downloaded the movie. Media players request one byte range at a time.
function sendVideo(request, response, filename, size) {
  const headers = {
    "Accept-Ranges": "bytes",
    "Cache-Control": "no-cache",
    "Content-Type": contentTypes[".mp4"],
  };
  const range = request.method === "GET" && /^bytes=(\d*)-(\d*)$/.exec(request.headers.range ?? "");
  let start = 0;
  let end = size - 1;
  if (range && (range[1] || range[2])) {
    start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
    if (range[1] && range[2]) end = Math.min(end, Number(range[2]));
    if (start > end) {
      response.writeHead(416, { ...headers, "Content-Range": `bytes */${size}` });
      response.end();
      return;
    }
    headers["Content-Range"] = `bytes ${start}-${end}/${size}`;
  }
  response.writeHead(headers["Content-Range"] ? 206 : 200, {
    ...headers,
    "Content-Length": end - start + 1,
  });
  if (request.method === "HEAD" || size === 0) return response.end();
  const stream = createReadStream(filename, { start, end });
  stream.on("error", () => response.destroy());
  response.on("close", () => stream.destroy());
  stream.pipe(response);
}

createServer(async (request, response) => {
  try {
    const pathname = resolveRequestPath(request.url);
    const filename = await findFile(pathname);
    const file = await stat(filename);
    if (extname(filename) === ".mp4") return sendVideo(request, response, filename, file.size);
    sendFile(response, filename);
  } catch {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
  }
}).listen(port, host, () => {
  console.log(`Banhaten playground serving ${root} on ${host}:${port}`);
});
