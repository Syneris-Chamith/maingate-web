"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useSite } from "../site-context";
import { PageHero, SectionHeading } from "../ui";

export default function InsightsPage() {
  const { t } = useSite();

  return (
    <>
      <PageHero eyebrow={t.insights.eyebrow} title={t.insights.title} body={t.insights.body} />
      <section className="insights-page section-pad">
        <SectionHeading eyebrow={t.insights.eyebrow} title={t.insights.archiveTitle} body={t.insights.archiveBody} className="section-heading-stacked" />
        <div className="blog-grid">
          {t.insights.posts.map((post, index) => (
            <article className="blog-card" key={post.slug}>
              <Link className="blog-image" href={`/insights/${post.slug}`} aria-label={post.title}>
                <Image src="/images/medical.jpg" alt="" fill sizes="(max-width: 760px) 100vw, 33vw" />
                <span className="blog-index">0{index + 1}</span>
              </Link>
              <div className="blog-card-copy">
                <span className="blog-category">{post.category}</span>
                <span className="blog-demo">{t.insights.articleLabel}</span>
                <h2><Link href={`/insights/${post.slug}`}>{post.title}</Link></h2>
                <p>{post.excerpt}</p>
                <Link className="text-link" href={`/insights/${post.slug}`}>{t.ui.readArticle}<ArrowRight size={15} /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

