// Cloudflare Worker: بيصحي أجهزة المشتركين لما الأدمن يبعت إشعار.
// المتغيرات: VAPID_PUBLIC (نص) و VAPID_PRIVATE (سري - JSON)
const PROJECT = "jesus-love-d2b86";
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Authorization,Content-Type", "Access-Control-Allow-Methods": "POST,OPTIONS" };
const b64 = data => btoa(String.fromCharCode(...new Uint8Array(data))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const text = s => b64(new TextEncoder().encode(s));
const reply = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

// لو Firestore رجّع مستند admins بنفس التوكن يبقى اللي باعت أدمن فعلًا
async function isAdmin(token) {
  try {
    const part = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const uid = JSON.parse(atob(part)).user_id;
    const url = `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents/admins/${encodeURIComponent(uid)}`;
    return (await fetch(url, { headers: { Authorization: "Bearer " + token } })).ok;
  } catch { return false; }
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method !== "POST") return reply({ ok: true });
    const token = (request.headers.get("Authorization") || "").replace("Bearer ", "");
    if (!token || !(await isAdmin(token))) return reply({ error: "not admin" }, 403);
    const { endpoints = [] } = await request.json();
    const key = await crypto.subtle.importKey("jwk", JSON.parse(env.VAPID_PRIVATE), { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
    const gone = [];
    let sent = 0;
    await Promise.all(endpoints.slice(0, 40).map(async endpoint => {
      try {
        const url = new URL(endpoint);
        if (url.protocol !== "https:") return;
        const data = text(JSON.stringify({ typ: "JWT", alg: "ES256" })) + "." +
          text(JSON.stringify({ aud: url.origin, exp: Math.floor(Date.now() / 1000) + 43200, sub: "https://jvarymina.github.io" }));
        const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, new TextEncoder().encode(data));
        const res = await fetch(endpoint, { method: "POST", headers: {
          Authorization: `vapid t=${data}.${b64(sig)}, k=${env.VAPID_PUBLIC.trim()}`, TTL: "86400", Urgency: "high" } });
        if (res.status === 404 || res.status === 410) gone.push(endpoint);
        else if (res.ok) sent++;
      } catch {}
    }));
    return reply({ sent, gone });
  }
};
