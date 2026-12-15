import { describe, expect, it } from "vitest";

import { Route as DarkRoute } from "@/routes/index";
import { Route as LightRoute } from "@/routes/light";

type Head = { meta: Record<string, string>[]; links: Record<string, string>[]; scripts: Record<string, string>[] };
const headOf = (route: { options: { head?: unknown } }) => (route.options.head as () => Head)();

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
});
