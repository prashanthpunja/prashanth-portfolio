"""Open every case study by clicking its card and by its direct /work/<slug> link, and fail if any
shows an error, the old 'Context and my full role' box, or misses the new role layout the section rail or the header bar.
Run from the repo root:  python3 tools/check_cases.py   (needs: pip install playwright; playwright install chromium)"""
import http.server, os, sys, threading
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'docs')
SLUGS = ['prezent','coaching-avatars','pharmeasy-warehouse','rio-credit','sun-mobility','fitness-court','my-dream-garden','akshayakalpa','iot-control-tower','monkey-finance','b2b-dashboards']
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def log_message(s, *a): pass
    def send_head(s):
        if s.path.startswith(('/work/', '/life/')): s.path = '/minimal/index.html'
        elif not os.path.exists(s.translate_path(s.path.split('?')[0])): s.path = '/index.html'
        return super().send_head()
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H); port = srv.server_port
threading.Thread(target=srv.serve_forever, daemon=True).start()
CHECK = """()=>({old:[...document.querySelectorAll('#csIn summary')].some(e=>/full role/i.test(e.textContent)),
 role:!!document.querySelector('#csIn .cv2-role'), rail:document.querySelectorAll('.pz-rail a').length>1, head:document.getElementById('cs').classList.contains('pz-hdr')&&getComputedStyle(document.querySelector('.pz-bar')).display!=='none', inter:/interactive demo/i.test(document.getElementById('csIn').textContent), dash:!!document.querySelector('#csIn .cs-head') })"""
bad = []
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1440, 'height': 900})
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.route('**/*', lambda r: r.abort() if not r.request.url.startswith(f'http://127.0.0.1:{port}') else r.continue_())
    def look(label):
        r = pg.evaluate(CHECK); e = list(errs); errs.clear()
        ok = r['dash'] and r['rail'] and r['head'] and not r['inter'] and not r['old'] and (r['role'] or 'dashboards' in label) and not e
        print(('ok   ' if ok else 'FAIL ') + label, '' if ok else (r, e[:2]))
        if not ok: bad.append(label)
    for s in SLUGS:
        pg.goto(f'http://127.0.0.1:{port}/work/{s}'); pg.wait_for_timeout(2500); look('link  ' + s)
    pg.goto(f'http://127.0.0.1:{port}/minimal/'); pg.wait_for_timeout(1500)
    n = pg.evaluate("new Set([...document.querySelectorAll('[data-case]')].map(c=>c.dataset.case)).size")
    for i in range(n):
        pg.goto(f'http://127.0.0.1:{port}/minimal/'); pg.wait_for_timeout(1200)
        pg.evaluate(f"document.querySelector('[data-case=\"{i}\"]').click()"); pg.wait_for_timeout(2200); look(f'click case {i}')
    b.close()
sys.exit(1 if bad else 0)
