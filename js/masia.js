const html = document.documentElement;
const celu = matchMedia('(max-width: 767px), (max-height: 520px) and (orientation: landscape)');
const tipoHero = document.body.dataset.hero;

/* ---------------- intro ---------------- */
function abrirIntro() {
  if (!html.classList.contains('con-intro')) { html.classList.add('listo'); return; }
  const corta = celu.matches;
  html.classList.add('abre');
  if (tipoHero === 'b') setTimeout(() => document.querySelector('.hero-b')?.classList.add('abierta'), corta ? 450 : 650);
  const dur = tipoHero === 'a' ? (corta ? 1600 : 2250) : (corta ? 1750 : 2200);
  setTimeout(() => { html.classList.add('listo'); html.classList.remove('con-intro', 'abre'); }, dur);
}
(async () => {
  const primera = document.querySelector('.slide.on img');
  const esperaFoto = primera && !primera.complete ? new Promise(r => { primera.onload = primera.onerror = r; }) : null;
  await Promise.race([Promise.all([document.fonts.ready, esperaFoto]), new Promise(r => setTimeout(r, celu.matches ? 1200 : 1800))]);
  abrirIntro();
})();
if (tipoHero === 'b' && !html.classList.contains('con-intro')) document.querySelector('.hero-b')?.classList.add('abierta');

/* ---------------- fotos del hero ---------------- */
(() => {
  const grupos = [...document.querySelectorAll('[data-slides]')];
  if (!grupos.length) return;
  const n = grupos[0].querySelectorAll('.slide').length;
  const cont = document.querySelector('.cont b');
  const anillo = document.querySelector('.anillo');
  let i = 0;
  const pasar = () => {
    if (document.hidden) return;
    const sig = (i + 1) % n, prev = i;
    grupos.forEach(g => {
      const s = g.querySelectorAll('.slide');
      s[sig].classList.add('entra');
      s[sig].addEventListener('animationend', function fin(e) {
        if (e.target !== s[sig]) return;
        s[sig].removeEventListener('animationend', fin);
        s[prev].classList.remove('on');
        s[sig].classList.replace('entra', 'on');
      });
    });
    if (anillo) { anillo.classList.remove('va'); void anillo.offsetWidth; anillo.classList.add('va'); }
    i = sig;
    if (cont) cont.textContent = String(i + 1).padStart(2, '0');
  };
  setInterval(pasar, 6500);
})();

