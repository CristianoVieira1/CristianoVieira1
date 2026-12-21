export const SITE_ORIGIN = 'https://cristianoborges.dev';

export const SHARE_IMAGE = `${SITE_ORIGIN}/share-v2.png`;

export function absoluteUrl(path) {
  if (!path || path === '/') return `${SITE_ORIGIN}/`;
  return `${SITE_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`;
}
