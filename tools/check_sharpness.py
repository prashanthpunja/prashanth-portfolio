"""Is anything on either site drawn softer than the screen can show?

    python3 tools/check_sharpness.py            # both sites, desktop and phone
    python3 tools/check_sharpness.py --desktop  # or --phone, for one of them
    python3 tools/check_sharpness.py --all      # also list pictures that are heavier than they need to be

Everything is measured at 2x (a normal laptop or phone screen). It checks three things:
  1. the 3D picture is back at full sharpness once the scroll rests,
  2. every printed surface in the 3D scenes (dials, magazine, signs) has enough pixels where it is seen,
  3. every photo and screenshot has enough pixels for the size it is shown at.
SOFT is a failure. Files in KNOWN are low-resolution originals Prashanth has been told about: do not add to that list without asking him.
"""
import functools, http.server, json, os, sys, threading, time
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'docs')
LIMIT = .8          # 1 = one picture pixel per screen pixel at 2x; under .8 looks soft
HEAVY = 350 * 1024  # a single picture over this needs a reason
KNOWN = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'known_soft.json'))) if os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'known_soft.json')) else {}

AI = ('/ai/sahaara', '/ai/belong', '/ai/futurespark')
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def log_message(s, *a): pass
    def do_GET(s):
        if s.path in AI or s.path.startswith(('/work/', '/life/')): s.path = '/minimal/index.html'
        return super().do_GET()
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H); threading.Thread(target=srv.serve_forever, daemon=True).start(); U = f'http://127.0.0.1:{srv.server_port}'

PICS = """()=>[...document.querySelectorAll('img'),...(document.querySelector('#reader')?.shadowRoot.querySelectorAll('img')||[]),...(document.querySelector('#aireader')?.shadowRoot.querySelectorAll('img')||[])].filter(i=>i.complete&&i.naturalWidth&&!/\\.svg/.test(i.src)&&!i.src.startsWith('data:')).map(i=>{const w=i.offsetWidth,h=i.offsetHeight;if(w<24||h<24)return 0;
 const f=getComputedStyle(i).objectFit,a=w/i.naturalWidth,b=h/i.naturalHeight,s=f==='contain'||f==='scale-down'?Math.min(a,b):Math.max(a,b);return [new URL(i.currentSrc||i.src).pathname,+(1/(s*2)).toFixed(2),w,h,i.naturalWidth,i.naturalHeight]}).filter(Boolean)"""
PRINT = """()=>{const {scene,cam,THREE}=window.__s,o=[],W=innerWidth,H=innerHeight;scene.updateMatrixWorld(true);scene.traverseVisible(m=>{const t=m.isMesh&&m.material&&m.material.map;if(!t||!t.image||!t.image.width||t.image.width<64)return;const g=m.geometry;g.computeBoundingBox();const b=g.boundingBox,p=[[b.min.x,b.min.y],[b.max.x,b.min.y],[b.min.x,b.max.y]].map(q=>new THREE.Vector3(q[0],q[1],(b.min.z+b.max.z)/2).applyMatrix4(m.matrixWorld).project(cam)),
 px=(a,c)=>Math.hypot((a.x-c.x)*W/2,(a.y-c.y)*H/2),c=new THREE.Vector3((b.min.x+b.max.x)/2,(b.min.y+b.max.y)/2,0).applyMatrix4(m.matrixWorld).project(cam);if(Math.abs(c.x)>1||Math.abs(c.y)>1||c.z>1)return;const w=px(p[0],p[1]),h=px(p[0],p[2]);if(w<30||h<12)return;o.push([t.image.width+'x'+t.image.height,+Math.min(t.image.width/w/2,t.image.height/h/2).toFixed(2),Math.round(w),Math.round(h)]);});return o}"""

soft, seen, heavy = {}, 0, {}
def note(where, rows):
    global seen
    for r in rows:
        seen += 1; k = r[0]
        if k.startswith('/'):
            f = ROOT + k
            if os.path.exists(f) and os.path.getsize(f) > HEAVY: heavy[k] = os.path.getsize(f) // 1024
        if r[1] < LIMIT and k not in KNOWN and (k not in soft or soft[k][1] > r[1]): soft[k] = [where, *r[1:]]

