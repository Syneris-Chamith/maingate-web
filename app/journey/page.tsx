"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useSite } from "../site-context";
import { PageHero, SectionHeading } from "../ui";

export default function JourneyPage() {
  const { t } = useSite();

  return (
    <>
      <PageHero eyebrow={t.journey.eyebrow} title={t.journey.title} body={t.journey.body} compact />
      <section className="timeline-page section-pad">
        <SectionHeading eyebrow={t.journey.eyebrow} title={t.journey.timelineTitle} body={t.journey.timelineBody} className="section-heading-stacked" />
        <p className="timeline-disclaimer">{t.journey.note}</p>
        <div className="vertical-timeline">
          {t.journey.years.map((milestone, index) => (
            <article className="vertical-timeline-entry" id={`year-${milestone.year}`} key={milestone.year}>
              <time className="timeline-year" dateTime={milestone.year}>{milestone.year}</time>
              <span className="vertical-timeline-marker" aria-hidden="true"><span>{String(index + 1).padStart(2, "0")}</span></span>
              <div className="vertical-timeline-card">
                <div className="vertical-timeline-image">
                  <Image src="/images/medical.jpg" alt="" fill sizes="(max-width: 760px) 100vw, 36vw" />
                  <span>{milestone.year}</span>
                </div>
                <div className="vertical-timeline-copy">
                  <span className="timeline-kicker">MAINGATE · {milestone.year}</span>
                  <h2>{milestone.title}</h2>
                  <p>{milestone.body}</p>
                  {index === t.journey.years.length - 1 && (
                    <Link className="text-link" href="/contact">{t.ui.contactTeam}<ArrowUpRight size={16} /></Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

