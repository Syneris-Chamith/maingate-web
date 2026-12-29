"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { useSite } from "../../site-context";
import { PageHero } from "../../ui";

export default function SolutionDetail({ slug }: { slug: string }) {
  const { t } = useSite();
  const solution = t.solutions.items.find((item) => item.slug === slug);

  if (!solution) {
    return <PageHero eyebrow={t.solutions.eyebrow} title={t.solutions.title} body={t.solutions.body} compact />;
  }

  return (
    <>
      <PageHero eyebrow={t.solutions.detailEyebrow} title={solution.title} body={solution.summary} compact />
      <section className="solution-detail-layout section-pad">
        <div className="solution-detail-content">
          <Link className="back-link" href="/solutions"><ArrowLeft size={16} />{t.solutions.allCta}</Link>
          <h2>{solution.title}</h2>
          <p>{solution.detail}</p>
          <div className="detail-audience">
            <strong>{t.solutions.audienceLabel}</strong>
            <span>{solution.audience}</span>
          </div>
          <h3>{t.solutions.keywordsLabel}</h3>
          <p className="keyword-description">{t.solutions.keywordsBody}</p>
          <div className="keyword-list">
            {solution.keywords.map((keyword) => <span key={keyword}><Check size={14} />{keyword}</span>)}
          </div>
          <a className="button button-primary" href={`mailto:maingate@maingateltd.com?subject=${encodeURIComponent(`Product inquiry: ${solution.title}`)}`}>
            {t.solutions.inquiryCta}<ArrowUpRight size={16} />
          </a>
        </div>
        <div className="solution-detail-photo">
          <Image src="/images/medical.jpg" alt={solution.title} fill sizes="(max-width: 760px) 100vw, 45vw" />
          <span>{solution.title}</span>
        </div>
      </section>
    </>
  );
}
