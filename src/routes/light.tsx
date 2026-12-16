import { createFileRoute } from "@tanstack/react-router";
import { Landing } from "../components/Landing";
import { landingHead } from "../lib/seo";

// A/B variants share one Landing component: "/" is the dark theme, "/light" the light one.
// Its canonical points at "/" so search engines index one page instead of two duplicates.
export const Route = createFileRoute("/light")({
  head: () => landingHead("#fbfbf7"),
  component: () => <Landing theme="light" />,
});
