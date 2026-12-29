"use client";

import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { useSite } from "./site-context";

const email = "maingate@maingateltd.com";

export default function SiteFooter() {
  const { t } = useSite();

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block">
          <Link className="brand footer-brand" href="/" aria-label="MainGate home">
            <span className="brand-wordmark"><strong>MainGate</strong><small>PRIVATE LIMITED</small></span>
          </Link>
          <p>{t.home.partnershipBody}</p>
        </div>
        <div className="footer-nav-column">
          <strong>{t.nav.solutions}</strong>
          <Link href="/solutions">{t.nav.allProducts}</Link>
          <Link href="/solutions/haematology">{t.solutions.items[0].title}</Link>
          <Link href="/solutions/haemostasis">{t.solutions.items[1].title}</Link>
          <Link href="/support">{t.nav.support}</Link>
        </div>
        <div className="footer-nav-column">
          <strong>{t.nav.about}</strong>
          <Link href="/about">{t.nav.about}</Link>
          <Link href="/journey">{t.nav.journey}</Link>
          <Link href="/insights">{t.nav.insights}</Link>
          <Link href="/testimonials">{t.nav.testimonials}</Link>
          <Link href="/partners">{t.nav.partners}</Link>
        </div>
        <div className="footer-contact">
          <strong>{t.nav.contact}</strong>
          <p><MapPin size={15} />{t.contact.address}</p>
          <a href="tel:+94112224100"><Phone size={15} />+94 11 222 4100</a>
          <a href={`mailto:${email}`}>{email}<ArrowUpRight size={14} /></a>
          <a className="footer-feedback" href={`mailto:${email}?subject=Website%20feedback`}>{t.contact.feedbackTitle}<ArrowUpRight size={14} /></a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© MainGate (Private) Limited</span>
        <span>{t.home.eyebrow}</span>
      </div>
    </footer>
  );
}

