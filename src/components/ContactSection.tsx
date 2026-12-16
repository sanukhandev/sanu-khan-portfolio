import { signal } from "@zaakiyjs/signals";
import { UI_COPY } from "../data/i18n";
import { PERSON, SOCIAL_LINKS } from "../data/site";
import type { Locale } from "../data/types";
import { SocialIcon } from "./Icons";
import { bindSafeHref } from "./SafeLink";

export interface ContactSectionProps {
  readonly locale: Locale;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection(props: ContactSectionProps) {
  const { locale } = props;
  const copy = UI_COPY[locale].contact;

  const name = signal("");
  const email = signal("");
  const subject = signal("");
  const message = signal("");
  const website = signal("");
  let formStartedAt = Date.now();
  const submitting = signal(false);
  const statusKind = signal<"idle" | "error" | "success" | "mailto">("idle");
  const statusMessage = signal("");

  const openMailtoFallback = () => {
    const mailSubject = encodeURIComponent(
      subject.value.trim() || `Portfolio enquiry from ${name.value.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${name.value.trim()}\nEmail: ${email.value.trim()}\n\n${message.value.trim()}`
    );
    if (typeof window !== "undefined") {
      window.location.href = `mailto:${PERSON.email}?subject=${mailSubject}&body=${mailBody}`;
    }
    statusKind.value = "mailto";
    statusMessage.value = copy.mailtoFallbackNote;
  };

  const handleSubmit = async (event: Event) => {
    event.preventDefault();
    const trimmedName = name.value.trim();
    const trimmedEmail = email.value.trim();
    const trimmedSubject = subject.value.trim();
    const trimmedMessage = message.value.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      statusKind.value = "error";
      statusMessage.value = copy.validationRequired;
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      statusKind.value = "error";
      statusMessage.value = copy.validationEmail;
      return;
    }

    submitting.value = true;
    statusKind.value = "idle";
    statusMessage.value = "";

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
          website: website.value,
          startedAt: formStartedAt
        })
      });

      if (response.status === 501 || response.status === 404) {
        openMailtoFallback();
        return;
      }

      if (!response.ok) {
        const errData = (await response.json().catch(() => ({}))) as { error?: string };
        statusKind.value = "error";
        statusMessage.value = errData.error || copy.errorGeneric;
        return;
      }

      statusKind.value = "success";
      statusMessage.value = copy.sentSuccess;
      name.value = "";
      email.value = "";
      subject.value = "";
      message.value = "";
      website.value = "";
      formStartedAt = Date.now();
    } catch {
      openMailtoFallback();
    } finally {
      submitting.value = false;
    }
  };

  return (
    <section id="contact" class="sk-section" aria-labelledby="contact-heading">
      <div class="sk-container sk-contact-grid">
        <form class="sk-form" onSubmit={handleSubmit} noValidate>
          <div class="sk-hp-field" aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website.value}
              onInput={(e) => {
                website.value = (e.currentTarget as HTMLInputElement).value;
              }}
            />
          </div>

          <div class="sk-field">
            <label class="sk-label" htmlFor="contact-name">{copy.nameLabel}</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              class="sk-input"
              required
              autoComplete="name"
              placeholder={copy.nameLabel}
              value={name.value}
              onInput={(e) => {
                name.value = (e.currentTarget as HTMLInputElement).value;
              }}
            />
          </div>

          <div class="sk-field">
            <label class="sk-label" htmlFor="contact-email">{copy.emailLabel}</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              class="sk-input"
              required
              autoComplete="email"
              placeholder={copy.emailLabel}
              value={email.value}
              onInput={(e) => {
                email.value = (e.currentTarget as HTMLInputElement).value;
              }}
            />
          </div>

          <div class="sk-field">
            <label class="sk-label" htmlFor="contact-subject">{copy.subjectLabel}</label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              class="sk-input"
              placeholder={copy.subjectLabel}
              value={subject.value}
              onInput={(e) => {
                subject.value = (e.currentTarget as HTMLInputElement).value;
              }}
            />
          </div>

          <div class="sk-field">
            <label class="sk-label" htmlFor="contact-message">{copy.messageLabel}</label>
            <textarea
              id="contact-message"
              name="message"
              class="sk-textarea"
              required
              placeholder={copy.messageLabel}
              value={message.value}
              onInput={(e) => {
                message.value = (e.currentTarget as HTMLTextAreaElement).value;
              }}
            />
          </div>

          <div
            role="status"
            aria-live="polite"
            class={
              statusKind.value === "error"
                ? "sk-form-status sk-form-status-error"
                : statusKind.value === "idle"
                  ? ""
                  : "sk-form-status"
            }
          >
            {statusMessage.value}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center" }}>
            <button
              type="submit"
              class="sk-btn sk-btn-primary"
              disabled={submitting.value}
            >
              {submitting.value ? copy.sendingButton : copy.submitButton}
            </button>

            <div class="sk-social-row">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={`contact-${item.id}`}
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
        </form>

        <div class="sk-contact-direct">
          <h2 id="contact-heading" class="sk-display sk-display-bold">
            <span>{copy.headingLine1Start} </span>
            <span class="sk-outlined">{copy.headingLine1Outlined}</span>
            <span> {copy.headingLine1End}</span>
            <br />
            <span>{copy.headingLine2}</span>
          </h2>

          <p class="sk-lead">{copy.intro}</p>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBlockStart: "0.5rem" }}>
            <a href="mailto:hello@sanukhan.dev" class="sk-contact-link" dir="ltr">
              {PERSON.email}
            </a>
            <a href="tel:+971563860850" class="sk-contact-link" dir="ltr">
              {PERSON.phoneDisplay}
            </a>
            <p style={{ margin: "0", color: "var(--sk-muted)", fontSize: "0.95rem" }}>
              {locale === "ar" ? PERSON.location.ar : PERSON.location.en}
            </p>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginBlockStart: "0.5rem" }}>
            <a href="mailto:hello@sanukhan.dev" class="sk-btn sk-btn-outline sk-btn-sm">
              {copy.directEmailButton}
            </a>
            <a
              href="https://wa.me/971563860850"
              target="_blank"
              rel="noopener noreferrer"
              class="sk-btn sk-btn-outline sk-btn-sm"
            >
              {copy.whatsappLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
