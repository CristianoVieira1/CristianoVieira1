import { SHARE_IMAGE, absoluteUrl } from './site';

function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!href) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement('link');
    el.rel = 'canonical';
    document.head.appendChild(el);
  }
  el.href = href;
}

export function applySeo({ title, description, path, lang, noindex = false, jsonLd = [] }) {
  const url = absoluteUrl(path);
  const locale = lang === 'en' ? 'en_US' : 'pt_BR';

  document.title = title;
  document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';

  upsertMeta(
    'name',
    'robots',
    noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  );
  upsertMeta('name', 'description', description);
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:url', url);
  upsertMeta('property', 'og:locale', locale);
  upsertMeta('property', 'og:locale:alternate', lang === 'en' ? 'pt_BR' : 'en_US');
  upsertMeta('property', 'og:image', SHARE_IMAGE);
  upsertMeta('property', 'og:image:secure_url', SHARE_IMAGE);
  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:image', SHARE_IMAGE);

  setCanonical(noindex ? null : url);

  const existing = document.getElementById('page-jsonld');
  if (existing) existing.remove();
  if (jsonLd.length) {
    const script = document.createElement('script');
    script.id = 'page-jsonld';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': jsonLd,
    });
    document.head.appendChild(script);
  }
}
