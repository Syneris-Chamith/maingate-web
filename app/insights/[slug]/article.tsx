"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useSite } from "../../site-context";

export default function InsightArticle({ slug }: { slug: string }) {
  const { t } = useSite();
  const post = t.insights.posts.find((item) => item.slug === slug);

  if (!post) {
    return (
      <section className="article-not-found section-pad">
        <p className="eyebrow">{t.insights.eyebrow}</p>
        <h1>{t.insights.title}</h1>
        <p>{t.insights.body}</p>
        <Link className="text-link" href="/insights"><ArrowLeft size={16} />{t.ui.backToInsights}</Link>
      </section>
    );
  }

  return (
    <article className="article-page">
      <header className="article-header section-pad">
        <Link className="back-link" href="/insights"><ArrowLeft size={16} />{t.ui.backToInsights}</Link>
        <p className="eyebrow"><span className="eyebrow-line" />{post.category}</p>
        <span className="article-demo">{t.insights.articleLabel} · {t.ui.demo}</span>
        <h1>{post.title}</h1>
        <p>{post.excerpt}</p>
      </header>
      <div className="article-image">
        <Image src="/images/medical.jpg" alt={post.title} fill sizes="100vw" priority />
      </div>
      <div className="article-body">
        {post.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <Link className="button button-primary" href="/contact">{t.ui.contactTeam}<ArrowLeft className="button-arrow-forward" size={16} /></Link>
      </div>
    </article>
  );
}
