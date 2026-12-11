/* ============================================================
   LCS — cyl.js
   Hero cilíndrico: piezas reales del estudio pegadas por dentro de
   un cilindro que rodea a la cámara (CSS 3D, sin WebGL). Gira solo,
   gira más con el scroll, se inclina apenas hacia el mouse y la
   cámara sube entre los anillos mientras el hero está fijo. En el
   centro, frases que se escriben a máquina.

   <section class="chero" data-cyl="home|branding|web|redes|video">
     .chero__cyl   el cilindro (lo llena este archivo)
     .chero__ph    cada frase; en .chero--pin cambian con el scroll,
                   en las demás se alternan solas
   Un solo transform por cuadro sobre el cilindro y la opacidad de
   cada pieza según su profundidad. Descansa fuera de pantalla y con
   la pestaña oculta. Con movimiento reducido queda quieto y la
   frase aparece entera.
   ============================================================ */
(() => {
  'use strict';
  const hero = document.querySelector('[data-cyl]');
  if (!hero) return;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const pin = hero.classList.contains('chero--pin');
  const scene = hero.querySelector('.chero__scene');
  const cyl = hero.querySelector('.chero__cyl');
  const D = '/assets/cyl/';

  const V = ['arruinarse', 'els', 'fuego', 'fuego-reel', 'iphone', 'nexo', 'pedidosya', 'semix-chips', 'semix-navidad', 'semix-papas', 'spotify', 'tuchat'].map(n => 'vid-' + n);
  const W = ['hierronort', 'premevet', 'paravicini', 'mundoverde', 'lavaca', 'ipv', 'fili-helados', 'il-cavallino', 'rosmari', 'achilata-salta', 'jockey', 'totalgym'].map(n => 'web-' + n);
  const LV = ['afiche', 'gorra', 'papas', 'menu', 'cartel', 'bolsa', 'envoltorio', 'web', 'papel'].map(n => 'lv-' + n);
  const YM = ['paquete', 'afiche', 'picnic', 'gorra', 'retrato', 'calmate'].map(n => 'ym-' + n);
  const MM = ['portada', 'tote', 'cuaderno'].map(n => 'mm-' + n);
  const AC = ['p01', 'p02', 'p03', 'p06', 'p09', 'p12', 'p13'].map(n => 'ach-' + n);
  const BA = ['b01', 'b02', 'b04', 'b06', 'b08'].map(n => 'ban-' + n);
  // mezcla en peine: una de cada lista por turno, así nunca quedan dos parecidas juntas
  const comb = (...lists) => { const out = []; const n = Math.max(...lists.map(l => l.length)); for (let i = 0; i < n; i++) lists.forEach(l => { if (l[i]) out.push(l[i]); }); return out; };
  const SETS = {
    home: comb(LV, W.slice(0, 7), YM, ['vid-iphone', 'vid-spotify', 'vid-pedidosya', 'vid-arruinarse'], AC.slice(0, 4), MM),
    branding: comb(LV, YM, MM),
    web: comb(W.slice(0, 6), W.slice(6)),
    redes: comb(AC, BA),
    video: V,
  };
  const list = SETS[hero.dataset.cyl] || SETS.home;

  /* ---------- geometría: un espiral ----------
     Las piezas suben en hélice por dentro del cilindro: cada una un poco
     más arriba que la anterior, así las vueltas quedan escalonadas y no
     en anillos sueltos. Tarjetas grandes, como en una vitrina que gira. */
  let cards = [], R = 900, gap = 300, rings = 4;
  function build() {
    const vw = innerWidth, vh = Math.max(innerHeight, 560), mob = vw < 700;
    const cw = mob ? Math.max(150, vw * .44) : Math.min(330, Math.max(200, vw * .2));
    const ch = cw * 1.25;
    R = mob ? Math.max(380, vw * 1.12) : Math.max(cw * 3.1, vw * .6);
    scene.style.setProperty('--cyl-p', (R * 1.06).toFixed(0) + 'px');
    const n = Math.max(7, Math.round((2 * Math.PI * R) / (cw * (mob ? 1.75 : 1.85))));
    const step = 360 / n;
    gap = ch * 1.32;                                   // lo que sube el espiral en una vuelta
    rings = Math.max(3, Math.ceil((vh * (pin ? 1.7 : 1.4)) / gap) + 1);
    const total = n * rings;
    let seed = 7;
    const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    cyl.textContent = '';
    cards = [];
    // paso primo con la cantidad de piezas: vecinas y vueltas nunca repiten la misma imagen
    const g = (x, y) => (y ? g(y, x % y) : x);
    let stride = 7; while (g(stride, list.length) !== 1 || stride === n % list.length) stride += 2;
    const frag = document.createDocumentFragment();
    for (let k = 0; k < total; k++) {
      const name = list[(k * stride) % list.length];
      const land = name.startsWith('web-');
      const w = land ? cw * 1.42 : cw, h = land ? w * .69 : ch;
      const a = k * step + (rnd() - .5) * step * .18;
      const y = (total / 2 - k) * (gap / n) + (rnd() - .5) * ch * .06;
      const f = document.createElement('figure');
      f.className = 'chero__card';
      f.style.width = w.toFixed(1) + 'px';
      f.style.height = h.toFixed(1) + 'px';
      f.style.transform = `translate3d(${(-w / 2).toFixed(1)}px, ${(y - h / 2).toFixed(1)}px, 0) rotateY(${a.toFixed(2)}deg) translateZ(${(-R).toFixed(1)}px)`;
      const img = new Image();
      img.decoding = 'async';
      img.alt = '';
      img.width = land ? 640 : 520; img.height = land ? 440 : 650;
      img.src = D + name + '.webp';
      f.appendChild(img);
      frag.appendChild(f);
      cards.push({ el: f, a, img, o: -1 });
    }
    cyl.appendChild(frag);
    // cada pieza aparece cuando su imagen ya está lista (nunca un cuadro vacío)
    const delay = document.documentElement.classList.contains('intro-on') ? 1500 : 150;
    cards.forEach((c, i) => {
      // tras aparecer se quita la transición: la opacidad por profundidad cambia en cada cuadro
      const show = () => setTimeout(() => { c.el.classList.add('is-in'); setTimeout(() => c.el.classList.add('is-set'), 1300); }, reduce ? 0 : delay + (i % 12) * 60);
      if (c.img.complete) show(); else { c.img.onload = show; c.img.onerror = () => c.el.remove(); }
    });
  }

  /* ---------- movimiento ---------- */
  let hfv = '', rot = 0, auto = 0, sp = 0, mx = 0, my = 0, smx = 0, smy = 0, last = 0, raf = 0, visible = true, built = false;
  const progress = () => {
    if (!pin) { const r = hero.getBoundingClientRect(); return Math.min(1, Math.max(0, -r.top / Math.max(1, r.height))) * .6; }
    const r = hero.getBoundingClientRect();
    return Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
  };
  function frame(now) {
    raf = 0;
    const dt = Math.min(64, now - (last || now)); last = now;
    if (!reduce) auto += dt * .0055;               // ~5,5° por segundo
    const p = progress();
    sp += (p - sp) * .09;
    smx += (mx - smx) * .06; smy += (my - smy) * .06;
    const target = auto + sp * 210 + smx * 10;
    rot += (target - rot) * .12;
    const lift = -sp * gap * (pin ? 1.1 : .8);
    cyl.style.transform = `translate3d(0, ${lift.toFixed(1)}px, 0) rotateX(${(smy * -3.5).toFixed(2)}deg) rotateY(${rot.toFixed(2)}deg)`;
    // las del fondo, más apagadas; las de los costados, plenas
    for (const c of cards) {
      const cos = Math.cos((c.a + rot) * Math.PI / 180);
      // en pasos de 0,05 y solo si cambió: menos recálculo de estilos por cuadro
      const o = Math.round((cos > 0 ? 1 - cos * .5 : 1) * 20) / 20;
      if (o !== c.o) { c.o = o; c.el.style.setProperty('--o', o); }
    }
    phrases(p);
    // el texto del hero se apaga y sube mientras el hero se va: nunca queda debajo del panel claro
    const hr = hero.getBoundingClientRect(), hh = Math.min(hr.height, innerHeight);
    const hf = Math.min(1, Math.max(0, (hr.bottom - hh * .3) / (hh * .55)));
    const hv = hf.toFixed(2);
    if (hv !== hfv) { hfv = hv; hero.style.setProperty('--hf', hv); }
    if (visible && !document.hidden && !reduce) raf = requestAnimationFrame(frame);
  }
  const kick = () => { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } };

  if (fine && !reduce) addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; kick(); }, { passive: true });
  addEventListener('scroll', kick, { passive: true });
  document.addEventListener('visibilitychange', kick);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); }).observe(hero);
  let rw = innerWidth;
  addEventListener('resize', () => {
    if (Math.abs(innerWidth - rw) < 40) return;      // la barra del celular cambia el alto: no rearmar
    rw = innerWidth; build(); kick();
  });

  /* ---------- frases a máquina ---------- */
  const phs = [...hero.querySelectorAll('.chero__ph, [data-type]')];
  const caret = document.createElement('span');
  caret.className = 'chero__caret';
  caret.setAttribute('aria-hidden', 'true');
  // cada letra en su span; las palabras quedan enteras para que no se corten
  phs.forEach(ph => {
    const walk = node => {
      [...node.childNodes].forEach(ch => {
        if (ch.nodeType === 3) {
          const frag = document.createDocumentFragment();
          ch.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span');
            w.className = 'chero__w';
            [...part].forEach(l => { const s = document.createElement('span'); s.className = 'chero__ch'; s.textContent = l; w.appendChild(s); });
            frag.appendChild(w);
          });
          ch.replaceWith(frag);
        } else if (ch.nodeType === 1) walk(ch);
      });
    };
    walk(ph);
    ph._ch = [...ph.querySelectorAll('.chero__ch')];
  });

  let cur = -1, typing = 0, ready = false;
  function type(i) {
    clearTimeout(typing);
    const old = phs[cur];
    cur = i;
    const ph = phs[i];
    const go = () => {
      phs.forEach(p => p.classList.remove('is-on', 'is-out'));
      ph.classList.add('is-on');
      ph._ch.forEach(c => c.classList.remove('on'));
      if (reduce) { ph._ch.forEach(c => c.classList.add('on')); ph.appendChild(caret); return; }
      let k = 0;
      const tick = () => {
        if (cur !== i) return;
        const c = ph._ch[k++];
        if (!c) return;
        c.classList.add('on');
        c.after(caret);
        typing = setTimeout(tick, c.textContent === '.' ? 260 : 34 + Math.random() * 46);
      };
      tick();
    };
    if (old && old !== ph && !reduce) { old.classList.add('is-out'); typing = setTimeout(go, 420); }
    else go();
  }
  function phrases(p) {
    if (!ready || !phs.length) return;
    if (pin) {
      const i = Math.min(phs.length - 1, Math.floor(p * phs.length * .999 + (p > .02 ? .0 : 0)));
      if (i !== cur) type(i);
    }
  }
  const start = () => {
    if (!phs.length) return;
    ready = true;
    type(0);
    // fuera de la portada, las frases se alternan solas
    if (!pin && phs.length > 1 && !reduce) setInterval(() => { if (!document.hidden && visible) type((cur + 1) % phs.length); }, 6500);
  };
  setTimeout(start, document.documentElement.classList.contains('intro-on') && pin ? 2100 : 500);

  build(); built = true;
  frame(performance.now());
})();
