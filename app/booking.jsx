"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { business, serviceAreas } from "./facts.mjs";
import { availableWindows, deliverRequest, emailUrl, indiaNow, nextIndiaDate, symptoms, validateRequest, whatsappUrl } from "./booking-logic.mjs";
import { useSite } from "./views";
import { createBookingAttemptTracker, trackBookingOutcome, trackEvent } from "./analytics.mjs";
import { bookingPreselection, machineTypes } from "./landing-booking.mjs";

const areas = serviceAreas;
const brands = "LG Samsung IFB Bosch Siemens Whirlpool Haier".split(" ");
const initial = { Name: "", Phone: "", Area: "", Brand: "", Service: "", Machine: "", Symptoms: [], ErrorCode: "", Model: "", Date: "", Window: "No preference", Issue: "" };

export function Book({ embedded = false }) {
  const { ta, t, name, place, k } = useSite();
  const [values, setValues] = useState(initial);
  const [status, setStatus] = useState("");
  const [combined, setCombined] = useState(false);
  const [busy, setBusy] = useState(false);
  const [clock, setClock] = useState(() => new Date());
  const busyRef = useRef(false);
  const attemptRef = useRef(null);
  attemptRef.current ||= createBookingAttemptTracker();
  const errorRef = useRef(null);
  useEffect(() => {
    const selected = bookingPreselection(new URLSearchParams(window.location.search));
    setValues((old) => ({ ...old,
      Area: selected.Area || old.Area,
      Brand: selected.Brand || old.Brand,
      Service: selected.Service || old.Service,
      Machine: selected.Machine || old.Machine,
    }));
    const interval = setInterval(() => setClock(new Date()), 30000);
    return () => clearInterval(interval);
  }, []);
  const placement = "booking_form";
  const startAttempt = () => attemptRef.current.start(placement);
  const update = (key, value) => {
    setValues((old) => ({ ...old, [key]: value })); setStatus("");
    if (key === "Service" && /^[0-5]$/.test(value)) trackEvent("select_service", { service_index: Number(value), placement });
    if (key === "Area" && areas.includes(value)) trackEvent("select_area", { area: value, placement });
    if (key === "Brand" && [...brands, "Other"].includes(value)) trackEvent("select_brand", { brand: value, placement });
  };
  const windows = availableWindows(values.Date, clock);
  const requestInput = () => ({ ...values, Service: values.Service === "" ? "" : [0,1,2,3,4,5].map(name)[Number(values.Service)] });
  const check = () => {
    const result = validateRequest(requestInput());
    if (result.error) { setStatus(result.error); trackEvent("booking_error", { error_type: result.error, placement }); errorRef.current?.focus(); return null; }
    return result.request;
  };
  const submit = async (event) => {
    event.preventDefault();
    if (busyRef.current) return;
    startAttempt();
    const request = check(); if (!request) return;
    const both = event.nativeEvent.submitter?.value === "both";
    busyRef.current = true; setBusy(true); setStatus(""); setCombined(both);
    // Keep the form open while the customer switches to WhatsApp.
    const delivery = deliverRequest(request);
    if (both) {
      trackEvent("click_whatsapp", { placement });
      window.open(whatsappUrl(request), "_blank", "noopener,noreferrer");
    }
    const outcome = await delivery;
    setStatus(outcome); setBusy(false); busyRef.current = false;
    trackBookingOutcome(outcome, placement);
    attemptRef.current.finish();
    if (outcome !== "accepted") errorRef.current?.focus();
  };
  const handoff = (kind) => {
    if (busyRef.current) return;
    startAttempt();
    const request = check(); if (!request) return;
    if (kind === "whatsapp") {
      const ok = window.confirm(t("The prepared booking details will be shared with WhatsApp. Open WhatsApp?", "தயாரித்த முன்பதிவு விவரங்கள் WhatsApp உடன் பகிரப்படும். WhatsApp திறக்கவா?"));
      if (!ok) return;
      trackEvent("click_whatsapp", { placement });
    }
    window.location.href = kind === "whatsapp" ? whatsappUrl(request) : emailUrl(request);
    if (status !== "accepted") setStatus(kind);
  };
  const field = (key, label, options) => <div key={key}><label htmlFor={key}>{label}</label>{options ? <select id={key} value={values[key]} onChange={(e) => update(key, e.target.value)} required><option value="">{t("Select", "தேர்வு செய்க")}</option>{options.map(([value, text]) => <option value={value} key={value}>{text}</option>)}</select> : <input id={key} value={values[key]} onChange={(e) => update(key, e.target.value)} required={key === "Name" || key === "Phone"} type={key === "Phone" ? "tel" : "text"} inputMode={key === "Phone" ? "numeric" : undefined} pattern={key === "Phone" ? "[6-9][0-9]{9}" : undefined} autoComplete={key === "Name" ? "name" : key === "Phone" ? "tel" : "off"} />}</div>;
  return <div className={embedded ? "booking-home" : "band"}><section className="wrap split" id="book"><div>{!embedded && <p className="section-eyebrow">{place}</p>}{embedded ? <h2>{k("book_title")}</h2> : <h1>{k("book_title")}</h1>}<p>{t("Request a visit. We will contact you to confirm the time.", "வருகையைக் கோருங்கள். நேரத்தை உறுதிசெய்யத் தொடர்புகொள்வோம்.")}</p><p className="mt-5 font-semibold">₹{business.inspectionFee} {t("doorstep inspection, fully waived if you proceed with repair.", "வீட்டு ஆய்வு; பழுதுபார்க்க ஒப்புக்கொண்டால் முழுவதும் தள்ளுபடி.")}</p><Link className="policy-link" href="/service-terms/">{t("Service and pricing terms", "சேவை மற்றும் விலை விதிமுறைகள்")}</Link></div>
    <form onSubmit={submit} onChangeCapture={startAttempt} className="booking-form grid sm:grid-cols-2 gap-4">
      <fieldset disabled={busy} className="grid sm:grid-cols-2 sm:col-span-2 gap-4 min-w-0">
      {field("Name", t("Your name *", "உங்கள் பெயர் *"))}
      {field("Phone", t("Mobile number *", "மொபைல் எண் *"))}
      {field("Area", t("Neighbourhood *", "பகுதி *"), areas.map((a) => [a,a]))}
      {field("Brand", t("Brand *", "பிராண்ட் *"), [...brands,"Other"].map((b) => [b,b]))}
      {field("Service", t("Service *", "சேவை *"), [0,1,2,3,4,5].map((i) => [String(i),name(i)]))}
      <div><label htmlFor="Machine">{t("Machine type", "மெஷின் வகை")}</label><select id="Machine" value={values.Machine} onChange={(e) => update("Machine",e.target.value)}><option value="">—</option>{machineTypes.map((v) => <option key={v}>{v}</option>)}</select></div>
      <fieldset className="sm:col-span-2"><legend>{t("Symptoms (select any that apply)", "அறிகுறிகள் (பொருந்துவதைத் தேர்ந்தெடுக்கவும்)")}</legend><p className="text-sm">{t("Optional for cleaning and installation.", "சுத்தம் மற்றும் நிறுவலுக்கு விருப்பமானது.")}</p><div className="symptom-grid">{symptoms.map((s,i) => <label key={s} className="symptom"><input type="checkbox" checked={values.Symptoms.includes(s)} onChange={(e) => update("Symptoms",e.target.checked ? [...values.Symptoms,s] : values.Symptoms.filter((v) => v !== s))} />{t(s,["சுழலவில்லை","நீர் வெளியேறவில்லை","நீர் கசிவு","அதிக சத்தம் அல்லது அதிர்வு","நீர் நிரம்பவில்லை","இயங்கவில்லை","பிழைக் குறியீடு","துர்நாற்றம் அல்லது சுத்தம்","நிறுவல் அல்லது இடமாற்றம்","மற்றவை"][i])}</label>)}</div></fieldset>
      {values.Symptoms.includes("Error code") && <div><label htmlFor="ErrorCode">{t("Error code (optional)", "பிழைக் குறியீடு (விருப்பம்)")}</label><input id="ErrorCode" value={values.ErrorCode} onChange={(e) => update("ErrorCode",e.target.value)} /></div>}
      <div><label htmlFor="Model">{t("Model number (optional)", "மாடல் எண் (விருப்பம்)")}</label><input id="Model" value={values.Model} onChange={(e) => update("Model",e.target.value)} aria-describedby="model-hint" /><small id="model-hint">{t("Usually on a sticker near the door, lid or back panel.", "பொதுவாக கதவு, மூடி அல்லது பின்புற ஸ்டிக்கரில் இருக்கும்.")}</small></div>
      <div><label htmlFor="Date">{t("Preferred date (optional)", "விரும்பும் தேதி (விருப்பம்)")}</label><input id="Date" type="date" min={indiaNow(clock).date} value={values.Date} onChange={(e) => { update("Date",e.target.value); setValues((old) => ({...old,Date:e.target.value,Window:"No preference"})); }} /></div>
      <div><label htmlFor="Window">{t("Visit window preference", "விரும்பும் வருகை நேரம்")}</label><select id="Window" value={values.Window} onChange={(e) => update("Window",e.target.value)}>{values.Window !== "No preference" && !windows.some((w) => w.value === values.Window) && <option value={values.Window} disabled>{t("Window no longer available — choose again", "இந்த நேரம் இனி கிடைக்காது — மீண்டும் தேர்ந்தெடுக்கவும்")}</option>}<option value="No preference">{t("No preference", "குறிப்பிட்ட நேரம் இல்லை")}</option>{windows.map((w) => <option value={w.value} key={w.value}>{ta ? w.ta : w.en}</option>)}</select><small>{t("Times are preferences and need confirmation.", "நேரங்கள் விருப்பம் மட்டுமே; உறுதிப்படுத்தல் தேவை.")}</small>{(!values.Date || values.Date === indiaNow(clock).date) && windows.length === 0 && <button type="button" className="policy-link" onClick={() => { setValues((old) => ({...old, Date:nextIndiaDate(), Window:"No preference"})); setStatus(""); }}>{t("Choose tomorrow", "நாளைய தேதியைத் தேர்ந்தெடுக்கவும்")}</button>}</div>
      <div className="sm:col-span-2"><label htmlFor="Issue">{t("More about the issue (optional)", "பிரச்சினை விவரம் (விருப்பம்)")}</label><textarea id="Issue" value={values.Issue} onChange={(e) => update("Issue",e.target.value)} /><small>{t("Please do not enter an exact address or sensitive information. We will ask for the address when we follow up.", "முழு முகவரியையோ முக்கிய தனிப்பட்ட தகவல்களையோ இங்கு இட வேண்டாம். பின்னர் முகவரியைக் கேட்போம்.")}</small></div>
      </fieldset>
      <div className="sm:col-span-2"><p className="text-sm">{t("Send by email & WhatsApp submits your request through FormSubmit and opens a WhatsApp draft. Press Send in WhatsApp to finish.", "மின்னஞ்சல் மற்றும் WhatsApp பொத்தான் FormSubmit மூலம் கோரிக்கையை அனுப்பி WhatsApp வரைவைத் திறக்கும். WhatsApp-இல் அனுப்பு என்பதை அழுத்தவும்.")}</p><p className="text-sm mt-2">{t("Your details are used to respond to this service request.", "உங்கள் விவரங்கள் இந்த சேவை கோரிக்கைக்குப் பதிலளிக்கப் பயன்படுத்தப்படும்.")} <Link href="/privacy/">{t("Privacy", "தனியுரிமை")}</Link> · <Link href="/service-terms/">{t("Service terms", "சேவை விதிமுறைகள்")}</Link> · <Link href="/warranty/">{t("Warranty", "உத்தரவாதம்")}</Link></p>
        <div className="grid gap-3 my-4">
          <button type="submit" value="both" disabled={busy || status === "accepted"} className="btn red">
            {busy ? t("Sending…", "அனுப்புகிறது…") : t("Send by email & WhatsApp", "மின்னஞ்சல் மற்றும் WhatsApp மூலம் அனுப்பு")}
          </button>
          <div className="flex flex-wrap gap-3">
            <button type="submit" value="email" disabled={busy || status === "accepted"} className="btn outline">{t("Email only", "மின்னஞ்சல் மட்டும்")}</button>
            <button type="button" disabled={busy} className="btn outline" onClick={() => handoff("whatsapp")}>{t("WhatsApp only", "WhatsApp மட்டும்")}</button>
          </div>
          {["rejected","uncertain"].includes(status) && <button type="button" className="policy-link" onClick={() => handoff("email")}>{t("Open my email app", "மின்னஞ்சல் செயலியைத் திறக்கவும்")}</button>}
        </div>
        {combined && (busy || ["accepted","rejected","uncertain"].includes(status)) && <p className="mb-3">{t("If WhatsApp didn't open, choose WhatsApp only. Press Send there to share the request.", "WhatsApp திறக்கவில்லை என்றால் WhatsApp மட்டும் என்பதைத் தேர்ந்தெடுத்து அங்கே அனுப்பு என்பதை அழுத்தவும்.")}</p>}
        <div ref={errorRef} tabIndex={-1} role={status === "required" || status === "date" || status === "window" || status === "rejected" || status === "uncertain" ? "alert" : "status"} className="status-message">{({required:t("Please complete the required fields with a valid 10-digit mobile number.","தேவையான விவரங்களையும் சரியான 10 இலக்க மொபைல் எண்ணையும் உள்ளிடவும்."),date:t("Choose today or a future date.","இன்றைய அல்லது வருங்காலத் தேதியைத் தேர்ந்தெடுக்கவும்."),window:t("That window has started or passed. Choose another window, tomorrow, or no preference.","அந்த நேரம் தொடங்கிவிட்டது அல்லது முடிந்துவிட்டது. வேறு நேரம், நாளை அல்லது குறிப்பிட்ட நேரமில்லை என்பதைத் தேர்ந்தெடுக்கவும்."),accepted:t("FormSubmit accepted your request. We still need to confirm your visit.","FormSubmit உங்கள் கோரிக்கையை ஏற்றது. வருகை நேரத்தை இன்னும் உறுதிசெய்ய வேண்டும்."),rejected:t("FormSubmit rejected the request. Your details are still here; call or use WhatsApp.","FormSubmit கோரிக்கையை நிராகரித்தது. விவரங்கள் இங்கே உள்ளன; அழைக்கவும் அல்லது WhatsApp பயன்படுத்தவும்."),uncertain:t("Delivery timed out or could not be verified. We will not retry automatically. Please call or use WhatsApp; check before sending again.","அனுப்புதல் தாமதமானது அல்லது உறுதிசெய்ய முடியவில்லை. தானாக மீண்டும் அனுப்பமாட்டோம். அழைக்கவும் அல்லது WhatsApp பயன்படுத்தவும்; மீண்டும் அனுப்பும் முன் சரிபார்க்கவும்."),whatsapp:t("WhatsApp opened with prepared details. Press Send there; your visit still needs confirmation.","தயாரான விவரங்களுடன் WhatsApp திறக்கப்பட்டது. அங்கு அனுப்பு என்பதை அழுத்தவும்; வருகை உறுதி செய்யப்பட வேண்டும்."),email:t("Your email app opened with prepared details. Press Send there; your visit still needs confirmation.","தயாரான விவரங்களுடன் மின்னஞ்சல் செயலி திறக்கப்பட்டது. அங்கு அனுப்பு என்பதை அழுத்தவும்; வருகை உறுதி செய்யப்பட வேண்டும்.")})[status]}</div><a className="policy-link" href={`tel:+91${business.phone}`}>{t("Call", "அழைக்க")} {business.phone}</a>
      </div>
    </form></section></div>;
}
