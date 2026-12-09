import test from "node:test";
import assert from "node:assert/strict";
import { sendContactMessage } from "../src/lib/contact.js";

const fields = { name: "Test", email: "test@example.com", message: "Test message" };
// All transport calls are mocked: these tests never send an email.
for (const success of [true, "true"]) {
  test(`accepts the service success value ${JSON.stringify(success)}`, async () => {
    await sendContactMessage(fields, async () => ({ ok: true, json: async () => ({ success }) }));
  });
}
for (const result of [{ success: false }, { success: "false" }, {}]) {
  test(`rejects an HTTP 200 without acceptance: ${JSON.stringify(result)}`, async () => {
    await assert.rejects(sendContactMessage(fields, async () => ({ ok: true, json: async () => result })));
  });
}
test("rejects an HTTP failure even with a success-shaped body", async () => {
  await assert.rejects(sendContactMessage(fields, async () => ({ ok: false, json: async () => ({ success: true }) })));
});
test("propagates network failure and malformed responses", async () => {
  await assert.rejects(sendContactMessage(fields, async () => { throw new Error("offline"); }));
  await assert.rejects(sendContactMessage(fields, async () => ({ ok: true, json: async () => { throw new SyntaxError("not JSON"); } })));
});
