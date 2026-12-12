const SITE_URL = "https://stika-ui.vercel.app";

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Stika",
      url: SITE_URL,
      sameAs: ["https://github.com/sadSanta-07/stika-ui"],
      founder: {
        "@type": "Person",
        name: "Sahil",
        url: "https://sahilsingh.is-a.dev/",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Stika",
      url: SITE_URL,
      description:
        "Discover free SVG stickers for React, create custom die-cut stickers with the online sticker maker, and export as React components, SVG, or PNG.",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#software`,
      name: "Stika",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web browser",
      url: SITE_URL,
      description:
        "A React and SVG die-cut sticker library, online sticker drawing editor, and interactive placement playground.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
  ],
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
    />
  );
}