/* ---------------- entradas al scrollear ---------------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }), { threshold: .18 });
document.querySelectorAll('.rv').forEach(el => io.observe(el));

/* ---------------- WOW: el lago ---------------- */
const PARADAS = [
  { id: 'pileta', t: 'Pileta y deck', s: 'Incluido', d: 'La pileta de La Masía, con deck de madera mirando al lago. Es solo para los huéspedes de las cuatro suites.', img: 'w-pileta', ic: 'M3 16c2-1.4 4-1.4 6 0s4 1.4 6 0 4-1.4 6 0M3 20c2-1.4 4-1.4 6 0s4 1.4 6 0 4-1.4 6 0M8 13V6a2 2 0 0 1 4 0M16 13V6a2 2 0 0 0-4 0M8 9h8',
    D: [150, 205, -40, 6, 'end'], M: [60, 78] },
  { id: 'desayuno', t: 'Desayuno casero', s: 'Incluido', d: 'Casero, todas las mañanas, con opción sin gluten y cosas de la huerta orgánica de Lomas.', img: 'w-desayuno', ic: 'M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10h2a2.5 2.5 0 0 1 0 5h-2M8 3.5v2.5M12 3.5v2.5',
    D: [325, 90, 0, -60, 'middle'], M: [190, 28] },
  { id: 'kayak', t: 'Kayak', s: 'Incluido', d: 'Los kayaks esperan en la orilla: salís a remar cuando quieras. Al atardecer es otro lago.', img: 'w-kayak', ic: 'M2 13c4 3 16 3 20 0-4-3-16-3-20 0zM6 5l12 15M5 4l1.6-.8.9 1.6-1.6.8z',
    D: [600, 76, 0, -58, 'middle'], M: [318, 108] },
  { id: 'bicis', t: 'Bicicletas', s: 'Incluido', d: 'Bicis para recorrer las 54 hectáreas de Lomas de San Vicente y llegar a la playa.', img: 'w-bicis', ic: 'M9 17.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M22 17.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M5.5 17.5 9 10h6l3.5 7.5M9 10l3 7.5H5.5M14 6h2.5L15 10',
    D: [808, 106, 34, -36, 'start'], M: [333, 219] },
  { id: 'huerta', t: 'Huerta orgánica', s: 'Enfrente', d: 'La huerta orgánica de Lomas está enfrente: lo que cosechan termina en el desayuno.', img: 'w-huerta', ic: 'M12 21v-9M12 12c0-4 3-7 8-7 0 4-3 7-8 7zM12 15c0-3-2.5-5.5-7-5.5 0 3 2.5 5.5 7 5.5z',
    D: [895, 275, 40, 6, 'start'], M: [292, 353] },
  { id: 'parrilla', t: 'Parrilla del deck', s: 'Con cargo', cargo: true, d: 'La parrilla del deck, para un asado con verduras de la huerta. Tiene un cargo adicional.', img: 'w-parrilla', ic: 'M4 10h16a8 8 0 0 1-16 0zM8 18l-2 3.5M16 18l2 3.5M8 7c0-1.4 1-1.6 1-3M12 7c0-1.4 1-1.6 1-3M16 7c0-1.4 1-1.6 1-3',
    D: [712, 468, 34, 24, 'start'], M: [150, 392] },
  { id: 'playa', t: 'La playa', s: 'A 7 cuadras', cargo: true, d: 'El mar está a siete cuadras. En bici es un paseo, y a la vuelta te espera la pileta.', img: 'w-playa', ic: 'M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0M2 15.5c2.5-1.5 5-1.5 7.5 0s5 1.5 7.5 0 3.5-1 5-.5M2 20c2.5-1.5 5-1.5 7.5 0s5 1.5 7.5 0 3.5-1 5-.5M12 2.5V4M6.6 4.6l1 1M17.4 4.6l-1 1',
    D: [300, 476, -40, 46, 'end'], M: [41, 251] },
];
const LAGO = {
  D: { vb: '0 0 1000 560', c: [505, 290], k: [262, 330], esc: 1,
    p: 'M140,270 C135,150 290,70 470,82 C620,92 700,58 810,105 C915,150 905,285 862,365 C818,447 660,500 505,488 C360,478 270,505 195,445 C135,398 142,335 140,270Z' },
  M: { vb: '0 0 360 820', c: [185, 215], k: [170, 215], esc: .78,
    p: 'M60,77 C88,26 222,20 290,56 C340,85 326,158 332,209 C338,268 328,345 250,377 C172,409 74,389 48,326 C28,275 50,234 40,179 C34,141 42,108 60,77Z' },
};
(() => {
  const esc = document.querySelector('.escena');
  if (!esc) return;
  const svg = esc.querySelector('svg');
  const ficha = esc.querySelector('.ficha');
  const pista = esc.querySelector('.pista');
  const NS = 'http://www.w3.org/2000/svg';
  let L, agua, kayak, estela, paradas = [], pos, tgt, ang = 0, actual = -1, arrastrando = false, ultEstela = 0, viaje = null, tocado = false;
  const el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); p && p.appendChild(e); return e; };

  function armar() {
    const k = celu.matches ? 'M' : 'D';
    L = LAGO[k]; svg.setAttribute('viewBox', L.vb); svg.innerHTML = '';
    el('path', { d: L.p, class: 'orilla', stroke: '#cfd8c2', 'stroke-width': k === 'D' ? 44 : 30, 'stroke-linejoin': 'round' }, svg);
    agua = el('path', { d: L.p, class: 'agua-l' }, svg);
    const g = el('g', { transform: `translate(${L.c[0]} ${L.c[1]}) scale(.86) translate(${-L.c[0]} ${-L.c[1]})` }, svg);
    el('path', { d: L.p, class: 'reflejo-l' }, g);
    estela = el('g', { class: 'estela' }, svg);
    paradas = PARADAS.map((p, i) => {
      const [x, y, lx, ly, an] = k === 'D' ? p.D : [...p.M, 0, 0, 'middle'];
      const gp = el('g', { class: 'parada', tabindex: 0, role: 'button', 'aria-label': p.t }, svg);
      el('circle', { cx: x, cy: y, r: k === 'D' ? 34 : 30, fill: 'transparent' }, gp);
      el('circle', { cx: x, cy: y, r: k === 'D' ? 25 : 23, class: 'pt' }, gp);
      el('path', { d: p.ic, class: 'ic', transform: `translate(${x - 12} ${y - 12})` }, gp);
      if (k === 'D') {
        const t = el('text', { x: x + lx, y: y + ly, 'text-anchor': an }, gp); t.textContent = p.t;
        const s = el('text', { x: x + lx, y: y + ly + 18, 'text-anchor': an, class: 'sub' }, gp); s.textContent = p.s;
      }
      const dx = L.c[0] - x, dy = L.c[1] - y, dd = Math.hypot(dx, dy), off = k === 'D' ? 46 : 40;
      const w = [x + dx / dd * off, y + dy / dd * off];
      gp.addEventListener('click', () => irA(i));
      gp.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); irA(i); } });
      return { g: gp, x, y, w };
    });
    kayak = el('g', { class: 'kayak' }, svg);
    const kk = el('g', { transform: `scale(${L.esc})` }, kayak);
    el('path', { d: 'M-38,0 C-22,-11 22,-11 38,0 C22,11 -22,11 -38,0Z', class: 'casco' }, kk);
    el('ellipse', { cx: 2, cy: 0, rx: 9, ry: 4.5, fill: '#7d2420' }, kk);
    el('line', { x1: -7, y1: -24, x2: 7, y2: 24, class: 'remo' }, kk);
    el('circle', { cx: 2, cy: 0, r: 5.5, fill: '#F5F1E8' }, kk);
    pos = pos && k === armar.k ? pos : [...L.k]; tgt = [...pos]; armar.k = k;
    dibujarKayak(); ubicarPista(); if (actual >= 0) marcar(actual);
  }
  function dibujarKayak() { kayak.setAttribute('transform', `translate(${pos[0]} ${pos[1]}) rotate(${ang})`); }
  function aSvg(e) { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const q = p.matrixTransform(svg.getScreenCTM().inverse()); return [q.x, q.y]; }
  function enAgua([x, y]) { const p = svg.createSVGPoint(); p.x = x; p.y = y; return agua.isPointInFill(p); }
  function ubicarPista() {
    const r = esc.getBoundingClientRect(), vb = L.vb.split(' ').map(Number);
    pista.style.left = (pos[0] / vb[2] * 100) + '%';
    pista.style.top = ((pos[1] + (celu.matches ? 24 : 30)) / vb[3] * 100) + '%';
  }
  function soltarPista() { if (!tocado) { tocado = true; pista.classList.add('fuera'); } }
  function marcar(i) {
    paradas.forEach((p, j) => { p.g.classList.toggle('on', j === i); });
  }
  function abrir(i) {
    if (i === actual) return;
    if (actual >= 0) paradas[actual]?.g.classList.add('hecha');
    actual = i; marcar(i);
    const p = PARADAS[i];
    if (!celu.matches) { const vbw = +L.vb.split(' ')[2]; ficha.style.setProperty('--fx', (paradas[i].x < L.c[0] ? 62 : 40) + '%'); } else ficha.style.removeProperty('--fx');
    const fig = ficha.querySelector('figure'), img = fig.querySelector('img');
    fig.classList.remove('ok'); img.classList.remove('ok');
    img.onload = () => { img.classList.add('ok'); fig.classList.add('ok'); };
    img.src = `img/${p.img}.webp`; img.alt = p.t;
    if (img.complete && img.naturalWidth) img.onload();
    const se = ficha.querySelector('.sello'); se.textContent = p.s; se.classList.toggle('cargo', !!p.cargo);
    ficha.querySelector('h3').textContent = p.t;
    ficha.querySelector('p').textContent = p.d;
    ficha.querySelector('nav span').textContent = `${i + 1} / ${PARADAS.length}`;
    if (!ficha.classList.contains('on')) { ficha.classList.add('on'); esc.classList.add('con-ficha'); }
    if (matchMedia('(max-height: 520px) and (orientation: landscape)').matches && !arrastrando) setTimeout(() => ficha.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 250);
    else { ficha.animate([{ transform: 'scale(.96)' }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.3,1.4,.5,1)' }); }
  }
  function irA(i) { soltarPista(); viaje = [...paradas[i].w]; tgt = viaje; abrir(i); }
  ficha.querySelector('.ant').addEventListener('click', () => irA((Math.max(actual, 0) - 1 + PARADAS.length) % PARADAS.length));
  ficha.querySelector('.sig').addEventListener('click', () => irA((actual + 1) % PARADAS.length));
  // arrastre desde cualquier punto del lago
  esc.addEventListener('pointerdown', e => {
    if (e.target.closest('.ficha') || e.target.closest('.parada')) return;
    const q = aSvg(e); if (!enAgua(q)) return;
    arrastrando = true; viaje = null; tgt = q; soltarPista(); agua.classList.add('arrastra');
    esc.setPointerCapture(e.pointerId); e.preventDefault();
  });
  esc.addEventListener('pointermove', e => { if (!arrastrando) return; const q = aSvg(e); if (enAgua(q)) tgt = q; });
  const fin = () => { arrastrando = false; agua?.classList.remove('arrastra'); };
  esc.addEventListener('pointerup', fin); esc.addEventListener('pointercancel', fin);
  esc.addEventListener('dragstart', e => e.preventDefault());
  // bucle
  let t0 = 0, vis = false;
  new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis) requestAnimationFrame(paso); }, { threshold: 0 }).observe(esc);
  function paso(t) {
    if (!vis) return;
    const dx = tgt[0] - pos[0], dy = tgt[1] - pos[1], d = Math.hypot(dx, dy);
    if (d > .6) {
      const v = Math.min(d * .09, celu.matches ? 6 : 8);
      pos = [pos[0] + dx / d * v, pos[1] + dy / d * v];
      let a = Math.atan2(dy, dx) * 180 / Math.PI;
      if (Math.abs(((a - ang + 540) % 360) - 180) > 90) a += 180; // el kayak no tiene popa: gira lo mínimo
      const da = ((a - ang + 540) % 360) - 180; ang += da * .12;
      if (t - ultEstela > 130) { ultEstela = t; const c = el('circle', { cx: pos[0], cy: pos[1], r: 14 }, estela); setTimeout(() => c.remove(), 1400); }
      dibujarKayak();
      if (!viaje) paradas.forEach((p, i) => { if (Math.hypot(p.x - pos[0], p.y - pos[1]) < (celu.matches ? 58 : 76)) abrir(i); });
    } else if (!tocado) {
      kayak.setAttribute('transform', `translate(${pos[0]} ${pos[1] + Math.sin(t / 420) * 2}) rotate(${ang + Math.sin(t / 700) * 3})`);
    } else viaje = null;
    requestAnimationFrame(paso);
  }
  armar();
  celu.addEventListener('change', armar);
  // precarga de las fotos de la ficha cuando el lago se acerca
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { PARADAS.forEach(p => { const i = new Image(); i.src = `img/${p.img}.webp`; }); o.disconnect(); } }, { rootMargin: '600px' }).observe(esc);
})();

