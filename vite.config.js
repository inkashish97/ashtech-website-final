import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

/* Serves the standalone tools (seo-audit-tool/, ai-visibility-checker/) in dev and copies them into dist/ on build.
   Only each tool's page, stylesheet, scripts and fonts are published (not server.py or the README). */
const at = p => fileURLToPath(new URL(p, import.meta.url));
const TOOLS = ["seo-audit-tool", "ai-visibility-checker"];
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".woff2": "font/woff2" };
const FONTS = {
  "fonts/sora.woff2": "@fontsource-variable/sora/files/sora-latin-wght-normal.woff2",
  "fonts/instrument-sans.woff2": "@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2",
};
const toolFile = (tool, rel) => {
  if (tool === "ai-visibility-checker" && FONTS[rel]) return at("./node_modules/" + FONTS[rel]);
  return rel === "index.html" || rel === "style.css" || /^js\/[\w.-]+\.js$/.test(rel) ? join(at("./" + tool), rel) : null;
};

function tools() {
  return {
    name: "standalone-tools",
    configureServer(server) {
      // The screen recorder is a prebuilt static export in public/screen-recorder/: give its folder addresses their index.html.
      server.middlewares.use((req, res, next) => {
        const [path, query] = (req.url || "").split("?");
        if (/^\/screen-recorder(\/.*)?$/.test(path) && !/\.[a-z0-9]+$/i.test(path)) {
          if (!path.endsWith("/")) { res.statusCode = 301; res.setHeader("Location", path + "/" + (query ? "?" + query : "")); return res.end(); }
          const file = at("./public" + path + "index.html");
          if (existsSync(file)) { res.setHeader("Content-Type", TYPES[".html"]); res.setHeader("Cache-Control", "no-store"); return res.end(readFileSync(file)); }
        }
        next();
      });
      server.middlewares.use((req, res, next) => {
        const path = (req.url || "").split("?")[0];
        const tool = TOOLS.find(t => path === "/" + t || path.startsWith("/" + t + "/"));
        if (!tool) return next();
        if (path === "/" + tool) { res.statusCode = 301; res.setHeader("Location", "/" + tool + "/"); return res.end(); }
        const rel = decodeURIComponent(path.slice(tool.length + 2)) || "index.html";
        const file = toolFile(tool, rel);
        if (!file || !existsSync(file)) return next();
        res.setHeader("Content-Type", TYPES[rel.slice(rel.lastIndexOf("."))]);
        res.setHeader("Cache-Control", "no-store");
        res.end(readFileSync(file));
      });
      // The hosted page-fetch service, so the tools work in dev without third-party proxies.
      server.middlewares.use(async (req, res, next) => {
        const m = /^\/api\/(fetch|health)(\?|$)/.exec(req.url || "");
        if (!m || req.method !== "GET") return next();
        try {
          const fn = await import(new URL("./functions/api/" + m[1] + ".js", import.meta.url).href);
          const r = await fn.onRequestGet({ request: new Request("http://" + req.headers.host + req.url, { headers: req.headers }), env: {} });
          res.statusCode = r.status;
          r.headers.forEach((v, k) => res.setHeader(k, v));
          res.end(await r.text());
        } catch (e) { next(e); }
      });
    },
    generateBundle() {
      TOOLS.forEach(tool => {
        const rels = ["index.html", "style.css", ...readdirSync(join(at("./" + tool), "js")).map(f => "js/" + f), ...Object.keys(FONTS)];
        rels.forEach(rel => {
          const file = toolFile(tool, rel);
          if (file && existsSync(file)) this.emitFile({ type: "asset", fileName: tool + "/" + rel, source: readFileSync(file) });
        });
      });
    },
  };
}

/* `import x from "./file.js?meta"`: a blog post or case study without its long text (for lists and cards). */
const LONG = ["answer", "takeaways", "sections", "faqs", "sources", "about", "goals", "challenges", "approach", "deliverables", "decisions", "measure", "lessons"];
function contentMeta() {
  return {
    name: "content-meta",
    async load(id) {
      if (!id.endsWith("?meta")) return;
      const file = id.slice(0, -5);
      this.addWatchFile(file);
      const m = await import("file://" + file + "?t=" + Date.now());
      const d = { ...(m.post || m.study) };
      LONG.forEach(k => delete d[k]);
      return "export default " + JSON.stringify(d);
    },
  };
}

/* Dev server: serve sitemap.xml, robots.txt and llms.txt from the same generator the build uses. */
function seoFiles() {
  return {
    name: "seo-files",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = (req.url || "").split("?")[0];
        if (!["/sitemap.xml", "/robots.txt", "/llms.txt"].includes(path)) return next();
        try {
          const m = await server.ssrLoadModule("/src/seo/meta.js");
          const today = new Date().toISOString().slice(0, 10);
          const body = path === "/sitemap.xml" ? m.sitemapXml(today) : path === "/robots.txt" ? m.robotsTxt() : m.llmsTxt();
          res.setHeader("Content-Type", (path.endsWith(".xml") ? "application/xml" : "text/plain") + "; charset=utf-8");
          res.end(body);
        } catch (e) { next(e); }
      });
      // Pages: render on the server like the production prerender, so dev matches the live site.
      server.middlewares.use(async (req, res, next) => {
        const path = (req.url || "").split("?")[0];
        if (req.method !== "GET" || /\.[a-z0-9]+$/i.test(path) || /^\/(@|src\/|node_modules\/|seo-audit-tool|ai-visibility-checker|screen-recorder|api\/)/.test(path)) return next();
        try {
          const ssr = await server.ssrLoadModule("/src/entry-server.jsx");
          await ssr.primeContent();
          let route = ssr.routeFor(path);
          if (route.page === "404" || !ssr.routeExists(route)) route = { page: "404", param: null };
          const seo = route.page === "404" ? ssr.NOT_FOUND_SEO : ssr.getSeo(route);
          let html = await server.transformIndexHtml(req.url, readFileSync(fileURLToPath(new URL("./index.html", import.meta.url)), "utf8"));
          html = html.replace("<!--seo-head-->", ssr.headHtml(seo)).replace("<!--app-html-->", ssr.render(route));
          res.statusCode = route.page === "404" ? 404 : 200;
          res.setHeader("Content-Type", "text/html; charset=utf-8");
          res.end(html);
        } catch (e) { server.ssrFixStacktrace(e); next(e); }
      });
    },
  };
}

export default defineConfig({
  plugins: [contentMeta(), react(), tools(), seoFiles()],
});
