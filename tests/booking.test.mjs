import test from "node:test";
import assert from "node:assert/strict";
import { availableWindows, deliverRequest, emailUrl, indiaNow, requestMessage, validateRequest, whatsappUrl } from "../app/booking-logic.mjs";

const now = new Date("2026-12-05T13:45:00Z"); // 7:15 PM in Chennai
const input = { Name: "Test Customer", Phone: "8123456789", Area: "Sembakkam", Brand: "LG", Service: "Inspection", Symptoms: ["Not draining", "Error code"], ErrorCode: "OE", Model: "Synthetic-1", Date: "2026-12-06", Window: "09:00-12:00", Issue: "Synthetic test only" };

test("India date and visit boundaries", () => {
  assert.equal(indiaNow(now).date, "2026-12-05");
  assert.equal(availableWindows("2026-12-05", now).length, 0);
  assert.equal(availableWindows("2026-12-06", now).length, 4);
  assert.equal(availableWindows("2026-12-04", now).length, 0);
  assert.deepEqual(availableWindows("2026-12-05", new Date("2026-12-05T06:30:00Z")).map((w) => w.value), ["15:00-17:00","17:00-19:00"]);
  assert.equal(validateRequest({...input, Date:"2026-12-05", Window:"09:00-12:00"}, now).error, "window");
  assert.equal(validateRequest({...input, Date:"2026-12-04", Window:"No preference"}, now).error, "date");
});

test("one request is used in WhatsApp and email", () => {
  const { request } = validateRequest(input, now);
  assert.ok(request);
  assert.equal(request.Symptoms, "Not draining, Error code");
  assert.equal(request["Error code"], "OE");
  assert.equal(request["Model number"], "Synthetic-1");
  assert.equal(new URL(whatsappUrl(request)).host, "wa.me");
  assert.equal(new URL(whatsappUrl(request)).pathname, "/918124302848");
  assert.equal(new URL(whatsappUrl(request)).searchParams.get("text"), requestMessage(request));
  assert.ok(decodeURIComponent(emailUrl(request)).includes(requestMessage(request)));
});

test("FormSubmit acceptance, rejection, malformed and timeout", async () => {
  const { request } = validateRequest(input, now);
  assert.equal(await deliverRequest(request, async (_url, options) => { assert.deepEqual(JSON.parse(options.body), request); return {ok:true,json:async()=>({success:"true"})}; }), "accepted");
  assert.equal(await deliverRequest(request, async () => ({ok:false})), "rejected");
  assert.equal(await deliverRequest(request, async () => ({ok:true,json:async()=>({unexpected:true})})), "uncertain");
  assert.equal(await deliverRequest(request, async () => ({ok:true,json:async()=>{throw Error("bad json")}})), "uncertain");
  assert.equal(await deliverRequest(request, (_url, options) => new Promise((_resolve,reject) => options.signal.addEventListener("abort", () => reject(Error("timeout")))), 5), "uncertain");
});

test("both booking channels use the published company destinations", async () => {
  const { request } = validateRequest(input, now);
  const email = "info@srivishnuwasherpro.in";
  assert.equal(new URL(emailUrl(request)).pathname, email);
  assert.equal(new URL(whatsappUrl(request)).pathname, "/918124302848");
  let target;
  const outcome = await deliverRequest(request, async (url) => {
    target = url;
    return { ok: true, json: async () => ({ success: true }) };
  });
  assert.equal(target, "https://formsubmit.co/ajax/" + email);
  assert.equal(outcome, "accepted");
});
