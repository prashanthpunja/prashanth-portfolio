#!/bin/sh
# The short nightly check, about 5 minutes: every link and address, and every case study and AI page opens. Run from the repo root:  sh tools/nightly.sh
# Everything (30 to 45 minutes, museum and sharpness too):  sh tools/nightly.sh all
# Needs: pip install playwright pillow; playwright install chromium
f=0
run() { echo "== $*"; python3 "tools/$1.py" $2 || { f=1; echo "FAILED $1"; }; }
if [ "$1" = all ]; then run check_links; run check_cases; run check_museum; run check_sharpness; else run check_links; run check_cases --quick; fi
[ $f = 0 ] && echo "ALL GOOD" || echo "SOMETHING FAILED"
exit $f
