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

export default defineConfig({
  plugins: [react(), seoAuditTool()],
});
