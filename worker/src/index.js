const corsHeaders = (origin) => ({
  "Access-Control-Allow-Origin": origin,
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Vary": "Origin",
});

function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...corsHeaders(origin) },
  });
}

function validEmail(value) {
  return typeof value === "string" && value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = (env.ALLOWED_ORIGINS || "").split(",").map(x => x.trim()).filter(Boolean);
    if (!allowed.includes(origin)) return new Response("Origin not allowed", { status: 403 });
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders(origin) });
    if (request.method !== "POST") return json({ error: "Method not allowed" }, 405, origin);

    const url = new URL(request.url);
    if (url.pathname !== "/contact" && url.pathname !== "/newsletter") return json({ error: "Not found" }, 404, origin);
    const contentType = request.headers.get("Content-Type") || "";
    if (!contentType.includes("application/json")) return json({ error: "Expected JSON" }, 415, origin);

    let body;
    try { body = await request.json(); } catch { return json({ error: "Invalid request" }, 400, origin); }
    if (body && typeof body.website === "string" && body.website.trim()) return json({ ok: true }, 200, origin);

    if (!env.RESEND_API_KEY) return json({ error: "The message service is not configured." }, 503, origin);

    if (url.pathname === "/contact") {
      if (!env.CONTACT_FROM || !env.CONTACT_TO) return json({ error: "The contact service is not configured." }, 503, origin);
      const { name, email, topic, message } = body || {};
      if (typeof name !== "string" || name.trim().length < 2 || name.length > 100 ||
          !validEmail(email) || typeof message !== "string" || message.trim().length < 10 || message.length > 4000) {
        return json({ error: "Please check the submitted fields." }, 400, origin);
      }
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { "Authorization": `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: env.CONTACT_FROM,
          to: [env.CONTACT_TO],
          reply_to: email,
          subject: `SUNTRAYA website enquiry: ${String(topic || "General enquiry").slice(0, 80)}`,
          text: `Name: ${name}
Email: ${email}
Topic: ${String(topic || "General enquiry")}

${message}`,
        }),
      });
      if (!response.ok) return json({ error: "Message delivery is temporarily unavailable." }, 502, origin);
      return json({ ok: true }, 200, origin);
    }

    if (!validEmail(body?.email) || !env.NEWSLETTER_AUDIENCE_ID) return json({ error: "Please provide a valid email address." }, 400, origin);
    const response = await fetch("https://api.resend.com/audiences/" + encodeURIComponent(env.NEWSLETTER_AUDIENCE_ID) + "/contacts", {
      method: "POST",
      headers: { "Authorization": `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ email: body.email, unsubscribed: false }),
    });
    if (!response.ok) return json({ error: "Subscription is temporarily unavailable." }, 502, origin);
    return json({ ok: true }, 200, origin);
  },
};
