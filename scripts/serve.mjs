// Serves the static export in out/ (no dependencies). `next dev` cannot be used for this
// site: in development Next always runs React in the browser, and React's hydration fights
// the Taste kit's scripts, which move and restyle nodes. The built page ships no React.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve("out");
// the same security headers Vercel sends (vercel.json), so the local server tests the live policy
const cfg = JSON.parse(fs.readFileSync("vercel.json", "utf8"));
const headersFor = (url) => Object.fromEntries(cfg.headers
  .filter((h) => new RegExp("^" + h.source.replace(/\(\.\*\)/g, ".*").replace(/\./g, "\\.").replace(/\.\*/g, ".*") + "$").test(url) || h.source === "/(.*)")
  .flatMap((h) => h.headers).map((h) => [h.key, h.value]));
const port = Number(process.env.PORT) || 3000;
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".pdf": "application/pdf",
  ".woff2": "font/woff2", ".ico": "image/x-icon", ".txt": "text/plain",
};

http
  .createServer((req, res) => {
    const url = decodeURIComponent(new URL(req.url, "http://x").pathname);
    let file = path.join(root, url);
    if (!file.startsWith(root)) { res.writeHead(403).end(); return; }
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
    if (!fs.existsSync(file)) { res.writeHead(404, { "Content-Type": types[".html"] }); fs.createReadStream(path.join(root, "404.html")).pipe(res); return; }
    res.writeHead(200, { ...headersFor(url), "Content-Type": types[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-store" });
    fs.createReadStream(file).pipe(res);
  })
  .listen(port, () => console.log(`Portfolio v2 at http://localhost:${port}`));
