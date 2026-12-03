// Kadua Worker: two small endpoints for the static site, deployed on Cloudflare with the domain.
//   POST /api/subscribe  { email, consent, source }        -> stores the address for the weekly letter
//   POST /api/report     { category, details, email, page } -> stores a numbered report and emails the Kadua inbox
// Personal data kept: an email address (letter, optional reply) and the report text. Nothing else.
import { EmailMessage } from "cloudflare:email";

const CATS = ["wrong-number", "directory", "content", "privacy", "partner", "other"];
const json = (body, status = 200, origin = "*") => new Response(JSON.stringify(body), {
  status, headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": origin, "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Allow-Methods": "POST, OPTIONS" }
});
const emailOk = (e) => typeof e === "string" && e.length <= 200 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);

async function tooMany(env, ip, table) {
  const row = await env.DB.prepare(`SELECT COUNT(*) AS n FROM ${table} WHERE ip_hash = ? AND created_at > datetime('now', '-1 hour')`).bind(ip).first();
  return (row?.n || 0) >= 5;
}
async function hashIp(ip, salt) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(salt + ip));
  return [...new Uint8Array(d)].slice(0, 12).map((b) => b.toString(16).padStart(2, "0")).join("");
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const origin = env.ALLOWED_ORIGIN || "*";
    if (req.method === "OPTIONS") return json({}, 204, origin);
    if (req.method !== "POST") return json({ error: "Not found" }, 404, origin);
    let data;
    try { data = await req.json(); } catch { return json({ error: "Bad request" }, 400, origin); }
    if (data.website) return json({ ok: true }, 200, origin);            // honeypot: bots fill it, people never see it
    const ip = await hashIp(req.headers.get("CF-Connecting-IP") || "", env.IP_SALT || "kadua");

    if (url.pathname === "/api/subscribe") {
      if (!emailOk(data.email) || data.consent !== true) return json({ error: "Email and consent are required" }, 400, origin);
      if (await tooMany(env, ip, "subscribers")) return json({ error: "Too many requests" }, 429, origin);
      await env.DB.prepare("INSERT INTO subscribers (email, source, ip_hash) VALUES (?, ?, ?) ON CONFLICT(email) DO NOTHING")
        .bind(data.email.toLowerCase().trim(), String(data.source || "").slice(0, 200), ip).run();
      return json({ ok: true }, 200, origin);
    }

    if (url.pathname === "/api/report") {
      const details = String(data.details || "").trim().slice(0, 2000);
      const category = CATS.includes(data.category) ? data.category : "other";
      const email = data.email && emailOk(data.email) ? data.email.trim() : null;
      if (!details) return json({ error: "Details are required" }, 400, origin);
      if (await tooMany(env, ip, "reports")) return json({ error: "Too many requests" }, 429, origin);
      const r = await env.DB.prepare("INSERT INTO reports (category, details, email, page, ip_hash) VALUES (?, ?, ?, ?, ?) RETURNING id")
        .bind(category, details, email, String(data.page || "").slice(0, 200), ip).first();
      const ref = "KADUA-REPORT-" + String(r.id).padStart(4, "0");
      if (env.INBOX && env.MAIL_FROM && env.SEND) {
        const urgent = category === "wrong-number" ? "[CHECK TODAY] " : "";
        const raw = [
          `From: Kadua site <${env.MAIL_FROM}>`, `To: ${env.INBOX}`, `Subject: ${urgent}${ref}: ${category}`,
          `Message-ID: <${ref}.${Date.now()}@${env.MAIL_FROM.split("@")[1]}>`, `Date: ${new Date().toUTCString()}`,
          "MIME-Version: 1.0", "Content-Type: text/plain; charset=utf-8", "",
          `Reference: ${ref}`, `Category: ${category}`, `Page: ${data.page || "-"}`, `Reply to: ${email || "(no email given)"}`, "", details, "",
          "Reply within 3 days. Delete the reporter's email once the report is closed (privacy notice)."
        ].join("\r\n");
        try { await env.SEND.send(new EmailMessage(env.MAIL_FROM, env.INBOX, raw)); } catch (e) { /* stored in D1 either way */ }
      }
      return json({ ok: true, ref }, 200, origin);
    }
    return json({ error: "Not found" }, 404, origin);
  }
};
