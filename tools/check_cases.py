"""Open every case study on the minimal site, by its card and by its shared /work/<slug> link, on desktop and phone.
Fails if one shows an error, an empty page, a missing Back button, a broken picture, a page wider than the screen, or any of the old layouts.
Run from the repo root:  python3 tools/check_cases.py   (--ai: only the AI pages; --quick: each shared link once, on a phone)   (needs: pip install playwright; playwright install chromium)"""
import http.server, os, sys, threading
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'docs')
SLUGS = ['prezent','coaching-avatars','pharmeasy-warehouse','rio-credit','sun-mobility','fitness-court','my-dream-garden','akshayakalpa','iot-control-tower','b2b-dashboards']
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def log_message(s, *a): pass
    def send_head(s):
        if s.path.startswith(('/work/', '/life/')) or s.path in ('/ai/sahaara', '/ai/belong', '/ai/futurespark'): s.path = '/minimal/index.html'
        return super().send_head()
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H); U = f'http://127.0.0.1:{srv.server_port}'
threading.Thread(target=srv.serve_forever, daemon=True).start()
SEE = """async full=>{const h=document.querySelector('#reader');if(!h)return {none:1};const r=h.shadowRoot,sc=r.querySelector('#rdsc'),b=r.querySelector('#rdb').getBoundingClientRect(),w=t=>new Promise(o=>setTimeout(o,t));
 const o={visible:getComputedStyle(h).visibility==='visible',back:b.width>30&&b.top>=0&&b.left>=0,title:(r.querySelector('.rc h2')||{}).textContent||'',old:!document.querySelector('#cs').hidden,veil:!!document.getElementById('rdVeil')};
 if(full){r.querySelector('[data-r=full]')?.click();await w(700);for(let y=0;y<sc.scrollHeight;y+=innerHeight*.8){sc.scrollTop=y;await w(50);}}
 o.chapters=r.querySelectorAll('.fl').length;o.wide=sc.scrollWidth-sc.clientWidth;o.broken=[...r.querySelectorAll('img')].filter(i=>i.complete&&i.src&&!i.naturalWidth&&!/ytimg/.test(i.src)).map(i=>i.src.slice(-40));return o}"""
bad = []
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    def page(w, h):
        pg = b.new_context(viewport={'width': w, 'height': h}).new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.route('**/*', lambda r: r.continue_() if r.request.url.startswith((U, 'data:', 'blob:')) else r.abort()); return pg, errs
    def look(pg, errs, label, full):
        r = pg.evaluate(SEE, full); ok = not r.get('none') and r['visible'] and r['back'] and r['title'] and not r['old'] and not r['veil'] and r['wide'] < 2 and not r['broken'] and (r['chapters'] > 2 or not full) and not errs
        print(('ok   ' if ok else 'FAIL ') + label, '' if ok else (r, errs[:2])); errs.clear()
        if not ok: bad.append(label)
    for w, h, tag in ((1440, 900, 'desktop'), (390, 780, 'phone')) if '--ai' not in sys.argv else ():
        if '--quick' in sys.argv and tag == 'desktop': continue
        for s in SLUGS:
            pg, e = page(w, h); pg.goto(f'{U}/work/{s}'); pg.wait_for_timeout(2000); look(pg, e, f'link {tag} {s}', True); pg.context.close()
    pg, e = page(1440, 900); pg.goto(U + '/minimal/'); pg.wait_for_timeout(2500)
    for i in pg.evaluate("[...document.querySelectorAll('.cw-cd,.cw-row')].map(c=>c.dataset.case)") if not {'--ai', '--quick'} & set(sys.argv) else ():
        pg.evaluate("i=>document.querySelector(`.s-case[data-case='${i}']`).click()", i); pg.wait_for_timeout(1500); look(pg, e, f'card {pg.url.split("/")[-1]}', False); pg.keyboard.press('Escape'); pg.wait_for_timeout(900)
    pg.context.close()
    # the AI explorations: /ai/<name>, by link
    for w, h, tag in ((1440, 900, 'desktop'), (390, 780, 'phone')):
        for s in ('sahaara', 'belong', 'futurespark'):
            pg, e = page(w, h); pg.goto(f'{U}/ai/{s}'); pg.wait_for_timeout(3000)
            r = pg.evaluate("async()=>{const h=document.querySelector('#aireader');if(!h)return {none:1};const r=h.shadowRoot,sc=r.querySelector('#rdsc');for(let y=0;y<sc.scrollHeight;y+=innerHeight*.8){sc.scrollTop=y;await new Promise(f=>setTimeout(f,60))}return {title:(r.querySelector('.rc h2')||{}).textContent||'',wide:sc.scrollWidth-sc.clientWidth,demos:r.querySelectorAll('[data-demo]').length,broken:[...r.querySelectorAll('img')].filter(i=>i.complete&&i.src&&!i.naturalWidth).map(i=>i.src)}}")
            ok = not r.get('none') and r['title'] and r['wide'] < 2 and r['demos'] > 1 and not r['broken'] and not e; print(('ok   ' if ok else 'FAIL ') + f'ai {tag} {s}', '' if ok else (r, e[:2])); bad += [] if ok else [s]; pg.context.close()
    b.close()
sys.exit(1 if bad else 0)
