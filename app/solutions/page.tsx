"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  Beaker,
  FlaskConical,
  HeartPulse,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { useSite } from "../site-context";
import { PageHero, SectionHeading } from "../ui";

const solutionIcons = [Activity, HeartPulse, Beaker, ShieldCheck, FlaskConical, Wrench];

export default function SolutionsPage() {
  const { t } = useSite();

  return (
    <>
      <PageHero eyebrow={t.solutions.eyebrow} title={t.solutions.title} body={t.solutions.body} />
      <section className="solutions-page-grid section-pad">
        <SectionHeading eyebrow={t.solutions.eyebrow} title={t.solutions.catalogTitle} body={t.solutions.catalogBody} className="section-heading-stacked" />
        {t.solutions.items.map((item, index) => {
          const Icon = solutionIcons[index];
          return (
            <Link className="solution-detail-card" href={`/solutions/${item.slug}`} key={item.slug}>
              <div className="solution-detail-image">
                <Image src="/images/medical.jpg" alt="" fill sizes="(max-width: 760px) 100vw, 33vw" />
                <span className="solution-card-count">0{index + 1}</span>
              </div>
              <div className="solution-detail-copy">
                <span className="solution-icon"><Icon size={22} /></span>
                <h2>{item.title}</h2>
                <p>{item.summary}</p>
                <span className="text-link">{t.ui.learnMore}<ArrowUpRight size={16} /></span>
              </div>
            </Link>
          );
        })}
      </section>
    </>
  );
}

