import { createFileRoute } from "@tanstack/react-router";
import { Landing } from "../components/Landing";
import { landingHead } from "../lib/seo";

// A/B variants share one Landing component: "/" is the dark theme, "/light" the light one.
export const Route = createFileRoute("/")({
  head: () => landingHead("#080706"),
  component: () => <Landing theme="dark" />,
});