with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    for vp in [v for v, k in (((1440, 810), '--desktop'), ((390, 780), '--phone')) if k in sys.argv or not {'--desktop', '--phone'} & set(sys.argv)]:
        tag = 'desktop' if vp[0] > 500 else 'phone'
        def page(hold):
            pg = b.new_context(viewport={'width': vp[0], 'height': vp[1]}, device_scale_factor=2).new_page()
            pg.route('**/*', lambda r: r.continue_() if '127.0.0.1' in r.request.url else r.abort())
            pg.route('**/journey/app.js*', lambda r: (lambda s: r.fulfill(response=s, body=s.text() + '\nwindow.__s={scene,cam,THREE,gl};'))(r.fetch()))
            if hold: pg.add_init_script('window.__hold=1')
            pg.goto(U + '/')
            for _ in range(80):
                time.sleep(1)
                if pg.evaluate("!!(window.__ready&&window.__ready()&&window.__s)"): break
            pg.evaluate("document.getElementById('ld')?.remove();document.body.classList.remove('locked')"); return pg
        # 1. the flight, moving and then at rest, on a machine slow enough to make it drop
        pg = page(False)
        for y in (.05, .1, .15, .2): pg.evaluate(f"scrollTo(0,(document.documentElement.scrollHeight-innerHeight)*{y})"); pg.wait_for_timeout(1500)
        ok = False
        for _ in range(40):
            pg.wait_for_timeout(1000)
            if pg.evaluate("window.__s.gl.domElement.width") == vp[0] * 2: ok = True; break
        print('ok  ' if ok else 'SOFT', tag, '3D picture at rest:', pg.evaluate("window.__s.gl.domElement.width"), 'of', vp[0] * 2, 'pixels wide'); 
        if not ok: soft['3D picture ' + tag] = ['flight', 0]
        pg.context.close()
        # 2. surfaces printed in the 3D scenes, and the photos in the flight's cards
        pg = page(True)
        for t in (5.2, 6.9, 7.5, 9.0, 9.9, 14.7, 16.5, 17.5, 20.02, 22.3, 24.4, 30.9, 33.8, 11.5, 12.87):
            for _ in range(2): pg.evaluate(f'__at({t})')
            pg.wait_for_timeout(250); note(f'flight {tag} at {t}', [['3D ' + r[0], *r[1:]] for r in pg.evaluate(PRINT)]); note(f'flight {tag} at {t}', pg.evaluate(PICS))
        for t, kind, n in ((6.9, 'dial', 8), (12, None, 0), (15, 'tower', 3), (17.3, 'mag', 2), (22.3, 'dish', 8), (24.4, 'pinw', 4), (30.8, 'pass', 3), (34, 'bag', 1)):
            pg.evaluate(f'__at({t})')
            for i in range(n):
                pg.evaluate(f"()=>{{try{{__T().open('{kind}',{i})}}catch(e){{}}}}"); pg.evaluate("document.querySelectorAll('#sheet img').forEach(i=>i.loading='eager')"); pg.wait_for_timeout(500); note(f'flight {tag} card {kind} {i + 1}', pg.evaluate(PICS))
            if n: pg.evaluate("()=>{try{__T().close()}catch(e){}}"); pg.wait_for_timeout(200)
        for i in range(10):
            pg.evaluate(f"()=>{{const T=__T();T.test({{i:{i},q:2,y:0}});__at(11.4);T.full()}}"); pg.wait_for_timeout(600); pg.evaluate("document.querySelectorAll('#rd img').forEach(i=>i.loading='eager')"); pg.wait_for_timeout(1200); note(f'flight {tag} case {i + 1}', pg.evaluate(PICS)); pg.evaluate("()=>{__T().test({q:0,y:0});__at(11.4)}")
        pg.context.close()
        # 3. the minimal site (each page in its own browser: a 2x desktop page is heavy without a graphics card)
        import re
        slugs = ['/work/' + x for x in ('prezent', 'coaching-avatars', 'pharmeasy-warehouse', 'rio-credit', 'sun-mobility', 'fitness-court', 'my-dream-garden', 'akshayakalpa', 'iot-control-tower', 'b2b-dashboards')]
        for path in ['/minimal/', '/life/giving-back', '/life/travel', '/life/events', *slugs, *AI, '/lab/belong/']:
            b2 = p.chromium.launch(); pg = b2.new_context(viewport={'width': vp[0], 'height': vp[1]}, device_scale_factor=2).new_page(); pg.set_default_timeout(90000)
            pg.route('**/*', lambda r: r.continue_() if '127.0.0.1' in r.request.url else r.abort())
            pg.goto(U + path, wait_until='domcontentloaded'); pg.wait_for_timeout(3000); pg.evaluate("()=>{const r=document.querySelector('#reader')?.shadowRoot;r?.querySelector('[data-r=full]')?.click();[...document.querySelectorAll('img'),...(r?.querySelectorAll('img')||[]),...(document.querySelector('#aireader')?.shadowRoot.querySelectorAll('img')||[])].forEach(i=>i.loading='eager')}"); pg.wait_for_timeout(2500)
            note(f'minimal {tag} {path}', pg.evaluate(PICS)); b2.close()
    b.close()
print(seen, 'pictures and surfaces measured')
for k, v in sorted(soft.items(), key=lambda x: x[1][1]): print('SOFT', k, v)
if '--all' in sys.argv or heavy:
    for k, v in sorted(heavy.items(), key=lambda x: -x[1]): print('HEAVY', k, v, 'KB')
sys.exit(1 if soft else 0)
