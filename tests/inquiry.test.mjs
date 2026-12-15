import { test } from "node:test";
import assert from "node:assert/strict";
import process from "node:process";
import handler from "../api/inquiry.js";

const valid = {
  name: "Test Person",
  email: "test@example.com",
  message: "A new brand and website for an upcoming product launch.",
  services: ["Branding", "Web & Landing Page Design with SEO"],
};
function response() {
  return {
    headers: {},
    setHeader(k, v) {
      this.headers[k] = v;
    },
    status(code) {
      this.code = code;
      return this;
    },
    json(data) {
      this.data = data;
      return this;
    },
  };
}
const request = (body) => ({
  method: "POST",
  headers: { "content-type": "application/json" },
  body,
});
test("rejects invalid contact data and unrecognised services", async () => {
  for (const body of [
    null,
    [],
    { ...valid, email: "bad" },
    { ...valid, name: " " },
    { ...valid, services: [] },
    { ...valid, services: ["Unknown"] },
    { ...valid, message: "short" },
    { ...valid, website: "spam" },
  ]) {
    const res = response();
    await handler(request(body), res);
    assert.equal(res.code, 400);
  }
});
test("only accepts same-site JSON POST requests", async () => {
  const res = response();
  await handler({ method: "GET", headers: {} }, res);
  assert.equal(res.code, 405);
  const crossSite = response();
  await handler(
    {
      ...request(valid),
      headers: {
        "content-type": "application/json",
        "sec-fetch-site": "cross-site",
      },
    },
    crossSite,
  );
  assert.equal(crossSite.code, 403);
});
test("missing delivery configuration returns honest unavailability", async () => {
  const original = process.env.RESEND_API_KEY;
  delete process.env.RESEND_API_KEY;
  try {
    const res = response();
    await handler(request(valid), res);
    assert.equal(res.code, 503);
  } finally {
    if (original !== undefined) process.env.RESEND_API_KEY = original;
  }
});
test("sends validated text and distinguishes provider failure", async () => {
  const env = { ...process.env };
  const originalFetch = globalThis.fetch;
  process.env.RESEND_API_KEY = "test";
  process.env.CRESGROW_FROM_EMAIL = "test@example.com";
  process.env.CRESGROW_TO_EMAIL = "agency@example.com";
  try {
    globalThis.fetch = async (url, options) => {
      const body = JSON.parse(options.body);
      assert.equal(url, "https://api.resend.com/emails");
      assert.equal(body.reply_to, valid.email);
      assert.match(body.text, /Branding/);
      return { ok: true };
    };
    const res = response();
    await handler(request(valid), res);
    assert.equal(res.code, 200);
    assert.equal(res.data.ok, true);
    globalThis.fetch = async () => ({ ok: false });
    const failure = response();
    await handler(request(valid), failure);
    assert.equal(failure.code, 502);
  } finally {
    globalThis.fetch = originalFetch;
    for (const key of [
      "RESEND_API_KEY",
      "CRESGROW_FROM_EMAIL",
      "CRESGROW_TO_EMAIL",
    ]) {
      if (env[key] === undefined) delete process.env[key];
      else process.env[key] = env[key];
    }
  }
});
