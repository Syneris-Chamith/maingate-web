"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ExternalLink,
  Globe2,
  Mail,
  Menu,
  Moon,
  Phone,
  Sun,
  X,
} from "lucide-react";
import { useSite } from "./site-context";
import type { Locale } from "./i18n";

const email = "maingate@maingateltd.com";
const portalAccess = `mailto:${email}?subject=Customer%20portal%20access`;

function isLocale(value: string): value is Locale {
  return value === "en" || value === "si" || value === "ta";
}

export default function SiteHeader() {
  const { locale, setLocale, theme, toggleTheme, t } = useSite();
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className={`site-header${pathname === "/" ? " site-header-home" : ""}`}>
      <div className="utility-bar">
        <div className="utility-inner">
          <Link className="brand top-brand" href="/" aria-label="MainGate home">
            <span className="brand-wordmark"><strong>MainGate</strong><small>PRIVATE LIMITED · SRI LANKA</small></span>
          </Link>
          <div className="utility-contact">
            <a href="tel:+94112224100"><Phone size={13} /><span className="utility-phone-label">{t.contact.phoneLabel}: </span>+94 11 222 4100</a>
            <span className="utility-divider" />
            <a href={`mailto:${email}`}><Mail size={13} />{email}</a>
          </div>
          <a className="portal-link" href={portalAccess} title={t.nav.portal}>
            <span>{t.nav.portal}</span><ExternalLink size={14} />
          </a>
        </div>
      </div>

      <div className="navigation-bar">
        <div className="navigation-inner">
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? t.ui.closeMenu : t.ui.menu}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <nav className={`main-nav${menuOpen ? " nav-open" : ""}`} aria-label={t.nav.home}>
            <Link href="/" aria-current={pathname === "/" ? "page" : undefined} onClick={() => setMenuOpen(false)}>{t.nav.home}</Link>
            <Link href="/about" aria-current={pathname === "/about" ? "page" : undefined} onClick={() => setMenuOpen(false)}>{t.nav.about}</Link>
            <details className="nav-dropdown">
              <summary aria-label={t.nav.solutions}>{t.nav.solutions}<ChevronDown size={14} /></summary>
              <div className="dropdown-panel">
                <Link href="/solutions" onClick={() => setMenuOpen(false)}>{t.nav.allProducts}<span>↗</span></Link>
                {t.solutions.items.map((item) => (
                  <Link href={`/solutions/${item.slug}`} key={item.slug} onClick={() => setMenuOpen(false)}>
                    {item.title}<span>↗</span>
                  </Link>
                ))}
              </div>
            </details>
            <Link href="/support" aria-current={pathname === "/support" ? "page" : undefined} onClick={() => setMenuOpen(false)}>{t.nav.support}</Link>
            <Link href="/journey" aria-current={pathname === "/journey" ? "page" : undefined} onClick={() => setMenuOpen(false)}>{t.nav.journey}</Link>
            <Link href="/insights" aria-current={pathname.startsWith("/insights") ? "page" : undefined} onClick={() => setMenuOpen(false)}>{t.nav.insights}</Link>
            <Link href="/testimonials" aria-current={pathname === "/testimonials" ? "page" : undefined} onClick={() => setMenuOpen(false)}>{t.nav.testimonials}</Link>
            <Link href="/partners" aria-current={pathname === "/partners" ? "page" : undefined} onClick={() => setMenuOpen(false)}>{t.nav.partners}</Link>
            <Link className="nav-contact" href="/contact" aria-current={pathname === "/contact" ? "page" : undefined} onClick={() => setMenuOpen(false)}>{t.nav.contact}</Link>
          </nav>
          <div className="header-controls">
            <label className="language-select">
              <Globe2 size={16} aria-hidden="true" />
              <span className="sr-only">{t.ui.language}</span>
              <select value={locale} aria-label={t.ui.language} onChange={(event) => {
                const nextLocale = event.target.value;
                if (isLocale(nextLocale)) setLocale(nextLocale);
              }}>
                <option value="en">EN</option>
                <option value="si">සිං</option>
                <option value="ta">தமிழ்</option>
              </select>
              <ChevronDown size={12} aria-hidden="true" />
            </label>
            <button
              className="theme-toggle"
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "light" ? t.ui.themeDark : t.ui.themeLight}
              title={theme === "light" ? t.ui.themeDark : t.ui.themeLight}
            >
              {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