/* barra: el isotipo se oscurece fuera del hero de foto */
(() => { const h = document.querySelector('.hero-a'), t = document.querySelector('.tope'); if (!t) return;
  if (!h) { t.classList.add('claro'); return; }
  new IntersectionObserver(es => t.classList.toggle('claro', !es[0].isIntersecting), { rootMargin: '-60px 0px 0px 0px', threshold: 0 }).observe(h); })();

/* ---------------- carrusel de las suites (arrastre fluido con el mouse) ---------------- */
function carrusel(raiz, alCambiar) {
  const pista = raiz.querySelector('.pista-f, .pista-v');
  const figs = [...pista.children];
  const ir = i => { i = Math.max(0, Math.min(figs.length - 1, i)); pista.scrollTo({ left: figs[i].offsetLeft - pista.offsetLeft, behavior: 'smooth' }); };
  const actual = () => Math.round(pista.scrollLeft / pista.clientWidth);
  raiz.querySelector('.fl.izq')?.addEventListener('click', e => { e.stopPropagation(); ir(actual() - 1); });
  raiz.querySelector('.fl.der')?.addEventListener('click', e => { e.stopPropagation(); ir(actual() + 1); });
  pista.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') { e.preventDefault(); ir(actual() - 1); } if (e.key === 'ArrowRight') { e.preventDefault(); ir(actual() + 1); } });
  let ult = -1, raf = 0;
  pista.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { const i = actual(); if (i !== ult) { ult = i; alCambiar?.(i); } }); }, { passive: true });
  // arrastre con el mouse desde cualquier punto (en touch lo hace el scroll nativo)
  let x0 = 0, s0 = 0, drag = false, movio = false, vel = 0, tAnt = 0, xAnt = 0;
  pista.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag = true; movio = false; x0 = xAnt = e.clientX; s0 = pista.scrollLeft; tAnt = performance.now(); vel = 0;
    pista.classList.add('arr'); pista.setPointerCapture(e.pointerId);
  });
  pista.addEventListener('pointermove', e => {
    if (!drag) return; const dx = e.clientX - x0; if (Math.abs(dx) > 4) movio = true;
    pista.scrollLeft = s0 - dx; const t = performance.now(); vel = (e.clientX - xAnt) / Math.max(1, t - tAnt); xAnt = e.clientX; tAnt = t;
  });
  const soltar = () => {
    if (!drag) return; drag = false; pista.classList.remove('arr');
    const base = (s0 - pista.scrollLeft) / pista.clientWidth; let i = Math.round(pista.scrollLeft / pista.clientWidth);
    if (Math.abs(vel) > .35 && Math.abs(base) < .5) i = Math.round(s0 / pista.clientWidth) + (vel < 0 ? 1 : -1);
    ir(i);
  };
  pista.addEventListener('pointerup', soltar); pista.addEventListener('pointercancel', soltar);
  pista.addEventListener('click', e => { if (movio) { e.stopImmediatePropagation(); e.preventDefault(); movio = false; } }, true);
  return { ir, actual, pista, figs };
}
/* ---------------- visor genérico: foto completa, zoom al tocar ---------------- */
const visor = (() => {
  const v = document.querySelector('.visor'); if (!v) return null;
  const pista = v.querySelector('.pista-v'), num = v.querySelector('.top b'), tot = v.querySelector('.top i');
  let figs = [], ySc = 0, abierto = false, cur = 0, tSnap = 0, yendo = false;
  const actual = () => cur;
  const ir = i => {
    i = Math.max(0, Math.min(figs.length - 1, i)); cur = i; sinZoom(); num.textContent = i + 1; [i - 1, i, i + 1].forEach(cargar);
    yendo = true; pista.style.scrollSnapType = 'none'; clearTimeout(tSnap);
    pista.scrollTo({ left: i * pista.clientWidth, behavior: 'smooth' });
    tSnap = setTimeout(() => { yendo = false; pista.style.scrollSnapType = ''; pista.scrollLeft = cur * pista.clientWidth; }, 520);
  };
  const cargar = i => { const im = figs[i]?.querySelector('img'); if (im && !im.getAttribute('src')) im.src = im.dataset.src; };
  pista.addEventListener('scroll', () => { if (yendo || arr?.raton) return; const i = Math.round(pista.scrollLeft / Math.max(1, pista.clientWidth)); if (i !== cur) { cur = i; num.textContent = i + 1; } cargar(i); cargar(i + 1); cargar(i - 1); }, { passive: true });
  function sinZoom() { figs.forEach(f => f.classList.remove('z', 'mueve')); pista.classList.remove('zoom'); }
  // zoom: tocar la foto; con zoom, arrastrar mueve la foto
  let zx = 0, zy = 0, arr = null, movio = false;
  pista.addEventListener('pointerdown', e => {
    const f = e.target.closest('figure'); if (!f || e.target.tagName !== 'IMG') return;
    movio = false; arr = { f, x: e.clientX, y: e.clientY, ox: zx, oy: zy, s0: pista.scrollLeft, raton: e.pointerType === 'mouse' };
    if (f.classList.contains('z')) { f.classList.add('mueve'); e.target.setPointerCapture(e.pointerId); }
    else if (arr.raton) { e.preventDefault(); e.target.setPointerCapture(e.pointerId); pista.style.scrollSnapType = 'none'; }
  });
  pista.addEventListener('pointermove', e => {
    if (!arr) return; const dx = e.clientX - arr.x, dy = e.clientY - arr.y; if (Math.hypot(dx, dy) > 6) movio = true;
    if (!arr.f.classList.contains('z') && arr.raton) { pista.scrollLeft = arr.s0 - dx; return; }
    if (arr.f.classList.contains('z')) { const im = arr.f.querySelector('img'); zx = arr.ox - dx / im.clientWidth * 100 / 1.2; zy = arr.oy - dy / im.clientHeight * 100 / 1.2; zx = Math.max(0, Math.min(100, zx)); zy = Math.max(0, Math.min(100, zy)); im.style.transformOrigin = `${zx}% ${zy}%`; }
  });
  pista.addEventListener('pointerup', e => {
    if (!arr) return; const f = arr.f, im = f.querySelector('img'); f.classList.remove('mueve');
    if (arr.raton && !f.classList.contains('z')) { if (movio) { const d = pista.scrollLeft - arr.s0; let i = cur; if (Math.abs(d) > 60) i += d > 0 ? 1 : -1; arr = null; ir(i); return; } pista.style.scrollSnapType = ''; }
    if (!movio) {
      if (f.classList.contains('z')) sinZoom();
      else { const r = im.getBoundingClientRect(); zx = (e.clientX - r.left) / r.width * 100; zy = (e.clientY - r.top) / r.height * 100; im.style.transformOrigin = `${zx}% ${zy}%`; f.classList.add('z'); pista.classList.add('zoom'); }
    }
    arr = null;
  });
  pista.addEventListener('pointercancel', () => { if (arr) arr.f.classList.remove('mueve'); arr = null; });
  function abrir(lista, i = 0) {
    pista.innerHTML = '';
    figs = lista.map(it => { const f = document.createElement('figure'); const im = document.createElement('img'); im.dataset.src = it.src; im.alt = it.alt || ''; im.draggable = false; if (it.w) { im.width = it.w; im.height = it.h; } f.appendChild(im); pista.appendChild(f); return f; });
    tot.textContent = figs.length; num.textContent = i + 1; cur = i;
    v.hidden = false; ySc = scrollY; document.body.style.cssText = `position:fixed;top:-${ySc}px;left:0;right:0`; abierto = true;
    requestAnimationFrame(() => { v.classList.add('on'); [i - 1, i, i + 1].forEach(cargar); pista.scrollLeft = i * pista.clientWidth; v.querySelector('.cerrar').focus(); });
  }
  function cerrar(destino) {
    if (!abierto) return; abierto = false; sinZoom();
    v.classList.remove('on'); document.body.style.cssText = ''; scrollTo(0, ySc);
    setTimeout(() => { v.hidden = true; pista.innerHTML = ''; if (destino) document.querySelector(destino)?.scrollIntoView({ behavior: 'smooth' }); }, 300);
  }
  v.querySelector('.cerrar').addEventListener('click', () => cerrar());
  v.querySelector('[data-cerrar]').addEventListener('click', e => { e.preventDefault(); cerrar('#noches'); });
  v.querySelector('.fl.izq').addEventListener('click', () => ir(actual() - 1));
  v.querySelector('.fl.der').addEventListener('click', () => ir(actual() + 1));
  v.addEventListener('click', e => {
    const el = document.elementFromPoint(e.clientX, e.clientY);
    if (!el || el.tagName === 'IMG' || el.closest('button, a, p')) return; cerrar();
  });
  document.addEventListener('keydown', e => { if (!abierto) return; if (e.key === 'Escape') cerrar(); if (e.key === 'ArrowRight') ir(actual() + 1); if (e.key === 'ArrowLeft') ir(actual() - 1); });
  addEventListener('resize', () => { if (abierto) pista.scrollLeft = actual() * pista.clientWidth; });
  return { abrir };
})();

