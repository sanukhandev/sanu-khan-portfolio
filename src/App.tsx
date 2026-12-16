import { onMount } from "@zaakiyjs/core";
import { mount } from "@zaakiyjs/dom";
import { effect, signal } from "@zaakiyjs/signals";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import type { ParsedRoute } from "./data/types";
import { AboutPage } from "./pages/AboutPage";
import { CaseStudyPage } from "./pages/CaseStudyPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { WorkPage } from "./pages/WorkPage";
import { WritingPage } from "./pages/WritingPage";
import { parseRoute, saveLocalePreference } from "./router/routes";
import { syncDocumentHead } from "./seo/head";

function getInitialRoute(): ParsedRoute {
  if (typeof window === "undefined") {
    return parseRoute("/");
  }
  return parseRoute(window.location.pathname);
}

function mountRouteView(
  outlet: HTMLElement,
  current: ParsedRoute,
  navigate: (path: string) => void
): { dispose: () => void } {
  if (current.kind === "about") {
    return mount(
      () => (
        <div class="sk-shell">
          <Navbar route={current} onNavigate={navigate} />
          <main id="main-content" tabIndex={-1}>
            <AboutPage locale={current.locale} />
          </main>
          <Footer locale={current.locale} />
        </div>
      ),
      outlet
    );
  }

  if (current.kind === "work") {
    return mount(
      () => (
        <div class="sk-shell">
          <Navbar route={current} onNavigate={navigate} />
          <main id="main-content" tabIndex={-1}>
            <WorkPage locale={current.locale} onNavigate={navigate} />
          </main>
          <Footer locale={current.locale} />
        </div>
      ),
      outlet
    );
  }

  if (current.kind === "case-study") {
    return mount(
      () => (
        <div class="sk-shell">
          <Navbar route={current} onNavigate={navigate} />
          <main id="main-content" tabIndex={-1}>
            <CaseStudyPage
              slug={current.slug ?? "zaakiyjs"}
              locale={current.locale}
              onNavigate={navigate}
            />
          </main>
          <Footer locale={current.locale} />
        </div>
      ),
      outlet
    );
  }

  if (current.kind === "writing") {
    return mount(
      () => (
        <div class="sk-shell">
          <Navbar route={current} onNavigate={navigate} />
          <main id="main-content" tabIndex={-1}>
            <WritingPage locale={current.locale} />
          </main>
          <Footer locale={current.locale} />
        </div>
      ),
      outlet
    );
  }

  if (current.kind === "contact") {
    return mount(
      () => (
        <div class="sk-shell">
          <Navbar route={current} onNavigate={navigate} />
          <main id="main-content" tabIndex={-1}>
            <ContactPage locale={current.locale} />
          </main>
          <Footer locale={current.locale} />
        </div>
      ),
      outlet
    );
  }

  return mount(
    () => (
      <div class="sk-shell">
        <Navbar route={current} onNavigate={navigate} />
        <main id="main-content" tabIndex={-1}>
          <HomePage locale={current.locale} onNavigate={navigate} />
        </main>
        <Footer locale={current.locale} />
      </div>
    ),
    outlet
  );
}

export function App() {
  const route = signal<ParsedRoute>(getInitialRoute());

  const navigate = (targetPath: string) => {
    const parsed = parseRoute(targetPath);
    saveLocalePreference(parsed.locale);
    if (typeof window !== "undefined" && window.location.pathname !== parsed.pathname) {
      window.history.pushState(null, "", parsed.pathname);
    }
    route.value = parsed;
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  onMount(() => {
    const handlePopState = () => {
      const parsed = parseRoute(window.location.pathname);
      saveLocalePreference(parsed.locale);
      route.value = parsed;
    };
    window.addEventListener("popstate", handlePopState);

    let mountedHandle: { dispose: () => void } | null = null;
    const stopEffect = effect(() => {
      const current = route.value;
      syncDocumentHead(current);

      const outlet = document.getElementById("sk-app-shell");
      if (!outlet) return;

      if (mountedHandle) {
        mountedHandle.dispose();
        mountedHandle = null;
      }
      outlet.textContent = "";

      mountedHandle = mountRouteView(outlet, current, navigate);
    });

    return () => {
      window.removeEventListener("popstate", handlePopState);
      stopEffect.dispose();
      if (mountedHandle) {
        mountedHandle.dispose();
      }
    };
  });

  return <div id="sk-app-shell" />;
}
