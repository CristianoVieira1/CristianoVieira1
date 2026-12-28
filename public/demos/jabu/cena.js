{
const { sabores } = JABU, $ = i => document.getElementById(i);
const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
const TAU = Math.PI * 2, lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const suave = t => (t = lim(t)) * t * (3 - 2 * t), mix = (a, b, t) => a + (b - a) * t;
let semente = 11; const rnd = () => ((semente = Math.imul(semente, 48271) % 2147483647) & 0x7fffffff) / 2147483647;

/* ---------- rótulo: um canvas por sabor, 360 graus da lata ---------- */
const LW = 3072, LH = 1736;
function rotulo(f, esc) {
  const c = document.createElement('canvas'); c.width = LW * esc; c.height = LH * esc;
  const g = c.getContext('2d'); g.scale(esc, esc);
  const creme = '#fff3fb', fat = s => `400 ${s}px "Bagel Fat One",sans-serif`, txt = (s, w = 600) => `${w} ${s}px Figtree,sans-serif`;
  const bola = (x, y, r, cor = f.escura) => {
    g.fillStyle = cor; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
    g.strokeStyle = creme; g.lineWidth = r * .13; g.lineCap = 'round'; g.beginPath(); g.arc(x, y, r * .66, 3.5, 4.5); g.stroke();
  };
  g.fillStyle = f.cor; g.fillRect(0, 0, LW, LH);
  // faixa ondulada que sobe pela frente
  const onda = (dx, w, cor) => { g.strokeStyle = cor; g.lineWidth = w; g.beginPath(); for (let y = -40; y <= LH + 40; y += 20) g.lineTo(LW / 2 + dx + Math.sin(y / LH * TAU) * 90, y); g.stroke(); };
  semente = 77;
  const lado = s => LW / 2 + s;
  if (f.motivo === 'tronco') {
    onda(-430, 150, f.viva); onda(430, 60, f.viva);
    for (let i = 0; i < 24; i++) { const y = i * 78 - 20, o = Math.sin(y / LH * TAU) * 90; bola(lado(-430) + o + (i % 2 ? 88 : -84) + rnd() * 26, y + rnd() * 30, 50 + rnd() * 30); if (i % 2) bola(lado(430) + o + (i % 4 > 2 ? 52 : -46), y, 34 + rnd() * 18); }
  } else if (f.motivo === 'cacho') {
    for (let k = 0; k < 7; k++) for (const s of [-1, 1]) {
      const x = lado(s * (330 + k * 62)), n = 25 - Math.abs(k - 3) * 4;
      g.strokeStyle = f.viva; g.lineWidth = 12; g.beginPath(); g.moveTo(x, -10); g.lineTo(x, n * 62); g.stroke();
      for (let i = 0; i < n; i++) bola(x + (i % 2 ? 11 : -11), i * 62 + 20 + k % 2 * 30, 29, rnd() < .12 ? f.viva : f.escura);
    }
  } else {
    for (const s of [-1, 1]) for (let j = 0; j < 4; j++) {
      const cx = lado(s * (450 + (j % 2) * 40)), cy = 170 + j * 465;
      g.fillStyle = f.viva; for (let a = 0; a < 6; a++) { g.save(); g.translate(cx, cy - 150); g.rotate(a / 6 * TAU); g.beginPath(); g.ellipse(0, -62, 27, 64, 0, 0, TAU); g.fill(); g.restore(); }
      for (let r = -3; r <= 3; r++) for (let q = -2; q <= 2; q++) { const x = q * 62 + (r & 1 ? 31 : 0), y = r * 54; if (x * x / 24000 + y * y / 34000 < 1) bola(cx + x, cy + y, 37); }
    }
  }
  // frente: nome em pé
  g.save(); g.translate(LW / 2, LH / 2 + 40); g.rotate(-Math.PI / 2); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = creme;
  let s = 640; g.font = fat(s); s *= 1330 / g.measureText('JABU').width; g.font = fat(Math.min(s, 660)); g.fillText('JABU', 0, 0); g.restore();
  g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = f.escura; g.fillRect(0, 0, LW, 96); g.fillRect(0, LH - 116, LW, 116);
  g.fillStyle = creme; g.font = txt(46, 800); g.fillText(`${f.nome} ${f.linha}`, LW / 2, 64); g.fillText('Bebida energética gaseificada, 269 ml', LW / 2, LH - 42);
  // lateral esquerda: ingredientes
  g.textAlign = 'left'; let x = 120, y = 250;
  g.font = fat(92); g.fillText('O que tem dentro', x, y); g.font = txt(40, 500); y += 80;
  const quebra = (t, larg, alt) => { let l = ''; for (const p of t.split(' ')) { if (g.measureText(l + p).width > larg) { g.fillText(l, x, y); y += alt; l = ''; } l += p + ' '; } g.fillText(l, x, y); y += alt; };
  quebra(`Água gaseificada, suco de ${f.nome.toLowerCase()} (18%), suco de maçã, extrato de guaraná, ${f.linha.slice(4)}, taurina, vitaminas B3, B6 e B12, acidulante ácido cítrico.`, 720, 56);
  y += 60; g.font = fat(150); g.fillStyle = f.viva; g.fillText('80 mg', x, y + 80); g.fillStyle = creme; g.font = txt(40, 700); g.fillText('de cafeína por lata', x, y + 140); y += 260;
  g.font = txt(38, 700); quebra('Crianças, gestantes, lactantes, idosos e pessoas sensíveis à cafeína: consultar o médico antes do consumo.', 720, 52);
  y += 20; quebra('Não é recomendado o consumo com bebida alcoólica.', 720, 52);
  // lateral direita: tabela nutricional e código de barras
  x = 2250; g.fillStyle = creme; g.beginPath(); g.roundRect(x, 170, 700, 860, 36); g.fill();
  g.fillStyle = f.escura; g.font = fat(56); g.fillText('Informação nutricional', x + 40, 260); g.font = txt(34); g.fillText('Porção: 269 ml (1 lata)', x + 40, 312);
  [['Valor energético', '62 kcal'], ['Carboidratos', '15 g'], ['Açúcares totais', '13 g'], ['Proteínas', '0 g'], ['Gorduras', '0 g'], ['Sódio', '38 mg'], ['Taurina', '1.000 mg'], ['Cafeína', '80 mg']].forEach(([a, b], i) => {
    const yy = 395 + i * 80; g.fillRect(x + 40, yy - 52, 620, 4); g.font = txt(40); g.textAlign = 'left'; g.fillText(a, x + 40, yy); g.font = txt(40, 800); g.textAlign = 'right'; g.fillText(b, x + 660, yy);
  });
  g.fillStyle = creme; g.beginPath(); g.roundRect(x, 1090, 420, 330, 28); g.fill(); g.fillStyle = f.escura;
  for (let b = x + 40; b < x + 372;) { const w = 4 + (rnd() * 4 | 0) * 4; g.fillRect(b, 1125, w, 210); b += w + 5 + (rnd() * 3 | 0) * 4; }
  g.textAlign = 'center'; g.font = txt(32, 700); g.fillText('demonstração', x + 210, 1390);
  g.fillStyle = f.viva; g.beginPath(); g.arc(x + 575, 1255, 125, 0, TAU); g.fill(); g.fillStyle = f.escura; g.font = fat(56); g.fillText('Recicle', x + 575, 1250); g.font = txt(32, 700); g.fillText('esta lata', x + 575, 1296);
  return c;
}

/* lata desenhada em 2D, usada quando o navegador não tem WebGL */
function lata2d(r) {
  const c = document.createElement('canvas'); c.width = 220; c.height = 480; const g = c.getContext('2d');
  g.fillStyle = '#c9c4d6'; g.beginPath(); g.roundRect(28, 4, 164, 472, 26); g.fill();
  g.save(); g.beginPath(); g.roundRect(10, 44, 200, 396, 14); g.clip(); g.drawImage(r, r.width * .34, 0, r.width * .32, r.height, 10, 44, 200, 396);
  const s = g.createLinearGradient(10, 0, 210, 0); [[0, '#0009'], [.2, '#fff5'], [.35, '#fff0'], [.75, '#0002'], [1, '#000a']].forEach(a => s.addColorStop(...a)); g.fillStyle = s; g.fillRect(0, 0, 220, 480); g.restore();
  return c.toDataURL();
}

const fontes = Promise.race([Promise.all(['400 100px "Bagel Fat One"', '500 40px Figtree', '600 40px Figtree', '700 40px Figtree', '800 40px Figtree'].map(f => document.fonts.load(f, 'JABUçãí'))), new Promise(r => setTimeout(r, 3500))]).catch(() => {});
fontes.then(() => { try { inicia(); } catch (e) { console.warn('Sem 3D:', e); semGL(); } });

function semGL() {
  document.documentElement.classList.add('sem3d');
  const t = {}; for (const f of sabores) t[f.id] = lata2d(rotulo(f, .3));
  dispatchEvent(new CustomEvent('thumbs', { detail: t }));
  const im = new Image; im.id = 'lata-parada'; im.alt = 'Lata de Jabu'; im.src = t.jabuticaba; $('inicio').append(im);
  addEventListener('sabor', e => im.src = t[sabores[e.detail].id]);
  let p = 0; $('sacudir').onclick = () => { p = p >= 100 ? 0 : p + 20; $('barra').firstChild.style.transform = `scaleX(${p / 100})`; $('barra').setAttribute('aria-valuenow', p); $('pct').textContent = p + '%'; $('ag-t').textContent = p >= 100 ? 'Tsssss!' : 'Agite até estourar'; };
}

function inicia() {
  const T = THREE, V3 = T.Vector3, tela = $('cena');
  const rend = new T.WebGLRenderer({ canvas: tela, alpha: true, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: false });
  rend.toneMapping = T.NeutralToneMapping; rend.toneMappingExposure = 1.05;
  const cena = new T.Scene, cam = new T.PerspectiveCamera(26, 1, 1, 80), DIST = 5 / Math.tan(13 * Math.PI / 180); cam.position.z = DIST;
  const pequeno = innerWidth < 760;

  /* estúdio: painéis de luz que aparecem refletidos no metal */
  {
    const e = new T.Scene; e.background = new T.Color('#2a1048');
    const painel = (cor, f, x, y, z, w, h) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(cor).multiplyScalar(f), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m); };
    painel('#ffffff', 9, -7, 2, 4, 2.4, 13); painel('#ffd9f4', 6, 8, 1, 2, 1.6, 13); painel('#ffffff', 5, 0, 10, 2, 12, 5);
    painel('#b98cff', 2.4, 0, 0, -10, 14, 8); painel('#f3e8ff', 3.2, 0, 8, -7, 13, 7); painel('#ffffff', 1.4, 2, 1, 12, 5, 6); painel('#7a2bd0', 1.5, 0, -9, 0, 14, 14);
    const p = new T.PMREMGenerator(rend); cena.environment = p.fromScene(e, .025).texture; p.dispose();
  }
  const luz = new T.DirectionalLight('#fff', 2.3); luz.position.set(-4, 4, 10); cena.add(luz);
  const contra = new T.DirectionalLight('#ff9be0', 1.4); contra.position.set(7, -2, -3); cena.add(contra);

  /* ---------- lata ---------- */
  const lata = new T.Group, corpo = new T.Group; cena.add(lata); lata.add(corpo);
  const alu = new T.MeshStandardMaterial({ color: '#dcd8e6', metalness: 1, roughness: .24 });
  const aluE = new T.MeshStandardMaterial({ color: '#b9b4c6', metalness: 1, roughness: .38, side: 2 });
  const perfil = [[0, -1.98], [.5, -2.04], [.7, -2.24], [.76, -2.27], [.82, -2.22], [.97, -1.95], [.99, -1.88], [.99, 1.72], [.97, 1.8], [.84, 2.08], [.82, 2.13], [.86, 2.17], [.88, 2.22], [.86, 2.27], [.82, 2.27], [.8, 2.22], [.78, 2.1], [.74, 2.08], [.7, 2.13], [0, 2.13]].map(p => new T.Vector2(...p));
  corpo.add(new T.Mesh(new T.LatheGeometry(perfil, 72), alu));
  const boca = new T.Mesh(new T.CircleGeometry(1, 28), new T.MeshBasicMaterial({ color: '#12021f' })); boca.rotation.x = -Math.PI / 2; boca.scale.set(.27, .2, 1); boca.position.set(0, 2.137, .4); boca.visible = false; corpo.add(boca);
  const anel = new T.Group; anel.position.set(0, 2.16, 0); corpo.add(anel);
  {
    const f = new T.Shape; f.absellipse(0, .16, .21, .34, 0, TAU); const h = new T.Path; h.absellipse(0, .27, .13, .14, 0, TAU); f.holes.push(h);
    const m = new T.Mesh(new T.ExtrudeGeometry(f, { depth: .025, bevelSize: .015, bevelThickness: .015, bevelSegments: 2, curveSegments: 20 }), aluE); m.rotation.x = -Math.PI / 2; anel.add(m);
    const r = new T.Mesh(new T.SphereGeometry(.07, 14, 8), aluE); r.scale.y = .5; r.position.y = 2.2; corpo.add(r);
    const v = new T.Mesh(new T.TorusGeometry(1, .035, 6, 40), new T.MeshStandardMaterial({ color: '#6f6880', metalness: 1, roughness: .4 })); v.rotation.x = -Math.PI / 2; v.scale.set(.29, .22, .4); v.position.set(0, 2.132, .4); corpo.add(v);
  }

  /* rótulo: malha que passa de cilindro a plano mudando só a curvatura */
  const NU = 96, R = 1.004, RY0 = -1.87, RY1 = 1.71, gR = new T.PlaneGeometry(1, 1, NU, 1), pR = gR.attributes.position, nR = gR.attributes.normal;
  let curvaAtual = -1;
  function curva(ab) {
    if (ab === curvaAtual) return; curvaAtual = ab;
    const k = Math.max(1e-4, 1 - ab) / R;
    for (let l = 0; l < 2; l++) for (let i = 0; i <= NU; i++) {
      const s = (i / NU - .5) * TAU * R, a = s * k, j = l * (NU + 1) + i;
      pR.setXYZ(j, Math.sin(a) / k, l ? RY0 : RY1, (Math.cos(a) - 1) / k + R); nR.setXYZ(j, Math.sin(a), 0, Math.cos(a));
    }
    pR.needsUpdate = nR.needsUpdate = true;
  }
  curva(0);
  /* gotas de condensação, em mapa de normais calculado aqui */
  const gotas = (() => {
    const w = 1024, h = 576, a = new Float32Array(w * h), d = new Uint8Array(w * h * 4); semente = 5;
    for (let n = 0; n < 1500; n++) {
      const r = 1.6 + Math.pow(rnd(), 5) * 9, cx = rnd() * w, cy = r + rnd() * (h - 2 * r);
      for (let y = Math.ceil(cy - r); y < cy + r; y++) for (let x = Math.ceil(cx - r); x < cx + r; x++) { const q = 1 - ((x - cx) ** 2 + (y - cy) ** 2) / (r * r); if (q > 0 && y >= 0 && y < h) { const i = y * w + (x + w) % w; a[i] = Math.max(a[i], Math.sqrt(q) * r * .6); } }
    }
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x, dx = a[y * w + (x + 1) % w] - a[y * w + (x + w - 1) % w], dy = a[Math.min(h - 1, y + 1) * w + x] - a[Math.max(0, y - 1) * w + x], l = Math.hypot(dx, dy, 2);
      d.set([127 - dx / l * 127, 127 - dy / l * 127, 127 + 2 / l * 127, 255], i * 4);
    }
    const t = new T.DataTexture(d, w, h); t.wrapS = 1000; t.magFilter = t.minFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
  })();
  const tex = sabores.map(f => { const t = new T.CanvasTexture(rotulo(f, pequeno ? 2 / 3 : 1)); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; });
  const matR = new T.MeshPhysicalMaterial({ map: tex[0], metalness: .08, roughness: .4, clearcoat: .8, clearcoatRoughness: .12, normalMap: gotas, side: 2 });
  const rot = new T.Mesh(gR, matR); rot.frustumCulled = false; const gRot = new T.Group; gRot.add(rot); cena.add(gRot);

  /* ---------- frutas, folhas e gelo ---------- */
  function junta(partes) { // [geometria, cor, matriz]
    const p = [], n = [], c = [], v = new V3, q = new T.Matrix3, k = new T.Color;
    for (const [g0, cor, m = new T.Matrix4] of partes) {
      const g = g0.index ? g0.toNonIndexed() : g0, a = g.attributes; q.getNormalMatrix(m);
      for (let i = 0; i < a.position.count; i++) {
        v.fromBufferAttribute(a.position, i); typeof cor === 'function' ? cor(v, k) : k.set(cor); c.push(k.r, k.g, k.b);
        v.applyMatrix4(m); p.push(v.x, v.y, v.z); v.fromBufferAttribute(a.normal, i).applyMatrix3(q).normalize(); n.push(v.x, v.y, v.z);
      }
    }
    const g = new T.BufferGeometry; g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); return g;
  }
  const M = (x, y, z, sx = 1, sy = sx, sz = sx, rx = 0, ry = 0, rz = 0) => new T.Matrix4().compose(new V3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new V3(sx, sy, sz));
  const esf = (a = 28, b = 20) => new T.SphereGeometry(1, a, b), c1 = new T.Color, c2 = new T.Color;
  const folhaG = (w, h, dobra) => { const g = new T.PlaneGeometry(1, 1, 8, 16), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) * 2, t = p.getY(i) + .5, l = Math.pow(Math.sin(Math.PI * Math.min(.995, t * .97 + .02)), .8) * w; p.setXYZ(i, u * l, t * h, Math.abs(u) * l * .35 + Math.sin(t * 2.6) * dobra); } g.computeVertexNormals(); return g; };
  const verde = (v, k) => k.set('#3f7d1c').lerp(c2.set('#a6d63a'), lim(1 - Math.abs(v.x) * 9) * .8);
  const casca = (v, k) => k.set('#1b0526').lerp(c1.set('#7a1650'), lim((v.y - .35) * .8) + .12 * Math.sin(v.x * 9 + v.z * 7) * lim(v.y));
  const estrela = []; for (let i = 0; i < 5; i++) estrela.push([new T.ConeGeometry(.09, .26, 4), '#8a6a35', M(Math.cos(i / 5 * TAU) * .12, 1.0, Math.sin(i / 5 * TAU) * .12, 1, 1, .4, Math.sin(i / 5 * TAU) * 1.35, 0, -Math.cos(i / 5 * TAU) * 1.35)]);
  const gJab = junta([[esf(40, 28), casca], ...estrela]);
  const gJabF = junta([[esf(40, 28), casca], [folhaG(.5, 2.1, .3), verde, M(.05, .95, 0, 1, 1, 1, .5, .5, -.8)], [folhaG(.36, 1.4, .25), verde, M(-.05, .95, 0, 1, 1, 1, .3, -.9, .9)], [new T.CylinderGeometry(.05, .07, .55, 8), '#6b4a26', M(0, 1.2, 0)]]);
  const gMeia = junta([[new T.SphereGeometry(1, 40, 16, 0, TAU, Math.PI / 2, Math.PI / 2), '#24072f'], [new T.TorusGeometry(.95, .055, 10, 44), '#a01f63', M(0, 0, 0, 1, 1, 1, Math.PI / 2)],
    [esf(36, 20), (v, k) => k.set('#fff4f4').lerp(c1.set('#e9a3cf'), Math.pow(lim(Math.hypot(v.x, v.z)), 5)), M(0, -.02, 0, .93, .2, .93)], [esf(20, 14), '#b98a5a', M(-.27, .13, .05, .3, .14, .2, 0, .5)], [esf(20, 14), '#a8794c', M(.3, .12, -.1, .27, .14, .19, 0, -.7)]]);
  const bagas = []; for (let i = 0; i < 9; i++) { const y = i * .42 - 1.7, a = i * 2.4; bagas.push([esf(20, 14), (v, k) => k.set('#23124a').lerp(c1.set('#6d5aa8'), lim(v.y * .5 + .1)), M(Math.cos(a) * .33, y, Math.sin(a) * .33, .36)]); }
  const gAcai = junta([...bagas, [new T.CylinderGeometry(.05, .07, 4.2, 8), '#7d9a2c', M(0, .1, 0)]]);
  const gomos = []; for (let i = 0; i < 52; i++) { const y = 1 - (i + .5) / 52 * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996; gomos.push([new T.IcosahedronGeometry(1, 3), (v, k) => k.set('#2a0a5e').lerp(c1.set('#7d1f8f'), i % 4 / 6 + .1), M(Math.cos(a) * r * .74, y * .98, Math.sin(a) * r * .74, .23 + (i % 3) * .012)]); }
  for (let i = 0; i < 6; i++) gomos.push([folhaG(.16, .75, -.25), verde, M(0, 1.06, 0, 1, 1, 1, 1.25, i / 6 * TAU, 0, 0).multiply(new T.Matrix4)]);
  const gAmora = junta([[esf(20, 14), '#1c0540', M(0, 0, 0, .74, .98, .74)], ...gomos.slice(0, 52), ...[0, 1, 2, 3, 4, 5].map(i => [folhaG(.16, .72, -.2), verde, new T.Matrix4().makeRotationY(i / 6 * TAU).multiply(M(0, 1.08, .02, 1, 1, 1, 1.35))])]);
  const gGelo = (() => { const g = new T.BoxGeometry(2, 2, 2, 12, 12, 12), p = g.attributes.position, n = g.attributes.normal, v = new V3, b = new V3; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); b.copy(v).clampScalar(-.76, .76); v.sub(b).normalize(); n.setXYZ(i, v.x, v.y, v.z); const o = .04 * Math.sin(b.x * 5 + b.y * 3) * Math.cos(b.z * 4 + b.y * 2); b.addScaledVector(v, .24 + o); p.setXYZ(i, b.x, b.y, b.z); } g.computeVertexNormals(); return g; })();
  const pele = new T.MeshPhysicalMaterial({ vertexColors: true, roughness: .26, clearcoat: 1, clearcoatRoughness: .08, side: 2, envMapIntensity: .9 });
  const vidro = (base, veios, lado = 0) => new T.ShaderMaterial({ transparent: true, depthWrite: false, side: lado, uniforms: { tinta: { value: new T.Color('#c9b0ff') }, base: { value: base }, veios: { value: veios } },
    vertexShader: 'varying vec3 n,v,o;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-p.xyz;o=position;gl_Position=projectionMatrix*p;}',
    fragmentShader: `varying vec3 n,v,o;uniform vec3 tinta;uniform float base,veios;
      float cx(vec3 r,vec3 d,float a,float b){return smoothstep(a,b,dot(r,normalize(d)));}
      void main(){vec3 N=normalize(n),V=normalize(v);if(!gl_FrontFacing)N=-N;
        vec3 q=o*3.;N=normalize(N+veios*.16*vec3(sin(q.y*2.+q.z),sin(q.z*2.3+q.x),sin(q.x*1.9+q.y)));
        vec3 r=reflect(-V,N);float f=pow(1.-max(dot(N,V),0.),2.2);
        float s=cx(r,vec3(-.6,.65,.5),.88,.95)+.7*cx(r,vec3(.9,.1,.3),.93,.98)+.35*cx(r,vec3(0.,1.,.1),.8,1.);
        float w=veios*.28*pow(abs(sin(q.x*1.3+sin(q.y*1.7)+q.z)),14.);
        gl_FragColor=vec4(mix(tinta,vec3(1.),clamp(f*.8+s+w,0.,1.)),clamp(base+f*.62+s*.9+w,0.,1.));}` });
  const mGelo = vidro(.2, 1), mGeloT = vidro(.1, 1, 1), mBolha = vidro(.03, 0);
  const tipos = {
    jab: () => new T.Mesh(gJab, pele), jabf: () => new T.Mesh(gJabF, pele), meia: () => new T.Mesh(gMeia, pele), acai: () => new T.Mesh(gAcai, pele), amora: () => new T.Mesh(gAmora, pele),
    gelo: () => { const g = new T.Group, a = new T.Mesh(gGelo, mGeloT), b = new T.Mesh(gGelo, mGelo); b.renderOrder = 1; g.add(a, b); return g; }, bolha: () => new T.Mesh(gBolha, mBolha)
  };
  const gBolha = esf(20, 14), tam = { jab: .5, jabf: .52, meia: .56, acai: .34, amora: .5, gelo: .5, bolha: .11 };
  semente = 2024;
  const ordem = ['jabf', 'gelo', 'amora', 'meia', 'jab', 'gelo', 'acai', 'jab', 'amora', 'gelo', 'jabf', 'meia'], ALT = 15, itens = [];
  const nF = pequeno ? 18 : 36, nB = pequeno ? 14 : 34;
  for (let i = 0; i < nF + nB; i++) {
    const fr = i < nF, tipo = fr ? ordem[i % ordem.length] : 'bolha', o = tipos[tipo](), z = fr ? mix(-5, 2.6, Math.pow(rnd(), .8)) : mix(-3, 3, rnd());
    itens.push({ o, bolha: !fr, x: fr ? (((i * .618034) % 1) * 2 - 1) * 1.08 : rnd() * 2 - 1, y: ((i * .381966 + rnd() * .08) % 1) * ALT, z, s: tam[tipo] * mix(.75, 1.2, rnd()), v: mix(.8, 1.5, rnd()), g: [rnd() * 6, rnd() * 6, rnd() * 6], w: [rnd() - .5, rnd() - .5, rnd() - .5] });
    cena.add(o);
  }

  /* fita de suco em volta da lata */
  const suco = new T.Group; lata.add(suco);
  for (const [vira, r0, y0] of [[1.35, 1.75, -1.5], [.9, 2.25, .5]]) {
    const pts = []; for (let i = 0; i <= 40; i++) { const t = i / 40, a = t * vira * TAU + y0; pts.push(new V3(Math.cos(a) * (r0 + Math.sin(t * 9) * .16), y0 + t * 2 + Math.sin(t * 7) * .25, Math.sin(a) * r0)); }
    const cv = new T.CatmullRomCurve3(pts), g = new T.TubeGeometry(cv, 180, 1, 12), p = g.attributes.position, v = new V3, c = new V3;
    for (let i = 0; i <= 180; i++) { const t = i / 180; cv.getPointAt(t, c); const e = Math.pow(Math.sin(Math.PI * lim(t, .004, .996)), .7) * (.075 + .035 * Math.sin(t * 34) + .03 * Math.sin(t * 13)); for (let j = 0; j <= 12; j++) { const k = i * 13 + j; v.fromBufferAttribute(p, k).sub(c).multiplyScalar(e).add(c); p.setXYZ(k, v.x, v.y, v.z); } }
    g.computeVertexNormals(); suco.add(new T.Mesh(g, new T.MeshPhysicalMaterial({ color: '#6a0f86', roughness: .06, clearcoat: 1, metalness: .1 })));
  }

  /* jato e espuma */
  const NP = 420, jP = new Float32Array(NP * 3).fill(999), jV = new Float32Array(NP * 3), jL = new Float32Array(NP), gJ = new T.BufferGeometry; gJ.setAttribute('position', new T.BufferAttribute(jP, 3));
  const pingo = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(26, 24, 2, 32, 32, 30); r.addColorStop(0, '#fff'); r.addColorStop(.6, '#f1dcff'); r.addColorStop(1, '#f1dcff00'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); })();
  const jato = new T.Points(gJ, new T.PointsMaterial({ map: pingo, size: .2, transparent: true, depthWrite: false })); jato.frustumCulled = false; jato.visible = false; cena.add(jato);
  const espuma = new T.InstancedMesh(gBolha, new T.MeshStandardMaterial({ color: '#f6e6ff', roughness: .4 }), 70), esP = []; espuma.visible = false; espuma.frustumCulled = false; corpo.add(espuma);
  for (let i = 0; i < 70; i++) { const a = rnd() * TAU, r = Math.sqrt(rnd()) * .42; esP.push(i < 48 ? [Math.cos(a) * r, 2.17 + rnd() * .22 * (1 - r), .38 + Math.sin(a) * r * .9, .1 + rnd() * .1] : [(rnd() - .5) * .5, 2.3 - (i - 48) * .055, .9 + (i > 52 ? .12 : 0), .13 - (i - 48) * .003]); }

  /* ---------- poses por seção ---------- */
  // pe: 1 limpa a base da tela; dois: 1 limpa os dois lados
  // x: fração da meia largura; y: unidades (10 = altura da tela); q: quantidade de frutas; tx: onde fica o texto
  const P = (x, y, s, rx, ry, rz, q, tx = 9, suco = 0, pe = 0, dois = 0) => ({ x, y, s, rx, ry, rz, q, tx, suco, pe, dois });
  let chaves = [], VW = 10, movel = false, alt = 1, H = 1;
  const topo = e => e.getBoundingClientRect().top + scrollY;
  // resolução que se ajusta à máquina: se os quadros atrasam, desenha com menos pixels
  let escala = Math.min(devicePixelRatio || 1, 1.5), somaQ = 0, piorQ = 0, nQ = 0;
  function fluidez(dt) {
    if (dt > 1000) { somaQ = piorQ = nQ = 0; return; }
    somaQ += dt; piorQ = Math.max(piorQ, dt); if (++nQ < 6 || somaQ < 500) return;
    const media = (somaQ - piorQ) / (nQ - 1); somaQ = piorQ = nQ = 0; // sem o pior quadro, que costuma ser um tranco isolado
    if (media > 22 && escala > .75) { escala = Math.max(.75, media > 60 ? 0 : escala * .75); mede(); }
  }
  function mede() {
    const w = document.documentElement.clientWidth; H = tela.clientHeight || innerHeight; alt = innerHeight; movel = w < 760;
    rend.setPixelRatio(escala); rend.setSize(w, H, false); cam.aspect = w / H; cam.updateProjectionMatrix(); VW = 5 * w / H;
    const m = movel, meio = e => topo(e) + e.offsetHeight / 2 - alt / 2, fimDe = e => m ? topo(e) + e.offsetHeight - alt : meio(e), e = m ? .62 : 1, k = Math.min(1, VW / 7), ag = $('agite'), ro = $('rotulo');
    chaves = [
      [0, P(0, m ? .45 : .35, m ? .92 : 1.3 * Math.min(1, k * 1.25), .16, -.3, -.24, 1, 9, 1, 1)],
      [fimDe($('b1')), m ? P(.1, 2.1, .8, .3, TAU - 1, .2, .95, 9, .7, 1) : P(.46, 0, 1.45 * k, .3, TAU - 1, .2, 1, -.55, .8)],
      [fimDe($('b2')), m ? P(-.1, 2.1, .8, .22, TAU + .95, -.2, .95, 9, 0, 1) : P(-.46, 0, 1.45 * k, .22, TAU + .95, -.2, 1, .55, 0)],
      [topo(ro), P(0, m ? -.3 : -.7, m ? .95 : 1.12 * k, 0, 2 * TAU, 0, .3, m ? 0 : -.5)],
      [topo(ro) + ro.offsetHeight - alt, P(0, m ? -.3 : -.7, m ? .95 : 1.12 * k, 0, 2 * TAU, 0, .3, m ? 0 : -.5)],
      [topo(ag), m ? P(0, 1.5, .85, .42, 2 * TAU - .2, .08, .8, 9, 0, 1) : P(.44, -.3, 1.4 * k, .42, 2 * TAU - .25, .1, .7, -.5)],
      [topo(ag) + ag.offsetHeight - alt, m ? P(0, 1.5, .85, .42, 2 * TAU - .2, .08, .8, 9, 0, 1) : P(.44, -.3, 1.4 * k, .42, 2 * TAU - .25, .1, .7, -.5)],
      [fimDe($('sabores')), m ? P(0, 2.95, .62, .12, 3 * TAU - .15, -.1, .9, 9, 0, 1) : P(0, 0, 1.5 * k, .14, 3 * TAU - .2, -.12, .9, .55, 0, 0, 1)],
      [topo($('loja')), P(0, 5, .8 * e, .5, 3.4 * TAU, .5, .5)]
    ];
    sujo = true;
  }
  function pose(y) {
    let i = 0; while (i < chaves.length - 2 && y > chaves[i + 1][0]) i++;
    const [a, p] = chaves[i], [b, q] = chaves[i + 1], t = suave((y - a) / Math.max(1, b - a)), r = {}; for (const k in p) r[k] = mix(p[k], q[k], t);
    if ((p.tx === 9) !== (q.tx === 9)) { r.tx = p.tx === 9 ? q.tx : p.tx; r.txF = p.tx === 9 ? t : 1 - t; } else r.txF = p.tx === 9 ? 0 : 1;
    return r;
  }

  /* ---------- agitar ---------- */
  let pressao = 0, aberta = false, abre = 0, sac = 0, sacV = 0, sacAlvo = 0, auto = 0, seg = null, mudo = false, ac, jatoT = 0, proxTex = -1, giro = 0, giroAlvo = 0, sujo = true;
  const toca = (dur, freq, vol, sobe = 0) => {
    if (mudo) return; try {
      ac ||= new (window.AudioContext || webkitAudioContext); if (ac.state === 'suspended') ac.resume();
      const n = ac.createBufferSource(), b = ac.createBuffer(1, ac.sampleRate * dur, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2);
      const f = ac.createBiquadFilter(), g = ac.createGain(); f.type = 'bandpass'; f.frequency.value = freq; if (sobe) f.frequency.linearRampToValueAtTime(freq + sobe, ac.currentTime + dur); g.gain.value = vol; n.buffer = b; n.connect(f).connect(g).connect(ac.destination); n.start();
    } catch {}
  };
  const mostra = () => { const v = Math.round(pressao); $('barra').firstChild.style.transform = `scaleX(${pressao / 100})`; $('barra').setAttribute('aria-valuenow', v); $('pct').textContent = v + '%'; };
  function estoura() { aberta = true; seg = null; auto = 0; sacAlvo = 0; pressao = 100; jatoT = calmo ? 0 : 1.7; mostra(); $('ag-t').textContent = 'Tsssss!'; $('ag-p').textContent = 'Agora beba rápido, antes que o gás acabe.'; $('sacudir').textContent = 'Fechar e tentar de novo'; toca(.09, 1800, 1.2); toca(1.8, 5200, .5, 2600); }
  function soma(v) { if (aberta) return; pressao = lim(pressao + v, 0, 100); mostra(); if (pressao >= 100) estoura(); }
  const palco = $('palco');
  palco.addEventListener('pointerdown', e => { if (aberta) return; seg = { x: e.clientX, d: 0 }; palco.setPointerCapture(e.pointerId); });
  palco.addEventListener('pointermove', e => {
    if (!seg) return; const dx = e.clientX - seg.x; seg.x = e.clientX; sacAlvo = lim(sacAlvo + dx / 90, -1.3, 1.3);
    if (dx && Math.sign(dx) !== Math.sign(seg.d) && Math.abs(seg.d) > 25) toca(.07, 900, .35);
    seg.d = Math.sign(dx) === Math.sign(seg.d) ? seg.d + dx : dx; soma(Math.min(4, Math.abs(dx) / 45));
  });
  for (const n of ['pointerup', 'pointercancel']) palco.addEventListener(n, () => { seg = null; sacAlvo = 0; });
  function fecha() { aberta = false; pressao = 0; jatoT = 0; mostra(); $('ag-t').textContent = 'Agite até estourar'; $('ag-p').textContent = 'Segure a lata e sacuda de um lado para o outro. Ou use o botão.'; $('sacudir').textContent = 'Agitar'; }
  $('sacudir').onclick = () => {
    if (aberta) return fecha();
    auto = .7; toca(.07, 900, .35); if (calmo) soma(26);
  };
  $('som').onclick = e => { mudo = !mudo; e.target.textContent = mudo ? 'Som desligado' : 'Som ligado'; e.target.setAttribute('aria-pressed', !mudo); };
  addEventListener('sabor', e => { proxTex = e.detail; calmo ? (matR.map = tex[proxTex], proxTex = -1) : giroAlvo += TAU; sujo = true; });

  /* miniaturas da loja: a mesma lata, fotografada uma vez por sabor */
  function fotos() {
    const s = {}, c = new T.PerspectiveCamera(20, .56, 1, 50); c.position.z = 14.2; itens.forEach(i => i.o.visible = false); suco.visible = false;
    rend.setPixelRatio(1); rend.setSize(224, 400, false); gRot.scale.setScalar(1); corpo.rotation.set(.12, 0, 0); gRot.rotation.set(.12, 0, 0);
    sabores.forEach((f, i) => { matR.map = tex[i]; rend.render(cena, c); s[f.id] = tela.toDataURL('image/png'); });
    matR.map = tex[0]; itens.forEach(i => i.o.visible = true); corpo.rotation.set(0, 0, 0); dispatchEvent(new CustomEvent('thumbs', { detail: s }));
  }
  fotos();

  /* ---------- quadro a quadro ---------- */
  let sy = scrollY, ant = 0, tempo = 0, mx = 0, my = 0, px = 0, py = 0, laco = 0;
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; } }, { passive: true });
  const Q = new T.Quaternion, E = new T.Euler, bico = new V3, dir = new V3, m4 = new T.Matrix4;
  function quadro(ms) {
    laco = requestAnimationFrame(quadro);
    if (ant && !calmo) fluidez(ms - ant);
    const dt = Math.min(.05, (ms - ant) / 1000 || .016); ant = ms;
    const alvo = scrollY, fim = chaves[chaves.length - 1][0];
    if (alvo > fim + 40 && sy > fim) { sy = alvo; return; } // a loja cobre a cena inteira
    if (calmo && !sujo && alvo === sy && Math.abs(abre - (aberta ? 1 : 0)) < .01) return;
    if (aberta && Math.abs(sy - (chaves[5][0] + chaves[6][0]) / 2) > alt * 1.05) fecha();
    sujo = false; if (!calmo) tempo += dt;
    sy = calmo ? alvo : mix(sy, alvo, 1 - Math.exp(-dt * 9)); if (Math.abs(sy - alvo) < .3) sy = alvo;
    const p = pose(sy), ro = $('rotulo'), r0 = chaves[3][0], pr = lim((sy - r0) / (chaves[4][0] - r0));
    const ab = suave((pr - .04) / .3) * (1 - suave((pr - .76) / .22));
    px = mix(px, calmo ? 0 : mx, dt * 4); py = mix(py, calmo ? 0 : my, dt * 4);

    // sacudida: mola amortecida
    if (auto > 0) { auto -= dt; sacAlvo = auto > 0 ? Math.sin(auto * 38) * .9 : 0; soma(dt * 38); }
    sacV += ((sacAlvo - sac) * 260 - sacV * 17) * dt; sac += sacV * dt; if (!seg && !auto) sacAlvo *= .8;
    if (!seg && auto <= 0 && !aberta && pressao > 0) { pressao = Math.max(0, pressao - dt * 5); mostra(); }
    giro = mix(giro, giroAlvo, 1 - Math.exp(-dt * 5)); if (proxTex >= 0 && giroAlvo - giro < Math.PI) { matR.map = tex[proxTex]; proxTex = -1; }
    if (giroAlvo - giro < .001) giro = giroAlvo = 0;

    const vivo = 1 - ab, bal = Math.sin(tempo * 1.1) * .07 * vivo, tremor = aberta ? 0 : pressao / 100 * .03 * Math.sin(tempo * 70);
    const X = p.x * VW + sac * .8 + tremor, Y = p.y + bal, S = p.s;
    E.set(p.rx + py * .08 * vivo, p.ry + giro + px * .22 * vivo, p.rz - px * .04 * vivo - sac * .35); Q.setFromEuler(E);
    lata.quaternion.copy(Q); gRot.quaternion.copy(Q); lata.scale.setScalar(S);
    // rótulo aberto: no computador fica à esquerda e a lata sai para a direita; no celular ele desliza
    const Ls = movel ? 1.32 : Math.min(1.42, VW * 1.36 / (TAU * R)), folga = Math.max(0, Ls * Math.PI * R - VW + .35);
    const Lx = movel ? mix(folga, -folga, suave((pr - .42) / .32)) : -VW * .24;
    lata.position.set(mix(X, movel ? X : VW * .76, ab), mix(Y, movel ? -8.5 : Y, ab), 0);
    lata.rotation.y += movel ? 0 : ab * 1.2;
    gRot.position.set(mix(X, Lx, ab), Y, ab * .4); gRot.scale.setScalar(mix(S, Ls, ab)); curva(ab);
    matR.normalScale.setScalar(.75 * (1 - ab)); matR.envMapIntensity = 1 - ab * .5;
    suco.visible = p.suco > .02; suco.scale.set(1, p.suco || .01, 1); suco.rotation.y = -p.ry * .6 + tempo * .35;

    // queda: a rolagem empurra as frutas para baixo; paradas, elas descem devagar
    const queda = sy / alt * 3.4 + tempo * .16;
    for (const i of itens) {
      const prof = (DIST - i.z) / DIST, meia = VW * prof;
      let y = i.y - queda * i.v * (i.bolha ? -.5 : 1); y = ((y % ALT) + ALT) % ALT - ALT / 2;
      const x = i.x * (meia + .3) + Math.sin(tempo * .4 + i.g[0]) * .12, xf = x / meia;
      let s = i.s * (movel ? .72 : 1) * (i.bolha ? lim(p.q * 1.5) : suave((p.q * 1.12 - i.g[1] / 6) / .12));
      if (p.txF) s *= mix(1, suave((mix(Math.abs(xf - p.tx), Math.abs(Math.abs(xf) - Math.abs(p.tx)), p.dois) - (VW < 7 ? .42 : .34)) / .18), p.txF);
      if (p.pe && !i.bolha) s *= 1 - p.pe * suave((-y - (movel ? .2 : 1.7)) / 1.1) * (movel ? 1 : suave((Math.abs(xf) - .22) / .15));
      // não atravessa a lata
      const d = Math.abs(x - X * prof) / (S * 1.25), dentro = i.z > -2 && !i.bolha ? lim(1.35 - d) : 0;
      i.o.position.set(x + Math.sign(x - X || 1) * dentro * 1.5 * S, y * prof, i.z);
      i.o.rotation.set(i.g[0] + tempo * i.w[0] + queda * i.w[1], i.g[1] + tempo * i.w[1], i.g[2] + queda * i.w[2]);
      i.o.visible = s > .01; i.o.scale.setScalar(Math.max(s, .001));
    }

    // abertura
    abre = calmo ? +aberta : mix(abre, +aberta, 1 - Math.exp(-dt * (aberta ? 14 : 8))); anel.rotation.x = abre * .95; boca.visible = abre > .3;
    espuma.visible = abre > .02 && sy > chaves[4][0];
    if (espuma.visible) { for (let i = 0; i < 70; i++) { const [a, b, c, r] = esP[i], k = suave(abre * 1.6 - i / 130) * r * (1 + .08 * Math.sin(tempo * 5 + i)); m4.makeScale(k, k, k).setPosition(a, b, c); espuma.setMatrixAt(i, m4); } espuma.instanceMatrix.needsUpdate = true; }
    jatoT = Math.max(0, jatoT - dt); let vivos = 0;
    if (jatoT || jato.visible) {
      bico.set(0, 2.25, .4); lata.updateMatrixWorld(); lata.localToWorld(bico); dir.set(0, 1, .35).applyQuaternion(lata.quaternion); let nasce = jatoT ? 11 : 0;
      for (let i = 0; i < NP; i++) {
        const k = i * 3;
        if (jL[i] > 0) { jL[i] -= dt; jV[k + 1] -= 9 * dt; for (let j = 0; j < 3; j++) jP[k + j] += jV[k + j] * dt; if (jL[i] <= 0) jP[k] = 999; vivos++; }
        else if (nasce-- > 0) { const f = (5 + Math.random() * 5) * (.45 + jatoT * .4); jP.set([bico.x, bico.y, bico.z], k); jV.set([dir.x * f + (Math.random() - .5) * 2.6, dir.y * f + Math.random() * 2, dir.z * f + (Math.random() - .5) * 2], k); jL[i] = 1 + Math.random() * .6; vivos++; }
      }
      gJ.attributes.position.needsUpdate = true; jato.visible = vivos > 0;
    }
    rend.render(cena, cam);
  }
  mede(); let largura = innerWidth;
  const olho = new ResizeObserver(() => mede()); olho.observe(document.body);
  addEventListener('resize', () => { if (innerWidth !== largura || innerWidth >= 760) { largura = innerWidth; mede(); } });
  tela.addEventListener('webglcontextlost', e => { e.preventDefault(); cancelAnimationFrame(laco); });
  tela.addEventListener('webglcontextrestored', () => { sujo = true; laco = requestAnimationFrame(quadro); });
  laco = requestAnimationFrame(quadro);
}
}