/* ---------------- suites ---------------- */
(() => {
  const c = document.querySelector('[data-carru]'); if (!c) return;
  const puntos = [...c.querySelectorAll('.puntos button')], num = c.querySelector('.cuenta-f b');
  const api = carrusel(c, i => { puntos.forEach((p, j) => p.classList.toggle('on', j === i)); num.textContent = i + 1; });
  puntos.forEach((p, i) => p.addEventListener('click', () => api.ir(i)));
  puntos[0]?.classList.add('on');
  api.figs.forEach(f => { const im = f.querySelector('img'); const ok = () => f.classList.add('ok'); if (im.complete && im.naturalWidth) ok(); else im.addEventListener('load', ok); });
  const lista = api.figs.map(f => { const im = f.querySelector('img'); return { src: im.getAttribute('src').replace('-c.webp', '.webp'), alt: im.alt, w: 1280, h: 853 }; });
  api.pista.addEventListener('click', () => visor?.abrir(lista, api.actual()));
  document.querySelector('[data-visor]')?.addEventListener('click', () => visor?.abrir(lista, api.actual()));
})();

/* ---------------- la estadía incluye: fila arrastrable en celu ---------------- */
(() => {
  const fila = document.querySelector('[data-fila]'); if (!fila) return;
  fila.querySelectorAll('figure').forEach(f => { const im = f.querySelector('img'); if (!im) { f.classList.add('ok'); return; } const ok = () => f.classList.add('ok'); if (im.complete && im.naturalWidth) ok(); else im.addEventListener('load', ok); });
  let x0 = 0, s0 = 0, drag = false, movio = false;
  fila.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || fila.scrollWidth <= fila.clientWidth) return; drag = true; movio = false; x0 = e.clientX; s0 = fila.scrollLeft; fila.classList.add('fila-pista', 'arr'); fila.setPointerCapture(e.pointerId); });
  fila.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - x0; if (Math.abs(dx) > 4) movio = true; fila.scrollLeft = s0 - dx; });
  const fin = () => { if (!drag) return; drag = false; fila.classList.remove('arr'); const cards = [...fila.children]; const w = cards[0].offsetWidth + 14; fila.scrollTo({ left: Math.round(fila.scrollLeft / w) * w, behavior: 'smooth' }); };
  fila.addEventListener('pointerup', fin); fila.addEventListener('pointercancel', fin);
})();

