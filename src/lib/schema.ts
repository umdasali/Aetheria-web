import { abs, SITE_NAME, CONTACT_EMAIL, PLAY_DEV_URL, SITE_DESCRIPTION } from "./site";
import type { AppEntry, Faq } from "./apps";

export const organizationLd = {
  "@type": "Organization",
  "@id": abs("/#organization"),
  name: SITE_NAME,
  url: abs("/"),
  logo: { "@type": "ImageObject", url: abs("/icons/v3/icon-512.png"), width: 512, height: 512 },
  email: CONTACT_EMAIL,
  sameAs: [PLAY_DEV_URL],
  contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: CONTACT_EMAIL, availableLanguage: ["English"] },
};

export const websiteLd = {
  "@type": "WebSite",
  "@id": abs("/#website"),
  url: abs("/"),
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  inLanguage: "en",
  publisher: { "@id": abs("/#organization") },
};

export const graph = (...nodes: Record<string, unknown>[]) => ({ "@context": "https://schema.org", "@graph": nodes });

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
});

export const faqLd = (faqs: Faq[]) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const appLd = (app: AppEntry) => ({
  "@type": ["MobileApplication", "SoftwareApplication"],
  "@id": abs(`/apps/${app.slug}#app`),
  name: app.name,
  url: abs(`/apps/${app.slug}`),
  description: app.seoDescription,
  image: abs(app.icon),
  operatingSystem: "Android",
  applicationCategory: app.schemaCategory,
  featureList: app.features.map((f) => f.title),
  inLanguage: "en",
  author: { "@id": abs("/#organization") },
  publisher: { "@id": abs("/#organization") },
  ...(app.status === "live"
    ? { downloadUrl: app.playUrl, installUrl: app.playUrl, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } }
    : {}),
});
