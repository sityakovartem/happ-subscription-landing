import { describe, expect, it } from "vitest";

import { Route as DarkRoute } from "@/routes/index";
import { Route as LightRoute } from "@/routes/light";

type Head = { meta: Record<string, string>[]; links: Record<string, string>[]; scripts: Record<string, string>[] };
const headOf = (route: { options: { head?: unknown } }) =>
  (route.options.head as (args: { loaderData: string }) => Head)({ loaderData: "https://proton.example" });

describe("Landing search metadata", () => {
  it("never uses the banned words in titles, descriptions or structured data", () => {
    for (const route of [DarkRoute, LightRoute]) {
      expect(JSON.stringify(headOf(route))).not.toMatch(/впн|vpn/i);
    }
  });

  it("points both A/B variants at one canonical page", () => {
    for (const route of [DarkRoute, LightRoute]) {
      expect(headOf(route).links).toContainEqual({ rel: "canonical", href: "/" });
    }
  });

  it("uses absolute share images with a social-card size and large search previews", () => {
    for (const route of [DarkRoute, LightRoute]) {
      const head = headOf(route);
      const image = head.meta.find((tag) => tag["property"] === "og:image")?.["content"];
      expect(image).toMatch(/^https:\/\/proton\.example\/__l5e\//);
      expect(head.meta).toContainEqual({ property: "og:image:width", content: "1200" });
      expect(head.meta).toContainEqual({ property: "og:image:height", content: "630" });
      expect(head.meta).toContainEqual({ name: "twitter:image", content: image });
      expect(head.meta).toContainEqual({
        name: "robots",
        content: "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1",
      });
    }
  });
});
