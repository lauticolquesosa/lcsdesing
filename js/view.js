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
  // los escribe proyectos.py (una sola lista para grillas, casos y visor)
  const PROJECTS = /*DATA:START*/{"la-vaca":{"name":"La Vaca","cat":"Gastronomía","group":"branding","items":[{"src":"/assets/branding/casos/lv-afiche-1400.webp","w":1400,"h":1750,"set":"/assets/branding/casos/lv-afiche-800.webp 800w, /assets/branding/casos/lv-afiche-1400.webp 1400w, /assets/branding/casos/lv-afiche-2000.webp 2000w"},{"src":"/assets/branding/casos/lv-bolsa-1400.webp","w":1400,"h":1713,"set":"/assets/branding/casos/lv-bolsa-800.webp 800w, /assets/branding/casos/lv-bolsa-1400.webp 1400w, /assets/branding/casos/lv-bolsa-2000.webp 2000w"},{"src":"/assets/branding/casos/lv-papas-1400.webp","w":1400,"h":1703,"set":"/assets/branding/casos/lv-papas-800.webp 800w, /assets/branding/casos/lv-papas-1400.webp 1400w, /assets/branding/casos/lv-papas-2000.webp 2000w"},{"src":"/assets/branding/casos/lv-gorra-1400.webp","w":1400,"h":2210,"set":"/assets/branding/casos/lv-gorra-800.webp 800w, /assets/branding/casos/lv-gorra-1400.webp 1400w, /assets/branding/casos/lv-gorra-2000.webp 2000w"},{"src":"/assets/branding/casos/lv-envoltorio-1400.webp","w":1400,"h":1750,"set":"/assets/branding/casos/lv-envoltorio-800.webp 800w, /assets/branding/casos/lv-envoltorio-1400.webp 1400w, /assets/branding/casos/lv-envoltorio-2000.webp 2000w"},{"src":"/assets/branding/casos/lv-menu-1400.webp","w":1400,"h":1834,"set":"/assets/branding/casos/lv-menu-800.webp 800w, /assets/branding/casos/lv-menu-1400.webp 1400w, /assets/branding/casos/lv-menu-2000.webp 2000w"},{"src":"/assets/branding/casos/lv-cartel-1400.webp","w":1400,"h":2101,"set":"/assets/branding/casos/lv-cartel-800.webp 800w, /assets/branding/casos/lv-cartel-1400.webp 1400w, /assets/branding/casos/lv-cartel-2000.webp 2000w"},{"src":"/assets/branding/casos/lv-papel-1400.webp","w":1400,"h":1750,"set":"/assets/branding/casos/lv-papel-800.webp 800w, /assets/branding/casos/lv-papel-1400.webp 1400w, /assets/branding/casos/lv-papel-2000.webp 2000w"},{"src":"/assets/branding/casos/lv-web-1400.webp","w":1400,"h":1778,"set":"/assets/branding/casos/lv-web-800.webp 800w, /assets/branding/casos/lv-web-1400.webp 1400w, /assets/branding/casos/lv-web-2000.webp 2000w"}],"href":"/branding/la-vaca","hrefLabel":"Ver el caso completo"},"yerba-mix":{"name":"Yerba Mix","cat":"Yerba funcional","group":"branding","items":[{"src":"/assets/branding/casos/ym-paquete-1400.webp","w":1400,"h":1760,"set":"/assets/branding/casos/ym-paquete-800.webp 800w, /assets/branding/casos/ym-paquete-1400.webp 1400w, /assets/branding/casos/ym-paquete-2000.webp 2000w"},{"src":"/assets/branding/casos/ym-picnic-1400.webp","w":1400,"h":1750,"set":"/assets/branding/casos/ym-picnic-800.webp 800w, /assets/branding/casos/ym-picnic-1400.webp 1400w, /assets/branding/casos/ym-picnic-2000.webp 2000w"},{"src":"/assets/branding/casos/ym-afiche-1400.webp","w":1400,"h":1720,"set":"/assets/branding/casos/ym-afiche-800.webp 800w, /assets/branding/casos/ym-afiche-1400.webp 1400w, /assets/branding/casos/ym-afiche-2000.webp 2000w"},{"src":"/assets/branding/casos/ym-retrato-1400.webp","w":1400,"h":1716,"set":"/assets/branding/casos/ym-retrato-800.webp 800w, /assets/branding/casos/ym-retrato-1400.webp 1400w, /assets/branding/casos/ym-retrato-2000.webp 2000w"},{"src":"/assets/branding/casos/ym-gorra-1400.webp","w":1400,"h":1723,"set":"/assets/branding/casos/ym-gorra-800.webp 800w, /assets/branding/casos/ym-gorra-1400.webp 1400w, /assets/branding/casos/ym-gorra-2000.webp 2000w"},{"src":"/assets/branding/casos/ym-calmate-1400.webp","w":1400,"h":1716,"set":"/assets/branding/casos/ym-calmate-800.webp 800w, /assets/branding/casos/ym-calmate-1400.webp 1400w"}],"href":"/branding/yerba-mix","hrefLabel":"Ver el caso completo"},"maria-martin":{"name":"María Martin","cat":"Marketing digital","group":"branding","items":[{"src":"/assets/branding/maria-martin/tarjetas.webp","w":955,"h":675},{"src":"/assets/branding/maria-martin/papeleria.webp","w":1087,"h":769},{"src":"/assets/branding/maria-martin/taza.webp","w":1036,"h":732},{"src":"/assets/branding/maria-martin/tote.webp","w":1081,"h":765},{"src":"/assets/branding/maria-martin/cuaderno.webp","w":1252,"h":887},{"src":"/assets/branding/maria-martin/bolsa.webp","w":1080,"h":1080},{"src":"/assets/branding/maria-martin/maniqui.webp","w":536,"h":783},{"src":"/assets/branding/maria-martin/carta.webp","w":774,"h":546}],"href":"/branding/maria-martin","hrefLabel":"Ver el caso completo"},"achilata":{"name":"Achilata Salta","cat":"Helado tucumano","group":"redes","items":[{"src":"/assets/redes/achilata/p01-1.webp","w":864,"h":1080},{"src":"/assets/redes/achilata/p02-1.webp","w":864,"h":1080},{"src":"/assets/redes/achilata/p03-1.webp","w":864,"h":1080},{"video":"/assets/redes/achilata/p04.mp4","poster":"/assets/redes/achilata/p04-poster.webp","w":608,"h":1080},{"src":"/assets/redes/achilata/p05-1.webp","w":864,"h":1080},{"src":"/assets/redes/achilata/p06-1.webp","w":864,"h":1080},{"src":"/assets/redes/achilata/p08-1.webp","w":864,"h":1080},{"video":"/assets/redes/achilata/p07.mp4","poster":"/assets/redes/achilata/p07-poster.webp","w":608,"h":1080},{"src":"/assets/redes/achilata/p09-1.webp","w":864,"h":1080},{"src":"/assets/redes/achilata/p10-1.webp","w":864,"h":1080},{"src":"/assets/redes/achilata/p12-1.webp","w":864,"h":1080},{"src":"/assets/redes/achilata/p13-1.webp","w":864,"h":1080}],"href":"/redes-sociales/achilata","hrefLabel":"Ver el caso completo"},"bancala":{"name":"Bancala","cat":"Campaña UCASAL Sustentable","group":"redes","items":[{"src":"/assets/redes/bancala/b01-1.webp","w":864,"h":1080},{"src":"/assets/redes/bancala/b02-1.webp","w":864,"h":1080},{"src":"/assets/redes/bancala/b04-1.webp","w":864,"h":1080},{"src":"/assets/redes/bancala/x-stand.webp","w":1600,"h":1131},{"src":"/assets/redes/bancala/b05-1.webp","w":864,"h":1080},{"src":"/assets/redes/bancala/b06-1.webp","w":864,"h":1080},{"src":"/assets/redes/bancala/b07-1.webp","w":864,"h":1080},{"video":"/assets/redes/bancala/b03.mp4","poster":"/assets/redes/bancala/b03-poster.webp","w":864,"h":1080},{"src":"/assets/redes/bancala/x-mesa.webp","w":1200,"h":1600},{"src":"/assets/redes/bancala/x-afiche.webp","w":864,"h":1222},{"src":"/assets/redes/bancala/x-placa.webp","w":1200,"h":1600},{"src":"/assets/redes/bancala/b08-1.webp","w":864,"h":1080},{"src":"/assets/redes/bancala/b09-1.webp","w":864,"h":1080}],"href":"/redes-sociales/bancala","hrefLabel":"Ver el caso completo"},"web-p15":{"name":"Hierronort","cat":"Distribuidora de hierro · Salta","group":"web","items":[{"src":"/assets/hierronort-fullpage.webp","w":1440,"h":6429,"long":true}],"href":"https://hierronort.vercel.app","hrefLabel":"Visitar el sitio"},"web-p22":{"name":"PReMeVetNOA","cat":"Policlínico veterinario · Salta","group":"web","items":[{"src":"/assets/premevet-fullpage.webp","w":1440,"h":7636,"long":true}],"href":"https://premevetnoa.vercel.app","hrefLabel":"Visitar el sitio"},"web-p16":{"name":"Paravicini Arquitectura","cat":"Estudio de arquitectura · Salta","group":"web","items":[{"src":"/assets/paravicini-fullpage-v3.webp","w":2880,"h":14966,"long":true}],"href":"https://paraviciniarquitectura.vercel.app","hrefLabel":"Visitar el sitio"},"web-p23":{"name":"Mundo Verde","cat":"Paisajismo · Salta y Jujuy","group":"web","items":[{"src":"/assets/mundoverde-fullpage.webp","w":1440,"h":7148,"long":true}],"href":"https://mundo-verde-three.vercel.app","hrefLabel":"Visitar el sitio"},"web-p1":{"name":"La Vaca","cat":"Bar de barrio · Grand Bourg, Salta","group":"web","items":[{"src":"/assets/lavaca-fullpage-v5.webp","w":1920,"h":6453,"long":true}],"href":"https://la-vaca-web.vercel.app","hrefLabel":"Visitar el sitio"},"web-p6":{"name":"IPV","cat":"Diseño Web · Salta","group":"web","items":[{"src":"/assets/ipv-fullpage-v2.webp","w":2880,"h":8038,"long":true}],"href":"https://ipv-salta.vercel.app","hrefLabel":"Visitar el sitio"},"web-p27":{"name":"Fili Helados","cat":"Heladería artesanal · Salta","group":"web","items":[{"src":"/assets/fili-helados-fullpage.webp","w":1440,"h":14396,"long":true}],"href":"https://fili-helados.vercel.app","hrefLabel":"Visitar el sitio"},"web-p28":{"name":"Achilata Salta","cat":"Helado tucumano · Salta","group":"web","items":[{"src":"/assets/achilata-salta-fullpage.webp","w":1440,"h":8943,"long":true}],"href":"https://achilata-salta.vercel.app","hrefLabel":"Visitar el sitio"},"web-p29":{"name":"Il Cavallino","cat":"Fábrica de helado · Salta","group":"web","items":[{"src":"/assets/il-cavallino-fullpage.webp","w":1440,"h":11656,"long":true}],"href":"https://il-cavallino.vercel.app","hrefLabel":"Visitar el sitio"},"web-p30":{"name":"Rosmari Helados","cat":"Heladería y café · Salta","group":"web","items":[{"src":"/assets/rosmari-fullpage.webp","w":1440,"h":10004,"long":true}],"href":"https://rosmari-helados.vercel.app","hrefLabel":"Visitar el sitio"},"web-p31":{"name":"El chico de los menús","cat":"Menús universitarios · Lima, Perú","group":"web","items":[{"src":"/assets/chico-menus-fullpage.webp","w":1440,"h":8416,"long":true}],"href":"https://el-chico-de-los-menus.vercel.app","hrefLabel":"Visitar el sitio"},"web-p26":{"name":"Leo Messi","cat":"Sitio homenaje · proyecto propio","group":"web","items":[{"src":"/assets/messi-fullpage.webp","w":2880,"h":11466,"long":true},{"src":"/assets/messi-fullpage2.webp","w":2880,"h":11466,"long":true},{"src":"/assets/messi-fullpage3.webp","w":2880,"h":11464,"long":true}],"href":"https://messiweb.vercel.app","hrefLabel":"Visitar el sitio"},"web-p9":{"name":"Daniel Villa Real Estate","cat":"Inmobiliaria · Salta","group":"web","items":[{"src":"/assets/danielvilla-fullpage-v3.webp","w":1920,"h":7066,"long":true}],"href":"https://danielvilla.vercel.app","hrefLabel":"Visitar el sitio"},"web-p20":{"name":"Vero Saguier","cat":"Paisajismo · Salta y Buenos Aires","group":"web","items":[{"src":"/assets/verosaguier-fullpage-v2.webp","w":2880,"h":8352,"long":true},{"src":"/assets/verosaguier-fullpage2-v2.webp","w":2880,"h":8352,"long":true}],"href":"https://vero-saguier.vercel.app","hrefLabel":"Visitar el sitio"},"web-p18":{"name":"JMS Constructora","cat":"Desarrolladora · La Plata","group":"web","items":[{"src":"/assets/jms-fullpage-v2.webp","w":1440,"h":9009,"long":true}],"href":"https://jms-constructora.vercel.app","hrefLabel":"Visitar el sitio"},"web-p25":{"name":"Nostra Construcción","cat":"Desarrolladora · Villa María, Córdoba","group":"web","items":[{"src":"/assets/nostra-fullpage-v2.webp","w":1440,"h":6575,"long":true}],"href":"https://nostra-construccion.vercel.app","hrefLabel":"Visitar el sitio"},"web-p10":{"name":"Total Gym Salta","cat":"Gimnasio y pilates · Salta","group":"web","items":[{"src":"/assets/totalgym-fullpage-v3.webp","w":1440,"h":8913,"long":true}],"href":"https://totalgymsalta.vercel.app","hrefLabel":"Visitar el sitio"},"web-p2":{"name":"Frigorífico Brunetti","cat":"Frigorífico · Salta y Jujuy","group":"web","items":[{"src":"/assets/brunetti-fullpage-v4.webp","w":1920,"h":10801,"long":true}],"href":"https://brunetti-jade.vercel.app","hrefLabel":"Visitar el sitio"},"web-p3":{"name":"Doña Salta","cat":"Bodegón salteño · Salta capital","group":"web","items":[{"src":"/assets/donasalta-fullpage-v3.webp","w":2880,"h":14826,"long":true}],"href":"https://dona-salta-landing.vercel.app","hrefLabel":"Visitar el sitio"},"web-p17":{"name":"Todo Áridos Salta","cat":"Piscinas y movimiento de suelos · Salta","group":"web","items":[{"src":"/assets/todoaridos-fullpage-v2.webp","w":2880,"h":8842,"long":true}],"href":"https://todosaridosalta.vercel.app","hrefLabel":"Visitar el sitio"},"web-p4":{"name":"Espacio Zur","cat":"Diseño Web · Salta","group":"web","items":[{"src":"/assets/zur-fullpage-v2.webp","w":2880,"h":12274,"long":true}],"href":"https://espacio-zur.vercel.app","hrefLabel":"Visitar el sitio"},"web-p5":{"name":"Jockey Club Salta","cat":"Diseño Web · Salta","group":"web","items":[{"src":"/assets/jockey-fullpage-v2.webp","w":2880,"h":9259,"long":true},{"src":"/assets/jockey-fullpage2-v2.webp","w":2880,"h":9259,"long":true}],"href":"https://jockeyclubsalta.vercel.app","hrefLabel":"Visitar el sitio"},"web-p21":{"name":"Van Strate Cortese","cat":"Estudio de arquitectura · Santa Fe","group":"web","items":[{"src":"/assets/vanstrate-fullpage.webp","w":2880,"h":10750,"long":true}],"href":"https://van-strate-cortese.vercel.app","hrefLabel":"Visitar el sitio"},"vid-fuego":{"name":"Fuego","cat":"SIZE ft. 2Kan y Lizard","group":"video","items":[{"video":"/assets/video/fuego.mp4","poster":"/assets/video/fuego-poster-v2.webp","w":1280,"h":720}],"solo":true},"vid-arruinarse":{"name":"Arruinarse","cat":"Tan Biónica","group":"video","items":[{"video":"/assets/video/arruinarse.mp4","poster":"/assets/video/arruinarse-poster-v2.webp","w":1280,"h":720}],"solo":true},"vid-tuchat":{"name":"TUCHAT","cat":"Quevedo","group":"video","items":[{"video":"/assets/video/tuchat.mp4","poster":"/assets/video/tuchat-poster-v2.webp","w":720,"h":1280}],"solo":true},"vid-els":{"name":"El S","cat":"SIZE","group":"video","items":[{"video":"/assets/video/els.mp4","poster":"/assets/video/els-poster-v2.webp","w":1280,"h":720}],"solo":true},"vid-spotify":{"name":"Spotify × Tan Biónica","cat":"Spotify","group":"video","items":[{"video":"/assets/video/spotify.mp4","poster":"/assets/video/spotify-poster-v2.webp","w":720,"h":1280}],"solo":true},"vid-pedidosya":{"name":"PedidosYa","cat":"PedidosYa","group":"video","items":[{"video":"/assets/video/pedidosya.mp4","poster":"/assets/video/pedidosya-poster-v2.webp","w":720,"h":1280}],"solo":true},"vid-iphone":{"name":"iPhone 17","cat":"Amazon","group":"video","items":[{"video":"/assets/video/iphone.mp4","poster":"/assets/video/iphone-poster-v2.webp","w":1280,"h":720}],"solo":true},"vid-nexo":{"name":"La IA no te conoce","cat":"NEXO Club","group":"video","items":[{"video":"/assets/video/nexo.mp4","poster":"/assets/video/nexo-poster-v2.webp","w":720,"h":1280}],"solo":true},"vid-semix-chips":{"name":"Chips","cat":"Semix","group":"video","items":[{"video":"/assets/video/semix-chips.mp4","poster":"/assets/video/semix-chips-poster-v2.webp","w":720,"h":1280}],"solo":true},"vid-semix-papas":{"name":"Papas","cat":"Semix","group":"video","items":[{"video":"/assets/video/semix-papas.mp4","poster":"/assets/video/semix-papas-poster-v2.webp","w":720,"h":1280}],"solo":true},"vid-semix-navidad":{"name":"Navidad","cat":"Semix","group":"video","items":[{"video":"/assets/video/semix-navidad.mp4","poster":"/assets/video/semix-navidad-poster-v2.webp","w":720,"h":1280}],"solo":true},"hierronort":{"name":"Hierronort","cat":"Distribuidora de hierro · Salta","group":"web","items":[{"src":"/assets/hierronort-fullpage.webp","w":1440,"h":6429,"long":true}],"href":"https://hierronort.vercel.app","hrefLabel":"Visitar el sitio"},"mundo-verde":{"name":"Mundo Verde","cat":"Paisajismo · Salta y Jujuy","group":"web","items":[{"src":"/assets/mundoverde-fullpage.webp","w":1440,"h":7148,"long":true}],"href":"https://mundo-verde-three.vercel.app","hrefLabel":"Visitar el sitio"},"video":{"name":"Fuego","cat":"SIZE ft. 2Kan y Lizard","group":"video","items":[{"video":"/assets/video/fuego.mp4","poster":"/assets/video/fuego-poster-v2.webp","w":1280,"h":720}],"solo":true}}/*DATA:END*/;
  // claves cortas de la portada que apuntan a otro proyecto: no cuentan para «siguiente»
  const ALIAS = ['hierronort', 'mundo-verde', 'video'];
  const nextOf = key => {
    const g = PROJECTS[key].group;
    const keys = Object.keys(PROJECTS).filter(k => !ALIAS.includes(k) && PROJECTS[k].group === g);
    const real = ALIAS.includes(key) ? keys.find(k => PROJECTS[k] === PROJECTS[key]) : key;
    return keys[(keys.indexOf(real) + 1) % keys.length];
  };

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

  /* ---------- proyectos que pasan solos ---------- */
  $$('[data-mq] .mq__track').forEach(tr => {
    [...tr.children].forEach(it => { const c = it.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.tabIndex = -1; tr.appendChild(c); });
    if (reduce) return;
    // velocidad pareja en todas las filas: unos 45 px por segundo
    const go = () => { tr.style.setProperty('--d', (tr.scrollWidth / 2 / 45).toFixed(1) + 's'); tr.classList.add('is-run'); };
    go(); addEventListener('resize', go);
  });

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
    if (p.solo) {
      // un video solo: centrado y a la altura de la pantalla, en su formato
      const it = p.items[0];
      const wrap = document.createElement('div');
      wrap.className = 'lview__solo';
      const el = media(it);
      el.style.setProperty('--ar', (it.w / it.h).toFixed(4));
      wrap.appendChild(el);
      body.appendChild(wrap);
    } else if (p.group === 'branding') p.items.forEach(it => {
      // branding: cada pieza sola, a pantalla completa (las verticales también)
      const row = document.createElement('div');
      row.className = 'lview__row lview__row--full';
      const el = media(it);
      el.style.setProperty('--ar', (it.w / it.h).toFixed(4));
      row.appendChild(el);
      body.appendChild(row);
    });
    else rows(p.items, innerWidth - 16).forEach(r => {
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
    const next = nextOf(key);
    const end = $('.lview__end', lv);
    const out = p.href ? `<a class="lview__link" href="${p.href}"${/^https?:/.test(p.href) ? ' target="_blank" rel="noopener"' : ''}><small>${p.hrefLabel}</small><span>${p.name}</span></a>` : '';
    end.classList.toggle('is-one', !out);
    end.innerHTML = `${out}<a class="lview__link" href="#" data-next="${next}"><small>Siguiente proyecto</small><span>${PROJECTS[next].name}</span></a>`;
    $('[data-next]', end).addEventListener('click', e => { e.preventDefault(); lv.scrollTo(0, 0); lvKey = next; render(next); history.replaceState({ lv: next }, ''); });
    // cada fila entra al aparecer; los videos corren mudos solo a la vista
    if (io) io.disconnect();
    io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('in');
      $$('video', e.target).forEach(v => { if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause(); });
    }), { root: lv, rootMargin: '0px 0px -6% 0px', threshold: .01 });
    $$('.lview__row, .lview__long, .lview__solo', body).forEach(el => io.observe(el));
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
  const keyOf = href => { const m = /^\/proyectos#(p\d+)$/.exec(href || ''); return m ? 'web-' + m[1] : HREF[href]; };
  $$('.strip__it a, a.card').forEach(a => { const k = keyOf(a.getAttribute('href')); if (k && PROJECTS[k] && !a.dataset.view) { a.dataset.view = k; a.setAttribute('data-cur', ''); } });
  $$('[data-view]').forEach(a => a.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button > 0) return;
    if (open(a.dataset.view, $('.pgal__media', a) || a)) e.preventDefault();
  }));

  // un link viejo a /proyectos#pN abre ese sitio directo
  const hk = /^#(p\d+)$/.exec(location.hash);
  if (hk && PROJECTS['web-' + hk[1]] && $(`[data-view="web-${hk[1]}"]`)) setTimeout(() => open('web-' + hk[1], $(`[data-view="web-${hk[1]}"] .pgal__media`)), 300);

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

  // casos de branding: cada fila entra al aparecer (se observa la fila, no algo recortado)
  const gx = $$('.gx__row:not(:first-child)');
  if (gx.length) {
    if (!('IntersectionObserver' in window) || reduce) gx.forEach(r => r.classList.add('in'));
    else {
      const ob = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); ob.unobserve(e.target); } }), { rootMargin: '0px 0px -5% 0px' });
      gx.forEach(r => ob.observe(r));
    }
  }

  window.__lcsView = { open, lightbox };
})();
