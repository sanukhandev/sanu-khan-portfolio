import { UI_COPY } from "../data/i18n";
import { PERSON, SOCIAL_LINKS } from "../data/site";
import type { Locale } from "../data/types";
import { bindSafeHref } from "./SafeLink";

export interface FooterProps {
  readonly locale: Locale;
  readonly onNavigate?: (path: string) => void;
}

const FOOTER_HUB_LINKS = [
  { label: "Solutions Architect", href: "/solutions-architect-dubai" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Knowledge Hub", href: "/knowledge" },
  { label: "Developer Tools", href: "/tools" },
  { label: "Open Source", href: "/open-source" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Resume", href: "/resume" }
];

export function Footer(props: FooterProps) {
  const { locale, onNavigate } = props;
  const copy = UI_COPY[locale];
  const currentYear = new Date().getFullYear();

  const go = (event: MouseEvent, path: string) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <footer class="sk-footer sk-dark">
      <div class="sk-container" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        <nav
          aria-label={locale === "ar" ? "روابط سريعة" : "Site hubs"}
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.75rem 1.25rem",
            fontSize: "0.85rem",
            color: "#d4d4d8",
            paddingBlockEnd: "1.25rem",
            borderBlockEnd: "1px solid #27272a"
          }}
        >
          {FOOTER_HUB_LINKS.map((item) => (
            <a
              key={item.href}
              href="/"
              ref={bindSafeHref(item.href)}
              class="sk-footer-link"
              onClick={(e) => go(e, item.href)}
            >
              {item.label}
            </a>
          ))}
          <a href="/rss.xml" class="sk-footer-link">RSS</a>
          <a href="/sitemap.xml" class="sk-footer-link">Sitemap</a>
        </nav>

        <div class="sk-footer-inner">
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <div class="sk-brand" style={{ color: "#ffffff" }}>
              <span class="sk-brand-badge" style={{ background: "#ffffff", color: "#000000" }} aria-hidden="true">SK</span>
              <span>{locale === "ar" ? PERSON.name.ar : PERSON.name.en}</span>
            </div>
            <p style={{ margin: "0", fontSize: "0.9rem", color: "#d4d4d8" }}>
              {copy.footer.tagline}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", fontSize: "0.85rem", color: "#d4d4d8", marginBlockStart: "0.25rem" }}>
              <a href="mailto:hello@sanukhan.dev" class="sk-footer-link">{PERSON.email}</a>
              <a href="tel:+971563860850" class="sk-footer-link" dir="ltr">{PERSON.phoneDisplay}</a>
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.id}
                  href="https://github.com/sanukhandev"
                  ref={bindSafeHref(link.url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="sk-footer-link"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div class="sk-footer-meta">
            <p style={{ margin: "0" }}>
              {copy.footer.builtWith}{" "}
              <a
                href="https://github.com/sanukhandev/zaakiyjs"
                target="_blank"
                rel="noopener noreferrer"
                class="sk-footer-link"
              >
                ZaakiyJS
              </a>
              .
            </p>
            <p style={{ margin: "0" }}>
              {copy.footer.copyrightPrefix} {currentYear} {locale === "ar" ? PERSON.name.ar : PERSON.name.en}.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
