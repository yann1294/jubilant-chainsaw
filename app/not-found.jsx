"use client";
import Link from "next/link";
import { useSite } from "./views";

export default function NotFound() {
  const { t } = useSite();
  return <section className="wrap not-found-page">
    <p className="eyebrow">404 · {t("Page unavailable", "பக்கம் கிடைக்கவில்லை")}</p>
    <h1>{t("We could not find that page.", "அந்தப் பக்கத்தைக் கண்டுபிடிக்க முடியவில்லை.")}</h1>
    <p>{t("The address may have changed. You can continue with our services or request a visit.", "முகவரி மாறியிருக்கலாம். எங்கள் சேவைகளைப் பார்க்கலாம் அல்லது வருகை கோரலாம்.")}</p>
    <nav aria-label={t("Helpful pages", "உதவும் பக்கங்கள்")} className="not-found-links">
      <Link className="btn dark" href="/">{t("Homepage", "முகப்புப் பக்கம்")}</Link>
      <Link className="btn outline" href="/services/">{t("Services", "சேவைகள்")}</Link>
      <Link className="btn red" href="/book/">{t("Book a visit", "வருகை கோருங்கள்")}</Link>
    </nav>
  </section>;
}
