"use client";

import { Star } from "lucide-react";
import { useSite } from "../site-context";
import { PageHero, SectionHeading } from "../ui";

export default function TestimonialsPage() {
  const { t } = useSite();

  return (
    <>
      <PageHero eyebrow={t.testimonials.eyebrow} title={t.testimonials.title} body={t.testimonials.body} compact />
      <section className="testimonials-page section-pad">
        <SectionHeading eyebrow={t.testimonials.eyebrow} title={t.testimonials.listTitle} body={t.testimonials.listBody} className="section-heading-stacked" />
        <div className="testimonial-grid">
          {t.testimonials.quotes.map((quote, index) => (
            <article className="testimonial-card" key={quote.role}>
              <span className="testimonial-demo-label">{t.testimonials.quoteLabel}</span>
              <div className="star-row" aria-label={t.ui.stars}>
                {Array.from({ length: 5 }, (_, star) => <Star key={star} size={16} fill="currentColor" />)}
              </div>
              <span className="testimonial-card-number">0{index + 1}</span>
              <blockquote>“{quote.quote}”</blockquote>
              <div className="testimonial-author">
                <span className="author-avatar">{quote.role.charAt(0)}</span>
                <span><strong>{quote.role}</strong><small>{quote.organization}</small></span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

