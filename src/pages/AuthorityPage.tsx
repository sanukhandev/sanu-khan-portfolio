import { ExternalIcon } from "../components/Icons";
import { bindSafeHref } from "../components/SafeLink";
import { GITHUB_REPOS } from "../data/content-feeds";
import { EXPERIENCE } from "../data/experience";
import {
  FAQ_ITEMS,
  getAuthorityPagesBySection,
  type AuthorityPageData
} from "../data/seo-pages";
import { PERSON } from "../data/site";
import { SKILL_GROUPS } from "../data/skills";
import { trackEvent } from "../utils/analytics";

export interface AuthorityPageProps {
  readonly data: AuthorityPageData;
  readonly onNavigate: (path: string) => void;
}

export function AuthorityPage(props: AuthorityPageProps) {
  const { data, onNavigate } = props;
  const approachItems = data.approachPoints.map((text, i) => ({ id: `ap-${i}`, text }));
  const archItems = data.architecturePoints.map((text, i) => ({ id: `ar-${i}`, text }));
  const delivItems = data.deliverables.map((text, i) => ({ id: `dl-${i}`, text }));
  const faqItems = data.faqs.map((item, i) => ({ id: `fq-${i}`, q: item.q, a: item.a }));

  const go = (event: MouseEvent, path: string) => {
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <article>
      <header class="sk-cs-hero sk-dark">
        <div class="sk-container" style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          <span class="sk-badge sk-badge-solid" style={{ alignSelf: "flex-start" }}>{data.badge}</span>
          <h1 class="sk-display sk-display-bold" style={{ color: "#ffffff" }}>{data.title}</h1>
          <p style={{ margin: "0", fontSize: "clamp(1.05rem, 2vw, 1.25rem)", color: "#d4d4d8", maxWidth: "66ch" }}>
            {data.subtitle}
          </p>
          <div class="sk-meta-row">
            <a
              href="/contact"
              class="sk-btn sk-btn-inverse sk-btn-sm"
              onClick={(e) => {
                trackEvent("service_cta_click", { page: data.slug });
                go(e, "/contact");
              }}
            >
              Discuss an engagement →
            </a>
            <a
              href="/projects"
              class="sk-btn sk-btn-outline-inverse sk-btn-sm"
              onClick={(e) => go(e, "/projects")}
            >
              View Case Studies
            </a>
          </div>
        </div>
      </header>

      <section class="sk-section">
        <div class="sk-container sk-cs-body">
          <div class="sk-cs-main">
            <div class="sk-cs-block">
              <h2>Overview</h2>
              <p>{data.summary}</p>
            </div>

            <div class="sk-cs-block">
              <h2>{data.problemHeading}</h2>
              <p>{data.problemBody}</p>
            </div>

            <div class="sk-cs-block">
              <h2>{data.approachHeading}</h2>
              <ul>
                {approachItems.map((item) => (
                  <li key={item.id}>{item.text}</li>
                ))}
              </ul>
            </div>

            <div class="sk-cs-block">
              <h2>{data.architectureHeading}</h2>
              <ul>
                {archItems.map((item) => (
                  <li key={item.id}>{item.text}</li>
                ))}
              </ul>
            </div>

            <div class={faqItems.length > 0 ? "sk-cs-block" : "sk-hidden"}>
              <h2>Frequently Asked Questions</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBlockStart: "1rem" }}>
                {faqItems.map((item) => (
                  <div key={item.id} class="sk-cs-sidecard">
                    <h3 style={{ textTransform: "none", letterSpacing: "0", fontSize: "1rem" }}>{item.q}</h3>
                    <p style={{ margin: "0", fontSize: "0.95rem" }}>{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside class="sk-cs-sidebar">
            <div class="sk-cs-sidecard">
              <h3>{data.deliverablesHeading}</h3>
              <ul style={{ margin: "0", paddingInlineStart: "1.1rem", display: "flex", flexDirection: "column", gap: "0.45rem", fontSize: "0.9rem", color: "var(--sk-neutral)" }}>
                {delivItems.map((item) => (
                  <li key={item.id}>{item.text}</li>
                ))}
              </ul>
            </div>

            <div class="sk-cs-sidecard">
              <h3>Verified Evidence</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                {data.evidenceLinks.map((link) => (
                  <a
                    key={link.href}
                    href="/projects"
                    ref={bindSafeHref(link.href)}
                    class="sk-btn sk-btn-outline sk-btn-sm"
                    onClick={(e) => go(e, link.href)}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div class="sk-cs-sidecard">
              <h3>Related Topics</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                {data.relatedLinks.map((link) => (
                  <a
                    key={link.href}
                    href="/"
                    ref={bindSafeHref(link.href)}
                    class="sk-btn sk-btn-outline sk-btn-sm"
                    onClick={(e) => go(e, link.href)}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </article>
  );
}

export interface HubIndexPageProps {
  readonly hubKind: "services" | "industries" | "knowledge" | "open-source" | "faq" | "resume";
  readonly onNavigate: (path: string) => void;
}

export function HubIndexPage(props: HubIndexPageProps) {
  const { hubKind, onNavigate } = props;
  const go = (event: MouseEvent, path: string) => {
    event.preventDefault();
    onNavigate(path);
  };

  if (hubKind === "faq") {
    const faqs = FAQ_ITEMS.map((item, idx) => ({ id: `faq-${idx}`, q: item.q, a: item.a }));
    return (
      <section class="sk-section" aria-labelledby="faq-heading">
        <div class="sk-container" style={{ maxWidth: "880px" }}>
          <h1 id="faq-heading" class="sk-display sk-display-bold" style={{ marginBlockEnd: "1rem" }}>
            Frequently Asked Questions
          </h1>
          <p class="sk-lead" style={{ marginBlockEnd: "2.25rem" }}>
            Direct answers about my architecture approach, enterprise integration experience, AI engineering governance, ZaakiyJS, and consulting availability in Dubai and globally.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {faqs.map((item) => (
              <article key={item.id} class="sk-card">
                <h2 style={{ margin: "0", fontSize: "1.15rem", fontWeight: "700" }}>{item.q}</h2>
                <p style={{ margin: "0", color: "var(--sk-neutral)" }}>{item.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (hubKind === "resume") {
    const roles = EXPERIENCE.map((e) => ({
      id: e.id,
      title: `${e.role.en} — ${e.company}`,
      period: e.period.en,
      location: e.location.en,
      summary: e.summary.en
    }));
    const groups = SKILL_GROUPS.map((g) => ({
      id: g.id,
      title: g.title.en,
      list: g.items.join(" · ")
    }));
    return (
      <section class="sk-section" aria-labelledby="resume-heading">
        <div class="sk-container" style={{ maxWidth: "960px", display: "flex", flexDirection: "column", gap: "2rem" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
            <div>
              <h1 id="resume-heading" class="sk-display sk-display-bold">Sanu Khan — Resume</h1>
              <p class="sk-lead">Senior Solutions Architect · Tech Lead · Open-Source Creator · Dubai, UAE</p>
            </div>
            <a
              href="/Sanu-Khan-Resume.pdf"
              download="Sanu-Khan-Resume.pdf"
              class="sk-btn sk-btn-primary"
              onClick={() => trackEvent("resume_download", { source: "resume_page" })}
            >
              Download PDF Resume
            </a>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <h2 style={{ margin: "0", fontSize: "1.35rem", fontWeight: "800" }}>Experience</h2>
            {roles.map((r) => (
              <article key={r.id} class="sk-card">
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem" }}>
                  <h3 style={{ margin: "0", fontSize: "1.05rem" }}>{r.title}</h3>
                  <span style={{ fontSize: "0.85rem", fontWeight: "600", color: "var(--sk-muted)" }}>{r.period}</span>
                </div>
                <span style={{ fontSize: "0.85rem", color: "var(--sk-muted)" }}>{r.location}</span>
                <p style={{ margin: "0" }}>{r.summary}</p>
              </article>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <h2 style={{ margin: "0", fontSize: "1.35rem", fontWeight: "800" }}>Education</h2>
            <div class="sk-card">
              <h3 style={{ margin: "0" }}>{PERSON.education.degree.en}</h3>
              <p style={{ margin: "0" }}>{PERSON.education.institution.en}</p>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <h2 style={{ margin: "0", fontSize: "1.35rem", fontWeight: "800" }}>Core Technical Expertise</h2>
            <div class="sk-cards-grid-2">
              {groups.map((g) => (
                <div key={g.id} class="sk-card">
                  <h3 style={{ margin: "0", fontSize: "1rem" }}>{g.title}</h3>
                  <p style={{ margin: "0", fontSize: "0.9rem" }}>{g.list}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (hubKind === "open-source") {
    const ossPages = getAuthorityPagesBySection("open-source");
    return (
      <section class="sk-section" aria-labelledby="oss-hub-heading">
        <div class="sk-container" style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
          <div>
            <h1 id="oss-hub-heading" class="sk-display sk-display-bold">Open Source &amp; ZaakiyJS</h1>
            <p class="sk-lead" style={{ marginBlockStart: "0.75rem" }}>
              Building compiler-first frontend architecture, developer tooling, and verifiable software systems in the open.
            </p>
          </div>

          <div class="sk-cards-grid-3">
            {ossPages.map((p) => (
              <article key={p.slug} class="sk-card">
                <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                  <span class="sk-tag" style={{ alignSelf: "flex-start" }}>{p.badge}</span>
                  <h2 style={{ margin: "0", fontSize: "1.1rem" }}>{p.title}</h2>
                  <p>{p.subtitle}</p>
                </div>
                <a
                  href="/open-source/zaakiyjs"
                  ref={bindSafeHref(p.slug)}
                  class="sk-btn sk-btn-primary sk-btn-sm"
                  onClick={(e) => {
                    trackEvent("open_source_project_click", { target: p.slug });
                    go(e, p.slug);
                  }}
                >
                  Explore →
                </a>
              </article>
            ))}
          </div>

          <div>
            <h2 style={{ margin: "0 0 1.25rem", fontSize: "1.4rem", fontWeight: "800" }}>Curated Public Repositories</h2>
            <div class="sk-cards-grid-2">
              {GITHUB_REPOS.map((repo) => (
                <article key={repo.name} class="sk-card">
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    <h3 style={{ margin: "0", fontFamily: "var(--sk-font-mono)" }}>{repo.name}</h3>
                    <p>{repo.description}</p>
                  </div>
                  <div class="sk-meta-row">
                    <span class="sk-tag">{repo.language}</span>
                    <a
                      href="https://github.com/sanukhandev"
                      ref={bindSafeHref(repo.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      class="sk-btn sk-btn-outline sk-btn-sm"
                      onClick={() => trackEvent("github_outbound_click", { repo: repo.name })}
                    >
                      <span>GitHub</span>
                      <ExternalIcon />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const sectionKey = hubKind === "services" ? "service" : hubKind === "industries" ? "industry" : "knowledge";
  const pages = getAuthorityPagesBySection(sectionKey);
  const heading =
    hubKind === "services"
      ? "Enterprise Engineering & Consulting Services"
      : hubKind === "industries"
        ? "Industry Expertise"
        : "Technical Knowledge Hub";
  const intro =
    hubKind === "services"
      ? "Capability-led software architecture, enterprise integration, cloud, and AI engineering backed by 13+ years of production delivery."
      : hubKind === "industries"
        ? "Domain-specific software architecture across retail, commercial aviation, automotive, real estate, and healthcare."
        : "Curated engineering guides, patterns, case studies, and interactive tools organized by technical domain.";

  return (
    <section class="sk-section" aria-labelledby="hub-heading">
      <div class="sk-container">
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBlockEnd: "2.5rem" }}>
          <h1 id="hub-heading" class="sk-display sk-display-bold">{heading}</h1>
          <p class="sk-lead">{intro}</p>
        </div>

        <div class="sk-cards-grid-2">
          {pages.map((p) => (
            <article key={p.slug} class="sk-card">
              <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                <span class="sk-tag" style={{ alignSelf: "flex-start" }}>{p.badge}</span>
                <h2 style={{ margin: "0", fontSize: "1.18rem", fontWeight: "700" }}>{p.title}</h2>
                <p>{p.subtitle}</p>
              </div>
              <a
                href="/"
                ref={bindSafeHref(p.slug)}
                class="sk-btn sk-btn-outline sk-btn-sm"
                onClick={(e) => go(e, p.slug)}
              >
                Explore →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
