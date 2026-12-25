export const SITE_ORIGIN = 'https://cristianoborges.dev';

export const SHARE_IMAGE = `${SITE_ORIGIN}/share-v3.png`;

export function absoluteUrl(path) {
  if (!path || path === '/') return `${SITE_ORIGIN}/`;
  // Com barra no fim: é como o servidor entrega o HTML de cada página.
  const clean = path.replace(/^\/|\/$/g, '');
  return `${SITE_ORIGIN}/${clean}/`;
}
