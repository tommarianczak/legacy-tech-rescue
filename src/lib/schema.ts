import { site } from "../config/site";

export type Crumb = { name: string; path: string };

export type Faq = { question: string; answer: string };

const origin = (path: string): string => new URL(path, site.url).href;

export const businessId = `${site.url}/#business`;

const places = [
  "United Kingdom",
  "Oxfordshire",
  "Buckinghamshire",
  "Berkshire",
  "Thame",
  "Oxford",
  "Aylesbury",
  "High Wycombe",
  "Bicester",
  "Banbury",
  "Reading",
  "Milton Keynes",
];

export const areaServed = () =>
  places.map((name) => ({
    "@type": name === "United Kingdom" ? "Country" : name.endsWith("shire") || name === "Berkshire" ? "AdministrativeArea" : "City",
    name,
  }));

const hours = {
  "@type": "OpeningHoursSpecification",
  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  opens: site.hours.opens,
  closes: site.hours.closes,
};

export const businessSchema = () => ({
  "@type": ["ProfessionalService", "LocalBusiness"],
  "@id": businessId,
  name: site.name,
  description: site.description,
  url: site.url + "/",
  email: site.email,
  telephone: site.phoneTel,
  image: `${site.url}/og.png`,
  priceRange: "££",
  currenciesAccepted: "GBP",
  paymentAccepted: "Bank transfer",
  areaServed: areaServed(),
  address: {
    "@type": "PostalAddress",
    addressCountry: "GB",
    addressRegion: "Oxfordshire",
  },
  openingHoursSpecification: hours,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: site.email,
    telephone: site.phoneTel,
    availableLanguage: ["English"],
    areaServed: "GB",
    hoursAvailable: hours,
  },
  potentialAction: [
    {
      "@type": "ReserveAction",
      name: "Book a triage call, health check, on-site visit or emergency callback",
      target: {
        "@type": "EntryPoint",
        urlTemplate: origin("/book/"),
        inLanguage: "en-GB",
        actionPlatform: [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform",
        ],
      },
    },
  ],
});

export const crumbSchema = (crumbs: Crumb[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((crumb, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: crumb.name,
    item: origin(crumb.path),
  })),
});

export const faqSchema = (faqs: Faq[]) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
});

export const serviceSchema = (options: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) => ({
  "@type": "Service",
  name: options.name,
  description: options.description,
  serviceType: options.serviceType,
  url: origin(options.path),
  provider: { "@id": businessId },
  areaServed: areaServed(),
  availableChannel: [
    {
      "@type": "ServiceChannel",
      name: "Remote support",
      serviceUrl: origin("/services/remote-support/"),
    },
    {
      "@type": "ServiceChannel",
      name: "On-site visit",
      serviceUrl: origin("/services/on-site-visit/"),
      availableLanguage: "English",
    },
  ],
});

export const reserveAction = (name: string, hash: string) => ({
  "@type": "ReserveAction",
  name,
  target: {
    "@type": "EntryPoint",
    urlTemplate: origin(`/book/${hash}`),
    inLanguage: "en-GB",
    actionPlatform: [
      "http://schema.org/DesktopWebPlatform",
      "http://schema.org/MobileWebPlatform",
    ],
  },
});

export const webPageSchema = (options: { name: string; description: string; path: string }) => ({
  "@type": "WebPage",
  name: options.name,
  description: options.description,
  url: origin(options.path),
  isPartOf: { "@type": "WebSite", name: site.name, url: site.url + "/" },
  about: { "@id": businessId },
  inLanguage: "en-GB",
});
