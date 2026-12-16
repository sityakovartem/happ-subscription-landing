// One source of search/share metadata for both A/B variants, so their snippets never drift apart.
export const SITE_NAME = "Proton";
export const SEO_TITLE = "Proton — купить подписку с пробным доступом на 48 часов";
export const SEO_DESCRIPTION =
  "Купите подписку Proton: высокая скорость, низкий пинг, выбор локаций и YouTube без рекламы. Работает по всей РФ. Пробный доступ на 48 часов.";
export const SHARE_TITLE = "Proton — быстрый интернет в любой сети";
export const SHARE_DESCRIPTION =
  "Высокая скорость, низкий пинг и выбор локаций по всей России. Попробуйте 48 часов.";

// The canonical page is always "/": the other variants are duplicates made for ad traffic.
export const CANONICAL_PATH = "/";

export function landingHead(themeColor: string, origin: string | undefined, shareImagePath: string) {
  const pageUrl = origin ? `${origin}${CANONICAL_PATH}` : CANONICAL_PATH;
  const shareImageUrl = origin ? `${origin}${shareImagePath}` : null;
  const structuredData = shareImageUrl ? {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${pageUrl}#website`, name: SITE_NAME, inLanguage: "ru-RU", url: pageUrl },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        name: SEO_TITLE,
        description: SEO_DESCRIPTION,
        inLanguage: "ru-RU",
        isPartOf: { "@id": `${pageUrl}#website` },
        primaryImageOfPage: { "@type": "ImageObject", contentUrl: shareImageUrl, width: 1200, height: 630 },
        url: pageUrl,
      },
      {
        "@type": "Service",
        name: "Подписка Proton",
        description: SEO_DESCRIPTION,
        serviceType: "Подписка на сервис интернет-соединения Proton",
        areaServed: { "@type": "Country", name: "Россия" },
        availableChannel: { "@type": "ServiceChannel", availableLanguage: "ru" },
      },
    ],
  } : null;
  const shareMeta = shareImageUrl ? [
    { property: "og:image", content: shareImageUrl },
    { property: "og:image:secure_url", content: shareImageUrl },
    { property: "og:image:type", content: "image/webp" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: "Proton на смартфоне на фоне карты мира" },
    { name: "twitter:image", content: shareImageUrl },
    { name: "twitter:image:alt", content: "Proton на смартфоне на фоне карты мира" },
  ] : [];

  return {
    meta: [
      { title: SEO_TITLE },
      { name: "description", content: SEO_DESCRIPTION },
      { name: "robots", content: origin ? "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" : "noindex,nofollow" },
      { name: "theme-color", content: themeColor },
      { property: "og:title", content: SHARE_TITLE },
      { property: "og:description", content: SHARE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl },
      ...shareMeta,
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SHARE_TITLE },
      { name: "twitter:description", content: SHARE_DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: CANONICAL_PATH }],
    scripts: structuredData ? [{ type: "application/ld+json", children: JSON.stringify(structuredData) }] : [],
  };
}
