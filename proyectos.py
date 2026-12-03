# ============================================================
#  LCS — proyectos.py   (no se publica: está en .vercelignore)
#  Una sola lista de proyectos para todo el sitio. Escribe:
#   · la grilla de proyectos (filas de borde a borde) de las cuatro
#     páginas de Proyectos, entre <!--PGAL:START--> y <!--PGAL:END-->
#   · los casos de Branding solo con imágenes (el <main> entero)
#   · los datos del visor a pantalla completa en js/view.js, entre
#     /*DATA:START*/ y /*DATA:END*/
#   · las imágenes de las tarjetas que faltan en assets/pgal/
#  Uso:  python proyectos.py      (desde la raíz del repo)
#  Después: node chrome.mjs && node csp-hashes.mjs
# ============================================================
import json, os, re, subprocess
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.abspath(__file__))
os.chdir(ROOT)
C = '/assets/branding/casos/'
MM = '/assets/branding/maria-martin/'
A = '/assets/redes/achilata/'
B = '/assets/redes/bancala/'
VD = '/assets/video/'


def size(url):
    with Image.open(url.lstrip('/')) as im:
        return im.size


def img(url, srcset=None):
    w, h = size(url)
    d = {'src': url, 'w': w, 'h': h}
    if srcset:
        d['set'] = srcset
    return d


def bc(n, big=True):
    s = f'{C}{n}-800.webp 800w, {C}{n}-1400.webp 1400w' + (f', {C}{n}-2000.webp 2000w' if big else '')
    return img(f'{C}{n}-1400.webp', s)


def vid(src, poster, w, h):
    return {'video': src, 'poster': poster, 'w': w, 'h': h}


# ---------------------------------------------------------- BRANDING
# Solo fotos de las piezas en uso: nada de variantes del logo, paletas ni textos.
BRANDING = [
    {'key': 'la-vaca', 'name': 'La Vaca', 'cat': 'Gastronomía', 'href': '/branding/la-vaca',
     'alt': 'La Vaca, identidad visual para un bar de barrio en Grand Bourg, Salta',
     'items': [bc('lv-' + n) for n in ['afiche', 'bolsa', 'papas', 'gorra', 'envoltorio', 'menu', 'cartel', 'papel', 'web']],
     'tile': ('lv-afiche', 'lv-gorra')},
    {'key': 'yerba-mix', 'name': 'Yerba Mix', 'cat': 'Yerba funcional', 'href': '/branding/yerba-mix',
     'alt': 'Yerba Mix, identidad y packaging para una yerba funcional',
     'items': [bc('ym-' + n) for n in ['paquete', 'picnic', 'afiche', 'retrato', 'gorra']] + [bc('ym-calmate', False)],
     'tile': ('ym-paquete', 'ym-picnic')},
    {'key': 'maria-martin', 'name': 'María Martin', 'cat': 'Marketing digital', 'href': '/branding/maria-martin',
     'alt': 'María Martin, identidad visual para una consultora de marketing digital',
     'items': [img(MM + n + '.webp') for n in ['tarjetas', 'papeleria', 'taza', 'tote', 'cuaderno', 'bolsa', 'maniqui', 'carta']],
     'tile': ('tarjetas', 'tote')},
]

# ---------------------------------------------------------- REDES
REDES = [
    {'key': 'achilata', 'name': 'Achilata Salta', 'cat': 'Helado tucumano', 'href': '/redes-sociales/achilata',
     'items': [img(f'{A}{p}-1.webp') for p in ['p01', 'p02', 'p03']] + [vid(A + 'p04.mp4', A + 'p04-poster.webp', 608, 1080)]
              + [img(f'{A}{p}-1.webp') for p in ['p05', 'p06', 'p08']] + [vid(A + 'p07.mp4', A + 'p07-poster.webp', 608, 1080)]
              + [img(f'{A}{p}-1.webp') for p in ['p09', 'p10', 'p12', 'p13']],
     'tile': (A + 'p01-1.webp', A + 'p06-1.webp')},
    {'key': 'bancala', 'name': 'Bancala', 'cat': 'Campaña UCASAL Sustentable', 'href': '/redes-sociales/bancala',
     'items': [img(f'{B}{p}-1.webp') for p in ['b01', 'b02', 'b04']] + [img(B + 'x-stand.webp')]
              + [img(f'{B}{p}-1.webp') for p in ['b05', 'b06', 'b07']] + [vid(B + 'b03.mp4', B + 'b03-poster.webp', 864, 1080)]
              + [img(B + n + '.webp') for n in ['x-mesa', 'x-afiche', 'x-placa']] + [img(f'{B}{p}-1.webp') for p in ['b08', 'b09']],
     'tile': (B + 'b02-1.webp', B + 'b04-1.webp')},
]

