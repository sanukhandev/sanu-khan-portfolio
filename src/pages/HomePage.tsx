import { onMount } from "@zaakiyjs/core";
import { ContactSection } from "../components/ContactSection";
import { AboutBoyIllustration, CaseStudyDiagram, HeroBoyIllustration } from "../components/FigmaIllustrations";
import { ExpertiseIcon, ExternalIcon, SocialIcon } from "../components/Icons";
import { bindSafeHref } from "../components/SafeLink";
import { registerHomeAnimations } from "../motion/transitions";
import homeCards from "../data/.client-generated/home-cards.json";
import { formatLocalizedDate } from "../data/format-localized-date";
import githubReposJson from "../data/generated/github-repos.json";
import { EXPERIENCE } from "../data/experience";
import { pickText, STATUS_LABELS, UI_COPY } from "../data/i18n";
import { COLLABORATION_AREAS, HIGHLIGHTS, PERSON, SOCIAL_LINKS } from "../data/site";
import { EXPERTISE_PILLARS } from "../data/skills";
import type { CaseStudy, GithubRepo, Locale } from "../data/types";
import { buildPath } from "../router/routes";

export interface HomePageProps {
  readonly locale: Locale;
  readonly onNavigate: (path: string) => void;
}

const EXPERIENCE_MONOGRAMS: Record<string, string> = {
  techcarrot: "TC",
  lightbulbs: "28",
  tpconnects: "TP",
  candour: "CA",
  softonic: "ST",
  prowins: "PW",
  consultant: "IC"
};

