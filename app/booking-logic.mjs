import { business, visitWindows } from "./facts.mjs";

export function indiaNow(now = new Date()) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", {
    timeZone: business.timezone, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(now).map(({ type, value }) => [type, value]));
  return { date: `${parts.year}-${parts.month}-${parts.day}`, minutes: Number(parts.hour) * 60 + Number(parts.minute) };
}

export function availableWindows(date, now = new Date()) {
  const today = indiaNow(now);
  if (!date || date < today.date) return [];
  return visitWindows.filter((window) => date > today.date || window.start * 60 > today.minutes);
}

export function nextIndiaDate(now = new Date()) {
  const [year, month, day] = indiaNow(now).date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day + 1)).toISOString().slice(0, 10);
}

export const symptoms = ["Not spinning", "Not draining", "Leaking", "Excessive noise or vibration", "Not filling", "Not powering on", "Error code", "Odour or cleaning", "Installation or shifting", "Other"];

export function validateRequest(input, now = new Date()) {
  const request = {
    Name: String(input.Name || "").trim(), Phone: String(input.Phone || "").trim(),
    Area: String(input.Area || "").trim(), Brand: String(input.Brand || "").trim(),
    Service: String(input.Service || "").trim(), Machine: String(input.Machine || "").trim(),
    Symptoms: (input.Symptoms || []).filter((s) => symptoms.includes(s)).join(", "),
    "Error code": (input.Symptoms || []).includes("Error code") ? String(input.ErrorCode || "").trim() : "",
    "Model number": String(input.Model || "").trim(),
    "Preferred date": String(input.Date || "").trim(),
    "Visit window preference": String(input.Window || "No preference").trim(),
    "Issue details": String(input.Issue || "").trim(),
  };
  if (!request.Name || !/^[6-9]\d{9}$/.test(request.Phone) || !request.Area || !request.Brand || !request.Service) return { error: "required" };
  if (request["Preferred date"]) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(request["Preferred date"]) || request["Preferred date"] < indiaNow(now).date) return { error: "date" };
    if (request["Visit window preference"] !== "No preference" && !availableWindows(request["Preferred date"], now).some((w) => w.value === request["Visit window preference"])) return { error: "window" };
  } else if (request["Visit window preference"] !== "No preference") return { error: "date" };
  return { request };
}

export function requestMessage(request) {
  return "Sri Vishnu service request\n" + Object.entries(request).map(([key, value]) => `${key}: ${value || "—"}`).join("\n");
}

export function whatsappUrl(request) { return `${business.whatsapp}?text=${encodeURIComponent(requestMessage(request))}`; }
export function emailUrl(request) { return `mailto:${business.email}?subject=${encodeURIComponent("Sri Vishnu service request")}&body=${encodeURIComponent(requestMessage(request))}`; }

export async function deliverRequest(request, fetcher = fetch, timeoutMs = 15000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetcher(`https://formsubmit.co/ajax/${business.email}`, {
      method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(request), signal: controller.signal,
    });
    if (!response.ok) return "rejected";
    let body;
    try { body = await response.json(); } catch { return "uncertain"; }
    if (body?.success === true || body?.success === "true") return "accepted";
    if (body?.success === false || body?.success === "false") return "rejected";
    return "uncertain";
  } catch { return "uncertain"; }
  finally { clearTimeout(timer); }
}
