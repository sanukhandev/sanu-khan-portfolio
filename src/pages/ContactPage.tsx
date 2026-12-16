import { ContactSection } from "../components/ContactSection";
import { pickText, UI_COPY } from "../data/i18n";
import { COLLABORATION_AREAS } from "../data/site";
import type { Locale } from "../data/types";

export interface ContactPageProps {
  readonly locale: Locale;
}

export function ContactPage(props: ContactPageProps) {
  const { locale } = props;
  const copy = UI_COPY[locale];
  const collabItems = COLLABORATION_AREAS.map((area) => ({
    id: `cp-${area.en}`,
    text: pickText(area, locale)
  }));

  return (
    <div>
      <ContactSection locale={locale} />

      <section class="sk-section sk-section-subtle" aria-labelledby="contact-collab-heading">
        <div class="sk-container sk-collab-grid">
          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            <h2 id="contact-collab-heading" class="sk-section-heading sk-section-heading-start" style={{ margin: "0" }}>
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
    </div>
  );
}
