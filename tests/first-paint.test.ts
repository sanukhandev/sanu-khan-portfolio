import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { afterEach, describe, expect, it, vi } from "vitest";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

function boot() {
  vi.useFakeTimers();
  const script = html.match(/<script id="sk-first-paint" data-cfasync="false">([\s\S]*?)<\/script>/)?.[1];
  expect(script).toBeDefined();
  const dataset: Record<string, string> = {};
  runInNewContext(script!, { document: { documentElement: { dataset } }, setTimeout });
  return dataset;
}

afterEach(() => vi.useRealTimers());

describe("first paint", () => {
  it("does not arm the loader on a fast route", () => {
    const state = boot();
    expect(state.skBoot).toBe("pending");
    vi.advanceTimersByTime(299);
    expect(state.skBoot).toBe("pending");
    delete state.skBoot;
    vi.runAllTimers();
    expect(state.skBoot).toBeUndefined();
  });

  it("shows the slow state after 300ms and releases the static fallback after six seconds", () => {
    const state = boot();
    vi.advanceTimersByTime(300);
    expect(state.skBoot).toBe("slow");
    vi.advanceTimersByTime(5699);
    expect(state.skBoot).toBe("slow");
    vi.advanceTimersByTime(1);
    expect(state.skBoot).toBeUndefined();
  });
});
