// Minimal static file server. No dependencies: run with `node server.js`.
// Like GitHub Pages, unknown paths get 404.html, which redirects old filter
// links such as /Delve,active to /?filter=Delve,active.
const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");

const PORT = Number(process.env.PORT || 8080);
const HOST = process.env.HOST || "127.0.0.1";

const TYPES = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".map": "application/json",
    ".png": "image/png",
    ".svg": "image/svg+xml",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".ttf": "font/ttf",
    ".otf": "font/otf",
    ".eot": "application/vnd.ms-fontobject"
};

// Only these are served from disk, so .git and the like are never exposed.
const ASSET = /^\/(favicon\.png|index\.html|stream\.html|(css|js|fonts)\/[\w.-]+)$/;

const server = http.createServer(async (req, res) => {
    if (req.method !== "GET" && req.method !== "HEAD") {
        res.writeHead(405, { Allow: "GET, HEAD" }).end();
        return;
    }
    const urlPath = req.url.split("?")[0];
    const file = urlPath === "/" ? "index.html" : ASSET.test(urlPath) ? urlPath.slice(1) : "404.html";
    try {
        const body = await fs.readFile(path.join(__dirname, file));
        res.writeHead(file === "404.html" ? 404 : 200, {
            "Content-Type": TYPES[path.extname(file)] || "application/octet-stream",
            "Content-Length": body.length,
            "Cache-Control": "no-cache"
        });
        res.end(req.method === "HEAD" ? undefined : body);
    } catch (err) {
        res.writeHead(404, { "Content-Type": "text/plain" }).end("Not found");
    }
});

server.listen(PORT, HOST, () => console.log(`timerboard running at http://${HOST}:${PORT}`));
