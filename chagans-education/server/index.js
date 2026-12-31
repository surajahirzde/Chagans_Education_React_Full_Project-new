import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { init, read, current, safeUser } from "./lib/store.js";
import { getCatalog } from "./lib/catalog.js";
import { api, json } from "./routes/api.js";
const here = path.dirname(fileURLToPath(import.meta.url)),
  dist = path.resolve(here, "../client/dist"),
  ssrFile = path.resolve(here, "../client/dist-server/entry-server.js");
const port = Number(process.env.PORT || 3000),
  host = process.env.HOST || "127.0.0.1";
init();
const ssr =
  !process.env.API_ONLY && fs.existsSync(ssrFile)
    ? await import(pathToFileURL(ssrFile).href)
    : null;
const template = ssr
  ? fs.readFileSync(path.join(dist, "index.html"), "utf8")
  : "";
const mime = {
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".mp4": "video/mp4",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".json": "application/json",
};
const esc = (v) =>
  String(v ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const safeJson = (v) =>
  JSON.stringify(v)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");
function origin(req) {
  return (
    process.env.PUBLIC_URL?.replace(/\/$/, "") ||
    (process.env.NODE_ENV === "production" ? "https" : "http") +
      "://" +
      req.headers.host
  );
}
function send(res, req, status, type, body, headers = {}) {
  res.writeHead(status, {
    "Content-Type": type,
    "Cache-Control": "no-store",
    ...headers,
  });
  res.end(req.method === "HEAD" ? "" : body);
}
function file(res, req, p) {
  const stat = fs.statSync(p),
    type = mime[path.extname(p)] || "application/octet-stream";
  let start = 0,
    end = stat.size - 1,
    status = 200,
    headers = {
      "Content-Type": type,
      "Cache-Control": "public, max-age=3600",
      "Accept-Ranges": "bytes",
    };
  if (req.headers.range && type === "video/mp4") {
    const m = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range);
    if (m) {
      start = Number(m[1]);
      end = m[2] ? Math.min(end, Number(m[2])) : end;
      if (start > end || start >= stat.size) {
        res.writeHead(416, { "Content-Range": "bytes */" + stat.size });
        res.end();
        return;
      }
      status = 206;
      headers["Content-Range"] = `bytes ${start}-${end}/${stat.size}`;
    }
  }
  headers["Content-Length"] = end - start + 1;
  res.writeHead(status, headers);
  if (req.method === "HEAD") res.end();
  else fs.createReadStream(p, { start, end }).pipe(res);
}
const server = http.createServer(async (req, res) => {
  try {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("X-Frame-Options", "DENY");
    const base = origin(req),
      url = new URL(req.url, base);
    if (url.pathname.startsWith("/api/")) return await api(req, res, url, base);
    if (!["GET", "HEAD"].includes(req.method))
      return send(res, req, 405, "text/plain", "Method not allowed");
    const pathname = url.pathname,
      db = read(),
      catalog = getCatalog(db);
    if (pathname === "/robots.txt")
      return send(
        res,
        req,
        200,
        "text/plain; charset=utf-8",
        "User-agent: *\nDisallow: /admin\nDisallow: /user-dashboard\nDisallow: /api/\nDisallow: /caf-details/\nSitemap: " +
          base +
          "/sitemap.xml\n",
      );
    if (pathname === "/sitemap.xml" && ssr)
      return send(
        res,
        req,
        200,
        "application/xml; charset=utf-8",
        '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
          ssr
            .allPublicPaths(catalog)
            .map((x) => "<url><loc>" + esc(base + x) + "</loc></url>")
            .join("") +
          "</urlset>",
      );
    if (pathname.startsWith("/brochure/")) {
      const c = catalog.colleges.find((x) => x.id === pathname.slice(10));
      if (!c) return send(res, req, 404, "text/plain", "College not found");
      const body =
        `CHAGAN'S EDUCATION — SAMPLE BROCHURE\n\n${c.name}\n${c.city}, ${c.state}\n\n${c.description}\n\nPROGRAMMES\n` +
        c.courses
          .map(
            (x) =>
              `${catalog.courses.find((y) => y.id === x.id)?.name || x.id}: INR ${x.fee}/year`,
          )
          .join("\n") +
        "\n\nFictional catalogue — not an official brochure.";
      return send(res, req, 200, "text/plain; charset=utf-8", body, {
        "Content-Disposition":
          'attachment; filename="' + c.id + '-brochure.txt"',
      });
    }
    if (pathname.startsWith("/assets/")) {
      let p = path.resolve(dist, "." + pathname);
      if (
        !p.startsWith(dist + path.sep) ||
        !fs.existsSync(p) ||
        !fs.statSync(p).isFile()
      )
        return send(res, req, 404, "text/plain", "Asset not found");
      return file(res, req, p);
    }
    if (!ssr)
      return send(
        res,
        req,
        200,
        "text/plain",
        "API ready. Run npm run dev for the React development server, or npm start.",
      );
    const route = ssr.resolveRoute(pathname, catalog),
      u = current(req, db),
      initial = {
        catalog,
        user: safeUser(u),
        saved: u
          ? db.saved.filter((x) => x.userId === u.id).map((x) => x.college)
          : [],
      };
    const title = route.title + " | Chagan's Education",
      canonical = base + route.path;
    const metadata =
      '<meta name="description" content="' +
      esc(route.description) +
      '"><meta name="robots" content="' +
      (route.private ? "noindex,nofollow" : "index,follow") +
      '"><link rel="canonical" href="' +
      esc(canonical) +
      '"><meta property="og:title" content="' +
      esc(title) +
      '"><meta property="og:description" content="' +
      esc(route.description) +
      '"><meta property="og:type" content="website"><meta property="og:image" content="' +
      esc(base + "/assets/hero.webp") +
      '">';
    const html = template
      .replace(/<title>.*?<\/title>/, "<title>" + esc(title) + "</title>")
      .replace("<!--head-->", metadata)
      .replace("<!--app-->", ssr.render(pathname + url.search, initial))
      .replace(
        "<!--data-->",
        '<script type="application/json" id="initial-data">' +
          safeJson(initial) +
          "</script>",
      );
    res.setHeader(
      "Content-Security-Policy",
      "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; media-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'",
    );
    return send(res, req, route.status, "text/html; charset=utf-8", html);
  } catch (e) {
    console.error(e);
    if (!res.headersSent)
      json(res, 500, { ok: false, message: "Unexpected server error." });
    else res.end();
  }
});
server.listen(port, host, () =>
  console.log("Chagan's Education: http://" + host + ":" + port),
);