export function HomePage(props: HomePageProps) {
  const { locale, onNavigate } = props;
  const copy = UI_COPY[locale];

  const workPath = buildPath(locale, "work");
  const contactPath = buildPath(locale, "contact");
  const aboutPath = buildPath(locale, "about");
  const writingPath = buildPath(locale, "writing");
  const philosophyText = pickText(PERSON.philosophy, locale);

  const highlights = HIGHLIGHTS.map((item) => ({
    id: item.value.en,
    value: pickText(item.value, locale),
    label: pickText(item.label, locale)
  }));

  const pillars = EXPERTISE_PILLARS.map((p) => ({
    id: p.id,
    iconKey: p.iconKey,
    featured: Boolean(p.featured),
    title: pickText(p.title, locale),
    description: pickText(p.description, locale)
  }));

  const recentExperience = EXPERIENCE.slice(0, 3).map((entry, idx) => ({
    id: entry.id,
    isElevated: idx === 1,
    monogram: EXPERIENCE_MONOGRAMS[entry.iconKey] ?? "EX",
    heading: `${pickText(entry.role, locale)} — ${entry.company}`,
    location: pickText(entry.location, locale),
    period: pickText(entry.period, locale),
    summary: pickText(entry.summary, locale)
  }));

  const featured = homeCards.caseStudies as Pick<CaseStudy, "id" | "number" | "diagramKey" | "status" | "category" | "title" | "subtitle" | "shortDescription" | "slug">[];
  const featuredOnHome = featured.map((cs, idx) => ({
    id: cs.id,
    number: cs.number,
    diagramKey: cs.diagramKey,
    isReversed: idx % 2 === 1,
    statusLabel: pickText(STATUS_LABELS[cs.status], locale),
    category: pickText(cs.category, locale),
    title: pickText(cs.title, locale),
    subtitle: pickText(cs.subtitle, locale),
    shortDescription: pickText(cs.shortDescription, locale),
    href: buildPath(locale, "case-study", cs.slug)
  }));

  const recentArticles = homeCards.articles.map((article) => ({
    id: String(article.id),
    title: article.title,
    description: article.description,
    url: article.url,
    dateText: formatLocalizedDate(article.publishedAt, locale),
    readTime: `${article.readingTimeMinutes} ${copy.sections.minRead}`,
    topTags: article.tags.slice(0, 3).map((tag) => ({ id: `${article.id}-${tag}`, label: `#${tag}` }))
  }));

  const repos = (githubReposJson.repos as GithubRepo[]).map((repo) => ({
    name: repo.name,
    description: repo.description,
    language: repo.language,
    stars: repo.stars,
    hasStars: repo.stars > 0,
    updatedText: `${copy.sections.updatedLabel}: ${formatLocalizedDate(repo.updatedAt, locale)}`,
    url: repo.url,
    docsUrl: repo.docsUrl ?? "https://github.com/sanukhandev",
    hasDocs: Boolean(repo.docsUrl)
  }));

  const collabItems = COLLABORATION_AREAS.map((area) => ({
    id: area.en,
    text: pickText(area, locale)
  }));

  const go = (event: MouseEvent, path: string) => {
    event.preventDefault();
    onNavigate(path);
  };

  onMount(() => {
    const homeRoot = document.getElementById("sk-home-root");
    if (!homeRoot) return;
    return registerHomeAnimations(homeRoot);
  });

  return (
    <div id="sk-home-root">
      {/* 1. Hero Section — Figma Boy layout */}
      <section class="sk-section sk-hero" aria-labelledby="hero-heading">
        <div class="sk-container sk-hero-grid">
          <div class="sk-hero-content">
            <h1 id="hero-heading" class="sk-display sk-hero-title">
              <span class="sk-hero-anim">
                <span>{copy.hero.greeting} </span>
                <strong class="sk-display-bold">{copy.hero.name}</strong>
              </span>
              <span class="sk-display-bold sk-hero-anim">{copy.hero.line1Bold}</span>
              <span class="sk-outlined sk-hero-anim">{copy.hero.line2Outlined}</span>
            </h1>

            <p class="sk-hero-role sk-hero-anim">{copy.hero.role}</p>

            <div class="sk-hero-copy sk-hero-anim">
              <p class="sk-lead">{copy.hero.bio1}</p>
              <p class="sk-lead">{copy.hero.bio2}</p>
            </div>

            <div class="sk-hero-actions sk-hero-anim">
              <a
                href="/work"
                ref={bindSafeHref(workPath)}
                class="sk-btn sk-btn-primary"
                onClick={(e) => go(e, workPath)}
              >
                {copy.hero.primaryCta}
              </a>
              <a
                href="/contact"
                ref={bindSafeHref(contactPath)}
                class="sk-btn sk-btn-outline"
                onClick={(e) => go(e, contactPath)}
              >
                {copy.hero.secondaryCta}
              </a>
            </div>

            <div class="sk-social-row sk-hero-anim" style={{ marginBlockStart: "0.5rem" }}>
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={`hero-${item.id}`}
                  href="https://github.com/sanukhandev"
                  ref={bindSafeHref(item.url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="sk-social-btn"
                  aria-label={item.label}
                >
                  <SocialIcon getId={() => item.id} />
                </a>
              ))}
            </div>
          </div>

          <HeroBoyIllustration alt={copy.hero.illustrationAlt} />
        </div>
      </section>

      {/* 2. Understated Professional Highlights */}
      <section class="sk-highlights" aria-label={locale === "ar" ? "أبرز المحطات" : "Professional highlights"} data-reveal-group="highlights">
        <div class="sk-container sk-highlights-grid">
          {highlights.map((item) => (
            <div key={item.id} class="sk-highlight-card" data-reveal-item="true">
              <span class="sk-highlight-value">{item.value}</span>
              <span class="sk-highlight-label">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. What I Do */}
      <section class="sk-section" aria-labelledby="what-i-do-heading">
        <div class="sk-container">
          <h2 id="what-i-do-heading" class="sk-section-heading">
            <span>{copy.sections.whatIDoRegular} </span>
            <strong>{copy.sections.whatIDoBold}</strong>
          </h2>

          <div class="sk-expertise-grid" data-reveal-group="expertise">
            {pillars.map((pillar) => (
              <article
                key={pillar.id}
                data-reveal-item="true"
                class={pillar.featured ? "sk-expertise-card sk-expertise-card-featured" : "sk-expertise-card"}
              >
                <div class="sk-expertise-icon">
                  <ExpertiseIcon getKey={() => pillar.iconKey} />
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Dark Experience Section */}
      <section class="sk-section sk-section-dark sk-dark" aria-labelledby="experience-heading">
        <div class="sk-container">
          <h2 id="experience-heading" class="sk-section-heading">
            <span>{copy.sections.experienceRegular} </span>
            <strong>{copy.sections.experienceBold}</strong>
          </h2>

          <div class="sk-experience-list" data-reveal-group="experience">
            {recentExperience.map((entry) => (
              <article
                key={entry.id}
                data-reveal-item="true"
                class={entry.isElevated ? "sk-experience-card sk-experience-card-elevated" : "sk-experience-card"}
              >
                <div class="sk-experience-header">
                  <div class="sk-experience-role-wrap">
                    <span class="sk-experience-monogram" aria-hidden="true">
                      {entry.monogram}
                    </span>
                    <div>
                      <h3 class="sk-experience-role">{entry.heading}</h3>
                      <span style={{ fontSize: "0.85rem", color: "#a1a1aa" }}>
                        {entry.location}
                      </span>
                    </div>
                  </div>
                  <span class="sk-experience-period">{entry.period}</span>
                </div>
                <p class="sk-experience-summary">{entry.summary}</p>
              </article>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "center", marginBlockStart: "2.25rem" }}>
            <a
              href="/about"
              ref={bindSafeHref(aboutPath)}
              class="sk-btn sk-btn-outline-inverse"
              onClick={(e) => go(e, aboutPath)}
            >
              {copy.sections.viewFullJourney}
            </a>
          </div>
        </div>
      </section>

      {/* 5. About Me Preview */}
      <section class="sk-section" aria-labelledby="about-heading" data-reveal-group="about">
        <div class="sk-container sk-about-grid">
          <AboutBoyIllustration alt={locale === "ar" ? "رسم توضيحي شخصي لسانو خان" : "Monochrome portrait illustration"} />

          <div class="sk-prose">
            <h2 id="about-heading" class="sk-section-heading sk-section-heading-start" style={{ marginBlockEnd: "0.75rem" }}>
              <span>{copy.sections.aboutRegular} </span>
              <strong>{copy.sections.aboutBold}</strong>
            </h2>
            <p>{copy.aboutPage.paragraphs[0]}</p>
            <p>{copy.aboutPage.paragraphs[2]}</p>
            <p>{copy.aboutPage.paragraphs[6]}</p>

            <blockquote class="sk-philosophy-quote">{philosophyText}</blockquote>

            <div style={{ marginBlockStart: "0.75rem" }}>
              <a
                href="/about"
                ref={bindSafeHref(aboutPath)}
                class="sk-btn sk-btn-outline"
                onClick={(e) => go(e, aboutPath)}
              >
                {copy.sections.readMoreAbout}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Featured Engineering Case Studies */}
      <section class="sk-section sk-section-dark sk-dark" aria-labelledby="featured-work-heading">
        <div class="sk-container">
          <h2 id="featured-work-heading" class="sk-section-heading">
            <span>{copy.sections.featuredRegular} </span>
            <strong>{copy.sections.featuredBold}</strong>
          </h2>

          <div class="sk-case-rows" data-reveal-group="cases">
            {featuredOnHome.map((cs) => (
              <article
                key={cs.id}
                data-reveal-item="true"
                class={cs.isReversed ? "sk-case-row sk-case-row-reversed" : "sk-case-row"}
              >
                <div class="sk-case-visual">
                  <CaseStudyDiagram getKey={() => cs.diagramKey} />
                </div>

                <div class="sk-case-details">
                  <p class="sk-case-number">{cs.number}</p>
                  <div class="sk-meta-row">
                    <span class="sk-badge sk-badge-solid">{cs.statusLabel}</span>
                    <span class="sk-badge">{cs.category}</span>
                  </div>
                  <h3 class="sk-case-title">{cs.title}</h3>
                  <p class="sk-case-subtitle">{cs.subtitle}</p>
                  <p class="sk-case-desc">{cs.shortDescription}</p>
                  <a
                    href="/work"
                    ref={bindSafeHref(cs.href)}
                    class="sk-btn sk-btn-outline-inverse sk-btn-sm"
                    onClick={(e) => go(e, cs.href)}
                  >
                    <span>{copy.sections.readCaseStudy}</span>
                    <ExternalIcon />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "center", marginBlockStart: "3rem" }}>
            <a
              href="/work"
              ref={bindSafeHref(workPath)}
              class="sk-btn sk-btn-inverse"
              onClick={(e) => go(e, workPath)}
            >
              {copy.sections.viewAllWork}
            </a>
          </div>
        </div>
      </section>

      {/* 7. Technical Writing — 3 Recent DEV.to Articles */}
      <section class="sk-section" aria-labelledby="writing-heading">
        <div class="sk-container">
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "0.75rem", marginBlockEnd: "2.5rem" }}>
            <h2 id="writing-heading" class="sk-section-heading" style={{ margin: "0" }}>
              <span>{copy.sections.writingRegular} </span>
              <strong>{copy.sections.writingBold}</strong>
            </h2>
            <p class="sk-lead" style={{ textAlign: "center" }}>{copy.sections.writingIntro}</p>
          </div>

          <div class="sk-cards-grid-3" data-reveal-group="writing">
            {recentArticles.map((article) => (
              <article key={article.id} class="sk-card" data-reveal-item="true">
                <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                  <div class="sk-meta-row" style={{ fontSize: "0.8rem", color: "var(--sk-muted)" }}>
                    <span>{article.dateText}</span>
                    <span>·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <span
                    class={locale === "ar" ? "sk-badge" : "sk-hidden"}
                    style={{ alignSelf: "flex-start" }}
                  >
                    {copy.sections.articleLangBadge}
                  </span>
                  <h3 dir="ltr" style={{ textAlign: "start" }}>{article.title}</h3>
                  <p dir="ltr" style={{ textAlign: "start" }}>{article.description}</p>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                  <div class="sk-meta-row">
                    {article.topTags.map((tag) => (
                      <span key={tag.id} class="sk-tag">{tag.label}</span>
                    ))}
                  </div>
                  <a
                    href="https://dev.to/sanukhandev"
                    ref={bindSafeHref(article.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="sk-btn sk-btn-outline sk-btn-sm"
                  >
                    <span>{copy.sections.readOnDev}</span>
                    <ExternalIcon />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "center", marginBlockStart: "2.25rem" }}>
            <a
              href="/writing"
              ref={bindSafeHref(writingPath)}
              class="sk-btn sk-btn-outline"
              onClick={(e) => go(e, writingPath)}
            >
              {copy.sections.viewAllWriting}
            </a>
          </div>
        </div>
      </section>

      {/* 8. Open Source & Curated GitHub Repositories */}
      <section class="sk-section sk-section-subtle" aria-labelledby="oss-heading">
        <div class="sk-container">
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "0.75rem", marginBlockEnd: "2.5rem" }}>
            <h2 id="oss-heading" class="sk-section-heading" style={{ margin: "0" }}>
              <span>{copy.sections.openSourceRegular} </span>
              <strong>{copy.sections.openSourceBold}</strong>
            </h2>
            <p class="sk-lead" style={{ textAlign: "center" }}>{copy.sections.openSourceIntro}</p>
          </div>

          <div class="sk-cards-grid-2" data-reveal-group="oss">
            {repos.map((repo) => (
              <article key={repo.name} class="sk-card" data-reveal-item="true">
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
                    <h3 dir="ltr" style={{ fontFamily: "var(--sk-font-mono)" }}>{repo.name}</h3>
                    <div class="sk-meta-row">
                      <span class="sk-tag">{repo.language}</span>
                      <span class={repo.hasStars ? "sk-badge" : "sk-hidden"}>★ {repo.stars}</span>
                    </div>
                  </div>
                  <p dir="ltr" style={{ textAlign: "start" }}>{repo.description}</p>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem" }}>
                  <span style={{ fontSize: "0.8rem", color: "var(--sk-muted)" }}>
                    {repo.updatedText}
                  </span>
                  <div class="sk-meta-row">
                    <a
                      href="https://github.com/sanukhandev"
                      ref={bindSafeHref(repo.docsUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      class={repo.hasDocs ? "sk-btn sk-btn-outline sk-btn-sm" : "sk-hidden"}
                    >
                      {copy.sections.viewDocs}
                    </a>
                    <a
                      href="https://github.com/sanukhandev"
                      ref={bindSafeHref(repo.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      class="sk-btn sk-btn-primary sk-btn-sm"
                    >
                      <span>{copy.sections.viewOnGithub}</span>
                      <ExternalIcon />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Collaboration Areas */}
      <section class="sk-section" aria-labelledby="collab-heading">
        <div class="sk-container sk-collab-grid">
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <h2 id="collab-heading" class="sk-section-heading sk-section-heading-start" style={{ margin: "0" }}>
              <span>{copy.sections.collabRegular} </span>
              <strong>{copy.sections.collabBold}</strong>
            </h2>
            <p class="sk-lead">{copy.sections.collabIntro}</p>
          </div>

          <ul class="sk-collab-list">
            {collabItems.map((area) => (
              <li key={area.id} class="sk-collab-item">
                {area.text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 10. Contact Section */}
      <ContactSection locale={locale} />
    </div>
  );
}
