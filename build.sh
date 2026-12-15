#!/bin/bash
set -e
cd "$(dirname "$0")"
V=$(cat VERSION)
SEMVER=$(echo "$V" | awk -F. '{print "["$1","$2","$3"]"}')
python3 - "$V" "$SEMVER" <<'PY'
import json,sys,re
v=sys.argv[1]; sem=json.loads(sys.argv[2])
ENGINE=[1,26,70]
for name in ('CF_BP','CF_RP'):
    path=name+'/manifest.json'
    m=json.load(open(path))
    m['header']['version']=sem
    m['header']['min_engine_version']=ENGINE
    for mod in m['modules']: mod['version']=sem
    json.dump(m,open(path,'w'),indent=2)
s=open('CF_BP/scripts/main.js',encoding='utf-8').read()
s2=re.sub(r'const CF_VERSION = "[^"]*";', 'const CF_VERSION = "%s";'%v, s, count=1)
open('CF_BP/scripts/main.js','w',encoding='utf-8').write(s2)
PY
OUT="/tmp/cf/out/ChatFilter_Panel_${V}.mcaddon"
mkdir -p /tmp/cf/out
rm -f "$OUT"
cd "$(dirname "$0")"
zip -qr "$OUT" CF_BP CF_RP -x '*.DS_Store'
echo "built $OUT"
ls -l "$OUT"
