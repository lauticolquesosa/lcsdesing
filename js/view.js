/* ============================================================
   LCS — view.js
   · Grilla de proyectos de la portada: las filas se corren en
     sentidos opuestos según el mouse; el video vive al pasar.
   · Cursor: un punto que se abre en «Ver» sobre lo que se abre.
   · Visor a pantalla completa: cada proyecto, solo imágenes y
     videos, en filas justificadas de borde a borde. Se abre desde
     la pieza tocada, se cierra con Esc, la ✕ o el botón Atrás.
   · Imagen suelta a pantalla completa (casos de branding y redes):
     cualquier [data-lb] dentro de un [data-lb-group], con flechas,
     teclado y deslizamiento.
   Sin JS los links llevan a la página de cada caso.
   ============================================================ */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const root = document.documentElement;

  /* ---------- proyectos del visor ---------- */
  const C = '/assets/branding/casos/';
  const bc = (n, w, h, big = true) => ({ src: `${C}${n}-1400.webp`, set: `${C}${n}-800.webp 800w, ${C}${n}-1400.webp 1400w${big ? `, ${C}${n}-2000.webp 2000w` : ''}`, w, h });
  const im = (src, w, h) => ({ src, w, h });
  const vid = (src, poster, w, h) => ({ video: src, poster, w, h });
  const long = (src, w, h) => ({ src, w, h, long: true });
  const A = '/assets/redes/achilata/', B = '/assets/redes/bancala/', M = '/assets/branding/maria-martin/', VD = '/assets/video/';
  const PROJECTS = {
    'la-vaca': { name: 'La Vaca', cat: 'Branding', href: '/branding/la-vaca', items: [
      bc('lv-afiche', 1400, 1750), bc('lv-bolsa', 1400, 1713), bc('lv-papas', 1400, 1703), vid(C + 'lv-logo-anim.mp4', C + 'lv-logo-anim-poster.webp', 576, 720),
      bc('lv-gorra', 1400, 2210), bc('lv-envoltorio', 1400, 1750), bc('lv-menu', 1400, 1834), bc('lv-papel', 1400, 1750), bc('lv-cartel', 1400, 2101), bc('lv-web', 1400, 1778)] },
    'yerba-mix': { name: 'Yerba Mix', cat: 'Branding', href: '/branding/yerba-mix', items: [
      bc('ym-paquete', 1400, 1760), bc('ym-afiche', 1400, 1720), bc('ym-picnic', 1400, 1750), vid(C + 'ym-logo-anim.mp4', C + 'ym-logo-anim-poster.webp', 480, 592),
      bc('ym-gorra', 1400, 1723), bc('ym-retrato', 1400, 1716), bc('ym-iconos', 1400, 1716), bc('ym-industria', 1400, 1720), bc('ym-calmate', 1400, 1716, false)] },
    'maria-martin': { name: 'María Martin', cat: 'Branding', href: '/branding/maria-martin', items: [
      im(M + 'portada-45.webp', 1024, 1280), im(M + 'tarjetas.webp', 955, 675), im(M + 'papeleria.webp', 1087, 769), im(M + 'taza.webp', 1036, 732),
      im(M + 'tote.webp', 1081, 765), im(M + 'maniqui.webp', 536, 783), im(M + 'bolsa.webp', 1080, 1080), im(M + 'cuaderno.webp', 1252, 887), im(M + 'carta.webp', 774, 546)] },
    'achilata': { name: 'Achilata Salta', cat: 'Redes sociales', href: '/redes-sociales/achilata', items: [
      ...['p01', 'p02', 'p03'].map(p => im(`${A}${p}-1.webp`, 864, 1080)), vid(A + 'p04.mp4', A + 'p04-poster.webp', 608, 1080),
      ...['p05', 'p06', 'p08'].map(p => im(`${A}${p}-1.webp`, 864, 1080)), vid(A + 'p07.mp4', A + 'p07-poster.webp', 608, 1080),
      ...['p09', 'p10', 'p12', 'p13'].map(p => im(`${A}${p}-1.webp`, 864, 1080))] },
    'bancala': { name: 'Bancala', cat: 'Redes sociales', href: '/redes-sociales/bancala', items: [
      ...['b01', 'b02', 'b04'].map(p => im(`${B}${p}-1.webp`, 864, 1080)), im(B + 'x-stand.webp', 1600, 1131),
      ...['b05', 'b06', 'b07'].map(p => im(`${B}${p}-1.webp`, 864, 1080)), vid(B + 'b03.mp4', B + 'b03-poster.webp', 864, 1080),
      im(B + 'x-mesa.webp', 1200, 1600), im(B + 'x-afiche.webp', 864, 1222), im(B + 'x-placa.webp', 1200, 1600),
      ...['b08', 'b09'].map(p => im(`${B}${p}-1.webp`, 864, 1080))] },
    'hierronort': { name: 'Hierronort', cat: 'Diseño web', href: '/proyectos', items: [long('/assets/hierronort-fullpage.webp', 1440, 6429)] },
    'mundo-verde': { name: 'Mundo Verde', cat: 'Diseño web', href: '/proyectos', items: [long('/assets/mundoverde-fullpage.webp', 1440, 7148)] },
    'video': { name: 'Edición de video', cat: 'Motion y video lyrics', href: '/edicion-de-video/proyectos', items: [
      vid(VD + 'fuego.mp4', VD + 'fuego-poster-v2.webp', 1280, 720), vid(VD + 'spotify.mp4', VD + 'spotify-poster-v2.webp', 720, 1280),
      vid(VD + 'nexo.mp4', VD + 'nexo-poster-v2.webp', 720, 1280), vid(VD + 'pedidosya.mp4', VD + 'pedidosya-poster-v2.webp', 720, 1280),
      vid(VD + 'iphone.mp4', VD + 'iphone-poster-v2.webp', 1280, 720), vid(VD + 'arruinarse.mp4', VD + 'arruinarse-poster-v2.webp', 1280, 720)] },
  };
  const ORDER = Object.keys(PROJECTS);

  /* ---------- cursor ---------- */
  let cur = null;
  if (fine && !reduce) {
    cur = document.createElement('div');
    cur.className = 'cur is-hide';
    cur.setAttribute('aria-hidden', 'true');
    cur.innerHTML = '<span class="cur__dot"></span><span class="cur__label">Ver</span>';
    document.body.appendChild(cur);
    root.classList.add('has-cur');
    let x = -100, y = -100, cx = -100, cy = -100, raf = 0;
    const loop = () => {
      cx += (x - cx) * .22; cy += (y - cy) * .22;
      cur.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
      raf = Math.abs(x - cx) + Math.abs(y - cy) > .3 ? requestAnimationFrame(loop) : 0;
    };
    addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX; y = e.clientY;
      cur.classList.remove('is-hide');
      cur.classList.toggle('is-view', !!e.target.closest('[data-cur]'));
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
    document.addEventListener('pointerleave', () => cur.classList.add('is-hide'));
  }

  /* ---------- grilla de la portada ---------- */
  const gal = $('[data-pgal]');
  if (gal) {
    const rows = $$('.pgal__row', gal);
    if (fine && !reduce) {
      gal.addEventListener('pointermove', e => {
        const k = e.clientX / innerWidth - .5;
        rows.forEach((r, i) => r.style.setProperty('--sx', `${(k * (i % 2 ? 1 : -1) * 3.2).toFixed(2)}vw`));
      });
      gal.addEventListener('pointerleave', () => rows.forEach(r => r.style.setProperty('--sx', '0px')));
      // la segunda imagen de video corre solo mientras el mouse está encima
      $$('.pgal__it', gal).forEach(it => {
        const v = $('video', it);
        if (!v) return;
        it.addEventListener('pointerenter', () => { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); });
        it.addEventListener('pointerleave', () => v.pause());
      });
    }
  }

  /* ---------- visor a pantalla completa ---------- */
  let lv = null, lvKey = null, lvFrom = null, io = null;
  function rows(items, width) {
    // filas justificadas: se suman piezas hasta llenar el ancho a la altura buscada;
    // la altura alterna grande y chica para que el recorrido tenga ritmo
    const out = [];
    let row = [], sum = 0, big = true;
    const mob = width < 700;
    items.forEach(it => {
      if (it.long) { if (row.length) { out.push(row); row = []; sum = 0; } out.push([it]); return; }
      if (mob) { out.push([it]); return; }
      const target = innerHeight * (big ? .86 : .62);
      row.push(it); sum += it.w / it.h;
      if (sum * target >= width || (row.length === 1 && it.w / it.h > 1.3 && big)) { out.push(row); row = []; sum = 0; big = !big; }
    });
    if (row.length) out.push(row);
    return out;
  }
  function media(it) {
    if (it.video) {
      const f = document.createElement('figure');
      f.className = 'lview__fig lview__fig--video';
      f.innerHTML = `<video src="${it.video}" poster="${it.poster}" controls playsinline preload="none" muted loop></video>`;
      return f;
    }
    if (it.long) {
      const d = document.createElement('div');
      d.className = 'lview__long';
      d.innerHTML = `<img src="${it.src}" alt="" width="${it.w}" height="${it.h}" decoding="async">`;
      return d;
    }
    const f = document.createElement('figure');
    f.className = 'lview__fig';
    f.innerHTML = `<img src="${it.src}"${it.set ? ` srcset="${it.set}" sizes="(max-width: 700px) 100vw, 50vw"` : ''} alt="" width="${it.w}" height="${it.h}" decoding="async" loading="lazy">`;
    return f;
  }
  function render(key) {
    const p = PROJECTS[key];
    const body = $('.lview__body', lv);
    body.textContent = '';
    $('.lview__name', lv).innerHTML = `${p.name} <small>${p.cat}</small>`;
    rows(p.items, innerWidth - 16).forEach(r => {
      if (r.length === 1 && r[0].long) { body.appendChild(media(r[0])); return; }
      const row = document.createElement('div');
      row.className = 'lview__row';
      r.forEach(it => {
        const el = media(it);
        el.style.setProperty('--ar', (it.w / it.h).toFixed(4));
        row.appendChild(el);
      });
      body.appendChild(row);
    });
    const next = ORDER[(ORDER.indexOf(key) + 1) % ORDER.length];
    const end = $('.lview__end', lv);
    end.innerHTML = `<a class="lview__link" href="${p.href}"><small>Ver el caso completo</small><span>${p.name}</span></a>
      <a class="lview__link" href="#" data-next="${next}"><small>Siguiente proyecto</small><span>${PROJECTS[next].name}</span></a>`;
    $('[data-next]', end).addEventListener('click', e => { e.preventDefault(); lv.scrollTo(0, 0); lvKey = next; render(next); history.replaceState({ lv: next }, ''); });
    // cada fila entra al aparecer; los videos corren mudos solo a la vista
    if (io) io.disconnect();
    io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('in');
      $$('video', e.target).forEach(v => { if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause(); });
    }), { root: lv, rootMargin: '0px 0px -6% 0px', threshold: .01 });
    $$('.lview__row, .lview__long', body).forEach(el => io.observe(el));
    $$('.lview__fig:not(.lview__fig--video) img', body).forEach((img, i, all) => {
      img.parentElement.addEventListener('click', () => lightbox(all.map(x => x.currentSrc || x.src), i));
    });
  }
  function ensure() {
    if (lv) return;
    lv = document.createElement('div');
    lv.className = 'lview';
    lv.hidden = true;
    lv.setAttribute('role', 'dialog');
    lv.setAttribute('aria-modal', 'true');
    lv.setAttribute('aria-label', 'Proyecto a pantalla completa');
    lv.innerHTML = '<div class="lview__bar"><p class="lview__name"></p><button class="lview__close" type="button" aria-label="Cerrar"></button></div><div class="lview__body"></div><div class="lview__end"></div>';
    document.body.appendChild(lv);
    $('.lview__close', lv).addEventListener('click', () => history.state && history.state.lv ? history.back() : close());
  }
  const clipFrom = r => {
    lv.style.setProperty('--ct', `${Math.max(0, r.top)}px`);
    lv.style.setProperty('--cr', `${Math.max(0, innerWidth - r.right)}px`);
    lv.style.setProperty('--cb', `${Math.max(0, innerHeight - r.bottom)}px`);
    lv.style.setProperty('--cl', `${Math.max(0, r.left)}px`);
    lv.style.setProperty('--cround', '6px');
  };
  const clipOpen = () => ['--ct', '--cr', '--cb', '--cl', '--cround'].forEach(k => lv.style.setProperty(k, '0px'));
  function open(key, from) {
    if (!PROJECTS[key]) return false;
    ensure();
    lvKey = key; lvFrom = from || null;
    render(key);
    lv.scrollTop = 0;
    lv.hidden = false;
    root.classList.add('lv-on');
    if (cur) cur.classList.remove('is-view');
    if (from && !reduce) {
      lv.style.transition = 'none';
      clipFrom(from.getBoundingClientRect());
      lv.getBoundingClientRect();
      lv.style.transition = '';
      requestAnimationFrame(clipOpen);
    } else clipOpen();
    history.pushState({ lv: key }, '');
    $('.lview__close', lv).focus({ preventScroll: true });
    return true;
  }
  function close() {
    if (!lv || lv.hidden) return;
    $$('video', lv).forEach(v => v.pause());
    const done = () => { lv.hidden = true; root.classList.remove('lv-on'); $('.lview__body', lv).textContent = ''; if (lvFrom) lvFrom.focus({ preventScroll: true }); };
    if (lvFrom && !reduce && lv.scrollTop < 40) {
      clipFrom(lvFrom.getBoundingClientRect());
      setTimeout(done, 650);
    } else done();
  }
  addEventListener('popstate', () => { if (lb && !lb.hidden) { lbClose(true); return; } close(); });
  // las tiras de proyectos de cada camino también abren el visor
  const HREF = { '/branding/la-vaca': 'la-vaca', '/branding/yerba-mix': 'yerba-mix', '/branding/maria-martin': 'maria-martin',
    '/redes-sociales/achilata': 'achilata', '/redes-sociales/bancala': 'bancala' };
  $$('.strip__it a, a.card').forEach(a => { const k = HREF[a.getAttribute('href')]; if (k && !a.dataset.view) { a.dataset.view = k; a.setAttribute('data-cur', ''); } });
  $$('[data-view]').forEach(a => a.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button > 0) return;
    if (open(a.dataset.view, $('.pgal__media', a) || a)) e.preventDefault();
  }));

  /* ---------- una imagen a pantalla completa ---------- */
  let lb = null, lbList = [], lbI = 0, lbOwn = false;
  function lbEnsure() {
    if (lb) return;
    lb = document.createElement('div');
    lb.className = 'lbox';
    lb.hidden = true;
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Imagen a pantalla completa');
    const arrow = d => `<svg viewBox="0 0 14 14" aria-hidden="true"><path d="${d}"/></svg>`;
    lb.innerHTML = `<img class="lbox__img" alt="">
      <button class="lview__close lbox__close" type="button" aria-label="Cerrar"></button>
      <button class="lbox__nav lbox__nav--prev" type="button" aria-label="Anterior">${arrow('M9 2 4 7l5 5')}</button>
      <button class="lbox__nav lbox__nav--next" type="button" aria-label="Siguiente">${arrow('m5 2 5 5-5 5')}</button>
      <p class="lbox__count"></p>`;
    document.body.appendChild(lb);
    $('.lbox__close', lb).addEventListener('click', () => lbClose());
    $('.lbox__nav--prev', lb).addEventListener('click', () => lbGo(-1));
    $('.lbox__nav--next', lb).addEventListener('click', () => lbGo(1));
    lb.addEventListener('click', e => { if (e.target === lb) lbClose(); });
    let sx = 0, sy = 0;
    lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    lb.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) lbGo(dx < 0 ? 1 : -1);
      else if (dy > 90) lbClose();
    });
  }
  function lbShow() {
    const img = $('.lbox__img', lb);
    img.classList.add('is-swap');
    const n = new Image();
    n.onload = n.onerror = () => { img.src = n.src; img.classList.remove('is-swap'); };
    n.src = lbList[lbI];
    $('.lbox__count', lb).textContent = lbList.length > 1 ? `${lbI + 1} / ${lbList.length}` : '';
    $$('.lbox__nav', lb).forEach(b => { b.hidden = lbList.length < 2; });
  }
  const lbGo = d => { lbI = (lbI + d + lbList.length) % lbList.length; lbShow(); };
  function lightbox(list, i) {
    lbEnsure();
    lbList = list; lbI = i;
    lb.hidden = false;
    root.classList.add('lb-on');
    requestAnimationFrame(() => lb.classList.add('open'));
    lbShow();
    // dentro del visor el historial ya tiene su entrada; afuera se suma una para que Atrás cierre
    lbOwn = !(lv && !lv.hidden);
    if (lbOwn) history.pushState({ lb: 1 }, '');
    $('.lbox__close', lb).focus({ preventScroll: true });
  }
  function lbClose(fromPop) {
    if (!lb || lb.hidden) return;
    lb.classList.remove('open');
    setTimeout(() => { lb.hidden = true; root.classList.remove('lb-on'); }, 300);
    if (lbOwn && !fromPop) { lbOwn = false; history.back(); }
  }
  // imágenes sueltas de los casos: se agrupan por [data-lb-group] (o toda la página)
  // fotos de los casos (branding y redes): cada una se abre sola a pantalla completa
  $$('.bc-ph, .picts__it').forEach(el => { if ($('img', el) && !$('video', el)) el.setAttribute('data-lb', ''); });
  const lbs = $$('[data-lb]');
  lbs.forEach(el => {
    el.setAttribute('data-cur', '');
    el.addEventListener('click', e => {
      if (e.target.closest('a, button') && !e.target.closest('[data-lb]').matches('a, button')) return;
      const group = el.closest('[data-lb-group]') || document;
      const all = $$('[data-lb]', group);
      // las fotos de los casos tienen versión de 2000 px (salvo Calmate): a pantalla completa va esa
      const src = x => {
        const i = x.matches('img') ? x : $('img', x);
        if (!i) return null;
        const u = i.currentSrc || i.src;
        return /\/branding\/casos\/(?!ym-calmate)[^/]+-(800|1400)\.webp$/.test(u) ? u.replace(/-(800|1400)\.webp$/, '-2000.webp') : u;
      };
      const list = all.map(src).filter(Boolean);
      e.preventDefault();
      lightbox(list, Math.max(0, all.indexOf(el)));
    });
  });

  document.addEventListener('keydown', e => {
    if (lb && !lb.hidden) {
      if (e.key === 'Escape') lbClose();
      if (e.key === 'ArrowRight') lbGo(1);
      if (e.key === 'ArrowLeft') lbGo(-1);
      return;
    }
    if (lv && !lv.hidden && e.key === 'Escape') history.state && history.state.lv ? history.back() : close();
  });

  window.__lcsView = { open, lightbox };
})();
