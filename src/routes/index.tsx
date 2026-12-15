import { createFileRoute } from "@tanstack/react-router";
import { Landing } from "../components/Landing";

// A/B variants share one Landing component: "/" is the dark theme, "/light" the light one.
export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Happ — подключайтесь к большему" },
    { name: "description", content: "Высокая скорость, низкий пинг, выбор локаций и пробный доступ на 48 часов. Happ работает во всех регионах РФ и в любой сети." },
    { property: "og:title", content: "Happ — подключайтесь к большему" },
    { property: "og:description", content: "Одна подписка. Ваши любимые устройства. Пробный доступ на 48 часов." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => <Landing theme="dark" />,
});
