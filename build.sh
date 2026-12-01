#!/bin/bash
# Joins the source pieces in src/ into the single playable page, index.html.
#
#   ./build.sh                               the whole game, into index.html
#   ROMP_ONLY=w07 OUT=.dev/w07.html ./build.sh   only the worlds whose file names start with w07 (several: w07,w12),
#                                            into another file; the game stands plain levels in for the worlds left out
set -e
cd "$(dirname "$0")"
OUT=${OUT:-index.html}
WORLDS=""
for f in $(ls src/worlds/*.js | sort); do
  if [ -z "$ROMP_ONLY" ]; then WORLDS="$WORLDS $f"; else
    for o in ${ROMP_ONLY//,/ }; do case "$(basename "$f")" in "$o"*) WORLDS="$WORLDS $f" ;; esac; done
  fi
done
[ -n "$WORLDS" ] || { echo "no world files${ROMP_ONLY:+ match ROMP_ONLY=$ROMP_ONLY}" >&2; exit 1; }
PARTS="src/a_art.js src/b_levels.js src/c_audio.js src/d_render.js src/e_world.js src/e2_fx.js src/f_play.js src/g_enemies.js $WORLDS src/m_map.js src/n_mapview.js src/z_flow.js"
mkdir -p "$(dirname "$OUT")"
cat src/head.html $PARTS src/tail.html > "$OUT"
# Optional checks of the game script, when Node.js is installed: that it parses, and that no two pieces have given
# the same name to a function, a constant or a variable. All the pieces share one scope, so a second function would
# quietly replace the first, and a second const or let would stop the page.
if command -v node >/dev/null 2>&1; then
  node -e "
    const fs=require('fs'), files=process.argv.slice(1), seen=new Map(); let s='', bad=0;
    for(const f of files){ const t=fs.readFileSync(f,'utf8'); s+=t+'\n';
      for(const m of t.matchAll(/^(?:function\s+|const\s+|let\s+|var\s+)([A-Za-z_\$][\w\$]*)/gm)){ if(seen.has(m[1])){ console.error('NAME USED TWICE: '+m[1]+' in '+seen.get(m[1])+' and '+f); bad++; } else seen.set(m[1],f); }
      /* further names on a line such as: const a=1, b=2; are caught by the parse below */ }
    try{ new Function('(()=>{\n'+s+'\n})'); }catch(e){ console.error('SYNTAX ERROR: '+e.message); process.exit(1); }
    if(bad) process.exit(1); console.log('script syntax ok');" $PARTS
fi
echo "built $OUT ($(wc -c < "$OUT") bytes)"
