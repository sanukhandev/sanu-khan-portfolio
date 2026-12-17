import { describe, expect, it } from "vitest";
import { robotsForHost } from "../src/seo/head";

describe("SEO hotfix regression", () => {
  it("allows production indexing and prevents preview indexing", () => {
    expect(robotsForHost("www.sanukhan.dev", "index, follow")).toBe("index, follow");
    expect(robotsForHost("sanukhan.dev", "noindex")).toBe("noindex");
    expect(robotsForHost("portfolio-preview.vercel.app", "index, follow")).toBe("noindex, nofollow");
    expect(robotsForHost("localhost", "index, follow")).toBe("noindex, nofollow");
  });
});
