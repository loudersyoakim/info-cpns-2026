const MODELS = ["gemini-3.5-flash"];
const MAX_TRIES = 10;
const COOLDOWN = 5 * 60 * 1000;
const dingin = new Map();
const CACHE_TTL = 60 * 60 * 24;

export default {
  async fetch(req, env, ctx) {
    const origin = env.ALLOWED_ORIGIN || "*";
    const cors = {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };
    const json = (obj, status = 200) =>
      new Response(JSON.stringify(obj), {
        status,
        headers: { "Content-Type": "application/json", ...cors },
      });

    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    if (req.method !== "POST")
      return json({ error: { message: "Gunakan POST" } }, 405);

    const body = await req.text();
    if (body.length > 12_000_000)
      return json({ error: { message: "Terlalu besar" } }, 413);

    const hash = [
      ...new Uint8Array(
        await crypto.subtle.digest("SHA-256", new TextEncoder().encode(body)),
      ),
    ]
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
    const canCache = !!env.CACHE && body.length < 50_000;
    if (canCache) {
      const hit = await env.CACHE.get(hash);
      if (hit) {
        return new Response(hit, {
          headers: {
            "Content-Type": "application/json",
            "X-Cache": "HIT",
            ...cors,
          },
        });
      }
    }

    const keys = (env.GEMINI_KEY || env.GEMINI_KEYS || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (!keys.length)
      return json({ error: { message: "GEMINI_KEY belum diset" } }, 500);
    const start = Math.floor(Math.random() * keys.length);

    let tries = 0;
    for (const model of MODELS) {
      for (let i = 0; i < keys.length; i++) {
        const key = keys[(start + i) % keys.length];
        if ((dingin.get(key) || 0) > Date.now()) continue; // lewati key yang lagi istirahat
        if (++tries > MAX_TRIES) break;
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`;
        let r;
        try {
          r = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body,
          });
        } catch (e) {
          continue;
        }
        if (r.ok) {
          const text = await r.text();
          if (canCache)
            ctx.waitUntil(
              env.CACHE.put(hash, text, { expirationTtl: CACHE_TTL }),
            );
          return new Response(text, {
            headers: {
              "Content-Type": "application/json",
              "X-Model": model,
              ...cors,
            },
          });
        }
        if (r.status === 429) dingin.set(key, Date.now() + COOLDOWN);
        if (r.status === 429 || r.status >= 500) continue;
        return new Response(await r.text(), {
          status: r.status,
          headers: { "Content-Type": "application/json", ...cors },
        });
      }
    }
    return json(
      { error: { message: "Kuota AI hari ini habis, coba lagi nanti." } },
      429,
    );
  },
};
