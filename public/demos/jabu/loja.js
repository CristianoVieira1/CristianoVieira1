{
const { sabores, caixas, whatsapp } = JABU, $ = i => document.getElementById(i);
const reais = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const chave = 'jabu-carrinho';
let tam = 6, mix = { jabuticaba: 2, acai: 2, amora: 2 }, carrinho = [], thumbs = {}, feito = false;
try {
  const g = JSON.parse(localStorage.getItem(chave));
  if (Array.isArray(g)) carrinho = g.filter(l => caixas.some(c => c.n === l.n) && l.mix && l.q > 0);
} catch {}
const caixa = n => caixas.find(c => c.n === n);
const soma = () => sabores.reduce((s, f) => s + mix[f.id], 0);
const total = () => carrinho.reduce((s, l) => s + caixa(l.n).preco * l.q, 0);
const resumo = m => sabores.filter(f => m[f.id]).map(f => `${m[f.id]} ${f.nome}`).join(', ');

let t;
function avisa(m) { $('aviso').textContent = m; $('aviso').classList.add('on'); clearTimeout(t); t = setTimeout(() => $('aviso').classList.remove('on'), 2600); }

$('tamanhos').insertAdjacentHTML('beforeend', caixas.map(c =>
  `<label><input type="radio" name="tam" id="tam-${c.n}" value="${c.n}" ${c.n === tam ? 'checked' : ''}><span><b>${c.n} latas</b>${reais(c.preco / c.n)} cada</span></label>`).join(''));
$('linhas').innerHTML = sabores.map(f => `<div class="sab"><img alt="" data-s="${f.id}"><div><b>${f.nome}</b><small>${f.linha}</small></div>
  <div class="passo"><button type="button" data-m="-1" data-f="${f.id}" aria-label="Tirar uma ${f.nome}">−</button><output id="q-${f.id}"></output><button type="button" data-m="1" data-f="${f.id}" aria-label="Pôr uma ${f.nome}">+</button></div></div>`).join('');

let antes = [];
function pinta() {
  const s = soma(), falta = tam - s, c = caixa(tam);
  for (const f of sabores) {
    $('q-' + f.id).textContent = mix[f.id];
    document.querySelector(`[data-f="${f.id}"][data-m="-1"]`).disabled = !mix[f.id];
    document.querySelector(`[data-f="${f.id}"][data-m="1"]`).disabled = !falta;
  }
  const v = $('vagas'), lista = sabores.flatMap(f => Array(mix[f.id]).fill(f.id));
  v.style.gridTemplateColumns = `repeat(${{ 6: 3, 12: 6, 24: 8 }[tam]},minmax(0,1fr))`;
  v.classList.toggle('seis', tam === 6);
  v.setAttribute('aria-label', `Caixa de ${tam}: ${resumo(mix) || 'vazia'}`);
  while (v.children.length > tam) v.lastChild.remove();
  while (v.children.length < tam) v.append(document.createElement('div'));
  [...v.children].forEach((d, i) => {
    const id = lista[i]; if (antes[i] === id && d.dataset.ok === (id || '-')) return;
    d.dataset.ok = id || '-'; d.className = id ? 'cheia' : ''; d.textContent = '';
    if (id) { const im = new Image; im.alt = ''; im.dataset.s = id; if (thumbs[id]) im.src = thumbs[id]; d.append(im); }
  });
  antes = lista;
  $('preco').textContent = reais(c.preco); $('unid').textContent = `caixa com ${tam} latas`;
  $('adicionar').disabled = falta > 0;
  $('adicionar').textContent = falta ? `Falta${falta > 1 ? 'm' : ''} ${falta} lata${falta > 1 ? 's' : ''}` : 'Pôr no carrinho';
  $('completar').disabled = !falta; $('esvaziar').disabled = !s;
}
$('tamanhos').onchange = e => {
  tam = +e.target.value;
  for (let i = sabores.length - 1; soma() > tam; i = (i + sabores.length - 1) % sabores.length) if (mix[sabores[i].id]) mix[sabores[i].id]--;
  pinta();
};
$('linhas').onclick = e => { const b = e.target.closest('button'); if (b) { mix[b.dataset.f] += +b.dataset.m; pinta(); } };
$('completar').onclick = () => { while (soma() < tam) mix[sabores.reduce((a, b) => mix[b.id] < mix[a.id] ? b : a).id]++; pinta(); };
$('esvaziar').onclick = () => { for (const f of sabores) mix[f.id] = 0; pinta(); };
$('adicionar').onclick = () => {
  const igual = carrinho.find(l => l.n === tam && sabores.every(f => (l.mix[f.id] || 0) === mix[f.id]));
  igual ? igual.q++ : carrinho.push({ n: tam, mix: { ...mix }, q: 1 });
  feito = false; salva(); $('carrinho').showModal();
};
function salva() {
  try { localStorage.setItem(chave, JSON.stringify(carrinho)); } catch {}
  $('conta').textContent = carrinho.reduce((s, l) => s + l.q, 0);
  $('itens').innerHTML = carrinho.length ? carrinho.map((l, i) => `<div class="item"><div><b>Caixa com ${l.n} latas</b><p>${resumo(l.mix)}</p></div><b>${reais(caixa(l.n).preco * l.q)}</b>
    <div class="passo"><button type="button" data-i="${i}" data-m="-1" aria-label="Uma caixa a menos">−</button><output>${+l.q}</output><button type="button" data-i="${i}" data-m="1" aria-label="Uma caixa a mais">+</button></div><button type="button" class="tira" data-i="${i}">Remover</button></div>`).join('')
    : feito ? '<p>Pedido de demonstração concluído. Nada foi cobrado.</p>' : '<p>Seu carrinho está vazio. Monte uma caixa e ela aparece aqui.</p>';
  $('total').innerHTML = carrinho.length ? `<p><span>Total</span><strong>${reais(total())}</strong></p><button id="finalizar" class="bt limao" type="button">Finalizar pedido</button><small>${whatsapp ? 'O pedido abre pronto no WhatsApp.' : 'Loja de demonstração: nenhum pagamento é feito.'}</small>` : '';
}
$('carrinho').onclick = e => {
  const b = e.target.closest('button');
  if (e.target === $('carrinho') && e.clientX < $('carrinho').getBoundingClientRect().left) return $('carrinho').close();
  if (!b) return;
  if (b.id === 'fechar') return $('carrinho').close();
  if (b.id === 'finalizar') {
    if (whatsapp) {
      const m = 'Olá! Quero pedir:\n' + carrinho.map(l => `${l.q}x caixa com ${l.n} (${resumo(l.mix)})`).join('\n') + `\nTotal: ${reais(total())}`;
      window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(m)}`, '_blank', 'noopener'); return;
    }
    carrinho = []; feito = true; salva(); return $('fechar').focus();
  }
  const i = +b.dataset.i, m = b.dataset.m;
  if (m) { carrinho[i].q += +m; if (!carrinho[i].q) carrinho.splice(i, 1); } else carrinho.splice(i, 1);
  salva(); ($('itens').querySelector(m ? `[data-i="${i}"][data-m="${m}"]` : 'button') || $('fechar')).focus();
};
$('abrir-carrinho').onclick = () => $('carrinho').showModal();

/* sabores */
let atual = 0;
$('lista').innerHTML = sabores.map((f, i) => `<button type="button" role="radio" data-n="${i}">${f.nome} ${f.linha}</button>`).join('');
$('f-notas').innerHTML = Object.keys(sabores[0].notas).map(k => `<div><dt>${k}</dt><dd role="img"><i></i></dd></div>`).join('');
function escolhe(i, foco) {
  atual = i; const f = sabores[i], r = document.documentElement.style;
  [...$('lista').children].forEach((b, j) => { b.setAttribute('aria-checked', j === i); b.tabIndex = j === i ? 0 : -1; if (foco && j === i) b.focus(); });
  $('f-desc').textContent = f.desc;
  Object.values(f.notas).forEach((v, j) => { const d = $('f-notas').children[j].lastChild; d.firstChild.style.width = v + '%'; d.setAttribute('aria-label', v + ' de 100'); });
  r.setProperty('--bg', f.bg); r.setProperty('--luz', f.luz); r.setProperty('--limao', f.viva);
  dispatchEvent(new CustomEvent('sabor', { detail: i }));
}
$('lista').onclick = e => { const b = e.target.closest('button'); if (b) escolhe(+b.dataset.n); };
$('lista').onkeydown = e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); escolhe((atual + d + sabores.length) % sabores.length, true); } };
$('f-add').onclick = () => {
  const f = sabores[atual];
  if (soma() >= tam) { const o = sabores.filter(x => x !== f && mix[x.id]).sort((a, b) => mix[b.id] - mix[a.id])[0]; if (!o) return avisa(`A caixa já está cheia de ${f.nome}`); mix[o.id]--; }
  mix[f.id]++; pinta(); avisa(`${f.nome}: ${mix[f.id]} na caixa de ${tam}`);
};
addEventListener('thumbs', e => { thumbs = e.detail; document.querySelectorAll('img[data-s]').forEach(i => i.src = thumbs[i.dataset.s]); });

/* cabeçalho some ao descer e volta ao subir */
let uy = null;
addEventListener('scroll', () => {
  const y = scrollY, t = $('topo'), noClaro = document.querySelector('.opaco').getBoundingClientRect().top < 40;
  uy ??= y;
  if (Math.abs(y - uy) > 6) { t.classList.toggle('some', y > uy && y > 200 && !t.contains(document.activeElement)); uy = y; }
  t.classList.toggle('claro', noClaro && document.querySelector('footer').getBoundingClientRect().top > 40);
}, { passive: true });
pinta(); salva(); escolhe(0);
}