/* ---------------- galería por lugar ---------------- */
(() => {
  const m = document.querySelector('[data-mosaico]'); if (!m) return;
  const data = JSON.parse(document.getElementById('gal-data').textContent);
  const nombres = JSON.parse(document.getElementById('gal-nombres').textContent);
  const todas = Object.keys(data).flatMap(g => data[g].map(([n, w, h]) => ({ src: `img/${n}.webp`, th: `img/${n}-c.webp`, alt: `${nombres[g]} · La Masía`, w, h })));
  const porGrupo = g => g === 'todo' ? todas : data[g].map(([n, w, h]) => ({ src: `img/${n}.webp`, th: `img/${n}-c.webp`, alt: `${nombres[g]} · La Masía`, w, h }));
  let lista = todas;
  function pintar() {
    m.innerHTML = '';
    lista.slice(0, 5).forEach((it, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', `Ver foto ${i + 1}: ${it.alt}`);
      const im = new Image(); im.alt = ''; im.decoding = 'async'; im.draggable = false; im.width = it.w; im.height = it.h; if (i > 0) im.loading = 'lazy'; im.src = i === 0 ? it.src : it.th;
      const ok = () => b.classList.add('ok'); im.addEventListener('load', ok); if (im.complete && im.naturalWidth) ok();
      b.appendChild(im);
      if (i === 4 && lista.length > 5) { const s = document.createElement('span'); s.className = 'mas'; s.textContent = `+${lista.length - 5}`; b.appendChild(s); }
      b.addEventListener('click', () => visor?.abrir(lista, i));
      m.appendChild(b);
    });
    document.querySelector('[data-ver-todas]').textContent = `Ver las ${lista.length} fotos`;
  }
  document.querySelectorAll('.chips .chip').forEach(c => c.addEventListener('click', () => {
    document.querySelectorAll('.chips .chip').forEach(x => x.classList.toggle('on', x === c));
    lista = porGrupo(c.dataset.g); pintar();
  }));
  document.querySelector('[data-ver-todas]').addEventListener('click', () => visor?.abrir(lista, 0));
  pintar();
})();

