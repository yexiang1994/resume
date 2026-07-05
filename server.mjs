import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { dirname, extname, isAbsolute, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const docsRoot = resolve(root, "docs");
const host = "127.0.0.1";
const port = Number(process.env.PORT ?? 5180);

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml; charset=utf-8",
  ".ico": "image/x-icon",
};

function resolveCandidate(baseDir, pathname) {
  const filePath = resolve(baseDir, `.${pathname}`);
  const relativePath = relative(baseDir, filePath);

  if (relativePath.startsWith("..") || isAbsolute(relativePath)) {
    return null;
  }

  return filePath;
}

async function resolveRequestPath(requestUrl) {
  const url = new URL(requestUrl, `http://${host}:${port}`);
  const pathname = decodeURIComponent(url.pathname);
  const filePathname = pathname === "/" ? "/index.html" : pathname.endsWith("/") ? `${pathname}index.html` : pathname;

  for (const baseDir of [docsRoot, root]) {
    const filePath = resolveCandidate(baseDir, filePathname);
    if (!filePath) {
      return null;
    }

    try {
      const fileStat = await stat(filePath);
      if (fileStat.isFile()) {
        return filePath;
      }
    } catch {
      // Try the next base directory.
    }
  }

  return resolveCandidate(docsRoot, filePathname) ?? resolveCandidate(root, filePathname);
}

function isForbiddenPath(filePath) {
  if (!filePath) {
    return true;
  }

  const docsRelative = relative(docsRoot, filePath);
  const rootRelative = relative(root, filePath);
  const inDocs = !docsRelative.startsWith("..") && !isAbsolute(docsRelative);
  const inRoot = !rootRelative.startsWith("..") && !isAbsolute(rootRelative);

  return !inDocs && !inRoot;
}

async function sendFile(filePath, request, response) {
  if (isForbiddenPath(filePath)) {
    response.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Forbidden");
    return;
  }

  try {
    const fileStat = await stat(filePath);
    if (!fileStat.isFile()) {
      throw new Error("Not a file");
    }

    response.writeHead(200, {
      "Content-Type": mimeTypes[extname(filePath)] ?? "application/octet-stream",
      "Cache-Control": "no-store",
    });
    if (request.method === "HEAD") {
      response.end();
      return;
    }

    createReadStream(filePath).pipe(response);
  } catch {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
  }
}

const server = createServer(async (request, response) => {
  if (!request.url || (request.method !== "GET" && request.method !== "HEAD")) {
    response.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Method not allowed");
    return;
  }

  const filePath = await resolveRequestPath(request.url);
  if (!filePath) {
    response.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Forbidden");
    return;
  }

  await sendFile(filePath, request, response);
});

server.listen(port, host, () => {
  console.log(`Resume interface: http://${host}:${port}`);
});
