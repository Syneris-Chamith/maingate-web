"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageSquareText, Phone } from "lucide-react";
import { useSite } from "../site-context";
import { PageHero, SectionHeading } from "../ui";

const email = "maingate@maingateltd.com";
const contactPage = "https://www.maingatelimited.com/contact-us/";

export default function ContactPage() {
  const { t } = useSite();

  return (
    <>
      <PageHero eyebrow={t.contact.eyebrow} title={t.contact.title} body={t.contact.body} compact />
      <section className="contact-page section-pad">
        <SectionHeading eyebrow={t.contact.eyebrow} title={t.contact.channelsTitle} body={t.contact.channelsBody} className="section-heading-stacked" />
        <div className="contact-cards">
          <article className="contact-card">
            <span className="contact-card-icon"><MapPin size={21} /></span>
            <small>{t.contact.addressLabel}</small>
            <p>{t.contact.address}</p>
          </article>
          <a className="contact-card" href="tel:+94112224100">
            <span className="contact-card-icon"><Phone size={21} /></span>
            <small>{t.contact.phoneLabel}</small>
            <p>+94 11 222 4100</p>
          </a>
          <a className="contact-card" href={`mailto:${email}`}>
            <span className="contact-card-icon"><Mail size={21} /></span>
            <small>{t.contact.emailLabel}</small>
            <p>{email}</p>
          </a>
        </div>
        <div className="contact-action-grid">
          <article className="contact-action-card">
            <span className="contact-card-icon"><MessageSquareText size={22} /></span>
            <h2>{t.contact.inquiryTitle}</h2>
            <p>{t.contact.inquiryBody}</p>
            <Link className="text-link" href={contactPage} target="_blank">{t.contact.inquiryCta}<ArrowUpRight size={16} /></Link>
          </article>
          <article className="contact-action-card">
            <span className="contact-card-icon"><Mail size={22} /></span>
            <h2>{t.contact.feedbackTitle}</h2>
            <p>{t.contact.feedbackBody}</p>
            <a className="text-link" href={`mailto:${email}?subject=Website%20feedback`}>{t.contact.feedbackCta}<ArrowUpRight size={16} /></a>
          </article>
        </div>
      </section>
    </>
  );
}

