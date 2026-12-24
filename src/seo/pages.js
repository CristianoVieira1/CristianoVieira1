import { breadcrumbJsonLd, faqJsonLd, personJsonLd, serviceJsonLd, webPageJsonLd, websiteJsonLd } from './schema';
import { LANDINGS, landingPath } from '@/data/landing';

const home = {
  title: {
    pt: 'Sites, aplicativos e sistemas sob medida | Cristiano Borges',
    en: 'Custom websites, apps and software | Cristiano Borges',
  },
  description: {
    pt: 'Criação de sites, aplicativos e sistemas com Cristiano Borges. Atendimento em todo o Brasil, com destaque para Canela e Gramado, na Serra Gaúcha, RS.',
    en: 'Custom websites, mobile apps and software by Cristiano Borges. Remote delivery across Brazil, including Canela and Gramado in Rio Grande do Sul.',
  },
};

const pages = {
  '/': home,
  '/projects': {
    title: {
      pt: 'Projetos e cases | Cristiano Borges',
      en: 'Projects and case studies | Cristiano Borges',
    },
    description: {
      pt: 'Cases de aplicativos, marketplaces, fintech, SaaS e sistemas. Problema, participação e solução — sem métricas inventadas.',
      en: 'Cases of apps, marketplaces, fintech, SaaS and systems. Problem, role and solution — without invented metrics.',
    },
    crumb: { pt: 'Projetos', en: 'Projects' },
  },
  '/about': {
    title: {
      pt: 'Sobre Cristiano Borges | Sites, sistemas e aplicativos',
      en: 'About Cristiano Borges | Websites, systems and apps',
    },
    description: {
      pt: 'Conheça a trajetória de Cristiano Borges, desenvolvedor de software sênior com mais de 7 anos de experiência em React Native, React e aplicações web e mobile.',
      en: 'Meet Cristiano Borges, a senior software developer with more than 7 years of experience in React Native, React, and web and mobile applications.',
    },
    crumb: { pt: 'Sobre', en: 'About' },
  },
  '/curriculo': {
    title: {
      pt: 'Currículo de Cristiano Borges | Desenvolvedor de Software Sênior',
      en: 'Cristiano Borges résumé | Senior Software Developer',
    },
    description: {
      pt: 'Currículo, experiência, especialidades e formação de Cristiano Borges, desenvolvedor de software sênior em React Native e React.',
      en: 'Résumé, experience, skills and education of Cristiano Borges, senior software developer in React Native and React.',
    },
    crumb: { pt: 'Currículo', en: 'Résumé' },
  },
  '/contact': {
    title: {
      pt: 'Solicitar orçamento | Cristiano Borges',
      en: 'Request a quote | Cristiano Borges',
    },
    description: {
      pt: 'Peça orçamento para aplicativo, site, sistema, SaaS ou consultoria. Formulário ou WhatsApp, com contexto suficiente para uma primeira conversa objetiva.',
      en: 'Request a quote for an app, website, system, SaaS or consulting. Form or WhatsApp, with enough context for a focused first conversation.',
    },
    crumb: { pt: 'Orçamento', en: 'Quote' },
  },
};

for (const item of LANDINGS) {
  pages[landingPath(item)] = {
    title: item.title,
    description: item.description,
    crumb: item.name,
    faq: item.faq,
  };
}

/** Endereços que entram no sitemap e ganham HTML próprio no build. */
export const INDEXABLE = Object.keys(pages);

const hidden = {
  '/certifications': {
    pt: 'Certificações | Cristiano Borges',
    en: 'Certifications | Cristiano Borges',
  },
  '/recommendations': {
    pt: 'Recomendações | Cristiano Borges',
    en: 'Recommendations | Cristiano Borges',
  },
};

function normalize(pathname) {
  if (!pathname || pathname === '/') return '/';
  const path = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;
}

export function pageFor(pathname, lang) {
  const path = normalize(pathname);
  const language = lang === 'en' ? 'en' : 'pt';
  const page = pages[path];

  if (!page) {
    const hiddenTitle = hidden[path];
    return {
      path,
      lang: language,
      noindex: true,
      title: hiddenTitle
        ? hiddenTitle[language]
        : language === 'en'
          ? 'Page not found | Cristiano Borges'
          : 'Página não encontrada | Cristiano Borges',
      description:
        language === 'en'
          ? 'This address is not part of Cristiano Borges’s portfolio.'
          : 'Este endereço não faz parte do portfólio de Cristiano Borges.',
      jsonLd: [],
    };
  }

  const title = page.title[language];
  const description = page.description[language];
  const jsonLd = [websiteJsonLd(language), personJsonLd(), webPageJsonLd({ path, lang: language, title, description })];

  if (path === '/') jsonLd.push(serviceJsonLd());
  if (page.faq) {
    jsonLd.push(serviceJsonLd(), faqJsonLd(page.faq.map(({ q, a }) => [q[language], a[language]])));
  }
  if (page.crumb) {
    jsonLd.push(
      breadcrumbJsonLd([
        { name: language === 'en' ? 'Home' : 'Início', path: '/' },
        { name: page.crumb[language], path },
      ]),
    );
  }

  return { path, lang: language, noindex: false, title, description, jsonLd };
}
