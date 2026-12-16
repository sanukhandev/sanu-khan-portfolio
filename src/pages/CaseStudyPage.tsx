import { CaseStudyDiagram } from "../components/FigmaIllustrations";
import { ExternalIcon } from "../components/Icons";
import { bindSafeHref } from "../components/SafeLink";
import { CASE_STUDIES } from "../data/case-studies";
import { getProjectByAnySlug } from "../data/legacy-projects";
import { formatLocalizedDate, getRelatedArticles } from "../data/content-feeds";
import { pickText, STATUS_LABELS, UI_COPY } from "../data/i18n";
import type { Locale } from "../data/types";
import { buildPath } from "../router/routes";

export interface CaseStudyPageProps {
  readonly slug: string;
  readonly locale: Locale;
  readonly onNavigate: (path: string) => void;
}

export function CaseStudyPage(props: CaseStudyPageProps) {
  const { slug, locale, onNavigate } = props;
  const copy = UI_COPY[locale];
  const cs = getProjectByAnySlug(slug) ?? CASE_STUDIES[0]!;
  const currentIdx = CASE_STUDIES.findIndex((c) => c.slug === cs.slug);
  const prevStudy = currentIdx > 0 ? CASE_STUDIES[currentIdx - 1] : undefined;
  const nextStudy = currentIdx >= 0 && currentIdx < CASE_STUDIES.length - 1 ? CASE_STUDIES[currentIdx + 1] : undefined;

  const workPath = buildPath(locale, "work");
  const statusLabel = pickText(STATUS_LABELS[cs.status], locale);
  const categoryLabel = pickText(cs.category, locale);
  const titleText = pickText(cs.title, locale);
  const subtitleText = pickText(cs.subtitle, locale);
  const overviewText = pickText(cs.overview, locale);
  const hasPersonalNote = Boolean(cs.personalNote);
  const personalNoteText = cs.personalNote ? pickText(cs.personalNote, locale) : "";
  const problemText = pickText(cs.businessProblem, locale);
  const roleText = pickText(cs.roleAndContribution, locale);
  const architectureSummaryText = pickText(cs.architectureSummary, locale);
  const statusNoteText = pickText(cs.statusNote, locale);

  const requirements = (locale === "ar" ? cs.requirements.ar : cs.requirements.en).map((text, idx) => ({ id: `req-${idx}`, text }));
  const technicalApproach = (locale === "ar" ? cs.technicalApproach.ar : cs.technicalApproach.en).map((text, idx) => ({ id: `app-${idx}`, text }));
  const keyDecisions = (locale === "ar" ? cs.keyDecisions.ar : cs.keyDecisions.en).map((text, idx) => ({ id: `dec-${idx}`, text }));
  const challenges = (locale === "ar" ? cs.challengesAndTradeoffs.ar : cs.challengesAndTradeoffs.en).map((text, idx) => ({ id: `ch-${idx}`, text }));
  const outcomes = (locale === "ar" ? cs.outcomes.ar : cs.outcomes.en).map((text, idx) => ({ id: `out-${idx}`, text }));

  const flowSteps = cs.architectureFlow.map((step, idx) => ({
    id: `flow-${idx}`,
    label: pickText(step.label, locale),
    hasDetail: Boolean(step.detail),
    detail: step.detail ? pickText(step.detail, locale) : "",
    hasNext: idx < cs.architectureFlow.length - 1
  }));

  const relatedArticles = getRelatedArticles(cs.relatedArticleTags, 3).map((article) => ({
    id: `rel-${article.id}`,
    title: article.title,
    url: article.url,
    meta: `${formatLocalizedDate(article.publishedAt, locale)} · ${article.readingTimeMinutes} ${copy.sections.minRead}`
  }));

  const techItems = cs.techStack.map((tech) => ({ id: `st-${tech}`, label: tech }));
  const publicLinks = cs.publicLinks.map((link) => ({
    url: link.url,
    label: pickText(link.label, locale)
  }));

  const hasPrev = Boolean(prevStudy);
  const prevHref = prevStudy ? buildPath(locale, "case-study", prevStudy.slug) : workPath;
  const prevLabel = prevStudy ? `← ${copy.caseStudy.prevCaseStudy}: ${pickText(prevStudy.title, locale)}` : "";

  const hasNext = Boolean(nextStudy);
  const nextHref = nextStudy ? buildPath(locale, "case-study", nextStudy.slug) : workPath;
  const nextLabel = nextStudy ? `${copy.caseStudy.nextCaseStudy}: ${pickText(nextStudy.title, locale)} →` : "";

  const go = (event: MouseEvent, path: string) => {
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <article>
      <header class="sk-cs-hero sk-dark">
        <div class="sk-container" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <div>
            <a
              href="/work"
              ref={bindSafeHref(workPath)}
              class="sk-btn sk-btn-outline-inverse sk-btn-sm"
              onClick={(e) => go(e, workPath)}
            >
              ← {copy.caseStudy.backToWork}
            </a>
          </div>

          <div class="sk-meta-row">
            <span class="sk-badge sk-badge-solid">{cs.number}</span>
            <span class="sk-badge sk-badge-solid">{statusLabel}</span>
            <span class="sk-badge">{categoryLabel}</span>
          </div>

          <h1 class="sk-display sk-display-bold" style={{ color: "#ffffff" }}>
            {titleText}
          </h1>
          <p style={{ margin: "0", fontSize: "clamp(1.1rem, 2vw, 1.35rem)", color: "#d4d4d8", maxWidth: "62ch" }}>
            {subtitleText}
          </p>

          <div class="sk-case-visual" style={{ maxWidth: "760px" }}>
            <CaseStudyDiagram getKey={() => cs.diagramKey} />
          </div>
        </div>
      </header>

      <section class="sk-section">
        <div class="sk-container">
          <div class="sk-cs-body">
            <div class="sk-cs-main">
              <div class="sk-cs-block">
                <h2>{copy.caseStudy.overview}</h2>
                <p>{overviewText}</p>
              </div>

              <div class={hasPersonalNote ? "sk-cs-block" : "sk-hidden"}>
                <h2>{copy.caseStudy.personalStory}</h2>
                <blockquote class="sk-philosophy-quote" style={{ marginBlockStart: "0" }}>
                  {personalNoteText}
                </blockquote>
              </div>

              <div class="sk-cs-block">
                <h2>{copy.caseStudy.problem}</h2>
                <p>{problemText}</p>
              </div>

              <div class="sk-cs-block">
                <h2>{copy.caseStudy.role}</h2>
                <p>{roleText}</p>
              </div>

              <div class="sk-cs-block">
                <h2>{copy.caseStudy.requirements}</h2>
                <ul>
                  {requirements.map((req) => (
                    <li key={req.id}>{req.text}</li>
                  ))}
                </ul>
              </div>

              <div class="sk-cs-block">
                <h2>{copy.caseStudy.architecture}</h2>
                <p>{architectureSummaryText}</p>
                <div class="sk-flow" aria-label={copy.caseStudy.architecture}>
                  {flowSteps.map((entry) => (
                    <div key={entry.id} class="sk-flow-step">
                      <div class="sk-flow-box">
                        <div class="sk-flow-label">{entry.label}</div>
                        <div class={entry.hasDetail ? "sk-flow-detail" : "sk-hidden"}>
                          {entry.detail}
                        </div>
                      </div>
                      <span class={entry.hasNext ? "sk-flow-arrow" : "sk-hidden"} aria-hidden="true">→</span>
                    </div>
                  ))}
                </div>
              </div>

              <div class="sk-cs-block">
                <h2>{copy.caseStudy.approach}</h2>
                <ul>
                  {technicalApproach.map((item) => (
                    <li key={item.id}>{item.text}</li>
                  ))}
                </ul>
              </div>

              <div class="sk-cs-block">
                <h2>{copy.caseStudy.decisions}</h2>
                <ul>
                  {keyDecisions.map((item) => (
                    <li key={item.id}>{item.text}</li>
                  ))}
                </ul>
              </div>

              <div class="sk-cs-block">
                <h2>{copy.caseStudy.challenges}</h2>
                <ul>
                  {challenges.map((item) => (
                    <li key={item.id}>{item.text}</li>
                  ))}
                </ul>
              </div>

              <div class="sk-cs-block">
                <h2>{copy.caseStudy.outcomes}</h2>
                <ul>
                  {outcomes.map((item) => (
                    <li key={item.id}>{item.text}</li>
                  ))}
                </ul>
              </div>

              <div class={relatedArticles.length > 0 ? "sk-cs-block" : "sk-hidden"}>
                <h2>{copy.caseStudy.relatedArticles}</h2>
                <div class="sk-cards-grid-2" style={{ marginBlockStart: "1rem" }}>
                  {relatedArticles.map((article) => (
                    <div key={article.id} class="sk-card">
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                        <span style={{ fontSize: "0.8rem", color: "var(--sk-muted)" }}>
                          {article.meta}
                        </span>
                        <h3 dir="ltr" style={{ fontSize: "1rem", textAlign: "start" }}>{article.title}</h3>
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
                  ))}
                </div>
              </div>
            </div>

            <aside class="sk-cs-sidebar">
              <div class="sk-cs-sidecard">
                <h3>{copy.caseStudy.status}</h3>
                <span class="sk-badge sk-badge-solid" style={{ marginBlockEnd: "0.75rem" }}>
                  {statusLabel}
                </span>
                <p style={{ margin: "0", fontSize: "0.9rem", lineHeight: "1.6", color: "var(--sk-muted)" }}>
                  {statusNoteText}
                </p>
              </div>

              <div class="sk-cs-sidecard">
                <h3>{copy.caseStudy.stack}</h3>
                <div class="sk-meta-row">
                  {techItems.map((tech) => (
                    <span key={tech.id} class="sk-tag" dir="ltr">{tech.label}</span>
                  ))}
                </div>
              </div>

              <div class={publicLinks.length > 0 ? "sk-cs-sidecard" : "sk-hidden"}>
                <h3>{copy.caseStudy.links}</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                  {publicLinks.map((link) => (
                    <a
                      key={link.url}
                      href="https://github.com/sanukhandev"
                      ref={bindSafeHref(link.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      class="sk-btn sk-btn-outline sk-btn-sm"
                    >
                      <span>{link.label}</span>
                      <ExternalIcon />
                    </a>
                  ))}
                </div>
              </div>
            </aside>
          </div>

          <nav class="sk-cs-nav" aria-label={locale === "ar" ? "التنقل بين دراسات الحالة" : "Case study navigation"}>
            <div>
              <a
                href="/work"
                ref={bindSafeHref(prevHref)}
                class={hasPrev ? "sk-btn sk-btn-outline" : "sk-hidden"}
                onClick={(e) => go(e, prevHref)}
              >
                {prevLabel}
              </a>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <a
                href="/work"
                ref={bindSafeHref(nextHref)}
                class={hasNext ? "sk-btn sk-btn-primary" : "sk-hidden"}
                onClick={(e) => go(e, nextHref)}
              >
                {nextLabel}
              </a>
            </div>
          </nav>
        </div>
      </section>
    </article>
  );
}