# ---------------------------------------------------------- WEB (desde proyectos.html y js/projects.js)
pj = open('js/projects.js', encoding='utf-8').read()
WEBDATA = {k: (u, json.loads('[' + f.replace("'", '"') + ']'))
           for k, u, f in re.findall(r"(p\d+): \{\s*year: '\d+', url: '([^']*)', full: \[([^\]]*)\]", pj)}
WEB = []
grid_src = open('proyectos.html', encoding='utf-8').read()
if '<!--PGAL:START' in grid_src:
    # la grilla vieja ya no está: la lista de sitios quedó guardada la primera vez
    WEB = json.load(open('proyectos-web.json', encoding='utf-8'))
else:
    for key, src, srcset, alt, name, sub in re.findall(
            r'<a class="card[^"]*" href="/proyectos#(p\d+)" data-project="p\d+">\s*<div class="card__img"><img src="([^"]+)" srcset="([^"]+)"[^>]*alt="([^"]*)"[^>]*></div>\s*'
            r'<p class="card__name">([^<]*)</p>\s*<p class="card__sub"[^>]*>([^<]*)</p>', grid_src):
        WEB.append({'key': 'web-' + key, 'p': key, 'name': name, 'cat': sub, 'cover': src, 'set': srcset})
    json.dump(WEB, open('proyectos-web.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
for w in WEB:
    url, full = WEBDATA[w['p']]
    w['url'] = 'https://' + url
    w['items'] = [dict(img('/assets/' + f), long=True) for f in full]
    # segunda imagen de la tarjeta: un tramo de la página más abajo del hero
    b = f"assets/pgal/{w['p']}-b.webp"
    if not os.path.exists(b):
        with Image.open('assets/' + full[0]) as im:
            im = im.convert('RGB')
            y = min(int(im.height * .28), max(0, im.height - 990))
            im.crop((0, y, 1440, y + 990)).resize((900, 619), Image.LANCZOS).save(b, 'WEBP', quality=78, method=6)
    w['b'] = '/' + b

# ---------------------------------------------------------- VIDEO (desde videos.cjs)
vc = open('videos.cjs', encoding='utf-8').read()
VIDEO = []
for vid_id, t, a, k, fmts in re.findall(r"\{ id: '([^']+)', cat: '\w+', t: '([^']+)', a: '([^']+)', kEs: '([^']+)'.*?f: \[(.*?)\] \}", vc, re.S):
    srcs = re.findall(r"r: '(\d+):(\d+)', src: '([^']+)'", fmts)
    # el horizontal primero si hay dos formatos
    srcs.sort(key=lambda s: int(s[0]) < int(s[1]))
    rw, rh, src = srcs[0]
    mp4 = f'assets/video/{src}.mp4'
    out = f'assets/pgal/vid-{vid_id}.webp'
    if not os.path.exists(out):
        dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp4], capture_output=True, text=True).stdout or 10)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(dur * .42), '-i', mp4, '-frames:v', '1', '-vf', 'scale=960:-2', '-quality', '80', out], check=True)
    w, h = (1280, 720) if int(rw) > int(rh) else (720, 1280)
    VIDEO.append({'key': 'vid-' + vid_id, 'name': t, 'cat': a, 'kind': k, 'land': w > h, 'frame': '/' + out,
                  'prev': f'{VD}{vid_id}-prev-v2.mp4' if os.path.exists(f'assets/video/{vid_id}-prev-v2.mp4') else f'{VD}{src}-prev-v2.mp4',
                  'items': [vid(f'{VD}{src}.mp4', f'{VD}{vid_id}-poster-v2.webp', w, h)], 'solo': True})

