"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Handshake, HeartHandshake, ShieldCheck } from "lucide-react";
import { useSite } from "../site-context";
import { PageHero, SectionHeading } from "../ui";

const valueIcons = [HeartHandshake, ShieldCheck, Handshake];

export default function AboutPage() {
  const { t } = useSite();

  return (
    <>
      <PageHero eyebrow={t.about.eyebrow} title={t.about.title} body={t.about.body} />
      <section className="about-story section-pad">
        <div className="about-story-image">
          <Image src="/images/medical.jpg" alt="" fill sizes="(max-width: 760px) 100vw, 48vw" />
          <span className="image-corner-label">MAINGATE · SRI LANKA</span>
        </div>
        <div className="about-story-copy">
          <p className="eyebrow"><span className="eyebrow-line" />{t.about.eyebrow}</p>
          <h2>{t.about.storyTitle}</h2>
          <p>{t.about.storyBody}</p>
          <Link className="text-link" href="/journey">{t.home.storyCta}<ArrowUpRight size={16} /></Link>
        </div>
      </section>
      <section className="values-section section-pad">
        <SectionHeading eyebrow={t.about.eyebrow} title={t.about.valuesTitle} body={t.about.valuesBody} className="section-heading-stacked" />
        <div className="values-grid">
          {t.about.values.map((value, index) => {
            const Icon = valueIcons[index];
            return (
              <article className="value-card" key={value.title}>
                <span className="value-icon"><Icon size={22} /></span>
                <span className="value-number">0{index + 1}</span>
                <h3>{value.title}</h3>
                <p>{value.body}</p>
              </article>
            );
          })}
        </div>
      </section>
      <section className="about-partner section-pad">
        <div className="about-partner-card">
          <span className="partner-symbol large-symbol">S</span>
          <div>
            <p className="eyebrow eyebrow-on-dark"><span className="eyebrow-line" />{t.home.partnershipLabel}</p>
            <h2>{t.about.partnerTitle}</h2>
            <p>{t.about.partnerBody}</p>
            <Link className="button button-light" href="/partners">{t.about.partnerCta}<ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}

