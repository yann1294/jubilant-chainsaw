"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { analyticsRuntime, trackEvent } from "./analytics.mjs";
import { gaMeasurementId } from "./google-config.mjs";

function placementOf(link) {
  const explicit = link.closest("[data-analytics-placement]")?.dataset.analyticsPlacement;
  if (explicit) return explicit;
  if (link.closest(".mobile")) return "mobile_bar";
  if (link.closest(".hero")) return "hero";
  if (link.closest(".booking-form")) return "booking_form";
  if (link.closest(".contact-page")) return "contact";
  if (link.closest(".review-slider, #reviews")) return "reviews";
  if (link.closest("footer")) return "footer";
  if (link.closest("header")) return "header";
  return "site";
}

export function AnalyticsConsent({ open, onClose, onOpen, t }) {
  const path = usePathname();
  const [ready, setReady] = useState(false);
  const [choice, setChoice] = useState(null);
  const [error, setError] = useState(false);
  const titleRef = useRef(null);
  const runtime = analyticsRuntime();
  const eligible = runtime?.eligible() || false;

  useEffect(() => { setChoice(runtime?.choice() || null); setReady(true); }, [runtime]);
  useEffect(() => { runtime?.pageView(path); }, [runtime, path]);
  useEffect(() => { if (open) titleRef.current?.focus(); }, [open]);
  useEffect(() => {
    function handleClick(event) {
      const link = event.target.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      const placement = placementOf(link);
      if (href.startsWith("tel:")) trackEvent("click_call", { placement });
      else if (href.startsWith("https://wa.me/")) trackEvent("click_whatsapp", { placement });
      else if (link.dataset.analyticsEvent === "click_google_reviews") trackEvent("click_google_reviews", { placement });
      else if (link.dataset.analyticsEvent === "click_google_business_profile") trackEvent("click_google_business_profile", { placement });
    }
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  function choose(value) {
    if (!runtime?.setChoice(value)) { setError(true); return; }
    setChoice(value); setError(false); onClose();
  }

  return <>
    {ready && eligible && choice === "yes" && <Script
      id="ga4-consented-tag"
      src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaMeasurementId)}`}
      strategy="afterInteractive"
      onReady={() => { runtime.initialize(path); window.dispatchEvent(new Event("sv-analytics-ready")); }}
    />}
    {ready && eligible && choice === null && !open && <div className="consent-panel consent-banner" role="region" aria-label={t("Analytics choice", "பகுப்பாய்வுத் தேர்வு")}>
      <p>{t("May we use Google Analytics to understand visits and improve this website? It stays off until you accept.", "இந்தத் தளத்தை மேம்படுத்த வருகைகளைப் புரிந்துகொள்ள Google Analytics பயன்படுத்தலாமா? நீங்கள் ஒப்புக்கொள்ளும் வரை அது இயங்காது.")}</p>
      <div className="consent-actions">
        <button type="button" className="btn red" onClick={() => choose("yes")}>{t("Accept analytics", "பகுப்பாய்வை ஏற்க")}</button>
        <button type="button" className="btn outline" onClick={() => choose("no")}>{t("Reject analytics", "பகுப்பாய்வை மறுக்க")}</button>
        <button type="button" className="btn outline" onClick={onOpen}>{t("Manage preferences", "விருப்பங்களை நிர்வகிக்க")}</button>
      </div>
    </div>}
    {open && <div className="consent-panel consent-preferences" role="dialog" aria-labelledby="analytics-preferences-title" onKeyDown={(event) => { if (event.key === "Escape") onClose(); }}>
      <button type="button" className="consent-close" onClick={onClose} aria-label={t("Close preferences", "விருப்பங்களை மூடுக")}>×</button>
      <h2 id="analytics-preferences-title" tabIndex={-1} ref={titleRef}>{t("Analytics preferences", "பகுப்பாய்வு விருப்பங்கள்")}</h2>
      <p>{t("Google Analytics is optional. We only load it on the production website after you accept. You can change your choice here at any time.", "Google Analytics விருப்பமானது. நீங்கள் ஏற்ற பிறகே உற்பத்தித் தளத்தில் அதை ஏற்றுவோம். இங்கே எப்போது வேண்டுமானாலும் உங்கள் தேர்வை மாற்றலாம்.")}</p>
      {!eligible && <p>{t("Analytics is not active on this version of the site.", "இந்தத் தளப் பதிப்பில் பகுப்பாய்வு செயல்படவில்லை.")}</p>}
      <p>{t("Current choice:", "தற்போதைய தேர்வு:")} {choice === "yes" ? t("Accepted", "ஏற்றது") : choice === "no" ? t("Rejected", "மறுத்தது") : t("No choice yet", "இன்னும் தேர்வு இல்லை")}</p>
      {error && <p role="alert">{t("The preference could not be saved. Analytics remains off.", "விருப்பத்தைச் சேமிக்க முடியவில்லை. பகுப்பாய்வு இயங்காது.")}</p>}
      <div className="consent-actions">
        <button type="button" className="btn red" onClick={() => choose("yes")}>{t("Accept analytics", "பகுப்பாய்வை ஏற்க")}</button>
        <button type="button" className="btn outline" onClick={() => choose("no")}>{t("Reject analytics", "பகுப்பாய்வை மறுக்க")}</button>
      </div>
    </div>}
  </>;
}
