/**
 * Proxy Gemini untuk Cloudflare Workers.
 * Tujuan: menyimpan API key di server (rahasia), bukan di GitHub.
 * Pengaturan di dashboard Cloudflare > Worker > Settings > Variables:
 *   GEMINI_KEY      (Secret)  : API key Gemini kamu
 *   ALLOWED_ORIGIN  (Text)    : contoh https://username.github.io
 */
const MODEL = "gemini-2.5-flash";

export default {
  async fetch(req, env) {
    const cors = {
      "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN || "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    if (req.method !== "POST") return new Response("Method not allowed", { status: 405, headers: cors });

    const body = await req.text();
    if (body.length > 4000) return new Response("Terlalu panjang", { status: 413, headers: cors });

    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${env.GEMINI_KEY}`,
      { method: "POST", headers: { "Content-Type": "application/json" }, body }
    );
    return new Response(await r.text(), {
      status: r.status,
      headers: { ...cors, "Content-Type": "application/json" },
    });
  },
};
