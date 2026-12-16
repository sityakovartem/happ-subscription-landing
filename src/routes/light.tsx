import { createFileRoute } from "@tanstack/react-router";
import shareImage from "../assets/proton-share-light.asset.json";
import { Landing } from "../components/Landing";
import { getRequestOrigin } from "../lib/origin.functions";
import { landingHead } from "../lib/seo";

// A/B variants share one Landing component: "/" is the dark theme, "/light" the light one.
// Its canonical points at "/" so search engines index one page instead of two duplicates.
export const Route = createFileRoute("/light")({
  loader: () => getRequestOrigin(),
  head: ({ loaderData }) => landingHead("#f4f2fe", loaderData, shareImage.url),
  component: () => <Landing theme="light" />,
});
