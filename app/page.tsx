"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Beaker,
  CirclePlay,
  FlaskConical,
  HeartPulse,
  Microscope,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { useSite } from "./site-context";

const solutionIcons = [Activity, HeartPulse, Beaker, ShieldCheck, FlaskConical, Wrench];

export default function Home() {
  const { t } = useSite();

  return (
    <>
      <section className="home-hero">
        <div className="home-hero-backdrop" aria-hidden="true">
          <Image
            src="/images/medical.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="home-hero-background-image"
          />
        </div>
        <div className="home-hero-inner">
          <div className="home-hero-copy">
            <p className="eyebrow eyebrow-on-dark"><span className="eyebrow-line" />{t.home.eyebrow}</p>
            <h1>{t.home.title}</h1>
            <p className="home-hero-lead">{t.home.body}</p>
            <div className="home-hero-actions">
              <Link className="button button-accent" href="/solutions">{t.home.ctaProducts}<ArrowRight size={17} /></Link>
              <Link className="button button-outline-light" href="/contact">{t.home.ctaTalk}<ArrowUpRight size={16} /></Link>
            </div>
          </div>
          <div className="home-hero-media-meta">
            <div className="hero-floating-card">
              <span className="floating-icon"><Microscope size={22} /></span>
              <span><strong>MainGate</strong><small>Diagnostics · Sri Lanka</small></span>
              <ArrowDownRight size={19} />
            </div>
            <div className="hero-image-label"><span><Activity size={18} /></span>{t.home.imageCaption}</div>
            <span className="hero-image-index" aria-hidden="true">01 / 08</span>
          </div>
        </div>
        <div className="hero-bottom-line home-hero-proof-strip">
          {t.home.proof.map((item, index) => (
            <div className="hero-proof-item" key={item}>
              <span className="hero-proof-index">0{index + 1}</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="home-solutions section-pad">
        <div className="home-section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" />{t.home.offeringsLabel}</p>
            <h2>{t.home.offeringsTitle}</h2>
          </div>
          <div className="home-heading-aside">
            <p>{t.home.offeringsBody}</p>
            <Link className="text-link" href="/solutions">{t.home.allProducts}<ArrowRight size={16} /></Link>
          </div>
        </div>
        <div className="home-solution-grid">
          {t.solutions.items.slice(0, 4).map((item, index) => {
            const Icon = solutionIcons[index];
            return (
              <Link className="home-solution-card" href={`/solutions/${item.slug}`} key={item.slug}>
                <span className={`solution-icon icon-tone-${index}`}><Icon size={23} strokeWidth={1.8} /></span>
                <span className="solution-index">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <span className="card-arrow"><ArrowUpRight size={18} /></span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="home-support section-pad">
        <div className="support-photo">
          <Image src="/images/medical.jpg" alt="" fill sizes="(max-width: 760px) 100vw, 48vw" />
          <span className="support-photo-tag"><Wrench size={15} />{t.home.serviceLabel}</span>
          <div className="support-photo-note"><span>02</span><strong>Nidahasa</strong></div>
        </div>
        <div className="home-support-copy">
          <p className="eyebrow"><span className="eyebrow-line" />{t.home.serviceLabel}</p>
          <h2>{t.home.serviceTitle}</h2>
          <p>{t.home.serviceBody}</p>
          <ul className="service-list">
            {t.support.services.map((service, index) => (
              <li key={service.title}>
                <span>{index === 0 ? <ShieldCheck size={17} /> : index === 1 ? <Wrench size={17} /> : <HeartPulse size={17} />}</span>
                <span><strong>{service.title}</strong><small>{service.body}</small></span>
              </li>
            ))}
          </ul>
          <Link className="text-link" href="/support">{t.home.serviceCta}<ArrowRight size={16} /></Link>
        </div>
      </section>

      <section className="home-partner section-pad">
        <div className="partner-feature">
          <div className="partner-feature-copy">
            <p className="eyebrow eyebrow-on-dark"><span className="eyebrow-line" />{t.home.partnershipLabel}</p>
            <h2>{t.home.partnershipTitle}</h2>
            <p>{t.home.partnershipBody}</p>
            <Link className="button button-light" href="/partners">{t.home.partnershipCta}<ArrowUpRight size={16} /></Link>
            <div className="partner-brand-lockup"><span className="partner-symbol">S</span><strong>Sysmex</strong><span>{t.partners.featuredLabel}</span></div>
          </div>
          <div className="partner-feature-image">
            <Image src="/images/medical.jpg" alt="" fill sizes="(max-width: 760px) 100vw, 48vw" />
            <span><Microscope size={18} />{t.about.partnerTitle}</span>
          </div>
        </div>
      </section>

      <section className="home-journey section-pad">
        <div className="journey-preview-copy">
          <p className="eyebrow"><span className="eyebrow-line" />{t.home.storyLabel}</p>
          <h2>{t.home.storyTitle}</h2>
          <p>{t.home.storyBody}</p>
          <Link className="text-link" href="/journey">{t.home.storyCta}<ArrowRight size={16} /></Link>
        </div>
        <div className="journey-preview">
          {t.journey.years.slice(0, 4).map((milestone, index) => (
            <Link href={`/journey#year-${milestone.year}`} className="journey-preview-item" key={milestone.year}>
              <span className="journey-preview-dot" />
              <span className="journey-preview-year">{milestone.year}</span>
              <span className="journey-preview-title">{milestone.title}</span>
              {index === 0 && <span className="journey-preview-arrow"><ArrowUpRight size={16} /></span>}
            </Link>
          ))}
        </div>
      </section>

      <section className="home-testimonials section-pad">
        <div className="testimonial-feature">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" />{t.home.testimonialsLabel}</p>
            <h2>{t.home.testimonialsTitle}</h2>
            <p>{t.home.testimonialsBody}</p>
            <Link className="text-link" href="/testimonials">{t.home.testimonialsCta}<ArrowRight size={16} /></Link>
          </div>
          <div className="testimonial-mini-card">
            <div className="star-row" aria-label={t.ui.stars}>★★★★★</div>
            <span className="testimonial-demo-label">{t.testimonials.quoteLabel}</span>
            <p>“{t.testimonials.quotes[0].quote}”</p>
            <strong>{t.testimonials.quotes[0].role}</strong>
            <small>{t.testimonials.quotes[0].organization}</small>
          </div>
        </div>
      </section>

      <section className="home-insights section-pad">
        <div className="home-section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" />{t.home.insightsLabel}</p>
            <h2>{t.home.insightsTitle}</h2>
          </div>
          <div className="home-heading-aside">
            <p>{t.home.insightsBody}</p>
            <Link className="text-link" href="/insights">{t.home.insightsCta}<ArrowRight size={16} /></Link>
          </div>
        </div>
        <div className="home-insight-cards">
          {t.insights.posts.slice(0, 3).map((post, index) => (
            <Link href={`/insights/${post.slug}`} className="home-insight-card" key={post.slug}>
              <div className="home-insight-image">
                <Image src="/images/medical.jpg" alt="" fill sizes="(max-width: 760px) 100vw, 33vw" />
                <span className="insight-card-number">0{index + 1}</span>
                {index === 0 && <span className="insight-play"><CirclePlay size={19} /></span>}
              </div>
              <span className="insight-category">{post.category}</span>
              <h3>{post.title}</h3>
              <span className="text-link">{t.ui.readArticle}<ArrowRight size={15} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-closing">
        <div className="closing-decoration"><Activity size={92} strokeWidth={0.7} /></div>
        <p className="eyebrow eyebrow-on-dark"><span className="eyebrow-line" />{t.home.eyebrow}</p>
        <h2>{t.home.closingTitle}</h2>
        <p className="home-closing-body">{t.home.closingBody}</p>
        <Link className="button button-light" href="/contact">{t.home.closingCta}<ArrowRight size={17} /></Link>
      </section>
    </>
  );
}
