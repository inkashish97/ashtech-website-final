import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

/* Serves the standalone SEO Audit Tool (seo-audit-tool/) at /seo-audit-tool/ in dev and copies it
   into dist/seo-audit-tool/ on build. Only the page and its scripts are published (not server.py or the README). */
const TOOL_DIR = fileURLToPath(new URL("./seo-audit-tool", import.meta.url));
const TOOL_BASE = "/seo-audit-tool/";
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8" };
const isToolFile = rel => rel === "index.html" || /^js\/[\w.-]+\.js$/.test(rel);

function seoAuditTool() {
  return {
    name: "seo-audit-tool",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = (req.url || "").split("?")[0];
        if (path === "/seo-audit-tool") { res.statusCode = 301; res.setHeader("Location", TOOL_BASE); return res.end(); }
        if (!path.startsWith(TOOL_BASE)) return next();
        const rel = decodeURIComponent(path.slice(TOOL_BASE.length)) || "index.html";
        const file = join(TOOL_DIR, rel);
        if (!isToolFile(rel) || !existsSync(file)) return next();
        res.setHeader("Content-Type", TYPES[rel.slice(rel.lastIndexOf("."))]);
        res.setHeader("Cache-Control", "no-store");
        res.end(readFileSync(file));
      });
    },
    generateBundle() {
      const files = ["index.html", ...readdirSync(join(TOOL_DIR, "js")).map(f => "js/" + f)].filter(isToolFile);
      files.forEach(rel => this.emitFile({ type: "asset", fileName: "seo-audit-tool/" + rel, source: readFileSync(join(TOOL_DIR, rel)) }));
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
        if (req.method !== "GET" || /\.[a-z0-9]+$/i.test(path) || /^\/(@|src\/|node_modules\/|seo-audit-tool|api\/)/.test(path)) return next();
        try {
          const ssr = await server.ssrLoadModule("/src/entry-server.jsx");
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
  plugins: [react(), seoAuditTool(), seoFiles()],
});