# ---------------------------------------------------------- datos del visor
data = {}
for group, lst in (('branding', BRANDING), ('redes', REDES), ('web', WEB), ('video', VIDEO)):
    for p in lst:
        d = {'name': p['name'], 'cat': p['cat'], 'group': group, 'items': p['items']}
        if group in ('branding', 'redes'):
            d['href'] = p['href']; d['hrefLabel'] = 'Ver el caso completo'
        if group == 'web':
            d['href'] = p['url']; d['hrefLabel'] = 'Visitar el sitio'
        if p.get('solo'):
            d['solo'] = True
        data[p['key']] = d
# la portada usa claves cortas para los dos sitios y el video
data['hierronort'] = data['web-p15']; data['mundo-verde'] = data['web-p23']; data['video'] = data['vid-fuego']
vj = open('js/view.js', encoding='utf-8').read()
vj = re.sub(r'/\*DATA:START\*/.*?/\*DATA:END\*/', lambda m: '/*DATA:START*/' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + '/*DATA:END*/', vj, flags=re.S)
open('js/view.js', 'w', encoding='utf-8').write(vj)

# ---------------------------------------------------------- grillas de Proyectos
def tile(href, view, a, b, name, cat, mod='', a_set='', b_set='', video=None, sizes='(max-width: 760px) 80vw, 34vw', eager=False, extra=''):
    ld = '' if eager else ' loading="lazy"'
    sa = f' srcset="{a_set}" sizes="{sizes}"' if a_set else ''
    A_ = f'<img class="pgal__a" src="{a[0]}"{sa} alt="{a[3]}" width="{a[1]}" height="{a[2]}"{ld} decoding="async">'
    if video:
        B_ = f'<video class="pgal__b" data-src="{video}" muted loop playsinline preload="none" aria-hidden="true"></video>'
    else:
        sb = f' srcset="{b_set}" sizes="{sizes}"' if b_set else ''
        B_ = f'<img class="pgal__b" src="{b[0]}"{sb} alt="" width="{b[1]}" height="{b[2]}" loading="lazy" decoding="async">'
    cls = 'pgal__it' + (f' pgal__it--{mod}' if mod else '') + extra
    return (f'      <a class="{cls}" href="{href}" data-view="{view}" data-cur>\n'
            f'        <span class="pgal__media">{A_}{B_}</span>\n'
            f'        <span class="pgal__cap"><b>{name}</b> — {cat}</span>\n      </a>')


def rows(tiles, pattern):
    out, i, k = [], 0, 0
    while i < len(tiles):
        n = pattern[k % len(pattern)]; k += 1
        out.append('    <div class="pgal__row">\n' + '\n'.join(tiles[i:i + n]) + '\n    </div>')
        i += n
    return '\n'.join(out)


def section(rows_html, mod=''):
    return f'''  <section class="pgal pgal--page{(' ' + mod) if mod else ''}" aria-label="Proyectos">
    <div class="pgal__rows" data-pgal>
{rows_html}
    </div>
  </section>'''


def head(h1, lede, n):
    return f'''  <header class="whead wrap">
    <h1 class="display whead__t">{h1}</h1>
    <div class="whead__side">
      <p>{lede}</p>
      <span class="whead__n">{n}</span>
    </div>
  </header>'''


def cs(n):
    return f'{C}{n}-800.webp 800w, {C}{n}-1400.webp 1400w'


T_BR = []
for i, p in enumerate(BRANDING):
    a, b = p['tile']
    if p['key'] == 'maria-martin':
        wa, ha = size(MM + a + '.webp'); wb, hb = size(MM + b + '.webp')
        T_BR.append(tile(p['href'], p['key'], (MM + a + '.webp', wa, ha, p['alt']), (MM + b + '.webp', wb, hb), p['name'], 'Branding', 'w', eager=True))
    else:
        T_BR.append(tile(p['href'], p['key'], (f'{C}{a}-800.webp', 800, 1000, p['alt']), (f'{C}{b}-800.webp', 800, 1000), p['name'], 'Branding', '', cs(a), cs(b), eager=True))
