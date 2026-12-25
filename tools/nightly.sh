#!/bin/sh
# Every automatic check, one after the other (25 to 35 minutes). Run from the repo root:  sh tools/nightly.sh
# Needs: pip install playwright pillow; playwright install chromium
f=0
for c in check_links check_cases check_museum check_sharpness; do echo "== $c"; python3 tools/$c.py || { f=1; echo "FAILED $c"; }; done
[ $f = 0 ] && echo "ALL GOOD" || echo "SOMETHING FAILED"
exit $f
