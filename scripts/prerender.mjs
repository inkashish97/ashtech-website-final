/* After `vite build`: render every route to static HTML with its own <head> (title, description,
   canonical, Open Graph, Twitter, JSON-LD), and generate sitemap.xml, robots.txt and llms.txt
   from the site's content. Run by `npm run build`. */
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const ssrDir = join(root, "dist-ssr");
const ssr = await import(pathToFileURL(join(ssrDir, "entry-server.js")).href);

await ssr.primeContent();

const template = readFileSync(join(dist, "index.html"), "utf8");
if (!template.includes("<!--seo-head-->") || !template.includes("<!--app-html-->")) throw new Error("index.html is missing the prerender markers");

// Preload the two Latin font files used above the fold (heading + body), so text renders in the brand fonts sooner.
const fontPreloads = readdirSync(join(dist, "assets"))
  .filter(f => /^(sora|instrument-sans)-latin-wght-normal-.*\.woff2$/.test(f))
  .map(f => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin>`).join("\n    ");
const page = (seo, html) => template.replace("<!--seo-head-->", ssr.headHtml(seo) + "\n    " + fontPreloads).replace("<!--app-html-->", html);
const write = (rel, content) => { const f = join(dist, rel); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, content); };

const routes = ssr.allRoutes();
for (const r of routes) {
  const route = { page: r.page, param: r.param };
  const path = ssr.pathFor(r.page, r.param);
  write(path === "/" ? "index.html" : join(path, "index.html"), page(ssr.getSeo(route), ssr.render(route)));
}
write("404.html", page(ssr.NOT_FOUND_SEO, ssr.render({ page: "404", param: null })));

const today = new Date().toISOString().slice(0, 10);
write("sitemap.xml", ssr.sitemapXml(today, [{ loc: "https://qulift.com/seo-audit-tool/", lastmod: today, changefreq: "monthly", priority: 0.8 }, { loc: "https://qulift.com/ai-visibility-checker/", lastmod: today, changefreq: "monthly", priority: 0.9 }]));
write("robots.txt", ssr.robotsTxt());
write("llms.txt", ssr.llmsTxt());

rmSync(ssrDir, { recursive: true, force: true });
console.log(`Prerendered ${routes.length} pages + 404, sitemap.xml, robots.txt, llms.txt`);
