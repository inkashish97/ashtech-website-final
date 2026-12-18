/* Cloudflare Pages Function: GET /robots.txt, built per request.
   On qulift.com it allows crawling and points to the sitemap. On preview *.pages.dev URLs
   it blocks crawling. The main pages.dev address redirects every page to qulift.com (see index.html), so
   crawlers are let in there: they can only follow the redirect and canonical tags if they can read them. */
const SITE = "https://qulift.com";

export function onRequestGet({ request }) {
  const host = new URL(request.url).hostname;
  const duplicate = host.endsWith(".pages.dev") && host !== "ashtech-website-final.pages.dev";
  const body = duplicate
    ? `# ${host} is a preview of ${SITE}. Please index ${SITE} instead.\nUser-agent: *\nDisallow: /\n`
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
        `Sitemap: ${SITE}/sitemap.xml`,
        `Sitemap: ${SITE}/screen-recorder/sitemap.xml`, "",
      ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
