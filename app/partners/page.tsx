"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useSite } from "../site-context";
import { PageHero } from "../ui";

export default function PartnersPage() {
  const { t } = useSite();

  return (
    <>
      <PageHero eyebrow={t.partners.eyebrow} title={t.partners.title} body={t.partners.body} compact />
      <section className="featured-partner-section section-pad">
        <div className="featured-partner-image">
          <Image src="/images/medical.jpg" alt="" fill sizes="(max-width: 760px) 100vw, 48vw" />
          <span className="featured-partner-mark">Sysmex</span>
        </div>
        <div className="featured-partner-copy">
          <span className="partner-category">{t.partners.featuredLabel}</span>
          <h2>{t.partners.featuredTitle}</h2>
          <p>{t.partners.featuredBody}</p>
          <Link className="button button-primary" href="https://www.sysmex.co.jp/en/" target="_blank" rel="noreferrer">
            {t.partners.featuredCta}<ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
      <section className="partner-network section-pad">
        <div className="section-heading">
          <p className="eyebrow"><span className="eyebrow-line" />{t.partners.eyebrow}</p>
          <h2>{t.partners.demoTitle}</h2>
          <p className="section-lead">{t.partners.demoBody}</p>
        </div>
        <div className="partner-logo-grid">
          {t.partners.marks.map((mark, index) => (
            <div className={`demo-partner demo-partner-${index + 1}`} key={mark}>
              <span className="demo-partner-emblem" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <strong>{mark}</strong>
              <small>{t.partners.placeholder}</small>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

