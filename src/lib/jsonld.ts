import { site } from '@/content/site';
import { plans } from '@/content/plans';
import { faqs } from '@/content/faq';
import { pages } from '@/lib/pages';

export const organizationLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  url: site.url,
  logo: `${site.url}/icon.svg`,
  email: site.email,
  areaServed: { '@type': 'Country', name: 'Nigeria' },
});

export const websiteLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: site.name,
  url: site.url,
  inLanguage: site.locale,
});

export const softwareLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: site.name,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description: site.description,
  url: site.url,
  offers: plans.map((p) => ({
    '@type': 'Offer',
    name: p.name,
    description: p.summary,
    url: `${site.url}/pricing`,
    // Custom plans are quoted individually, so no price is published.
    ...(p.priceNgn === null
      ? {}
      : {
          price: p.priceNgn,
          priceCurrency: 'NGN',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: p.priceNgn,
            priceCurrency: 'NGN',
            unitCode: 'MON',
          },
        }),
  })),
});
export const faqLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export const breadcrumbLd = (path: string) => {
  const page = pages.find((p) => p.path === path);
  const name = page?.title.replace(/ \| CodeBravo\.ng.*$/, '') ?? path;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
      { '@type': 'ListItem', position: 2, name, item: `${site.url}${path}` },
    ],
  };
};
