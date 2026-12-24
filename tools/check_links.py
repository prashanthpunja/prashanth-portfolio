"""Every link and picture that points inside the site must exist, and every address must open the new site, not an old version.  python3 tools/check_links.py   (about a minute)"""
import http.server, os, sys, threading
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'docs')
MIN = ('/work/', '/life/', '/ai/')
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def log_message(s, *a): pass
    def send_head(s):
        if s.path.startswith(MIN) and '.' not in s.path: s.path = '/minimal/index.html'
        return super().send_head()
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H); U = f'http://127.0.0.1:{srv.server_port}'; threading.Thread(target=srv.serve_forever, daemon=True).start()
def there(path):
    f = os.path.join(ROOT, path.lstrip('/')); return os.path.isfile(f) or os.path.isfile(os.path.join(f, 'index.html')) or (path.startswith(MIN) and '.' not in path)
bad = {}
with sync_playwright() as p:
    for start in ('/', '/minimal/', '/work/prezent', '/ai/belong', '/lab/belong/'):
        b = p.chromium.launch(); pg = b.new_context(viewport={'width': 1440, 'height': 900}).new_page()
        pg.on('response', lambda r: bad.setdefault(urlparse(r.url).path, start) if r.status == 404 and '/api/' not in r.url and r.url.startswith(U) else None)
        pg.route('**/*', lambda r: r.continue_() if r.request.url.startswith((U, 'data:', 'blob:')) else r.abort())
        pg.goto(U + start, wait_until='domcontentloaded'); pg.wait_for_timeout(5000)
        for h in pg.evaluate("()=>{const o=[],f=r=>{r.querySelectorAll('a[href],img[src]').forEach(e=>o.push(e.href||e.src));r.querySelectorAll('*').forEach(e=>e.shadowRoot&&f(e.shadowRoot))};f(document);return o}"):
            if h.startswith(U) and not there(urlparse(h).path): bad.setdefault(urlparse(h).path, start)
        b.close()
# is each address the current site? what must be there, and what must not show
NOW = {'/': "!!document.querySelector('#track')&&!!document.querySelector('script[src*=\"journey/app.js\"]')",
       '/minimal/': "document.documentElement.classList.contains('static')&&document.querySelectorAll('#s-ai [data-ai]').length===3&&!!document.querySelector('.cw-cd')&&['cs','sc-takeoff'].every(i=>{const e=document.getElementById(i);return !e||!e.getClientRects().length})",
       '/work/prezent': "document.querySelector('#reader')?.shadowRoot?.querySelector('.rc h2')?.textContent.length>0&&(document.querySelector('#cs')?.hidden??true)",
       '/life/travel': "document.documentElement.classList.contains('static')",
       '/ai/belong': "document.querySelector('#aireader')?.shadowRoot?.querySelector('.rc h2')?.textContent.length>0"}
with sync_playwright() as p:
    for path, js in NOW.items():
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1440, 'height': 900}); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:150]))
        pg.route('**/*', lambda r: r.continue_() if r.request.url.startswith((U, 'data:', 'blob:')) else r.abort()); pg.goto(U + path, wait_until='domcontentloaded')
        try: pg.wait_for_function(js, timeout=30000); print('ok   current site at', path)
        except Exception: print('OLD  or broken at', path); bad[path] = 'the version check'
        if errs and path != '/': print('ERROR', path, errs[:2]); bad[path + ' script'] = errs[0]
        b.close()
for k, v in bad.items(): print('MISSING', k, 'asked for by', v)
print('ok' if not bad else f'{len(bad)} missing'); sys.exit(1 if bad else 0)
