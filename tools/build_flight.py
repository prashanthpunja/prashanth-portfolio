"""Copy the flight preview into the live site.  python3 tools/build_flight.py <preview folder> [--no-sound]
Sound is part of the live page (approved 23 Dec 2026); --no-sound leaves its button out.
Writes docs/index.html (the homepage) and docs/journey/ (its code and images)."""
import os, re, shutil, sys
SRC = sys.argv[1]; D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'docs'); J = os.path.join(D, 'journey')
os.makedirs(os.path.join(J, 'c'), exist_ok=True)
for f in os.listdir(os.path.join(J, 'c')): os.remove(os.path.join(J, 'c', f))
for f in os.listdir(os.path.join(SRC, 'c')): shutil.copy(os.path.join(SRC, 'c', f), os.path.join(J, 'c', f))
shutil.rmtree(os.path.join(J, 'f'), ignore_errors=True); shutil.copytree(os.path.join(SRC, 'f'), os.path.join(J, 'f'))
shutil.rmtree(os.path.join(J, 'e'), ignore_errors=True); shutil.copytree(os.path.join(SRC, 'e'), os.path.join(J, 'e'))
os.makedirs(os.path.join(J, 'snd'), exist_ok=True); [shutil.copy(os.path.join(SRC, 'snd', f), os.path.join(J, 'snd', f)) for f in os.listdir(os.path.join(SRC, 'snd'))]
def sub(s, a, b):
    assert a in s, a
    return s.replace(a, b)
for f in ('objects.js', 'hands.js', 'plane.js', 'touch.js', 'data.js', 'full.js', 'cases.js', 'story.js', 'diag.js', 'coach.js', 'coachdiag.js', 'page.js', 'paper.js', 'reader.js', 'sound.js', 'details.js', 'stamps.js', 'postcard.js', 'belt.js', 'app.js'):
    s = open(os.path.join(SRC, f), encoding='utf8').read().replace('https://prashanthpunja.com/', '/')
    if f == 'app.js':
        s = sub(s, 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js', './three.module.min.js')
        s, n = re.subn(r"boot\(\)\.catch\(e=>\{.*?\}\);", "boot().catch(e=>{console.error(e);location.replace('/minimal/');});", s); assert n == 1
    open(os.path.join(J, f), 'w', encoding='utf8').write(s)
h = open(os.path.join(SRC, 'index.html'), encoding='utf8').read().replace('https://prashanthpunja.com/', '/')
# the case study styles, taken from the flight's own page so the minimal site's reader always looks the same
def cut(a, b): i = h.index(a); return h[i:h.index(b, i)]
css = re.search(r':root\{[^}]*\}', h).group().replace(':root', ':host') + '\n:host{font-family:var(--sans);color:var(--fg);-webkit-font-smoothing:antialiased}*{font-variant-numeric:lining-nums!important}a{color:inherit}\n'
css += re.search(r'^\.k\{.*$', h, re.M).group() + '\n' + re.search(r'^\.sc\{.*$', h, re.M).group() + '\n'
css += cut('#rd{position:fixed', '/* ---------- route map') + cut('#rd section[data-c=clay]', '</style>') + cut('.fl .tx2{', '</style>')
open(os.path.join(J, 'case.css'), 'w', encoding='utf8').write(css)
h = sub(h, 'src="app.js"', 'src="/journey/app.js"')
h = sub(h, 'src="c/mus-out.webp"', 'src="/journey/c/mus-out.webp"')
h = sub(h, '<a href="/" target="_blank" rel="noopener">Minimal portfolio</a>', '<a href="/minimal/">Minimal portfolio</a>')
h = sub(h, '<a class="mp" href="/" target="_blank" rel="noopener">Minimal portfolio</a>', '<a class="mp" href="/minimal/">Minimal portfolio</a>')
assert h.count('>Minimal portfolio</a>') == h.count('href="/minimal/">Minimal portfolio</a>') == 2, 'a Minimal portfolio link would open the flight again'
h = re.sub(r'<title>.*?</title>\s*<meta name="claude:search"[^>]*>', lambda m: open(os.path.join(os.path.dirname(__file__), 'flight_head.html'), encoding='utf8').read().strip(), h, flags=re.S)
h, n = re.subn(r'<script type="module">const h=self\.claude\?\.hot.*?</script>', '', h, flags=re.S); assert n == 1
if '--no-sound' in sys.argv:
    h, n = re.subn(r'<style>#sndb\{.*?</style>\s*<button type="button" id="sndb".*?</button>', '', h, flags=re.S); assert n == 1
assert 'claude' not in h
open(os.path.join(D, 'index.html'), 'w', encoding='utf8').write(h); print('built', len(h))
