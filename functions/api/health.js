/* Cloudflare Pages Function: GET /api/health — lets the SEO Audit Tool detect the hosted page-fetch service. */
export function onRequestGet({ request }) {
  const ok = request.headers.get("X-SEO-Tool") === "1";
  return new Response(JSON.stringify(ok
    ? { ok: true, tool: "ashtech-seo-helper", version: 1, mode: "hosted", allowPrivate: false }
    : { ok: false, error: "forbidden" }), {
    status: ok ? 200 : 403,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}
