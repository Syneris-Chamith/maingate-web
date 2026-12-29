import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  body: string;
  compact?: boolean;
};

export function PageHero({ eyebrow, title, body, compact = false }: PageHeroProps) {
  return (
    <section className={`page-hero${compact ? " page-hero-compact" : ""}`}>
      <div className="page-hero-copy">
        <p className="eyebrow"><span className="eyebrow-line" />{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-hero-body">{body}</p>
      </div>
      <div className="page-hero-visual">
        <Image src="/images/medical.jpg" alt="" fill sizes="(max-width: 760px) 100vw, 48vw" />
        <span className="page-hero-number" aria-hidden="true">MG / 01</span>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  className,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  className?: string;
}) {
  return (
    <div className={`section-heading${className ? ` ${className}` : ""}`}>
      {eyebrow && <p className="eyebrow"><span className="eyebrow-line" />{eyebrow}</p>}
      <h2>{title}</h2>
      {body && <p className="section-lead">{body}</p>}
    </div>
  );
}

export function PrimaryLink({
  href,
  children,
  external = false,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
}) {
  const icon = external ? <ArrowUpRight size={17} /> : <ArrowRight size={17} />;
  if (external) {
    return <a className="button button-primary" href={href} target="_blank" rel="noreferrer">{children}{icon}</a>;
  }
  return <Link className="button button-primary" href={href}>{children}{icon}</Link>;
}

