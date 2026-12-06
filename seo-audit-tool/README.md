# ASHTECH All-in-One SEO Audit

A browser-based SEO audit tool: on-page, technical, content, keywords, links & backlinks,
AI visibility, social tags, accessibility and local SEO, with private AI recommendations
from a model running on your own computer.

## Start it

```bash
cd seo-audit-tool
python3 server.py
```

Then open <http://127.0.0.1:8090>. Press Ctrl+C in Terminal to stop.

`server.py` serves the tool and fetches audited pages **directly from your computer**
(fast and reliable, and it also measures status codes, redirects, response time and headers).
It needs only the Python 3 that comes with macOS: no installs.

| Option | What it does |
|---|---|
| `--port 9000` | Use another port. |
| `--allow-private` | Also audit sites on this computer or your network, e.g. `http://localhost:5173` (the ASHTECH site in dev mode). Off by default. |

Without `server.py` (for example if you open `index.html` directly), the tool still works:
pasted HTML is analysed fully, and URL audits fall back to public CORS proxies, which are
slower and sometimes down.

## On the ASHTECH website

The main site serves this tool at `/seo-audit-tool/` (see the `seoAuditTool` plugin in
`vite.config.js`): `npm run dev` serves it live from this folder, and `npm run build` copies
`index.html` and `js/` into `dist/seo-audit-tool/`. The home page links to it from the
"Website SEO Audit Tool" section under Trusted clients. On the live site (Cloudflare Pages),
the Pages Functions in `functions/api/` (`health.js`, `fetch.js`) do the page fetching
instead of `server.py`, with the same safety limits (same-origin only, public http/https
addresses, 5 redirects, 15 s, 5 MB). Public proxies remain the fallback.

## AI features (optional)

Without a connected model the AI Assistant runs in **instant mode**: every task button gives
built-in suggestions generated from the audit (titles, meta descriptions, FAQs and schema with
[placeholders], keyword ideas, a GEO plan). Free-form questions need a model.

AI recommendations use [Ollama](https://ollama.com), which runs models privately on this computer.

1. Install Ollama from ollama.com and keep it running.
2. Download a model once:

   ```bash
   ollama pull llama3.1:8b
   ```

3. Reload the tool. The header shows "AI: llama3.1:8b" when connected; pick another model in Settings.

## Optional services (Settings)

- **Google PageSpeed Insights**: speed, Core Web Vitals and Lighthouse scores on URL audits.
  On by default; Google limits keyless use, so add a free API key if you see "quota" errors.
- **DataForSEO**: real backlink numbers (referring domains, rank, top anchors). Enter your
  API login and press "Fetch backlink data" in Links & Backlinks. Each fetch costs DataForSEO credits.

Settings are stored only in this browser. DataForSEO credentials are kept only for the
session unless you tick "Remember".

## Privacy and safety of the helper

- Listens on 127.0.0.1 only and answers only requests addressed to `127.0.0.1` or `localhost`.
- Other websites cannot use it: no CORS headers, and API calls need a custom header.
- Fetches only `http://` and `https://` addresses; refuses private and local network
  addresses unless started with `--allow-private`; re-checks every redirect.
- Limits: 15 s timeout, 5 redirects, 10 MB per response.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page layout (Tailwind CSS via CDN) |
| `js/util.js` | Helpers, fetching (local helper first, proxies as fallback), safe Markdown |
| `js/parse.js` | Extracts everything from the page HTML once |
| `js/modules.js` | The nine scored audit areas, overall score and action plan |
| `js/external.js` | robots.txt, sitemap, llms.txt, PageSpeed, DataForSEO, Ollama client |
| `js/ai.js` | AI assistant prompts |
| `js/sample.js` | Sample page with deliberate SEO problems |
| `js/ui.js` | Interface, settings, AI assistant, export |
| `server.py` | Local server and page-fetch helper |
