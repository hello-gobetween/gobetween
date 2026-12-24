import { site } from '../data/site';

export function organisationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['ProfessionalService', 'Organization'],
    name: site.name,
    url: site.url,
    email: site.email,
    logo: `${site.url}${site.logoProfile}`,
    image: `${site.url}${site.ogImage}`,
    description: site.description,
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Regional New South Wales' },
      { '@type': 'Country', name: 'Australia' },
    ],
    address: {
      '@type': 'PostalAddress',
      addressRegion: 'NSW',
      addressCountry: 'AU',
    },
    sameAs: [site.facebook, site.instagram],
    knowsLanguage: 'en-AU',
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    url: site.url,
    inLanguage: 'en-AU',
    publisher: {
      '@type': 'Organization',
      name: site.name,
      url: site.url,
    },
  };
}
