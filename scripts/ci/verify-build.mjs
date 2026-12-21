import { readFileSync, existsSync } from 'node:fs';
import { strict as assert } from 'node:assert';

const origin = 'https://cristianoborges.dev';
const html = readFileSync('dist/index.html', 'utf8');
const resume = 'dist/assets/resume/Cristiano-Borges-React-Native.pdf';

assert(html.includes('Cristiano Borges'), 'O HTML precisa identificar Cristiano Borges');
assert(html.includes('name="description"'), 'Descrição ausente');
assert(html.includes('google-site-verification'), 'Verificação do Search Console ausente');
assert(html.includes('https://cristianoborges.dev/share-v2.png'), 'Imagem de compartilhamento ausente');
assert(html.includes('application/ld+json'), 'Dados estruturados ausentes');
assert(!/hxndev|HxnDev|Hassan Shahzad|hassanshahzad/i.test(html), 'Restou dado do template anterior');
assert(existsSync('dist/share-v2.png'), 'Arquivo da imagem de compartilhamento ausente');
assert(existsSync(resume), 'Currículo ausente');
assert(readFileSync(resume).subarray(0, 4).toString() === '%PDF', 'Currículo inválido');
assert(!existsSync('dist/assets/resume/hassan_resume.pdf'), 'Currículo antigo ainda está no build');

const robots = readFileSync('dist/robots.txt', 'utf8');
assert(robots.includes(`${origin}/sitemap.xml`), 'robots.txt');
const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
assert(sitemap.includes(`${origin}/`), 'sitemap');
assert(!/github\.io|hxndev/i.test(sitemap), 'URL antiga no sitemap');

for (const [, path] of html.matchAll(/(?:src|href)="(\/[^"?#]+)"/g)) {
  assert(existsSync(`dist${path}`), `Arquivo ausente: ${path}`);
}

console.log('Build validado: identidade, currículo, sitemap, robots e assets.');