T_RE = [tile(p['href'], p['key'], (p['tile'][0], 864, 1080, p['name'] + ', contenido para Instagram'), (p['tile'][1], 864, 1080), p['name'], 'Redes sociales', eager=True) for p in REDES]
T_WE = []
for i, w in enumerate(WEB):
    mod = ['w', '', 'n', ''][i % 4]
    T_WE.append(tile(f"/proyectos#{w['p']}", w['key'], (w['cover'], 1200, 825, f"Sitio web de {w['name']}"), (w['b'], 900, 619), w['name'], w['cat'], mod, w['set'], eager=i < 4, extra=' pgal__it--web'))
T_VI = []
for i, v in enumerate(VIDEO):
    fw, fh = size(v['frame'])
    T_VI.append(tile('/edicion-de-video/proyectos', v['key'], (v['frame'], fw, fh, f"{v['name']}, {v['kind'].lower()} para {v['cat']}"), None, v['name'], v['cat'], 'w' if v['land'] else 'n', video=v['prev'], eager=i < 4))

PAGES = {
    'branding/proyectos.html': (head('Proyectos de branding', 'Marcas completas, de la idea a cada pieza. Tocá una para verla a pantalla completa.', f'{len(BRANDING)} marcas'), section(rows(T_BR, [3]), 'pgal--tall')),
    'proyectos.html': (head('Proyectos de diseño web', 'Sitios en vivo hechos a medida. Tocá uno para recorrerlo entero.', f'{len(WEB)} sitios'), section(rows(T_WE, [4, 3]))),
    'redes-sociales/proyectos.html': (head('Proyectos de redes', 'Perfiles completos con su sistema de piezas. Tocá uno para verlo a pantalla completa.', f'{len(REDES)} perfiles'), section(rows(T_RE, [2]), 'pgal--tall')),
    'edicion-de-video/proyectos.html': (head('Proyectos de video', 'Video lyrics, motion para marcas y reels. Tocá uno para verlo en grande.', f'{len(VIDEO)} videos'), section(rows(T_VI, [4, 4, 4]))),
}
for f, (h, sec) in PAGES.items():
    s = open(f, encoding='utf-8').read()
    block = f'<!--PGAL:START — generado por proyectos.py -->\n{h}\n\n{sec}\n<!--PGAL:END-->'
    if '<!--PGAL:START' in s:
        s = re.sub(r'<!--PGAL:START.*?<!--PGAL:END-->', lambda m: block, s, flags=re.S)
    else:
        i0 = s.index('<main id="main">') + len('<main id="main">\n')
        # lo que reemplaza: el hero de palabra, la tira y el índice (o la grilla vieja)
        stop = {'branding/proyectos.html': '  <!-- ============ QUÉ HAY EN CADA CASO',
                'proyectos.html': '  <section class="close">',
                'redes-sociales/proyectos.html': '  <!-- ============ QUÉ HAY EN CADA CASO',
                'edicion-de-video/proyectos.html': '  <!-- ============ QUÉ HAY EN CADA CASO'}[f]
        i1 = s.index(stop)
        s = s[:i0] + '\n' + block + '\n\n' + s[i1:]
    s = s.replace('<script src="/js/hero-fx.js" defer></script>\n', '').replace('<script src="/js/projects.js" defer></script>\n', '').replace('<script src="/js/videos.js" defer></script>\n', '')
    open(f, 'w', encoding='utf-8').write(s)

# ---------------------------------------------------------- casos de Branding: solo imágenes
def ratio_cls(w, h):
    r = w / h
    if r > 1.25: return 'l'
    if r > .9: return 'sq'
    if r > .72: return 'p'
    return 't'


def fig(it, alt, sizes, eager=False):
    ld = '' if eager else ' loading="lazy"'
    ss = f' srcset="{it["set"]}" sizes="{sizes}"' if 'set' in it else ''
    return (f'<figure class="gx__fig gx--{ratio_cls(it["w"], it["h"])}" data-lb><img src="{it["src"]}"{ss} alt="{alt}" '
            f'width="{it["w"]}" height="{it["h"]}"{ld} decoding="async"{" fetchpriority=" + chr(34) + "high" + chr(34) if eager else ""}></figure>')


