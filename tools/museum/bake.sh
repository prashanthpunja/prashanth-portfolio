for g in ent r1 r2 r3 r4 r5 bay; do python3 walk.py $g $1 $2 2>&1 | grep -E "BAKED|Error|error"; done > /tmp/bake_$1.txt; echo done >> /tmp/bake_$1.txt
