"""Visit the photography museum from the window seat: in through the window, walk to the end, open a photo, the plain list, and back to the seat.
Also the Photography page of the minimal site, /life/photography. The jump in the wingsuit, the closed doors at night with a torch or the wait for morning, and the Skip button.
On a laptop and a phone, with reduced motion, and in a browser that cannot draw the rooms (it must show the plain list).
Run from the repo root:  python3 tools/check_museum.py   (about 6 minutes; SHOTS=folder saves pictures)"""
import http.server, os, threading, time
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'docs')
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def log_message(s, *a): pass
    def send_head(s):
        if s.path.split('?')[0] == '/life/photography': s.path = '/minimal/index.html'
        return super().send_head()
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H); U = f'http://127.0.0.1:{srv.server_port}'
threading.Thread(target=srv.serve_forever, daemon=True).start()
# a clock moved by hand, so a slow machine still sees every step
CLOCK = """(()=>{let T=0,q=[],id=0,on=0;const now=performance.now.bind(performance),raf=requestAnimationFrame.bind(window),can=cancelAnimationFrame.bind(window);performance.now=()=>on?T:now();window.requestAnimationFrame=f=>on?(q.push([++id,f]),id):raf(f);window.cancelAnimationFrame=i=>{q=q.filter(x=>x[0]!==i);can(i);};window.__start=()=>{T=now();on=1;raf(()=>0);};window.__step=ms=>{T+=ms;const r=q;q=[];r.forEach(x=>x[1](T));};})()"""
HOUR = lambda n: f'Date.prototype.getHours=()=>{n};'; SHOTS = os.environ.get('SHOTS')
bad = []
with sync_playwright() as p:
    def visit(tag, w, h, still=False, blind=False, night=None, skip=False):
        b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); errs = []
        pg = b.new_context(viewport={'width': w, 'height': h}, reduced_motion='reduce' if still else 'no-preference').new_page(); pg.on('pageerror', lambda e: errs.append(str(e)[:200])); pg.on('response', lambda r: errs.append(f'{r.status} {r.url}') if r.status >= 400 and '/museum/' in r.url else None)
        pg.route('**/*', lambda r: r.continue_() if r.request.url.startswith((U, 'data:', 'blob:')) else r.abort()); pg.add_init_script(CLOCK + ';' + HOUR(22 if night else 12)); shot = lambda n: SHOTS and pg.screenshot(path=f'{SHOTS}/{tag} {n}.png'.replace(' ', '-'))
        def ok(name, v): print(('ok   ' if v else 'FAIL ') + tag + ': ' + name, '' if v else errs[:3]); v or bad.append(tag + ' ' + name)
        def run(ms, s=100):
            for _ in range(ms // s): pg.evaluate('s=>window.__step(s)', s)
        M = lambda e: pg.evaluate("e=>{const h=document.querySelector('#museum');if(!h)return null;const r=h.shadowRoot,$=s=>r.querySelector(s),$$=s=>[...r.querySelectorAll(s)],m=h._;return eval(e);}", e)
        pg.goto(U + '/', wait_until='domcontentloaded')
        for _ in range(60):
            if pg.evaluate('!!(window.__ready&&window.__ready())'): break
            time.sleep(1)
        pg.evaluate("document.getElementById('ld')?.remove();document.body.classList.remove('locked');window.__start()"); run(400)
        pg.evaluate("""document.querySelector('[data-fly="24.4"]').click()"""); run(7000); time.sleep(.5)
        hit = pg.evaluate("(()=>{const r=mub.getBoundingClientRect(),e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return e===mub&&r.x>=0&&r.right<=innerWidth&&r.bottom<=innerHeight;})()"); ok('the button can be tapped', hit)
        if blind: pg.evaluate("HTMLCanvasElement.prototype.getContext=()=>null")
        pg.evaluate('mub.click()')
        asked = skipped = False; fits = "(q=>{const b=$(q).getBoundingClientRect();return b.x>=0&&b.right<=innerWidth&&b.y>=0&&b.bottom<=innerHeight&&b.height>=36&&r.elementFromPoint(b.x+b.width/2,b.y+b.height/2)===$(q)})"
        for i in range(260):
            run(100); time.sleep(.1)
            if i in (16, 34, 52, 64): shot(f'jump {i}')
            if skip and not skipped and M("$('.sk').classList.contains('on')"): run(300); skipped = i; ok('Skip can be tapped', M(fits + "('.sk')")); M("$('.sk').click()")
            if not asked and M("$('.ask').classList.contains('on')"):
                asked = i; time.sleep(.6); run(400); shot('door'); ok('it is night: the doors are shut and both answers can be tapped', bool(night) and M("m.W().st.door===0") and M(fits + "('[data-n=torch]')") and M(fits + "('[data-n=dawn]')")); M(f"$('[data-n={night}]').click()")
            if M("!!$('.h.in')"): break
        if night: ok('the museum asked at the door', asked); ok('torch on, or morning light', M("m.W().st.to>.9&&m.W().st.dk===1&&$('.nl').textContent==='Lights on'" if night == 'torch' else "m.W().st.to===0&&m.W().st.dk===0&&m.W().st.nt===0&&$('.nl').textContent==='Try the torch'"))
        if skip: ok('Skip shortens the jump', skipped and i - skipped < 60); ok('the jump will play again next time', pg.evaluate("!sessionStorage.getItem('ppQuick')&&!localStorage.getItem('ppQuick')"))
        ok('walked in', M("!!$('.h.in')") and '/museum/' in pg.url)
        if blind: ok('shows the plain list', M("$('.ls').classList.contains('on')&&$$('.gr button').length===24"))
        else:
            for _ in range(60):
                if M("m.W().limit()>1e6"): break
                time.sleep(.5)
            time.sleep(.5); run(300); shot('inside'); ok('the lights button can be tapped', M(fits + "('.nl')"))
            if night == 'torch': M("$('.nl').click()"); run(900); ok('the lights go on', M("m.W().st.dk===0&&m.W().st.to===0&&$('.nl').textContent==='Try the torch'")); M("$('.nl').click()"); run(900); M("m.set(12)"); run(1500); shot('torch'); M("$('.nl').click()"); run(900)
            seen = []
            for f in (.15, .32, .5, .66, .84, 1): M(f"$('.sc').scrollTop=($('.sc').scrollHeight-innerHeight)*{f}"); run(2600); seen.append(M("$('.rt').textContent")[:6])
            ok('all five rooms, then the way out with no room name: ' + ', '.join(seen), len({s for s in seen if s.startswith('Room')}) >= 4 and seen[-1] == '' and M("$('.end').textContent.trim() === 'Leave the museum'") and M("$('.end').classList.contains('on')"))
            lit = M("(()=>{const c=m.W().cv;m.draw(9,1);const d=document.createElement('canvas');d.width=d.height=8;const g=d.getContext('2d');g.drawImage(c,0,0,8,8);return Math.max(...g.getImageData(0,0,8,8).data.filter((v,i)=>i%4<3));})()"); ok('the rooms are drawn', lit > 40)
            M("$('.all').click()"); time.sleep(.4); M("$$('.ls img').forEach(i=>i.loading='eager')")
            for _ in range(20):
                if M("$$('.ls img').every(i=>i.complete&&i.naturalWidth)"): break
                time.sleep(.5)
            ok('the list has 24 photos', M("$$('.ls img').filter(i=>i.naturalWidth>800).length===24")); ok('the list fits the screen', M("$('.ls').scrollWidth<=innerWidth"))
            M("$('.gr button').click()"); run(200); time.sleep(.5); ok('a photo opens', M("$('.vw').classList.contains('lit')&&$('.vw img').naturalWidth>800&&!!$('.cp h2').textContent"))
            pg.keyboard.press('ArrowRight'); run(100); pg.keyboard.press('Escape'); time.sleep(.4); pg.keyboard.press('Escape'); run(200); time.sleep(.3); ok('Escape closes one layer at a time', M("!$('.vw').classList.contains('on')&&!$('.ls').classList.contains('on')"))
        blind or ok('one way back at the end', M("!$('.h').classList.contains('fin')||getComputedStyle($('.bk')).visibility==='hidden'"))
        M("$('.bk').click()")
        for _ in range(70):
            run(100); time.sleep(.08)
            if not pg.evaluate("!!document.querySelector('#museum')"): break
        time.sleep(.3); run(600); ok('back at the seat', pg.evaluate("location.pathname==='/'&&!document.querySelector('#museum')&&!document.body.classList.contains('msm')&&document.querySelectorAll('#stage canvas').length===2&&!document.querySelector('#gl').style.visibility&&!document.querySelector('#gl').style.transform&&![...document.body.children].some(n=>n.inert)"))
        ok('no errors', not errs); b.close()
    def page(tag, w, h):
        b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); errs = []; cx = b.new_context(viewport={'width': w, 'height': h})
        def tab(old=None):  # a new tab for each link: the moving clouds of the minimal page keep a machine without a graphics card too busy to leave it in time
            g = cx.new_page(); g.set_default_timeout(120000); g.add_init_script(HOUR(12) + "sessionStorage.setItem('ppQuick','1');"); g.on('pageerror', lambda e: errs.append(str(e)[:200])); g.route('**/*', lambda r: r.continue_() if r.request.url.startswith((U, 'data:', 'blob:')) else r.abort()); old and old.close(); return g
        pg = tab()
        def ok(name, v): print(('ok   ' if v else 'FAIL ') + tag + ': ' + name, '' if v else errs[:3]); v or bad.append(tag + ' ' + name)
        M = lambda e: pg.evaluate("e=>{const h=document.querySelector('#museum');if(!h)return null;const r=h.shadowRoot,$=s=>r.querySelector(s),$$=s=>[...r.querySelectorAll(s)];return eval(e);}", e)
        back = "(()=>{const b=$('.bk').getBoundingClientRect();return r.elementFromPoint(b.x+b.width/2,b.y+b.height/2)===$('.bk')})()"
        pg.goto(U + '/minimal/'); pg.wait_for_timeout(2000); pg.evaluate("document.querySelector('[data-photo]').click()"); pg.wait_for_timeout(1800)
        ok('the card opens the page', pg.url.endswith('/life/photography') and M("$('.ls').classList.contains('on')&&$$('.gr button').length===24")); ok('the back button can be tapped', M(back)); ok('the 3D library waits', not pg.evaluate("performance.getEntriesByType('resource').some(r=>/three/.test(r.name))"))
        M("$('.go').click()")
        for _ in range(120):
            pg.wait_for_timeout(500)
            if M("!!$('.h.in')&&!$('.ls').classList.contains('on')"): break
        ok('the button goes into the museum, at its own link', M("$('.bk').textContent")=='← All photos' and pg.url.endswith('/museum/')); pg.go_back(); pg.wait_for_timeout(2500); ok('browser back returns to the photos', M("$('.ls').classList.contains('on')")); pg.go_back(); pg.wait_for_timeout(1500); ok('and then to the site', pg.url.endswith('/minimal/') and not pg.evaluate("!!document.querySelector('#museum')"))
        pg = tab(pg); pg.goto(U + '/life/photography'); pg.wait_for_timeout(2500); ok('the shared link opens it', M("$('.ls').classList.contains('on')")); M("$('.bk').click()"); pg.wait_for_timeout(1200); ok('Back closes it', pg.url.endswith('/minimal/') and not pg.evaluate("!!document.querySelector('#museum')"))
        pg = tab(pg); pg.goto(U + '/museum/')
        for _ in range(120):
            pg.wait_for_timeout(500)
            if M("!!$('.h.in')&&!$('.ls').classList.contains('on')"): break
        ok('its own link opens the museum', bool(M("!!$('.h.in')"))); M("$('.bk').click()"); pg.wait_for_timeout(2000); ok('and Back shows all photos', pg.url.endswith('/life/photography') and M("$('.ls').classList.contains('on')")); ok('no errors', not errs); b.close()
    page('minimal laptop', 1280, 720); page('minimal phone', 390, 844)
    visit('laptop', 1280, 720, skip=True); visit('laptop at night', 1280, 720, night='torch'); visit('phone', 390, 844, night='dawn'); visit('small phone at night', 360, 640, night='torch'); visit('reduced motion', 1280, 720, still=True, night='torch'); visit('no 3D', 1280, 720, blind=True)
print('ALL GOOD' if not bad else f'FAILED: {bad}'); raise SystemExit(bool(bad))
