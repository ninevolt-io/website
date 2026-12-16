import { createHash } from "node:crypto";

const windowMs = 10 * 60 * 1000;
const attempts = new Map<string, number>();
let resetAt = 0;
let total = 0;

// Per-instance guardrail. A cold start or another server has its own counters.
function limited(client: string) {
  const now = Date.now();
  if (now >= resetAt) {
    attempts.clear();
    resetAt = now + windowMs;
    total = 0;
  }
  const count = attempts.get(client) ?? 0;
  if (count >= 5 || total >= 30) return true;
  attempts.set(client, count + 1);
  total++;
  return false;
}

function field(data: FormData, key: string, limit: number) {
  const value = data.get(key);
  if (typeof value !== "string" || value.length > limit || data.getAll(key).length !== 1)
    return null;
  return value.trim();
}

const address = /^[a-z0-9_+.'%-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i;

export async function sendInquiry(data: FormData, client: string, inbox: string) {
  const name = field(data, "name", 100);
  const email = field(data, "email", 254);
  const company = data.has("company") ? field(data, "company", 120) : "";
  const message = field(data, "message", 1200);

  if (
    data.get("website") ||
    !name ||
    !email ||
    !address.test(email) ||
    company === null ||
    !message ||
    /[\r\n]/.test(name + company)
  )
    return "invalid";

  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) return "unavailable";
  if (limited(client)) return "limited";

  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    ...(company ? [`Company: ${company}`] : []),
    "",
    message,
  ].join("\n");

  const payload = JSON.stringify({
    from: "Nine Volt Website <website@notify.ninevolt.io>",
    to: [inbox],
    reply_to: email,
    subject: "New website inquiry",
    text,
  });

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        "Idempotency-Key": createHash("sha256").update(payload).digest("hex"),
      },
      body: payload,
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) {
      console.error("Resend rejected an inquiry", response.status);
      return "unavailable";
    }
    const result = await response.json();
    return typeof result?.id === "string" && result.id ? "sent" : "unavailable";
  } catch {
    console.error("Could not confirm inquiry submission");
    return "unavailable";
  }
}