# textos alternativos: los que tenía cada foto en la versión anterior del caso (commit c5d7aea)
ALTS = {}
for case in ('la-vaca', 'yerba-mix', 'maria-martin'):
    old = subprocess.run(['git', 'show', f'c5d7aea:branding/{case}.html'], capture_output=True, text=True, encoding='utf-8').stdout
    for tag in re.findall(r'<img[^>]*>', old):
        m1, m2 = re.search(r'\ssrc="([^"]+)"', tag), re.search(r'\salt="([^"]+)"', tag)
        if not (m1 and m2) or len(m2.group(1)) < 12: continue
        src, alt = m1.group(1), m2.group(1)
        base = re.sub(r'-(800|1400|2000)\.webp$', '', src)
        ALTS.setdefault(base, alt)


ALTS[C + 'ym-calmate'] = 'Afiche de Yerba Mix con la frase Calmate y tomate un mate'
ALTS.update({MM + k + '.webp': v for k, v in {
    'tarjetas': 'Tarjetas personales de María Martin en azul petróleo y blanco',
    'papeleria': 'Papelería de María Martin con hoja membretada y tarjetas',
    'taza': 'Taza blanca con el isotipo de María Martin',
    'tote': 'Tote bag con la marca de María Martin',
    'cuaderno': 'Cuaderno con la identidad de María Martin',
    'bolsa': 'Bolsa con el isotipo de María Martin',
    'maniqui': 'Remera con el logo de María Martin en un maniquí',
    'carta': 'Carta con la identidad visual de María Martin'}.items()})


def case_main(p, nxt):
    its = p['items']
    alts = [ALTS.get(it['src']) or ALTS.get(re.sub(r'-(800|1400|2000)\.webp$', '', it['src']), f"{p['name']}, pieza {i + 1}") for i, it in enumerate(its)]
    # filas: portada de dos piezas, después 3 · 2 · 3 … (las horizontales de a dos)
    land = ratio_cls(its[0]['w'], its[0]['h']) == 'l'
    pat = [1, 2, 2, 2, 1] if land else [2, 3, 2, 3, 2]
    out, i, k = [], 0, 0
    while i < len(its):
        n = min(pat[k % len(pat)], len(its) - i)
        group = its[i:i + n]
        sizes = '100vw' if n == 1 else ('(max-width: 700px) 100vw, 50vw' if n == 2 else '(max-width: 700px) 50vw, 33vw')
        cells = ''.join(fig(it, alts[i + j], sizes, eager=(k == 0)) for j, it in enumerate(group))
        out.append(f'    <div class="gx__row gx__row--{n}">{cells}</div>')
        i += n; k += 1
    return f'''<main id="main" class="gx-page">
  <h1 class="sr-only">{p['alt']}</h1>
  <div class="gx" data-lb-group>
{chr(10).join(out)}
  </div>
  <nav class="gx__end" aria-label="Más proyectos">
    <a class="gx__link" href="/branding/proyectos"><small>Volver</small><span>Proyectos</span></a>
    <a class="gx__link" href="{nxt['href']}"><small>Siguiente proyecto</small><span>{nxt['name']}</span></a>
  </nav>
</main>'''


for i, p in enumerate(BRANDING):
    f = p['href'].lstrip('/') + '.html'
    s = open(f, encoding='utf-8').read()
    s = re.sub(r'<main id="main"[\s\S]*?</main>', lambda m: case_main(p, BRANDING[(i + 1) % len(BRANDING)]), s, count=1)
    s = re.sub(r'<svg class="mm-defs"[\s\S]*?</svg>\n?', '', s)
    s = s.replace('<link rel="stylesheet" href="/css/bcase.css" />\n', '').replace('<link rel="stylesheet" href="/css/caso.css" />\n', '')
    s = s.replace('<script src="/js/bcase.js" defer></script>\n', '')
    open(f, 'w', encoding='utf-8').write(s)

print('ok ·', len(WEB), 'webs ·', len(VIDEO), 'videos ·', len(data), 'entradas del visor')
