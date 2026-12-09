/* Cloudflare Pages Function: GET /robots.txt, built per request.
   On qulift.com it allows crawling and points to the sitemap. On *.pages.dev (preview and
   project URLs, which duplicate the real site) it blocks crawling so only qulift.com is indexed. */
const SITE = "https://qulift.com";

export function onRequestGet({ request }) {
  const host = new URL(request.url).hostname;
  const duplicate = host.endsWith(".pages.dev");
  const body = duplicate
    ? `# ${host} mirrors ${SITE} — please index ${SITE} instead.\nUser-agent: *\nDisallow: /\n`
    : [
        "# robots.txt for Qulift Technologies",
        "User-agent: *",
        "Allow: /",
        "Disallow: /api/",
        "",
        "# AI search and answer engines are welcome (see /llms.txt)",
        "User-agent: GPTBot", "Allow: /", "",
        "User-agent: OAI-SearchBot", "Allow: /", "",
        "User-agent: ChatGPT-User", "Allow: /", "",
        "User-agent: PerplexityBot", "Allow: /", "",
        "User-agent: ClaudeBot", "Allow: /", "",
        "User-agent: Google-Extended", "Allow: /", "",
        `Sitemap: ${SITE}/sitemap.xml`, "",
      ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
