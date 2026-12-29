"use client";

import Image from "next/image";
import { ArrowUpRight, ClipboardCheck, Headset, Wrench } from "lucide-react";
import { useSite } from "../site-context";
import { PageHero, SectionHeading } from "../ui";

const supportIcons = [ClipboardCheck, Wrench, Headset];

export default function SupportPage() {
  const { t } = useSite();

  return (
    <>
      <PageHero eyebrow={t.support.eyebrow} title={t.support.title} body={t.support.body} />
      <section className="support-detail-section section-pad">
        <SectionHeading eyebrow={t.support.eyebrow} title={t.support.servicesTitle} body={t.support.servicesBody} className="section-heading-stacked" />
        <div className="support-detail-grid">
          {t.support.services.map((service, index) => {
            const Icon = supportIcons[index];
            return (
              <article className="support-detail-card" key={service.title}>
                <span className="support-detail-icon"><Icon size={22} /></span>
                <span className="solution-index">0{index + 1}</span>
                <h2>{service.title}</h2>
                <p>{service.body}</p>
              </article>
            );
          })}
        </div>
        <div className="support-request-card">
          <div className="support-request-image">
            <Image src="/images/medical.jpg" alt="" fill sizes="(max-width: 760px) 100vw, 42vw" />
          </div>
          <div>
            <p className="eyebrow"><span className="eyebrow-line" />{t.support.eyebrow}</p>
            <h2>{t.support.requestTitle}</h2>
            <p>{t.support.requestBody}</p>
            <a className="button button-primary" href="mailto:maingate@maingateltd.com?subject=Service%20request">
              {t.support.requestCta}<ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

