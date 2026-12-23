import { onMount } from "@zaakiyjs/core";
import { mount } from "@zaakiyjs/dom";
import { effect, signal } from "@zaakiyjs/signals";
import { AskSanuWidget } from "./components/AskSanuWidget";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { finishFirstPaint } from "./first-paint";
import type { ToolSlug } from "./data/tools";
import type { ParsedRoute } from "./data/types";
import { HomePage } from "./pages/HomePage";
import { animateLocaleSwitch, animateRouteEnter, registerScrollProgressBar } from "./motion/transitions";
import { parseRoute, saveLocalePreference } from "./router/routes";
import { syncDocumentHead } from "./seo/head";
import { loadRouteMetadata } from "./seo/browser-metadata";

function getInitialRoute(): ParsedRoute {
  if (typeof window === "undefined") {
    return parseRoute("/");
  }
  return parseRoute(window.location.pathname);
}

async function mountRouteView(
  outlet: HTMLElement,
  current: ParsedRoute,
  navigate: (path: string) => void,
  cancellation: AbortSignal,
  replaceView: () => Promise<boolean>
): Promise<{ dispose: () => void } | null> {
  if (current.kind === "about") {
    const { AboutPage } = await import("./pages/AboutPage");
    if (cancellation.aborted) return null;
    if (!(await replaceView())) return null;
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
    const { WorkPage } = await import("./pages/WorkPage");
    if (cancellation.aborted) return null;
    if (!(await replaceView())) return null;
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
    const { CaseStudyPage } = await import("./pages/CaseStudyPage");
    if (cancellation.aborted) return null;
    if (!(await replaceView())) return null;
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
    const { BlogPage } = await import("./pages/BlogPage");
    if (cancellation.aborted) return null;
    if (!(await replaceView())) return null;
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
    const { BlogArticlePage } = await import("./pages/BlogArticlePage");
    if (cancellation.aborted) return null;
    if (!(await replaceView())) return null;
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
    const { ToolsIndexPage } = await import("./pages/ToolsPage");
    if (cancellation.aborted) return null;
    if (!(await replaceView())) return null;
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
    const { ToolWorkbenchPage } = await import("./pages/ToolsPage");
    if (cancellation.aborted) return null;
    if (!(await replaceView())) return null;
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
    const { HubIndexPage } = await import("./pages/AuthorityPage");
    if (cancellation.aborted) return null;
    if (!(await replaceView())) return null;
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
    const [{ AuthorityPage }, { getAuthorityPageBySlug }] = await Promise.all([
      import("./pages/AuthorityPage"), import("./data/seo-pages")
    ]);
    const pageData = getAuthorityPageBySlug(current.slug);
    if (pageData) {
      if (cancellation.aborted) return null;
      if (!(await replaceView())) return null;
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
    const { ContactPage } = await import("./pages/ContactPage");
    if (cancellation.aborted) return null;
    if (!(await replaceView())) return null;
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

  if (cancellation.aborted) return null;
  if (!(await replaceView())) return null;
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
    let pendingRoute: AbortController | null = null;
    let loading: HTMLParagraphElement | null = null;

    const stopEffect = effect(() => {
      const current = route.value;
      pendingRoute?.abort();
      const request = new AbortController();
      pendingRoute = request;
      const localeChanged = !isFirstMount && current.locale !== prevLocale;

      const outlet = document.getElementById("sk-app-shell");
      if (!outlet) return;

      // Keep the existing shell and navigation usable while the new module downloads.
      // Only the latest request can replace the view.
      loading?.remove();
      loading = null;
      const clearView = () => {
        stopScrollBar?.();
        stopScrollBar = null;
        mountedHandle?.dispose();
        mountedHandle = null;
        loading = null;
        outlet.textContent = "";
      };
      // Begin loading head metadata and view together; settle errors even when superseded.
      const pendingMetadata = loadRouteMetadata(current).then(
        (entry) => ({ ok: true as const, entry }),
        (error: unknown) => ({ ok: false as const, error })
      );
      const replaceView = async () => {
        const metadata = await pendingMetadata;
        if (request.signal.aborted) return false;
        if (!metadata.ok) throw metadata.error;
        clearView();
        syncDocumentHead(current, metadata.entry);
        return true;
      };

      if (!isFirstMount && current.kind !== "home") {
        loading = document.createElement("p");
        loading.setAttribute("role", "status");
        loading.textContent = current.locale === "ar" ? "جارٍ تحميل الصفحة..." : "Loading page...";
        outlet.appendChild(loading);
      }
      void mountRouteView(outlet, current, navigate, request.signal, replaceView).then((handle) => {
        if (request.signal.aborted) {
          handle?.dispose();
          return;
        }
        if (!handle) return;
        prevLocale = current.locale;
        mountedHandle = handle;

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
        if (isFirstMount) finishFirstPaint(true);
        isFirstMount = false;
      }).catch((error: unknown) => {
        if (request.signal.aborted) return;
        clearView();
        const message = document.createElement("p");
        message.setAttribute("role", "alert");
        message.textContent = current.locale === "ar" ? "تعذّر تحميل الصفحة." : "The page could not load.";
        const retry = document.createElement("a");
        retry.href = current.pathname;
        retry.textContent = current.locale === "ar" ? "إعادة المحاولة" : "Try again";
        outlet.append(message, retry);
        if (isFirstMount) finishFirstPaint(false);
        console.error("Unable to mount portfolio route", error);
      });
    });

    return () => {
      pendingRoute?.abort();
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
