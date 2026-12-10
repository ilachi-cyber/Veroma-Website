// Structured data. It describes only what the page says. No ratings, reviews or unverified figures.
import { site } from '../config/site';

const abs = (path: string) => new URL(path, site.url).toString();

export const orgId = () => abs('/#organization');

export function organization() {
  return {
    '@type': 'Organization',
    '@id': orgId(),
    name: site.brand,
    legalName: site.legalName,
    url: abs('/'),
    logo: abs('/brand/wordmark.png'),
    email: site.email,
    slogan: site.tagline,
    founder: { '@type': 'Person', name: site.founder.name, jobTitle: site.founder.title },
    address: {
      '@type': 'PostalAddress',
      streetAddress: '103, Ankita Building, Nehru Road, Vile Parle East',
      addressLocality: 'Mumbai',
      postalCode: '400057',
      addressRegion: 'Maharashtra',
      addressCountry: 'IN',
    },
    ...(site.social.length ? { sameAs: site.social.map((s) => s.url) } : {}),
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export function faqPage(faqs: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function service(name: string, serviceType: string, description: string, path: string) {
  return {
    '@type': 'Service',
    name,
    serviceType,
    description,
    url: abs(path),
    areaServed: { '@type': 'Country', name: 'India' },
    provider: { '@id': orgId() },
  };
}

export function graph(...nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': [organization(), ...nodes] };
}
