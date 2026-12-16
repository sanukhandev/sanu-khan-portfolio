import { onMount } from "@zaakiyjs/core";
import { animateElement } from "@zaakiyjs/motion";
import { signal } from "@zaakiyjs/signals";
import { UI_COPY } from "../data/i18n";
import { PERSON } from "../data/site";
import type { ParsedRoute, RouteKind } from "../data/types";
import { buildPath, switchLocalePath } from "../router/routes";
import { DownloadIcon, MenuIcon } from "./Icons";
import { bindSafeHref } from "./SafeLink";

export interface NavbarProps {
  readonly route: ParsedRoute;
  readonly onNavigate: (path: string) => void;
}

export function Navbar(props: NavbarProps) {
  const { route, onNavigate } = props;
  const copy = UI_COPY[route.locale];
  const menuOpen = signal(false);

  const toggleMenu = () => {
    const next = !menuOpen.value;
    menuOpen.value = next;
    if (next && typeof document !== "undefined") {
      const drawer = document.getElementById("sk-mobile-drawer");
      if (drawer) {
        animateElement(drawer, {
          keyframes: [
            { opacity: 0, transform: "translateY(-6px)" },
            { opacity: 1, transform: "translateY(0px)" }
          ],
          duration: 160,
          easing: "cubic-bezier(0.2, 0, 0, 1)",
          reducedMotion: "respect"
        });
      }
    }
  };

  const go = (event: MouseEvent, path: string) => {
    event.preventDefault();
    menuOpen.value = false;
    onNavigate(path);
  };

  const handleLangSwitch = () => {
    menuOpen.value = false;
    const targetLocale = route.locale === "en" ? "ar" : "en";
    onNavigate(switchLocalePath(route, targetLocale));
  };

  onMount(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menuOpen.value) {
        menuOpen.value = false;
        const trigger = document.getElementById("sk-menu-trigger");
        if (trigger instanceof HTMLElement) trigger.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  });

  const homePath = buildPath(route.locale, "home");
  const navItems: { kind: RouteKind; label: string; href: string; active: boolean }[] = [
    { kind: "home", label: copy.nav.home, href: homePath, active: route.kind === "home" },
    { kind: "about", label: copy.nav.about, href: buildPath(route.locale, "about"), active: route.kind === "about" },
    { kind: "work", label: copy.nav.work, href: buildPath(route.locale, "work"), active: route.kind === "work" || route.kind === "case-study" },
    { kind: "writing", label: copy.nav.writing, href: buildPath(route.locale, "writing"), active: route.kind === "writing" },
    { kind: "contact", label: copy.nav.contact, href: buildPath(route.locale, "contact"), active: route.kind === "contact" }
  ];

  return (
    <header class="sk-header">
      <a class="sk-skip-link" href="#main-content">
        {copy.skipToContent}
      </a>
      <div class="sk-container sk-header-inner">
        <a
          href="/"
          ref={bindSafeHref(homePath)}
          class="sk-brand"
          onClick={(e) => go(e, homePath)}
        >
          <span class="sk-brand-badge" aria-hidden="true">SK</span>
          <span>{route.locale === "ar" ? PERSON.name.ar : PERSON.name.en}</span>
        </a>

        <nav class="sk-nav-links" aria-label={route.locale === "ar" ? "التنقل الرئيسي" : "Primary navigation"}>
          {navItems.map((item) => (
            <a
              key={item.kind}
              href="/"
              ref={bindSafeHref(item.href)}
              class={item.active ? "sk-nav-link sk-nav-link-active" : "sk-nav-link"}
              aria-current={item.active ? "page" : undefined}
              onClick={(e) => go(e, item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div class="sk-header-actions">
          <button
            type="button"
            class="sk-lang-btn"
            aria-label={copy.nav.switchLangAria}
            onClick={handleLangSwitch}
          >
            {copy.nav.switchLang}
          </button>

          <a
            href="/Sanu-Khan-Resume.pdf"
            download="Sanu-Khan-Resume.pdf"
            class="sk-btn sk-btn-primary sk-btn-sm sk-header-resume"
          >
            <span>{copy.nav.resume}</span>
            <DownloadIcon />
          </a>

          <button
            id="sk-menu-trigger"
            type="button"
            class="sk-menu-toggle"
            aria-expanded={menuOpen.value ? "true" : "false"}
            aria-controls="sk-mobile-drawer"
            aria-label={menuOpen.value ? copy.nav.menuClose : copy.nav.menuOpen}
            onClick={toggleMenu}
          >
            <MenuIcon open={false} />
          </button>
        </div>
      </div>

      <div
        id="sk-mobile-drawer"
        class={menuOpen.value ? "sk-mobile-drawer sk-mobile-drawer-open" : "sk-mobile-drawer"}
      >
        <div class="sk-container sk-mobile-nav">
          {navItems.map((item) => (
            <a
              key={`mob-${item.kind}`}
              href="/"
              ref={bindSafeHref(item.href)}
              class={item.active ? "sk-nav-link sk-nav-link-active" : "sk-nav-link"}
              aria-current={item.active ? "page" : undefined}
              onClick={(e) => go(e, item.href)}
            >
              {item.label}
            </a>
          ))}
          <div style={{ paddingBlockStart: "0.75rem" }}>
            <a
              href="/Sanu-Khan-Resume.pdf"
              download="Sanu-Khan-Resume.pdf"
              class="sk-btn sk-btn-primary sk-btn-sm"
            >
              <span>{copy.nav.resume}</span>
              <DownloadIcon />
            </a>
          </div>
        </div>
      </div>
      <div class="sk-scroll-track" aria-hidden="true">
        <div id="sk-scroll-progress" class="sk-scroll-progress" />
      </div>
    </header>
  );
}
