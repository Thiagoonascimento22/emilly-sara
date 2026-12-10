// Servidor estático simples (sem dependências) — funciona no Railway, Render, etc.
const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;
const port = process.env.PORT || 8080;
const types = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp",
  ".svg": "image/svg+xml", ".ico": "image/x-icon", ".txt": "text/plain; charset=utf-8",
};
const publico = new Set(["index.html", "robots.txt"]);

http.createServer((req, res) => {
  let p;
  try { p = decodeURIComponent(req.url.split("?")[0]); } catch { p = "/"; }
  if (p.endsWith("/")) p += "index.html";
  const rel = path.normalize(p).replace(/^[/\\]+/, "");
  if (!publico.has(rel) && !rel.startsWith("img" + path.sep)) { res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }); return res.end("Página não encontrada"); }
  const file = path.join(root, rel);
  fs.readFile(file, (err, buf) => {
    if (err) { res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }); return res.end("Página não encontrada"); }
    const ext = path.extname(file).toLowerCase();
    let body = buf;
    if (ext === ".html") {
      // coloca o endereço real do site na prévia do link (WhatsApp, Instagram)
      const proto = (req.headers["x-forwarded-proto"] || "https").split(",")[0].trim();
      const host = req.headers["x-forwarded-host"] || req.headers.host || "";
      body = buf.toString("utf8").replace(/__SITE_URL__/g, `${proto}://${host}`);
    }
    res.writeHead(200, {
      "Content-Type": types[ext] || "application/octet-stream",
      "Cache-Control": ext === ".html" ? "no-cache" : "public, max-age=604800",
    });
    res.end(body);
  });
}).listen(port, () => console.log("Emilly Sara no ar na porta " + port));
