// One source of search/share metadata for both A/B variants, so their snippets never drift apart.
export const SITE_NAME = "Sota Connect";
export const SEO_TITLE = "Sota Connect — купить подписку: быстрый интернет, пробный доступ 48 часов";
export const SEO_DESCRIPTION =
  "Подписка Sota Connect: высокая скорость, низкий пинг, выбор локаций и YouTube без рекламы. Работает во всех регионах РФ, на любом операторе и домашнем интернете. Пробный доступ на 48 часов.";
export const SHARE_TITLE = "Sota Connect — надёжное соединение в любой сети";
export const SHARE_DESCRIPTION =
  "Высокая скорость, низкий пинг и выбор локаций по всей России. Попробуйте 48 часов.";

// The canonical page is always "/": the other variants are duplicates made for ad traffic.
export const CANONICAL_PATH = "/";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", name: SITE_NAME, inLanguage: "ru-RU", url: CANONICAL_PATH },
    {
      "@type": "Service",
      name: "Подписка Sota Connect",
      description: SEO_DESCRIPTION,
      serviceType: "Подписка на сервис интернет-соединения Sota Connect",
      areaServed: { "@type": "Country", name: "Россия" },
      availableChannel: { "@type": "ServiceChannel", availableLanguage: "ru" },
    },
  ],
};

export function landingHead(themeColor: string) {
  return {
    meta: [
      { title: SEO_TITLE },
      { name: "description", content: SEO_DESCRIPTION },
      { name: "theme-color", content: themeColor },
      { property: "og:title", content: SHARE_TITLE },
      { property: "og:description", content: SHARE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: CANONICAL_PATH },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SHARE_TITLE },
      { name: "twitter:description", content: SHARE_DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: CANONICAL_PATH }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(structuredData) }],
  };
}
