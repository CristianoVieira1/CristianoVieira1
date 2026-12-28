/**
 * Depois do build, grava um HTML por endereço (título, descrição, dados
 * estruturados e texto), o sitemap e os redirecionamentos do site antigo.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'vite';

const vite = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom', logLevel: 'error' });
const { pageFor, INDEXABLE } = await vite.ssrLoadModule('/src/seo/pages.js');
const { LANDINGS, landingPath } = await vite.ssrLoadModule('/src/data/landing.js');
const { OFFERS } = await vite.ssrLoadModule('/src/data/services.js');
const { absoluteUrl } = await vite.ssrLoadModule('/src/seo/site.js');
await vite.close();

const template = readFileSync('dist/index.html', 'utf8');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const save = (path, html) => {
  mkdirSync(`dist${path}`, { recursive: true });
  writeFileSync(`dist${path === '/' ? '' : path}/index.html`, html);
};
const swap = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`prerender: não achei ${pattern}`);
  return html.replace(pattern, (_, before, after) => `${before}${value}${after}`);
};

const slash = p => (p === '/' ? p : `${p}/`);
const links = [['/', 'Início'], ...LANDINGS.map(i => [landingPath(i), i.name.pt]), ['/projects', 'Projetos'], ['/about', 'Sobre'], ['/contact', 'Pedir orçamento'], ['/curriculo', 'Currículo']]
  .map(([href, label]) => `<a href="${slash(href)}" style="color:inherit;margin-right:1rem">${esc(label)}</a>`)
  .join('');

function body(path, page) {
  const landing = LANDINGS.find(i => landingPath(i) === path);
  let extra = '';
  if (landing) {
    const offer = OFFERS.find(o => o.id === landing.offer);
    const demo = landing.demo ? `<p><a href="/?demo=${landing.demo}" style="color:inherit">Abrir demonstração</a></p>` : '';
    extra = `<p>${esc(landing.intro.pt)}</p>${demo}<ul>${(landing.items ?? offer.items).map(i => `<li>${esc(i.pt)}</li>`).join('')}</ul>${landing.faq.map(f => `<h2>${esc(f.q.pt)}</h2><p>${esc(f.a.pt)}</p>`).join('')}`;
  } else if (path === '/') {
    extra = OFFERS.map(o => `<h2>${esc(o.name.pt)}</h2><p>${esc(o.lead.pt)}</p>`).join('');
  }
  return `<main class="prerender" style="max-width:46rem;margin:0 auto;padding:6rem 1.25rem;line-height:1.6"><h1>${esc(page.title.split(' | ')[0])}</h1><p>${esc(page.description)}</p>${extra}<nav>${links}</nav></main>`;
}

for (const path of INDEXABLE) {
  const page = pageFor(path, 'pt');
  const url = absoluteUrl(path);
  let html = template;
  html = swap(html, /(<title>)[^<]*(<\/title>)/, esc(page.title));
  for (const key of ['name="description"', 'property="og:description"', 'name="twitter:description"'])
    html = swap(html, new RegExp(`(<meta ${key} content=")[^"]*(")`), esc(page.description));
  for (const key of ['property="og:title"', 'name="twitter:title"'])
    html = swap(html, new RegExp(`(<meta ${key} content=")[^"]*(")`), esc(page.title));
  html = swap(html, /(<meta property="og:url" content=")[^"]*(")/, url);
  html = swap(html, /(<link rel="canonical" href=")[^"]*(")/, url);
  const graph = JSON.stringify({ '@context': 'https://schema.org', '@graph': page.jsonLd }).replace(/</g, '\\u003c');
  html = swap(html, /(<script id="page-jsonld" type="application\/ld\+json">)[\s\S]*?(<\/script>)/, graph);
  html = swap(html, /(<div id="root">)(<\/div>)/, body(path, page));
  save(path, html);
}

const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${INDEXABLE.map(p => `  <url><loc>${absoluteUrl(p)}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`
);

// Endereços do site anterior que o Google ainda conhece.
const [sites, systems, apps] = LANDINGS.map(landingPath);
const each = (base, slugs) => [base, ...slugs.split(' ').map(s => `${base}/${s}`)];
const projectsPt = 'topotronics otica-house bateponto-pontotel sistema-siga parceiro-da-construcao jobtto gazin-bank colombo-bank mais-negocio-vibra';
const projectsEn = 'topotronics pontotel siga-system jobtto gazin-bank colombo-bank mais-negocio-vibra parceiro-da-construcao';
const moved = {
  '/': ['/servicos', '/services', '/terminal', '/en', '/en/services', '/en/service-areas/canela-gramado'],
  [sites]: ['/en/services/professional-websites'],
  [systems]: ['/servicos/desenvolvimento-saas', '/en/services/web-systems', '/en/services/saas-development', '/en/services/consulting-and-modernization'],
  [apps]: ['/servicos/react-native', '/en/services/react-native', '/en/services/mobile-app-development'],
  '/projects': [...each('/projetos', projectsPt), ...each('/en/projects', projectsEn), ...each('/laboratorio', 'vitrine-e-estoque mesas-e-cozinha delivery'), ...each('/en/lab', 'delivery tables-and-kitchen')],
  '/contact': ['/orcamento', '/en/quote'],
  '/curriculo': ['/carreira', '/en/career'],
};
let count = 0;
for (const [to, from] of Object.entries(moved)) {
  const url = absoluteUrl(to);
  for (const path of from) {
    save(path, `<!DOCTYPE html>\n<html lang="pt-BR"><head><meta charset="UTF-8" /><title>Página movida</title><link rel="canonical" href="${url}" /><meta http-equiv="refresh" content="0; url=${slash(to)}" /></head><body><p><a href="${slash(to)}">Esta página mudou de endereço.</a></p></body></html>\n`);
    count += 1;
  }
}
// Telas que existem no site mas ficam fora do Google.
for (const path of ['/certifications', '/recommendations']) {
  const page = pageFor(path, 'pt');
  let html = swap(template, /(<title>)[^<]*(<\/title>)/, esc(page.title));
  html = swap(html, /(<meta name="robots" content=")[^"]*(")/, 'noindex, follow');
  html = html.replace(/\s*<link rel="canonical"[^>]*>/, '');
  save(path, html);
}

// Página para endereços que não existem (o servidor responde 404 com ela).
let missing = swap(template, /(<title>)[^<]*(<\/title>)/, 'Página não encontrada | Cristiano Borges');
missing = swap(missing, /(<meta name="robots" content=")[^"]*(")/, 'noindex, follow');
missing = missing.replace(/\s*<link rel="canonical"[^>]*>/, '');
writeFileSync('dist/404.html', missing);

// Redirecionamentos definitivos (301) para o Caddy.
const rules = Object.entries(moved)
  .map(([to, from], i) => `@antigo${i} path ${from.flatMap(f => [f, `${f}/`]).join(' ')}\nredir @antigo${i} ${slash(to)} 301`)
  .join('\n');
writeFileSync('deploy/caddy-redirects.caddy', `${rules}\n`);

console.log(`SEO: ${INDEXABLE.length} páginas, sitemap e ${count} redirecionamentos.`);
