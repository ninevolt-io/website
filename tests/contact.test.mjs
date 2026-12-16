import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { sendInquiry } from "../src/lib/inquiry.ts";
import { contactEmail } from "../src/lib/contact.ts";

function inquiry(overrides = {}) {
  const form = new FormData();
  for (const [key, value] of Object.entries({
    name: "Taylor Example",
    email: "taylor+test@example.com",
    message: "Can you help with a migration?",
    ...overrides,
  }))
    form.set(key, value);
  return form;
}

const oldKey = process.env.RESEND_API_KEY;
beforeEach((t) => {
  process.env.RESEND_API_KEY = "mock-key";
  t.mock.method(globalThis, "fetch", async () => Response.json({ id: "mock-id" }));
});
afterEach(() => {
  if (oldKey === undefined) delete process.env.RESEND_API_KEY;
  else process.env.RESEND_API_KEY = oldKey;
});

test("uses the business inbox, visitor reply address and identical retry key", async () => {
  const data = inquiry({ company: "Example", to: "ignored@example.com" });
  for (let i = 0; i < 2; i++)
    assert.equal(await sendInquiry(data, "customer", contactEmail), "sent");
  const [first, retry] = fetch.mock.calls;
  const [url, options] = first.arguments;
  assert.equal(url, "https://api.resend.com/emails");
  assert.equal(options.headers.Authorization, "Bearer mock-key");
  assert.ok(options.headers["Idempotency-Key"]);
  assert.equal(options.headers["Idempotency-Key"], retry.arguments[1].headers["Idempotency-Key"]);
  const message = JSON.parse(options.body);
  assert.deepEqual(message.to, ["hello@ninevolt.io"]);
  assert.equal(message.reply_to, "taylor+test@example.com");
  assert.match(message.text, /Company: Example/);
  assert.ok(message.text.includes(data.get("message")));
});

test("rejects invalid fields and filled honeypots before contacting Resend", async () => {
  for (const fields of [
    { website: "spam" },
    { email: "bad" },
    { email: "a@b.org\nbcc: x@b.org" },
    { name: "  " },
    { name: "a".repeat(101) },
    { company: "a".repeat(121) },
    { message: " " },
    { message: "x".repeat(1201) },
  ]) {
    assert.equal(await sendInquiry(inquiry(fields), "invalid", contactEmail), "invalid");
  }
  assert.equal(fetch.mock.callCount(), 0);
});

test("does not send without configuration", async () => {
  delete process.env.RESEND_API_KEY;
  assert.equal(await sendInquiry(inquiry(), "unconfigured", contactEmail), "unavailable");
  assert.equal(fetch.mock.callCount(), 0);
});

test("does not report success for errors or missing confirmation", async (t) => {
  t.mock.method(console, "error", () => {});
  for (const result of [
    async () => new Response("", { status: 403 }),
    async () => Response.json({}),
    async () => {
      throw new Error("timeout");
    },
  ]) {
    fetch.mock.mockImplementation(result);
    assert.equal(await sendInquiry(inquiry(), "error", contactEmail), "unavailable");
  }
});

test("limits repeat submissions and permits other clients", async () => {
  for (let i = 0; i < 5; i++)
    assert.equal(await sendInquiry(inquiry(), "repeat", contactEmail), "sent");
  assert.equal(await sendInquiry(inquiry(), "repeat", contactEmail), "limited");
  assert.equal(await sendInquiry(inquiry(), "other", contactEmail), "sent");
  assert.equal(fetch.mock.callCount(), 6);
});
