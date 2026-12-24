const origin = 'https://cristianoborges.dev';
const checks = [
  ['/', 'text/html', 'Cristiano Borges'],
  ['/servicos/criacao-de-sites', 'text/html', 'Criação de sites'],
  ['/curriculo', 'text/html', 'Cristiano Borges'],
  ['/projects', 'text/html', 'Cristiano Borges'],
  ['/about', 'text/html', 'Cristiano Borges'],
  ['/contact', 'text/html', 'Cristiano Borges'],
  ['/sitemap.xml', 'xml', `${origin}/`],
  ['/robots.txt', 'text/plain', `${origin}/sitemap.xml`],
  ['/assets/resume/Cristiano-Borges-React-Native.pdf', 'application/pdf', null],
];

for (const [path, type, expected] of checks) {
  const response = await fetch(`${origin}${path}`, { signal: AbortSignal.timeout(30000) });
  if (!response.ok || !response.headers.get('content-type')?.includes(type)) {
    throw new Error(`${path}: HTTP ${response.status}, ${response.headers.get('content-type')}`);
  }
  if (expected && !(await response.text()).includes(expected)) throw new Error(`${path}: conteúdo incorreto`);
  console.log(`OK ${path}`);
}

const redirect = await fetch('https://www.cristianoborges.dev/', { redirect: 'manual', signal: AbortSignal.timeout(30000) });
if (redirect.status !== 301 || redirect.headers.get('location') !== `${origin}/`) {
  throw new Error('Redirecionamento www incorreto');
}
console.log('OK www → domínio principal');

const httpRedirect = await fetch('http://cristianoborges.dev/', { redirect: 'manual', signal: AbortSignal.timeout(30000) });
if (![301, 308].includes(httpRedirect.status) || httpRedirect.headers.get('location') !== `${origin}/`) {
  throw new Error('Redirecionamento HTTP para HTTPS incorreto');
}
console.log('OK HTTP → HTTPS');
