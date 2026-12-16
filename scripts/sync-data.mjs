import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const outDir = path.join(rootDir, "src", "data", "generated");

const DEV_USERNAME = "sanukhandev";
const GITHUB_USERNAME = "sanukhandev";

/**
 * Explicit allowlist of public GitHub repositories to showcase in the Open Source section.
 * Verified descriptions are provided when a repository does not set a GitHub description field.
 */
const GITHUB_ALLOWLIST = [
  {
    name: "zaakiyjs",
    fallbackDescription:
      "Compiler-first TypeScript/TSX frontend framework combining fine-grained signals, native DOM rendering, and hierarchical ownership.",
    docsUrl: "https://zaakiy-js-home.vercel.app"
  },
  {
    name: "zaakiyJs-home",
    fallbackDescription:
      "Official documentation and showcase website for ZaakiyJS, built with ZaakiyJS itself.",
    docsUrl: "https://zaakiy-js-home.vercel.app"
  },
  {
    name: "ai-service-agent",
    fallbackDescription:
      "Conversational AI service assistant architecture for structured requirement gathering and controlled workflow execution.",
    docsUrl: null
  },
  {
    name: "bm-main",
    fallbackDescription:
      "Multi-branch real-estate ERP (Laravel 12 + Angular 21) with property master data, agreements, accounting, and AI-assisted reporting.",
    docsUrl: null
  },
  {
    name: "sanukhandev.github.io",
    fallbackDescription:
      "Previous personal portfolio website and engineering resource archive.",
    docsUrl: "https://www.sanukhan.dev"
  }
];

async function readExistingJson(filePath, fallback) {
  try {
    const raw = await readFile(filePath, "utf8");
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

async function syncDevArticles() {
  const outPath = path.join(outDir, "dev-articles.json");
  try {
    const allArticles = [];
    const cacheBust = Date.now();
    for (let page = 1; page <= 3; page += 1) {
      const url = `https://dev.to/api/articles?username=${encodeURIComponent(DEV_USERNAME)}&per_page=100&page=${page}&_=${cacheBust}`;
      const res = await fetch(url, {
        cache: "no-store",
        headers: {
          Accept: "application/vnd.forem.api-v1+json",
          "User-Agent": "sanukhan-portfolio-sync"
        }
      });
      if (!res.ok) {
        throw new Error(`DEV API returned HTTP ${res.status}`);
      }
      const batch = await res.json();
      if (!Array.isArray(batch) || batch.length === 0) break;
      allArticles.push(...batch);
      if (batch.length < 100) break;
    }

    const normalized = allArticles.map((item) => ({
      id: Number(item.id),
      title: String(item.title ?? ""),
      description: String(item.description ?? ""),
      url: String(item.url ?? ""),
      coverImage: typeof item.cover_image === "string" && item.cover_image.length > 0 ? item.cover_image : null,
      publishedAt: String(item.published_at ?? ""),
      readingTimeMinutes: Number(item.reading_time_minutes ?? 3),
      tags: Array.isArray(item.tag_list) ? item.tag_list.map(String) : []
    }));

    const payload = {
      syncedAt: new Date().toISOString(),
      source: `https://dev.to/${DEV_USERNAME}`,
      articles: normalized
    };
    await writeFile(outPath, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
    console.log(`[sync-data] Synced ${normalized.length} DEV.to articles.`);
  } catch (err) {
    const existing = await readExistingJson(outPath, null);
    if (existing) {
      console.warn(`[sync-data] DEV API unavailable (${err.message}); using cached ${existing.articles.length} articles.`);
    } else {
      throw err;
    }
  }
}

async function syncGithubRepos() {
  const outPath = path.join(outDir, "github-repos.json");
  try {
    const headers = {
      Accept: "application/vnd.github+json",
      "User-Agent": "sanukhan-portfolio-sync"
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }
    const url = `https://api.github.com/users/${encodeURIComponent(GITHUB_USERNAME)}/repos?per_page=100&sort=updated`;
    const res = await fetch(url, { headers });
    if (!res.ok) {
      throw new Error(`GitHub API returned HTTP ${res.status}`);
    }
    const repos = await res.json();
    const byName = new Map(repos.map((r) => [String(r.name), r]));

    const curated = [];
    for (const entry of GITHUB_ALLOWLIST) {
      const repo = byName.get(entry.name);
      if (!repo || repo.private) continue;
      curated.push({
        name: String(repo.name),
        description:
          typeof repo.description === "string" && repo.description.trim().length > 0
            ? repo.description.trim()
            : entry.fallbackDescription,
        language: typeof repo.language === "string" ? repo.language : "TypeScript",
        stars: Number(repo.stargazers_count ?? 0),
        updatedAt: String(repo.updated_at ?? ""),
        url: String(repo.html_url ?? ""),
        docsUrl:
          entry.docsUrl ||
          (typeof repo.homepage === "string" && repo.homepage.trim().length > 0 ? repo.homepage.trim() : null)
      });
    }

    const payload = {
      syncedAt: new Date().toISOString(),
      source: `https://github.com/${GITHUB_USERNAME}`,
      repos: curated
    };
    await writeFile(outPath, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
    console.log(`[sync-data] Synced ${curated.length} allowlisted GitHub repositories.`);
  } catch (err) {
    const existing = await readExistingJson(outPath, null);
    if (existing) {
      console.warn(`[sync-data] GitHub API unavailable (${err.message}); using cached ${existing.repos.length} repositories.`);
    } else {
      throw err;
    }
  }
}

await mkdir(outDir, { recursive: true });
await Promise.all([syncDevArticles(), syncGithubRepos()]);
