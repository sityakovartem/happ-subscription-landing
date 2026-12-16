import { createFileRoute } from "@tanstack/react-router";
import shareImage from "../assets/proton-share-dark.asset.json";
import { Landing } from "../components/Landing";
import { getRequestOrigin } from "../lib/origin.functions";
import { landingHead } from "../lib/seo";

// A/B variants share one Landing component: "/" is the dark theme, "/light" the light one.
export const Route = createFileRoute("/")({
  loader: () => getRequestOrigin(),
  head: ({ loaderData }) => landingHead("#08071e", loaderData, shareImage.url),
  component: () => <Landing theme="dark" />,
});
