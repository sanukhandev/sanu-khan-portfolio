import { onMount } from "@zaakiyjs/core";
import { mount } from "@zaakiyjs/dom";
import { effect, signal } from "@zaakiyjs/signals";
import { AskSanuWidget } from "./components/AskSanuWidget";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { getAuthorityPageBySlug } from "./data/seo-pages";
import type { ToolSlug } from "./data/tools";
import type { ParsedRoute } from "./data/types";
import { AboutPage } from "./pages/AboutPage";
import { AuthorityPage, HubIndexPage } from "./pages/AuthorityPage";
import { BlogArticlePage } from "./pages/BlogArticlePage";
import { BlogPage } from "./pages/BlogPage";
import { CaseStudyPage } from "./pages/CaseStudyPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { ToolsIndexPage, ToolWorkbenchPage } from "./pages/ToolsPage";
import { WorkPage } from "./pages/WorkPage";
import { animateLocaleSwitch, animateRouteEnter, registerScrollProgressBar } from "./motion/transitions";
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
          <Footer locale={current.locale} onNavigate={navigate} />
        </div>
      ),
      outlet
    );
  }

  if (current.kind === "work" || current.kind === "projects") {
    return mount(
      () => (
        <div class="sk-shell">
          <Navbar route={current} onNavigate={navigate} />
          <main id="main-content" tabIndex={-1}>
            <WorkPage locale={current.locale} onNavigate={navigate} />
          </main>
          <Footer locale={current.locale} onNavigate={navigate} />
        </div>
      ),
      outlet
    );
  }

  if (current.kind === "case-study" || current.kind === "project-detail") {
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
          <Footer locale={current.locale} onNavigate={navigate} />
        </div>
      ),
      outlet
    );
  }

  if (current.kind === "writing" || current.kind === "blog") {
    return mount(
      () => (
        <div class="sk-shell">
          <Navbar route={current} onNavigate={navigate} />
          <main id="main-content" tabIndex={-1}>
            <BlogPage locale={current.locale} onNavigate={navigate} />
          </main>
          <Footer locale={current.locale} onNavigate={navigate} />
        </div>
      ),
      outlet
    );
  }

  if (current.kind === "blog-article") {
    return mount(
      () => (
        <div class="sk-shell">
          <Navbar route={current} onNavigate={navigate} />
          <main id="main-content" tabIndex={-1}>
            <BlogArticlePage slug={current.slug ?? "javascript-algorithms"} onNavigate={navigate} />
          </main>
          <Footer locale={current.locale} onNavigate={navigate} />
        </div>
      ),
      outlet
    );
  }

  if (current.kind === "tools") {
    return mount(
      () => (
        <div class="sk-shell">
          <Navbar route={current} onNavigate={navigate} />
          <main id="main-content" tabIndex={-1}>
            <ToolsIndexPage onNavigate={navigate} />
          </main>
          <Footer locale={current.locale} onNavigate={navigate} />
        </div>
      ),
      outlet
    );
  }

  if (current.kind === "tool-detail") {
    return mount(
      () => (
        <div class="sk-shell">
          <Navbar route={current} onNavigate={navigate} />
          <main id="main-content" tabIndex={-1}>
            <ToolWorkbenchPage
              slug={(current.slug as ToolSlug) ?? "json-formatter-online"}
              onNavigate={navigate}
            />
          </main>
          <Footer locale={current.locale} onNavigate={navigate} />
        </div>
      ),
      outlet
    );
  }

  if (current.kind === "hub" && current.hubKind) {
    const hubKind = current.hubKind;
    return mount(
      () => (
        <div class="sk-shell">
          <Navbar route={current} onNavigate={navigate} />
          <main id="main-content" tabIndex={-1}>
            <HubIndexPage hubKind={hubKind} onNavigate={navigate} />
          </main>
          <Footer locale={current.locale} onNavigate={navigate} />
        </div>
      ),
      outlet
    );
  }

  if (current.kind === "authority" && current.slug) {
    const pageData = getAuthorityPageBySlug(current.slug);
    if (pageData) {
      return mount(
        () => (
          <div class="sk-shell">
            <Navbar route={current} onNavigate={navigate} />
            <main id="main-content" tabIndex={-1}>
              <AuthorityPage data={pageData} onNavigate={navigate} />
            </main>
            <Footer locale={current.locale} onNavigate={navigate} />
          </div>
        ),
        outlet
      );
    }
  }

  if (current.kind === "contact") {
    return mount(
      () => (
        <div class="sk-shell">
          <Navbar route={current} onNavigate={navigate} />
          <main id="main-content" tabIndex={-1}>
            <ContactPage locale={current.locale} />
          </main>
          <Footer locale={current.locale} onNavigate={navigate} />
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
        <Footer locale={current.locale} onNavigate={navigate} />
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
    let stopScrollBar: (() => void) | null = null;
    let prevLocale = route.value.locale;
    let isFirstMount = true;

    const stopEffect = effect(() => {
      const current = route.value;
      const localeChanged = !isFirstMount && current.locale !== prevLocale;
      prevLocale = current.locale;
      syncDocumentHead(current);

      const outlet = document.getElementById("sk-app-shell");
      if (!outlet) return;

      if (stopScrollBar) {
        stopScrollBar();
        stopScrollBar = null;
      }
      if (mountedHandle) {
        mountedHandle.dispose();
        mountedHandle = null;
      }
      outlet.textContent = "";

      mountedHandle = mountRouteView(outlet, current, navigate);

      // Mount floating Ask Sanu widget inside shell
      const chatHost = document.createElement("div");
      outlet.appendChild(chatHost);
      const chatHandle = mount(
        () => <AskSanuWidget locale={current.locale} onNavigate={navigate} />,
        chatHost
      );
      const prevDispose = mountedHandle.dispose;
      mountedHandle = {
        dispose: () => {
          chatHandle.dispose();
          prevDispose();
        }
      };

      // Attach scroll progress bar & subtle route / locale transitions
      const progressBar = document.getElementById("sk-scroll-progress");
      if (progressBar) {
        stopScrollBar = registerScrollProgressBar(progressBar);
      }
      if (localeChanged) {
        const shell = outlet.querySelector(".sk-shell");
        if (shell) animateLocaleSwitch(shell, current.locale);
      } else if (!isFirstMount) {
        const mainEl = document.getElementById("main-content");
        if (mainEl) animateRouteEnter(mainEl);
      }
      isFirstMount = false;
    });

    return () => {
      window.removeEventListener("popstate", handlePopState);
      stopEffect.dispose();
      if (stopScrollBar) stopScrollBar();
      if (mountedHandle) {
        mountedHandle.dispose();
      }
    };
  });

  return <div id="sk-app-shell" />;
}
