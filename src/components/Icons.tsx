export function SocialIcon({ getId }: { getId: () => "github" | "linkedin" | "dev" | "instagram" }) {
  const id = getId();
  if (id === "github") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-1.94c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13v3.16c0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
      </svg>
    );
  }
  if (id === "linkedin") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4.98 3.5a2.49 2.49 0 1 0 0 4.98 2.49 2.49 0 0 0 0-4.98zM3 9h4v12H3V9zm7 0h3.8v1.64h.05c.53-1 1.83-2.05 3.76-2.05 4.02 0 4.77 2.65 4.77 6.09V21h-4v-5.6c0-1.33-.02-3.05-1.86-3.05-1.86 0-2.14 1.45-2.14 2.95V21h-4V9z" />
      </svg>
    );
  }
  if (id === "dev") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M2 4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H2zm4.8 4.5c1.6 0 2.7 1.1 2.7 3.5s-1.1 3.5-2.7 3.5H4.5v-7h2.3zm-.2 1.5h-.7v4h.7c.9 0 1.4-.6 1.4-2s-.5-2-1.4-2zm4.2-1.5h3.8V10h-2.3v1.2h1.9v1.5h-1.9V14h2.3v1.5h-3.8v-7zm4.6 0h1.6l1.1 4.4 1.1-4.4h1.6l-1.9 7h-1.6l-1.9-7z" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ExpertiseIcon({ getKey }: { getKey: () => "architecture" | "ai" | "integration" | "cloud" | "fullstack" | "opensource" }) {
  const iconKey = getKey();
  if (iconKey === "architecture") {
    return (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <rect x="4" y="4" width="11" height="11" />
        <rect x="21" y="4" width="11" height="11" />
        <rect x="12.5" y="21" width="11" height="11" />
        <path d="M15 9.5h6M9.5 15v3a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3v-3M18 18v3" />
      </svg>
    );
  }
  if (iconKey === "ai") {
    return (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <circle cx="18" cy="18" r="6" />
        <circle cx="6" cy="8" r="2.5" />
        <circle cx="30" cy="8" r="2.5" />
        <circle cx="6" cy="28" r="2.5" />
        <circle cx="30" cy="28" r="2.5" />
        <path d="M8 10l5.5 4M28 10l-5.5 4M8 26l5.5-4M28 26l-5.5-4" />
      </svg>
    );
  }
  if (iconKey === "integration") {
    return (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <rect x="3" y="12" width="9" height="12" />
        <rect x="24" y="12" width="9" height="12" />
        <path d="M12 16h12M20 12l4 4-4 4M24 20H12M16 16l-4 4 4 4" />
      </svg>
    );
  }
  if (iconKey === "cloud") {
    return (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <path d="M10 26h17a6 6 0 0 0 1-11.9A8 8 0 0 0 12.6 12 5.5 5.5 0 0 0 10 26z" />
        <path d="M14 31h8M18 26v5" />
      </svg>
    );
  }
  if (iconKey === "fullstack") {
    return (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <rect x="4" y="6" width="28" height="20" />
        <path d="M4 12h28M12 30h12M18 26v4M13 17l-3 2.5 3 2.5M23 17l3 2.5-3 2.5M19.5 16l-3 7" />
      </svg>
    );
  }
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <circle cx="18" cy="18" r="13" />
      <path d="M14 14l-4 4 4 4M22 14l4 4-4 4M19.5 12.5l-3 11" />
    </svg>
  );
}

export function DownloadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M10 3v10m0 0l-4-4m4 4l4-4M3 16.5h14" />
    </svg>
  );
}

export function ExternalIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M11 3h6v6M17 3l-8 8M15 11v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" />
    </svg>
  );
}

export function MenuIcon({ open }: { open: boolean }) {
  if (open) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
        <path d="M6 6l12 12M18 6L6 18" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}
