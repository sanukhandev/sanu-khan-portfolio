import { AboutBoyIllustration } from "../components/FigmaIllustrations";
import { EXPERIENCE } from "../data/experience";
import { pickText, UI_COPY } from "../data/i18n";
import { PERSON } from "../data/site";
import { SKILL_GROUPS } from "../data/skills";
import type { Locale } from "../data/types";

export interface AboutPageProps {
  readonly locale: Locale;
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

export function AboutPage(props: AboutPageProps) {
  const { locale } = props;
  const copy = UI_COPY[locale];

  const philosophyText = pickText(PERSON.philosophy, locale);
  const degreeText = pickText(PERSON.education.degree, locale);
  const institutionText = pickText(PERSON.education.institution, locale);
  const paragraphs = copy.aboutPage.paragraphs.map((text, idx) => ({ id: `p-${idx}`, text }));

  const experienceItems = EXPERIENCE.map((entry, idx) => ({
    id: entry.id,
    isElevated: idx === 0 || Boolean(entry.isParallel),
    isParallel: Boolean(entry.isParallel),
    monogram: EXPERIENCE_MONOGRAMS[entry.iconKey] ?? "EX",
    heading: `${pickText(entry.role, locale)} — ${entry.company}`,
    location: pickText(entry.location, locale),
    period: pickText(entry.period, locale),
    summary: pickText(entry.summary, locale),
    localizedHighlights: (locale === "ar" ? entry.highlights.ar : entry.highlights.en).map((text, bIdx) => ({
      id: `${entry.id}-b-${bIdx}`,
      text
    }))
  }));

  const skillGroups = SKILL_GROUPS.map((group) => ({
    id: group.id,
    title: pickText(group.title, locale),
    items: group.items.map((tech) => ({ id: `${group.id}-${tech}`, label: tech }))
  }));

  return (
    <div>
      {/* Personal Story */}
      <section class="sk-section" aria-labelledby="about-page-heading">
        <div class="sk-container sk-about-grid">
          <AboutBoyIllustration alt={locale === "ar" ? "رسم توضيحي شخصي لسانو خان" : "Monochrome portrait illustration"} />

          <div class="sk-prose">
            <h1 id="about-page-heading" class="sk-display sk-display-bold">
              {copy.aboutPage.title}
            </h1>
            <p style={{ fontWeight: "600", color: "var(--sk-fg)", fontSize: "1.05rem" }}>
              {copy.aboutPage.subtitle}
            </p>
            {paragraphs.map((paragraph) => (
              <p key={paragraph.id}>{paragraph.text}</p>
            ))}

            <div style={{ marginBlockStart: "1rem" }}>
              <h2 style={{ margin: "0 0 0.5rem", fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--sk-muted)" }}>
                {copy.sections.philosophyHeading}
              </h2>
              <blockquote class="sk-philosophy-quote" style={{ marginBlockStart: "0" }}>
                {philosophyText}
              </blockquote>
            </div>

            <div style={{ marginBlockStart: "1.25rem", padding: "1.25rem", border: "1.5px solid var(--sk-fg)", borderRadius: "var(--sk-radius-sm)" }}>
              <h2 style={{ margin: "0 0 0.35rem", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--sk-muted)" }}>
                {copy.sections.educationHeading}
              </h2>
              <p style={{ margin: "0", fontWeight: "700", color: "var(--sk-fg)" }}>
                {degreeText}
              </p>
              <p style={{ margin: "0.25rem 0 0", color: "var(--sk-muted)", fontSize: "0.925rem" }}>
                {institutionText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Professional Experience */}
      <section class="sk-section sk-section-dark sk-dark" aria-labelledby="full-experience-heading">
        <div class="sk-container">
          <h2 id="full-experience-heading" class="sk-section-heading">
            <span>{copy.sections.experienceRegular} </span>
            <strong>{copy.sections.experienceBold}</strong>
          </h2>

          <div class="sk-experience-list">
            {experienceItems.map((entry) => (
              <article
                key={entry.id}
                class={entry.isElevated ? "sk-experience-card sk-experience-card-elevated" : "sk-experience-card"}
              >
                <div class="sk-experience-header">
                  <div class="sk-experience-role-wrap">
                    <span class="sk-experience-monogram" aria-hidden="true">
                      {entry.monogram}
                    </span>
                    <div>
                      <div class="sk-meta-row" style={{ marginBlockEnd: "0.2rem" }}>
                        <h3 class="sk-experience-role">{entry.heading}</h3>
                        <span class={entry.isParallel ? "sk-badge sk-badge-solid" : "sk-hidden"}>
                          {copy.sections.parallelActivity}
                        </span>
                      </div>
                      <span style={{ fontSize: "0.85rem", color: "#a1a1aa" }}>
                        {entry.location}
                      </span>
                    </div>
                  </div>
                  <span class="sk-experience-period">{entry.period}</span>
                </div>

                <p class="sk-experience-summary">{entry.summary}</p>

                <ul class="sk-experience-bullets">
                  {entry.localizedHighlights.map((bullet) => (
                    <li key={bullet.id}>{bullet.text}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Technical Expertise */}
      <section class="sk-section" aria-labelledby="skills-matrix-heading">
        <div class="sk-container">
          <h2 id="skills-matrix-heading" class="sk-section-heading">
            <span>{copy.sections.skillsRegular} </span>
            <strong>{copy.sections.skillsBold}</strong>
          </h2>

          <div class="sk-skills-grid">
            {skillGroups.map((group) => (
              <article key={group.id} class="sk-skill-group">
                <h3>{group.title}</h3>
                <div class="sk-meta-row">
                  {group.items.map((tech) => (
                    <span key={tech.id} class="sk-tag" dir="ltr">
                      {tech.label}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