/* ---------------- la cuenta: tus noches ---------------- */
(() => {
  const sec = document.querySelector('#noches'); if (!sec) return;
  const WA = '5491141850803';
  const meses = sec.querySelector('.meses'), ayuda = sec.querySelector('.ayuda');
  const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  let base = new Date(hoy.getFullYear(), hoy.getMonth(), 1), lleg = null, sal = null, suites = 1, pers = 2;
  const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const DIA = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
  const cuantos = () => matchMedia('(max-width: 767px)').matches ? 1 : 2;
  const fmt = d => `${DIA[d.getDay()]} ${d.getDate()} ${MES[d.getMonth()].slice(0, 3)}`;
  const dd = d => `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
  const noches = () => lleg && sal ? Math.round((sal - lleg) / 864e5) : 0;
  function pintar() {
    meses.innerHTML = '';
    for (let k = 0; k < cuantos(); k++) {
      const m = new Date(base.getFullYear(), base.getMonth() + k, 1);
      const div = document.createElement('div'); div.className = 'mes';
      const h = document.createElement('h3'); h.textContent = `${MES[m.getMonth()]} ${m.getFullYear()}`; div.appendChild(h);
      const sem = document.createElement('div'); sem.className = 'sem'; sem.innerHTML = '<span>LU</span><span>MA</span><span>MI</span><span>JU</span><span>VI</span><span>SA</span><span>DO</span>'; div.appendChild(sem);
      const g = document.createElement('div'); g.className = 'dias';
      const off = (m.getDay() + 6) % 7; for (let i = 0; i < off; i++) { const s = document.createElement('span'); s.className = 'vacio'; g.appendChild(s); }
      const fin = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
      for (let d = 1; d <= fin; d++) {
        const f = new Date(m.getFullYear(), m.getMonth(), d), b = document.createElement('button');
        b.type = 'button'; b.textContent = d; b.disabled = f < hoy;
        b.setAttribute('aria-label', `${fmt(f)} ${m.getFullYear()}`);
        if (lleg && +f === +lleg || sal && +f === +sal) b.classList.add('borde');
        else if (lleg && sal && f > lleg && f < sal) b.classList.add('rango');
        b.addEventListener('click', () => tocar(f));
        g.appendChild(b);
      }
      div.appendChild(g); meses.appendChild(div);
    }
    sec.querySelector('.m-ant').disabled = base <= new Date(hoy.getFullYear(), hoy.getMonth(), 1);
    resumen();
  }
  function tocar(f) {
    if (!lleg || sal || f <= lleg) { lleg = f; sal = null; ayuda.textContent = 'Ahora el día que te vas'; }
    else { sal = f; ayuda.textContent = 'Listo: mirá tu cuenta'; }
    pintar();
  }
  function resumen() {
    const n = noches();
    sec.querySelector('#n-s').textContent = suites; sec.querySelector('#n-p').textContent = pers;
    sec.querySelectorAll('.paso button').forEach(b => {
      const v = +b.dataset.v;
      if (b.dataset.d === 's') b.disabled = v < 0 ? suites <= 1 : suites >= 4;
      else b.disabled = v < 0 ? pers <= suites : pers >= suites * 2;
    });
    sec.querySelector('.fechas').textContent = lleg ? (sal ? `${fmt(lleg)} → ${fmt(sal)}\n` : `${fmt(lleg)} → ¿salida?`) : 'Elegí llegada y salida';
    if (lleg && sal) sec.querySelector('.fechas').innerHTML = `${fmt(lleg)} → ${fmt(sal)}<br>${n} ${n === 1 ? 'noche' : 'noches'} · ${pers} ${pers === 1 ? 'persona' : 'personas'}`;
    sec.querySelector('.l-s').textContent = `${suites === 1 ? 'Suite' : suites + ' suites'} · ${n} ${n === 1 ? 'noche' : 'noches'}`;
    sec.querySelector('.l-d').textContent = `Desayuno casero${n ? ' × ' + n * pers : ''}`;
    sec.querySelector('.t').textContent = n ? `USD [TARIFA] × ${n * suites}` : '—';
    const wa = sec.querySelector('#wa');
    if (n) {
      const txt = `Hola, quiero reservar en La Masía del ${DIA[lleg.getDay()]} ${dd(lleg)} al ${DIA[sal.getDay()]} ${dd(sal)} (${n} ${n === 1 ? 'noche' : 'noches'}), ${suites === 1 ? '1 suite' : suites + ' suites'}, ${pers} ${pers === 1 ? 'persona' : 'personas'}. ¿Está disponible?`;
      wa.href = `https://wa.me/${WA}?text=${encodeURIComponent(txt)}`; wa.setAttribute('aria-disabled', 'false');
    } else { wa.href = '#'; wa.setAttribute('aria-disabled', 'true'); }
    const bt = sec.querySelector('.bn-t'), bw = sec.querySelector('.bn-wa');
    if (bt) { bt.textContent = n ? `${n} ${n === 1 ? 'noche' : 'noches'} · ${pers} ${pers === 1 ? 'persona' : 'personas'}` : (lleg ? 'Ahora el día que te vas' : 'Elegí llegada y salida'); bw.href = wa.href; bw.setAttribute('aria-disabled', wa.getAttribute('aria-disabled')); }
  }
  sec.querySelectorAll('.paso button').forEach(b => b.addEventListener('click', () => {
    const v = +b.dataset.v;
    if (b.dataset.d === 's') { suites = Math.max(1, Math.min(4, suites + v)); pers = Math.max(suites, Math.min(suites * 2, pers)); }
    else pers = Math.max(suites, Math.min(suites * 2, pers + v));
    resumen();
  }));
  sec.querySelector('.m-ant').addEventListener('click', () => { base = new Date(base.getFullYear(), base.getMonth() - 1, 1); pintar(); });
  sec.querySelector('.m-sig').addEventListener('click', () => { base = new Date(base.getFullYear(), base.getMonth() + 1, 1); pintar(); });
  celu.addEventListener('change', pintar);
  pintar();
  const bn = sec.querySelector('.barra-n');
  if (bn) { const vis = { cal: false, res: false }; const io2 = new IntersectionObserver(es => { es.forEach(e => vis[e.target.classList.contains('cal') ? 'cal' : 'res'] = e.isIntersecting); bn.classList.toggle('on', vis.cal && !vis.res); }, { threshold: .15 }); io2.observe(sec.querySelector('.cal')); io2.observe(sec.querySelector('.resumen')); }
})();

/* ---------------- mapa con el pin anclado ---------------- */
import('../kit/mapa.js').then(m => m.montarMapas()).catch(() => {});
