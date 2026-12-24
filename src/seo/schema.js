import { PERSON } from '@/data/profile';
import { SITE_ORIGIN } from './site';

const personId = `${SITE_ORIGIN}/#person`;
const websiteId = `${SITE_ORIGIN}/#website`;

export function personJsonLd() {
  return {
    '@type': 'Person',
    '@id': personId,
    name: PERSON.name,
    url: `${SITE_ORIGIN}/`,
    image: `${SITE_ORIGIN}/images/profile.webp`,
    jobTitle: 'Desenvolvedor de Software Sênior',
    description:
      'Desenvolvimento de aplicativos web e mobile. Especialização em React Native e React.',
    email: `mailto:${PERSON.email}`,
    telephone: '+5551998884446',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Porto Alegre',
      addressRegion: 'Rio Grande do Sul',
      addressCountry: 'BR',
    },
    sameAs: [PERSON.linkedin, PERSON.github],
    knowsAbout: ['React Native', 'React', 'Expo', 'JavaScript', 'TypeScript', 'REST APIs', 'GraphQL', 'Firebase', 'Redux', 'Redux Saga'],
    knowsLanguage: ['pt-BR', 'en'],
  };
}

const serviceAreas = [
  { '@type': 'City', name: 'Canela' },
  { '@type': 'City', name: 'Gramado' },
  { '@type': 'City', name: 'Porto Alegre' },
  { '@type': 'State', name: 'Rio Grande do Sul' },
  { '@type': 'Country', name: 'Brasil' },
];

export function serviceJsonLd() {
  return {
    '@type': 'ProfessionalService',
    '@id': `${SITE_ORIGIN}/#service`,
    name: 'Cristiano Borges — Engenharia de software',
    url: `${SITE_ORIGIN}/`,
    description:
      'Desenvolvimento sob medida de aplicativos, sites profissionais, sistemas web, SaaS e consultoria técnica.',
    provider: { '@id': personId },
    areaServed: serviceAreas,
    availableLanguage: ['Portuguese', 'English'],
    serviceType: [
      'Desenvolvimento de aplicativos',
      'Criação de sites profissionais',
      'Desenvolvimento de sistemas web',
      'Desenvolvimento de SaaS',
      'Desenvolvimento React Native',
      'Consultoria e modernização de sistemas',
    ],
  };
}

export function websiteJsonLd(lang) {
  return {
    '@type': 'WebSite',
    '@id': websiteId,
    url: `${SITE_ORIGIN}/`,
    name:
      lang === 'en'
        ? 'Custom websites, apps and software | Cristiano Borges'
        : 'Cristiano Borges — Engenharia de software',
    inLanguage: lang === 'en' ? 'en' : 'pt-BR',
    publisher: { '@id': personId },
  };
}

export function webPageJsonLd({ path, lang, title, description }) {
  const url = path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`;
  return {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: lang === 'en' ? 'en' : 'pt-BR',
    isPartOf: { '@id': websiteId },
    about: { '@id': personId },
  };
}

export function breadcrumbJsonLd(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${item.path}`,
    })),
  };
}

export function faqJsonLd(entries) {
  return {
    '@type': 'FAQPage',
    mainEntity: entries.map(([name, text]) => ({
      '@type': 'Question',
      name,
      acceptedAnswer: { '@type': 'Answer', text },
    })),
  };
}
