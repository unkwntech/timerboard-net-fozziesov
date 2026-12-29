// Minimal static file server. No dependencies: run with `node server.js`.
// Anything that isn't a site asset gets index.html, so that filter links
// such as /WorldWarBeeII or /Delve,active work.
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
const ASSET = /^\/(favicon\.png|stream\.html|(css|js|fonts)\/[\w.-]+)$/;

const server = http.createServer(async (req, res) => {
    if (req.method !== "GET" && req.method !== "HEAD") {
        res.writeHead(405, { Allow: "GET, HEAD" }).end();
        return;
    }
    const urlPath = req.url.split("?")[0];
    const file = ASSET.test(urlPath) ? urlPath.slice(1) : "index.html";
    try {
        const body = await fs.readFile(path.join(__dirname, file));
        res.writeHead(200, {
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
