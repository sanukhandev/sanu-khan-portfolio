import { signal } from "@zaakiyjs/signals";
import { CaseStudyDiagram } from "../components/FigmaIllustrations";
import { ExternalIcon } from "../components/Icons";
import { bindSafeHref } from "../components/SafeLink";
import { PROJECT_ARCHIVE } from "../data/archive";
import { CASE_STUDIES } from "../data/case-studies";
import { pickText, STATUS_LABELS, UI_COPY } from "../data/i18n";
import type { Locale } from "../data/types";
import { buildPath } from "../router/routes";

export interface WorkPageProps {
  readonly locale: Locale;
  readonly onNavigate: (path: string) => void;
}

export function WorkPage(props: WorkPageProps) {
  const { locale, onNavigate } = props;
  const copy = UI_COPY[locale];
  const selectedCategory = signal<string>("all");

  const caseStudies = CASE_STUDIES.map((cs, idx) => ({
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

  const archiveCategories = PROJECT_ARCHIVE.map((cat) => ({
    id: cat.id,
    title: pickText(cat.title, locale),
    description: pickText(cat.description, locale),
    items: cat.items.map((item) => ({
      id: item.id,
      name: pickText(item.name, locale),
      description: pickText(item.description, locale),
      statusLabel: pickText(STATUS_LABELS[item.status], locale),
      stack: item.stack.map((tech) => ({ id: `${item.id}-${tech}`, label: tech })),
      hasCaseStudy: Boolean(item.caseStudySlug),
      caseStudyHref: item.caseStudySlug ? buildPath(locale, "case-study", item.caseStudySlug) : buildPath(locale, "work"),
      hasPublicUrl: Boolean(item.publicUrl),
      publicUrl: item.publicUrl ?? "https://github.com/sanukhandev"
    }))
  }));

  const go = (event: MouseEvent, path: string) => {
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      {/* All 8 Featured Engineering Case Studies */}
      <section class="sk-section sk-section-dark sk-dark" aria-labelledby="work-featured-heading">
        <div class="sk-container">
          <h1 id="work-featured-heading" class="sk-section-heading">
            <span>{copy.sections.featuredRegular} </span>
            <strong>{copy.sections.featuredBold}</strong>
          </h1>

          <div class="sk-case-rows">
            {caseStudies.map((cs) => (
              <article
                key={cs.id}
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
                  <h2 class="sk-case-title">{cs.title}</h2>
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
        </div>
      </section>

      {/* Broader Categorized Project Archive */}
      <section class="sk-section" aria-labelledby="archive-heading">
        <div class="sk-container">
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "0.75rem", marginBlockEnd: "2rem" }}>
            <h2 id="archive-heading" class="sk-section-heading" style={{ margin: "0" }}>
              <span>{copy.sections.archiveRegular} </span>
              <strong>{copy.sections.archiveBold}</strong>
            </h2>
            <p class="sk-lead" style={{ textAlign: "center" }}>{copy.sections.archiveIntro}</p>
          </div>

          <div class="sk-filter-bar" role="group" aria-label={copy.sections.archiveBold}>
            <button
              type="button"
              class={selectedCategory.value === "all" ? "sk-filter-chip sk-filter-chip-active" : "sk-filter-chip"}
              onClick={() => {
                selectedCategory.value = "all";
              }}
            >
              {copy.sections.allCategories}
            </button>
            {archiveCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                class={selectedCategory.value === cat.id ? "sk-filter-chip sk-filter-chip-active" : "sk-filter-chip"}
                onClick={() => {
                  selectedCategory.value = cat.id;
                }}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>
            {archiveCategories.map((category) => (
              <div
                key={`cat-sec-${category.id}`}
                class={
                  selectedCategory.value === "all" || selectedCategory.value === category.id
                    ? ""
                    : "sk-hidden"
                }
              >
                <div style={{ marginBlockEnd: "1.25rem", borderBlockEnd: "2px solid var(--sk-fg)", paddingBlockEnd: "0.65rem" }}>
                  <h3 style={{ margin: "0", fontSize: "1.35rem", fontWeight: "800" }}>
                    {category.title}
                  </h3>
                  <p class="sk-lead" style={{ marginBlockStart: "0.35rem", fontSize: "0.925rem" }}>
                    {category.description}
                  </p>
                </div>

                <div class="sk-cards-grid-2">
                  {category.items.map((item) => (
                    <article key={item.id} class="sk-card">
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.7rem" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.75rem", flexWrap: "wrap" }}>
                          <h4 style={{ margin: "0", fontSize: "1.05rem", fontWeight: "700" }}>
                            {item.name}
                          </h4>
                          <span class="sk-badge">{item.statusLabel}</span>
                        </div>
                        <p>{item.description}</p>
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                        <div class="sk-meta-row">
                          {item.stack.map((tech) => (
                            <span key={tech.id} class="sk-tag" dir="ltr">{tech.label}</span>
                          ))}
                        </div>
                        <div class="sk-meta-row">
                          <a
                            href="/work"
                            ref={bindSafeHref(item.caseStudyHref)}
                            class={item.hasCaseStudy ? "sk-btn sk-btn-primary sk-btn-sm" : "sk-hidden"}
                            onClick={(e) => go(e, item.caseStudyHref)}
                          >
                            {copy.sections.readCaseStudy}
                          </a>
                          <a
                            href="https://github.com/sanukhandev"
                            ref={bindSafeHref(item.publicUrl)}
                            target="_blank"
                            rel="noopener noreferrer"
                            class={item.hasPublicUrl ? "sk-btn sk-btn-outline sk-btn-sm" : "sk-hidden"}
                          >
                            <span>GitHub</span>
                            <ExternalIcon />
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
