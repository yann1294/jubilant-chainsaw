"use client";
import Link from "next/link";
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
  const [analyticsDraft, setAnalyticsDraft] = useState(false);
  const [error, setError] = useState(false);
  const titleRef = useRef(null);
  const panelRef = useRef(null);
  const runtime = analyticsRuntime();
  const eligible = runtime?.eligible() || false;

  useEffect(() => { setChoice(runtime?.choice() || null); setReady(true); }, [runtime]);
  useEffect(() => { runtime?.pageView(path); }, [runtime, path]);
  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement;
    setAnalyticsDraft(runtime?.choice() === "yes");
    setError(false);
    titleRef.current?.focus();
    return () => {
      if (previousFocus?.isConnected) previousFocus.focus();
      else document.querySelector("[data-consent-footer]")?.focus();
    };
  }, [open, runtime]);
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

  function handlePreferencesKey(event) {
    if (event.key === "Escape") { onClose(); return; }
    if (event.key !== "Tab") return;
    const controls = [...panelRef.current.querySelectorAll('a[href], button:not([disabled]), input:not([disabled])')];
    const first = controls[0], last = controls.at(-1);
    if (event.shiftKey && (document.activeElement === first || document.activeElement === titleRef.current)) {
      event.preventDefault(); last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault(); first?.focus();
    }
  }

  return <>
    {ready && eligible && choice === "yes" && <Script
      id="ga4-consented-tag"
      src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaMeasurementId)}`}
      strategy="afterInteractive"
      onReady={() => { runtime.initialize(path); window.dispatchEvent(new Event("sv-analytics-ready")); }}
    />}
    {ready && eligible && choice === null && !open && <div className="consent-panel consent-banner" role="region" aria-label={t("Analytics choice", "பகுப்பாய்வுத் தேர்வு")}>
      <p>{t("We use optional analytics to understand how visitors use our website. You can change your choice anytime.", "பார்வையாளர்கள் எங்கள் இணையதளத்தை எப்படிப் பயன்படுத்துகிறார்கள் என்பதை அறிய விருப்பமான பகுப்பாய்வைப் பயன்படுத்துகிறோம். உங்கள் தேர்வை எப்போது வேண்டுமானாலும் மாற்றலாம்.")} <Link href="/privacy/">{t("Privacy Policy", "தனியுரிமைக் கொள்கை")}</Link></p>
      <div className="consent-actions">
        <button type="button" className="btn red" onClick={() => choose("yes")} aria-label={t("Accept analytics", "பகுப்பாய்வை ஏற்க")}>{t("Accept", "ஏற்க")}</button>
        <button type="button" className="btn outline" onClick={() => choose("no")} aria-label={t("Reject analytics", "பகுப்பாய்வை மறுக்க")}>{t("Reject", "மறுக்க")}</button>
      </div>
      <button type="button" className="consent-manage" onClick={onOpen}>{t("Manage preferences", "விருப்பங்களை நிர்வகிக்க")}</button>
    </div>}
    {open && <div className="consent-panel consent-preferences" ref={panelRef} role="dialog" aria-modal="true" aria-labelledby="analytics-preferences-title" onKeyDown={handlePreferencesKey}>
      <button type="button" className="consent-close" onClick={onClose} aria-label={t("Close preferences", "விருப்பங்களை மூடுக")}>×</button>
      <h2 id="analytics-preferences-title" tabIndex={-1} ref={titleRef}>{t("Analytics preferences", "பகுப்பாய்வு விருப்பங்கள்")}</h2>
      <p>{t("Choose whether to allow optional analytics. You can change this anytime.", "விருப்பமான பகுப்பாய்வை அனுமதிப்பதா என்பதைத் தேர்ந்தெடுக்கவும். இதை எப்போது வேண்டுமானாலும் மாற்றலாம்.")}</p>
      {!eligible && <p>{t("Analytics is not active on this version of the site.", "இந்தத் தளப் பதிப்பில் பகுப்பாய்வு செயல்படவில்லை.")}</p>}
      <div className="consent-option"><div><strong>{t("Essential website functionality", "அத்தியாவசிய இணையதளச் செயல்பாடுகள்")}</strong><small>{t("Language and booking features", "மொழி மற்றும் முன்பதிவு வசதிகள்")}</small></div><span>{t("Always enabled", "எப்போதும் இயங்கும்")}</span></div>
      <label className="consent-option consent-toggle"><span><strong>{t("Google Analytics", "Google Analytics")}</strong><small>{t("Optional usage statistics", "விருப்பமான பயன்பாட்டுப் புள்ளிவிவரங்கள்")}</small></span><input type="checkbox" checked={analyticsDraft} onChange={(event) => setAnalyticsDraft(event.target.checked)} aria-label={t("Allow optional Google Analytics", "விருப்பமான Google Analytics-ஐ அனுமதிக்கவும்")} /></label>
      {error && <p role="alert">{t("The preference could not be saved. Analytics remains off.", "விருப்பத்தைச் சேமிக்க முடியவில்லை. பகுப்பாய்வு இயங்காது.")}</p>}
      <div className="consent-actions">
        <button type="button" className="btn red" onClick={() => choose(analyticsDraft ? "yes" : "no")}>{t("Save preferences", "விருப்பங்களைச் சேமிக்கவும்")}</button>
        <button type="button" className="btn outline" onClick={onClose}>{t("Cancel", "ரத்துசெய்")}</button>
      </div>
      <Link className="consent-privacy" href="/privacy/">{t("Privacy Policy", "தனியுரிமைக் கொள்கை")}</Link>
    </div>}
  </>;
}
