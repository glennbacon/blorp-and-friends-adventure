#!/usr/bin/env node
/* Proves the nine realm maps are sound and that their rules hold, without drawing them.

   The game code in src/ is loaded as-is (see game.js), with three.js and the page stubbed out, so the islands, the
   routes, the gates and the rules of walking being checked are the real ones. The code that draws a map runs too,
   against the stubs, so a slip in it that would stop the page is caught here as well. Any set of world files will do
   (ROMP_ONLY=w04 loads one): the game stands plain worlds in for the rest, and the maps do not depend on them.

     node tools/check-map.js          run the checks
     node tools/check-map.js --map    print every realm's islands as text: the regions and route, then the heights
     node tools/check-map.js --map 3  the same for realm 3 alone
*/
'use strict';
const assert=require('assert');
const {loadGame}=require('./game.js');

function storage(){ const m=new Map(); return {map:m,getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>{ m.set(k,String(v)); },removeItem:k=>{ m.delete(k); }}; }
const saved=s=>JSON.parse([...s.map.values()][0]);
/* One page load. The probe looks names up inside the game's own scope when they are asked for, so `m.mapGo` is the
   game's mapGo and a name the game lacks fails only the checks that use it. Screen wipes do not wait for frames here. */
const probe=function(){
  WP.instant=true;
  return n=>n==='__stubs'?WORLDS.filter(w=>w.stub).length:eval(n);
};
function game(s){ const g=loadGame(probe,s===undefined?storage():s), get=g.api; return new Proxy({},{get:(_,k)=>k==='__els'?g.els:get(k)}); }

/* a new game: Start on the title screen, a leader and a buddy (the same card twice is nobody) on the screen after it,
   then past the story to the map */
function begin(m,hero,buddy){ hero=hero||0; m.act('start'); m.chooseHero(hero); m.chooseHero(buddy===undefined?hero:buddy); m.act('story-ok'); }
const STEP={N:[0,-1],E:[1,0],S:[0,1],W:[-1,0]}, COMPASS=Object.keys(STEP), BACK={N:'S',S:'N',E:'W',W:'E'};
/* keep ticking until the hero is standing still and no path is appearing */
function settle(m,held,dt){ const tick=m.mapTick, st=m.MAPST; let n=0; do{ tick(dt||1/60,held||null,false); assert(++n<40000,'the map never came to rest'); }while(st.walk||st.reveal); }
function go(m,dir){ const r=m.mapGo(dir); if(r==='go') settle(m); return r; }
const key=code=>({code,preventDefault(){}});
/* Replace some of the game's functions with ones that only note they were called, with their first argument. */
function listen(m,names){ const log=[]; globalThis.__heard=log; for(const n of names) m[n+'=function(a){ __heard.push(a===undefined?"'+n+'":"'+n+' "+a); }']; return log; }
/* the ways on and back from a marker, counted through all the realms, with that marker's map in use */
function dirAt(m,i){ m.mapUse(m.realmOf(i)); return m.mapDirAt(i); }
/* Run fn once for every realm's map, with it in use. A failure says which realm. */
function eachRealm(m,fn){ const n=m.REALMS.length;
  for(let r=0;r<n;r++){ m.mapUse(r);
    try{ fn(r,{I:m.ISLE,nodes:m.MAPNODES,segs:m.MAPSEGS,gates:m.MAPGATES,base:m.MAPBASE,W:m.MAP_W,D:m.MAP_D,isles:m.REALM_MAPS[r].isles}); }
    catch(e){ e.message='realm '+(r+1)+': '+e.message; throw e; } } }
const PER=5;
/* a page element that remembers which of its children are marked */
function marksEl(n,cls){ const got=Array(n).fill(false); return {got,children:got.map((_,i)=>({style:{setProperty(){}},classList:{toggle(c,v){ if(c===cls) got[i]=!!v; }}}))}; }
/* set the rainbow drops found to `n`, three to a level from the first */
function giveDrops(m,n){ const d=m.G.drops; d.fill(0); for(let i=0;n>0;i++){ d[i]=n>=3?7:n===2?3:1; n-=3; } }

const checks=[
  ['there are nine realms of five worlds of five levels, and each realm\'s map has one marker for every level in it',()=>{
    const m=game();
    assert.strictEqual(m.REALMS.length,9); assert.strictEqual(m.REALM_MAPS.length,m.REALMS.length);
    assert.strictEqual(m.WORLDS.length,45); for(const w of m.WORLDS) assert.strictEqual(w.levels.length,PER,w.name+' has '+w.levels.length+' levels');
    assert.strictEqual(m.LEVELS.length,225); assert.strictEqual(m.REALM_LEVELS,25);
    for(let i=0;i<m.LEVELS.length;i++){ assert.strictEqual(m.realmOf(i),Math.floor(i/25),'level '+i); assert.strictEqual(m.LEVEL_WORLD[i],Math.floor(i/PER)); }
    eachRealm(m,(r,M)=>{ assert.strictEqual(M.isles.length,PER); assert.strictEqual(M.nodes.length,25); assert.strictEqual(M.segs.length,24); assert.strictEqual(M.base,r*25); assert.strictEqual(m.MAPREALM,r); });
  }],
  ['every stretch within a world is 4 to 16 steps long, one from world to world no more than 36, and the path turns',()=>{
    const m=game();
    eachRealm(m,(r,M)=>{ let bends=0;
      M.segs.forEach((seg,i)=>{ const n=seg.length-1, most=i%PER===PER-1?36:16; assert(n>=4&&n<=most,'stretch '+i+' is '+n+' steps long');
        for(let k=2;k<seg.length;k++) if(seg[k].x-seg[k-1].x!==seg[k-1].x-seg[k-2].x) bends++; });
      for(let w=0;w<PER;w++){ const dirs=new Set(); for(let i=w*PER;i<w*PER+PER-1;i++) for(let k=1;k<M.segs[i].length;k++) dirs.add(m.mapDirOf(M.segs[i][k-1],M.segs[i][k]));
        assert(dirs.size>=3,'world '+(r*PER+w+1)+' is walked only '+[...dirs].join(' and ')); }
      assert(bends>=M.segs.length,'the path bends only '+bends+' times'); });
  }],
  ['every stretch of path runs from its marker to the next, one cell at a time, north, south, east or west',()=>{
    const m=game();
    eachRealm(m,(r,M)=>M.segs.forEach((seg,i)=>{
      const a=M.nodes[i], b=M.nodes[i+1], f=seg[0], l=seg[seg.length-1];
      assert(seg.length>=2,'stretch '+i+' has no length');
      assert(f.x===a.x&&f.z===a.z,'stretch '+i+' does not start on marker '+i);
      assert(l.x===b.x&&l.z===b.z,'stretch '+i+' does not end on marker '+(i+1));
      for(let k=1;k<seg.length;k++) assert.strictEqual(Math.abs(seg[k].x-seg[k-1].x)+Math.abs(seg[k].z-seg[k-1].z),1,'stretch '+i+' jumps at tile '+k);
    }));
  }],
  ['the path stays on the islands, a bridge or a stair',()=>{
    const m=game();
    eachRealm(m,(r,M)=>{ const I=M.I; M.segs.forEach((seg,i)=>seg.forEach(c=>{
      assert(c.x>=0&&c.x<M.W&&c.z>=0&&c.z<M.D,'stretch '+i+' leaves the map at '+c.x+','+c.z);
      const k=c.z*M.W+c.x;
      assert(m.mapStandH(c.x,c.z)>0,'nothing to stand on at '+c.x+','+c.z);
      assert(I.kind[k]===m.MK_LAND||I.deck[k]>0,'no bridge over '+c.x+','+c.z);
      assert(I.kind[k]===m.MK_LAND||I.deck[k]>=I.h[k],'the bridge at '+c.x+','+c.z+' is under the pool it crosses');
      assert(I.route[k]>=0,'the island does not know '+c.x+','+c.z+' is on the route');
      assert.strictEqual(c.h,m.mapStandH(c.x,c.z),'the tile at '+c.x+','+c.z+' disagrees with the island about its height');
    })); });
  }],
  ['markers stand on land in their own world',()=>{
    const m=game();
    eachRealm(m,(r,M)=>M.nodes.forEach((n,i)=>{ const k=n.z*M.W+n.x;
      assert.strictEqual(M.I.kind[k],m.MK_LAND,'marker '+i+' is not on land');
      assert.strictEqual(M.I.deck[k],0,'marker '+i+' is on a bridge');
      assert.strictEqual(M.I.world[k],m.LEVEL_WORLD[M.base+i],'marker '+i+' is in the wrong world');
      assert.strictEqual(M.I.world[k],m.LEVELS[M.base+i]().world,'marker '+i+' and its level disagree about the world');
    }));
  }],
  ['the path never changes height by more than one step',()=>{
    const m=game();
    eachRealm(m,(r,M)=>M.segs.forEach((seg,i)=>{ for(let k=1;k<seg.length;k++){ const d=Math.abs(seg[k].h-seg[k-1].h);
      assert(d<=1,'stretch '+i+' steps '+d+' at '+seg[k].x+','+seg[k].z); } }));
  }],
  ['the path climbs and falls: every map is a landscape, not a board',()=>{
    const m=game(), all=[]; let flat=0;
    eachRealm(m,(r,M)=>{ const hs=M.nodes.map(n=>n.h); all.push(...hs);
      assert(Math.max(...hs)-Math.min(...hs)>=2,'the markers are all within '+(Math.max(...hs)-Math.min(...hs))+' step of each other');
      for(let w=0;w<PER;w++){ const own=hs.slice(w*PER,w*PER+PER); if(Math.max(...own)===Math.min(...own)) flat++; } });
    assert(Math.max(...all)-Math.min(...all)>=12,'the highest and lowest markers are only '+(Math.max(...all)-Math.min(...all))+' steps apart');
    assert(flat<=9,flat+' of 45 worlds are flat from end to end');
  }],
  ['sky islands float, and only they; each is reached from the ground by a stair through the air, and stands above all the ground of its realm',()=>{
    const m=game(); let skies=0;
    eachRealm(m,(r,M)=>{ const I=M.I, W=M.W, sky=s=>M.isles[s][3]==='sky', air=c=>I.kind[c.z*W+c.x]===m.MK_SEA&&I.deck[c.z*W+c.x]>0;
      M.nodes.forEach((n,i)=>{ const s=(i/PER)|0, k=n.z*W+n.x;
        if(sky(s)) assert(I.base[k]>0,'marker '+i+' is on a sky island but does not float'); else assert.strictEqual(I.base[k],0,'marker '+i+' floats on an island that is not a sky island'); });
      const top=[], low=[]; M.nodes.forEach((n,i)=>(sky((i/PER)|0)?top:low).push(n.h)); skies+=top.length/PER;
      if(top.length&&low.length) assert(Math.min(...top)>Math.max(...low),'a sky island is no higher than the ground');
      for(let s=0;s<PER-1;s++){ if(sky(s)===sky(s+1)) continue;
        const seg=M.segs[s*PER+PER-1], stair=seg.filter(air), d=Math.abs(seg[seg.length-1].h-seg[0].h);
        assert(stair.length>=4,'the stair between worlds '+(r*PER+s+1)+' and '+(r*PER+s+2)+' has only '+stair.length+' steps in the air');
        assert(d>=5,'the stair between worlds '+(r*PER+s+1)+' and '+(r*PER+s+2)+' climbs only '+d+' steps'); } });
    assert(skies>0,'no realm has a sky island, so none of this was shown');
  }],
  ['wet islands are wet: pools all over a pools island, lava in a crater, goo in a hollow, a pond on a flat island or a peak',()=>{
    const WANT={pools:[4,12],crater:[2,6],hollow:[3,6],flat:[4,3],peak:[4,3]}, m=game();
    eachRealm(m,(r,M)=>M.isles.forEach((q,s)=>{ const want=WANT[q[3]]; if(!want) return; let n=0;
      for(let k=0;k<M.I.kind.length;k++) if(M.I.kind[k]===want[0]&&M.I.world[k]===r*PER+s) n++;
      assert(n>=want[1],'the '+q[3]+' island of world '+(r*PER+s+1)+' has only '+n+' cells of '+['','','lava','goo','pool'][want[0]]); }));
  }],
  ['every world has a lair for its landmark: level ground behind its fifth marker, clear of the path',()=>{
    const m=game();
    eachRealm(m,(r,M)=>{ const I=M.I, W=M.W;
      for(let w=0;w<PER;w++){ const i=w*PER+PER-1, n=M.nodes[i], h=I.h[(n.z-1)*W+n.x], d=m.mapDirAt(M.base+i);
        assert.notStrictEqual(d.fwd,'N','the path leaves marker '+i+' through the lair'); assert.notStrictEqual(d.back,'N','the path reaches marker '+i+' through the lair');
        for(let dz=-3;dz<=-1;dz++) for(let dx=-1;dx<=1;dx++){ const k=(n.z+dz)*W+n.x+dx;
          assert(I.kind[k]===m.MK_LAND&&I.world[k]===r*PER+w,'no ground for the lair at '+(n.x+dx)+','+(n.z+dz));
          assert.strictEqual(I.route[k],-1,'the path runs through the lair at '+(n.x+dx)+','+(n.z+dz));
          assert.strictEqual(I.base[k],I.base[n.z*W+n.x],'the lair of marker '+i+' does not float as its marker does');
          assert.strictEqual(I.h[k],h,'the lair of marker '+i+' stands on a slope at '+(n.x+dx)+','+(n.z+dz)); }
        assert(h>=n.h&&h-n.h<=2,'the lair of marker '+i+' is '+(h-n.h)+' steps above its marker'); } });
  }],
  ['the path never crosses itself',()=>{
    const m=game();
    eachRealm(m,(r,M)=>{ const seen=new Set();
      M.segs.forEach((seg,i)=>seg.forEach((c,k)=>{ const q=c.z*M.W+c.x; if(k===0&&i>0) return; assert(!seen.has(q),'stretch '+i+' reuses a cell'); seen.add(q); })); });
  }],
  ['the path never runs alongside itself, where it would read as a short cut',()=>{
    const m=game();
    eachRealm(m,(r,M)=>{ const I=M.I, W=M.W;
      for(let z=0;z<M.D;z++) for(let x=0;x<W;x++){ const a=I.route[z*W+x]; if(a<0) continue;
        for(const [dx,dz] of [[1,0],[0,1]]){ const b=x+dx<W&&z+dz<M.D?I.route[(z+dz)*W+x+dx]:-1;
          assert(b<0||Math.abs(a-b)===1,'the path touches itself between '+x+','+z+' and '+(x+dx)+','+(z+dz)); } } });
  }],
  ['no two ways leave a marker the same way, gates included',()=>{
    const m=game(), n=m.LEVELS.length;
    for(let i=0;i<n;i++){ const d=dirAt(m,i), li=i-m.MAPBASE, r=m.realmOf(i);
      if(li>0||r>0) assert(COMPASS.includes(d.back),'marker '+i+' has no way back'); else assert.strictEqual(d.back,null);
      if(li<24||r<m.REALMS.length-1) assert(COMPASS.includes(d.fwd),'marker '+i+' has no way on'); else assert.strictEqual(d.fwd,null);
      assert.notStrictEqual(d.fwd,d.back,'marker '+i+' goes on and back the same way');
    }
  }],
  ['every map but the first has a gate beside its first marker, and every map but the last one beside its last: on its world\'s land, off the path, level with the marker, facing away from the path',()=>{
    const m=game(), last=m.REALMS.length-1;
    eachRealm(m,(r,M)=>{ const I=M.I, W=M.W, want=m.realmGates(r);
      assert.strictEqual(!!M.gates.entry,r>0,r>0?'there is no gate in':'the first map has a gate in');
      assert.strictEqual(!!M.gates.exit,r<last,r<last?'there is no gate out':'the last map has a gate out');
      for(const [name,g,i] of [['in',M.gates.entry,0],['out',M.gates.exit,24]]){ if(!g) continue;
        const n=M.nodes[i], k=g.z*W+g.x, d=STEP[g.dir];
        assert.strictEqual(g.dir,name==='in'?want.entry:want.exit,'the gate '+name+' faces the wrong way');
        assert(g.x===n.x+d[0]&&g.z===n.z+d[1],'the gate '+name+' is not beside marker '+i);
        assert(I.kind[k]===m.MK_LAND&&I.world[k]===r*PER+(i/PER|0),'the gate '+name+' is not on its world\'s land');
        assert.strictEqual(I.route[k],-1,'the path runs through the gate '+name);
        assert.strictEqual(I.h[k],n.h,'the gate '+name+' is not level with its marker'); assert.strictEqual(g.h,n.h);
        assert.strictEqual(I.base[k],I.base[n.z*W+n.x],'the gate '+name+' does not float as its marker does');
        for(const q of Object.values(STEP)){ const j=(g.z+q[1])*W+g.x+q[0]; if(j!==n.z*W+n.x) assert.strictEqual(I.route[j],-1,'the path brushes past the gate '+name); } }
      if(M.gates.entry) assert.notStrictEqual(M.gates.entry.dir,m.mapDirOf(M.segs[0][0],M.segs[0][1]),'the gate in faces the way the first stretch leaves');
      if(M.gates.exit){ const s=M.segs[23]; assert.notStrictEqual(M.gates.exit.dir,m.mapDirOf(s[s.length-1],s[s.length-2]),'the gate out faces the way back'); } });
  }],
  ['with nothing cleared the hero cannot leave the first marker',()=>{
    const m=game(); m.G.open=0; m.mapPlace(0);
    const fwd=m.mapDirAt(0).fwd;
    for(const d of COMPASS) assert.strictEqual(m.mapGo(d),d===fwd?'locked':'none',d);
    assert.strictEqual(m.MAPST.at,0); assert.strictEqual(m.MAPST.walk,null);
  }],
  ['with three levels cleared the hero can walk to the fourth marker and no further',()=>{
    const m=game(); m.G.open=3; m.mapPlace(0);
    for(let i=0;i<3;i++){ assert.strictEqual(go(m,m.mapDirAt(i).fwd),'go'); assert.strictEqual(m.MAPST.at,i+1); }
    assert.strictEqual(go(m,m.mapDirAt(3).fwd),'locked'); assert.strictEqual(m.MAPST.at,3);
  }],
  ['the hero stands where the marker is, at its height, in every realm',()=>{
    const m=game(); m.G.open=m.LEVELS.length;
    for(let r=0;r<m.REALMS.length;r++){ const i=r*25+7; m.mapPlace(i-1); go(m,m.mapDirAt(i-1).fwd);
      const n=m.MAPNODES[7]; assert.strictEqual(m.MAPREALM,r);
      assert.deepStrictEqual([m.MAPST.at,m.MAPST.x,m.MAPST.y,m.MAPST.z],[i,n.x+0.5,n.h*m.MAP_STEP,n.z+0.5],'realm '+(r+1)); }
  }],
  ['the hero can walk back to the start',()=>{
    const m=game(); m.G.open=3; m.mapPlace(3);
    for(let i=3;i>0;i--){ assert.strictEqual(go(m,m.mapDirAt(i).back),'go'); assert.strictEqual(m.MAPST.at,i-1); }
    for(const d of COMPASS) if(d!==m.mapDirAt(0).fwd) assert.strictEqual(m.mapGo(d),'none');
  }],
  ['a press while walking is ignored',()=>{
    const m=game(); m.G.open=3; m.mapPlace(0);
    assert.strictEqual(m.mapGo(m.mapDirAt(0).fwd),'go'); m.mapTick(1/60,null,false);
    for(const d of COMPASS) assert.strictEqual(m.mapGo(d),'busy');
    settle(m); assert.strictEqual(m.MAPST.at,1);
  }],
  ['holding a direction carries on through a marker',()=>{
    const m=game(), n=m.LEVELS.length; m.G.open=n; giveDrops(m,m.BRIDGE_DROPS);
    let i=0; while(i<n-2&&!(i%25<23&&dirAt(m,i).fwd===dirAt(m,i+1).fwd)) i++;
    assert(i<n-2,'the routes have no two markers in a row that are left the same way, so this cannot be shown');
    m.mapPlace(i); m.mapGo(m.mapDirAt(i).fwd); settle(m,m.mapDirAt(i).fwd);
    assert(m.MAPST.at>=i+2,'stopped at marker '+m.MAPST.at+' having set off from '+i);
  }],
  ['holding a direction never turns the hero back the way he came, on any map',()=>{
    const m=game(), n=m.LEVELS.length; m.G.open=n; giveDrops(m,m.BRIDGE_DROPS);
    for(let i=0;i<n;i++){ const li=i%25, d=dirAt(m,i);
      if(li<24){ m.mapPlace(i); assert.strictEqual(m.mapGo(d.fwd),'go','marker '+i); settle(m,d.fwd); assert(m.MAPST.at>i,'holding '+d.fwd+' from marker '+i+' ended on '+m.MAPST.at); }
      if(li>0){ m.mapPlace(i); assert.strictEqual(m.mapGo(d.back),'go','marker '+i); settle(m,d.back); assert(m.MAPST.at<i,'holding '+d.back+' from marker '+i+' ended on '+m.MAPST.at); }
      assert.strictEqual(m.MAPREALM,m.realmOf(i),'walking from marker '+i+' left its map'); }
  }],
  ['a held direction never carries the hero through a gate: he stops at the end of the map',()=>{
    const m=game(), n=m.LEVELS.length; m.G.open=n;
    for(let r=0;r<m.REALMS.length;r++){ const g=m.mapOf(r).GATES;
      if(g.exit){ const i=r*25+23; m.mapPlace(i); assert.strictEqual(m.mapGo(m.mapDirAt(i).fwd),'go'); settle(m,g.exit.dir);
        for(let k=0;k<60;k++) m.mapTick(1/60,g.exit.dir,false);
        assert.deepStrictEqual([m.MAPST.at,m.MAPREALM,m.MAPST.walk],[i+1,r,null],'holding '+g.exit.dir+' into the last marker of realm '+(r+1)); }
      if(g.entry){ const i=r*25+1; m.mapPlace(i); assert.strictEqual(m.mapGo(m.mapDirAt(i).back),'go'); settle(m,g.entry.dir);
        for(let k=0;k<60;k++) m.mapTick(1/60,g.entry.dir,false);
        assert.deepStrictEqual([m.MAPST.at,m.MAPREALM,m.MAPST.walk],[i-1,r,null],'holding '+g.entry.dir+' into the first marker of realm '+(r+1)); } }
    /* and in the game itself, with a key held down across the arrival */
    const p=game(); begin(p); p.G.open=n; p.mapPlace(23); const ex=p.MAPGATES.exit.dir, KEY={N:'ArrowUp',E:'ArrowRight',S:'ArrowDown',W:'ArrowLeft'};
    assert.strictEqual(p.mapGo(p.mapDirAt(23).fwd),'go'); p.keyDown(key(KEY[ex]));
    let t=0; do{ p.mapTick(1/60,p.heldDir(),false); p.mapInput(); assert(++t<20000); }while(p.MAPST.walk);
    for(let k=0;k<60;k++){ p.mapTick(1/60,p.heldDir(),false); p.mapInput(); }
    assert.deepStrictEqual([p.MAPST.at,p.MAPREALM,p.G.state],[24,0,'map'],'a key held into the last marker took the hero through the gate');
    p.keyUp(key(KEY[ex])); p.keyDown(key(KEY[ex])); assert.deepStrictEqual([p.MAPST.at,p.MAPREALM],[25,1],'a fresh press did not');
  }],
  ['a held direction does not set the hero off; only a press does',()=>{
    const m=game(); m.G.open=3; m.mapPlace(0);
    for(let k=0;k<30;k++) m.mapTick(1/60,m.mapDirAt(0).fwd,false);
    assert.strictEqual(m.MAPST.walk,null); assert.strictEqual(m.MAPST.at,0);
  }],
  ['through a gate: the way on leads to the first marker of the next realm, the way back to the last marker of the one before, and the next is shut until the realm is cleared',()=>{
    const m=game(); begin(m);
    for(let r=0;r<m.REALMS.length-1;r++){ const last=r*25+24;
      m.G.open=last; m.G.levelIdx=last; m.showMap(-1); const out=m.MAPGATES.exit.dir;
      assert.strictEqual(m.mapGo(out),'locked','realm '+(r+1)+': the gate out opened before its last level was cleared');
      m.mapPress(out); assert.deepStrictEqual([m.MAPST.at,m.MAPREALM,m.G.state],[last,r,'map']);
      m.G.open=last+1; assert.strictEqual(m.mapGo(out),'next'); assert.deepStrictEqual([m.MAPST.at,m.MAPREALM],[last,r],'mapGo went by itself');
      m.mapPress(out);
      assert.deepStrictEqual([m.G.state,m.MAPREALM,m.MAPST.at,m.G.levelIdx,m.MAPST.walk],['map',r+1,last+1,last+1,null],'realm '+(r+1)+': through the gate out');
      const n=m.MAPNODES[0]; assert.deepStrictEqual([m.MAPST.x,m.MAPST.z],[n.x+0.5,n.z+0.5]);
      const back=m.MAPGATES.entry.dir; assert.strictEqual(m.mapGo(back),'prev');
      m.mapPress(back); assert.deepStrictEqual([m.G.state,m.MAPREALM,m.MAPST.at],['map',r,last],'realm '+(r+2)+': through the gate in');
      m.G.open=last+1; m.mapPlace(last+1); assert.strictEqual(m.mapGo(back),'prev','the way back is open whatever is cleared'); }
    m.mapPlace(0); for(const d of COMPASS) assert.notStrictEqual(m.mapGo(d),'prev','the first map has a way back');
    const end=m.LEVELS.length-1; m.G.open=m.LEVELS.length; giveDrops(m,m.BRIDGE_DROPS); m.mapPlace(end);
    for(const d of COMPASS) assert.notStrictEqual(m.mapGo(d),'next','the last map has a way on');
  }],
  ['the rainbow bridge to the last world refuses the hero until he has the drops it asks for, and lets him back',()=>{
    const m=game(), B=m.BRIDGE_LEVEL; begin(m);
    assert.strictEqual(B,(m.WORLDS.length-1)*PER,'the bridge is not before the last world'); assert(m.BRIDGE_DROPS>0&&m.BRIDGE_DROPS<=m.LEVELS.length*3);
    m.G.open=B; m.G.levelIdx=B-1; m.showMap(-1); const fwd=m.mapDirAt(B-1).fwd;
    giveDrops(m,m.BRIDGE_DROPS-1); assert.strictEqual(m.dropTotal(),m.BRIDGE_DROPS-1);
    assert.strictEqual(m.mapGo(fwd),'bridge'); assert.strictEqual(m.MAPST.walk,null);
    m.mapPress(fwd); assert.strictEqual(m.MAPST.at,B-1); assert(/drops/.test(m.__els['map-note'].textContent),'the banner does not say why: '+m.__els['map-note'].textContent);
    giveDrops(m,m.BRIDGE_DROPS); assert.strictEqual(go(m,fwd),'go'); assert.strictEqual(m.MAPST.at,B);
    giveDrops(m,0); assert.strictEqual(go(m,m.mapDirAt(B).back),'go','the bridge would not let him back'); assert.strictEqual(m.MAPST.at,B-1);
    m.G.open=B-1; assert.strictEqual(m.mapGo(fwd),'locked','a stretch not yet open says it is the bridge');
  }],
  ['the atlas cannot carry the hero past the rainbow bridge without the drops',()=>{
    const m=game(), B=m.BRIDGE_LEVEL, r=m.realmOf(B); begin(m); m.G.open=B; giveDrops(m,m.BRIDGE_DROPS-3);
    m.G.levelIdx=0; m.showMap(-1); m.act('atlas'); m.chooseRealm(r);
    assert.strictEqual(m.MAPREALM,r); assert(m.MAPST.at<B,'the atlas put him on marker '+m.MAPST.at+', across the bridge');
    giveDrops(m,m.BRIDGE_DROPS); m.G.levelIdx=0; m.showMap(-1); m.act('atlas'); m.chooseRealm(r); assert.strictEqual(m.MAPST.at,B,'with the drops, the atlas goes to the furthest marker');
  }],
  ['a stretch is only ever shown appearing on its own map: revealing across a realm boundary shows nothing',()=>{
    const m=game(); m.G.open=60; m.mapPlace(0);
    for(const lv of [24,25,30,-1]){ m.MAPST.reveal=null; m.mapReveal(lv); assert.strictEqual(m.MAPST.reveal,null,'realm 1 showed a stretch for level '+lv); }
    m.mapPlace(25); for(const lv of [24,49,50,0]){ m.MAPST.reveal=null; m.mapReveal(lv); assert.strictEqual(m.MAPST.reveal,null,'realm 2 showed a stretch for level '+lv); }
    m.mapReveal(30); assert.strictEqual(m.MAPST.reveal&&m.MAPST.reveal.seg,5,'the stretch after level 30 is the sixth of realm 2');
  }],
  ['the coast is tidy: no land hangs on by a corner, and no pool spills into the sea',()=>{
    const m=game();
    eachRealm(m,(r,M)=>{ const I=M.I, W=M.W, D=M.D, at=(x,z)=>x<0||z<0||x>=W||z>=D?m.MK_SEA:I.kind[z*W+x];
      for(let z=0;z<D;z++) for(let x=0;x<W;x++){ const k=at(x,z); if(k===m.MK_SEA) continue;
        const solid=[[1,0],[-1,0],[0,1],[0,-1]].filter(([dx,dz])=>at(x+dx,z+dz)!==m.MK_SEA).length;
        assert(solid>=2,'the land at '+x+','+z+' has only '+solid+' neighbours');
        if(k!==m.MK_LAND) for(let dz=-1;dz<=1;dz++) for(let dx=-1;dx<=1;dx++) assert(at(x+dx,z+dz)!==m.MK_SEA,'the pool at '+x+','+z+' touches the sea');
        assert(x>0&&z>0&&x<W-1&&z<D-1,'land reaches the edge of the map at '+x+','+z); } });
  }],
  ['floating land touches nothing but its own kind, no two worlds touch, and every stretch from one world to the next crosses open water or air',()=>{
    const m=game();
    eachRealm(m,(r,M)=>{ const I=M.I, W=M.W, meet=new Set();
      for(let z=1;z<M.D-1;z++) for(let x=1;x<W-1;x++){ const k=z*W+x; if(I.kind[k]===m.MK_SEA) continue;
        for(const n of [k+1,k+W]){ if(I.kind[n]===m.MK_SEA) continue;
          assert((I.base[k]>0)===(I.base[n]>0),'floating land touches the ground at '+x+','+z);
          if(I.world[k]!==I.world[n]) meet.add(Math.min(I.world[k],I.world[n])+'-'+Math.max(I.world[k],I.world[n])); } }
      assert.deepStrictEqual([...meet],[]);
      for(let w=0;w<PER-1;w++) assert(M.segs[w*PER+PER-1].filter(c=>I.kind[c.z*W+c.x]===m.MK_SEA).length>=1,'the stretch after marker '+(w*PER+PER-1)+' does not leave its island'); });
  }],
  ['no ground stands between the camera and the path, or a gate',()=>{
    /* The camera looks north and down at about 50 degrees, so a column d cells nearer than a tile hides it once its
       top stands more than about 2d steps higher. Floating ground only hides what is behind it, not what shows
       beneath it: its underside hangs up to four steps below its base. A bridge or stair is a step thick. */
    const m=game();
    eachRealm(m,(r,M)=>{ const I=M.I, W=M.W, cells=[].concat(...M.segs); for(const g of [M.gates.entry,M.gates.exit]) if(g) cells.push(g);
      for(const c of cells) for(let d=1;c.z+d<M.D;d++){ const k=(c.z+d)*W+c.x, land=I.kind[k]!==m.MK_SEA;
        const top=Math.max(land?I.h[k]:0,I.deck[k]), foot=land?(I.base[k]?Math.max(0,I.base[k]-4):0):I.deck[k]-1;
        assert(!(top-c.h>2*d&&foot<c.h+2.4*(d+1)),'the '+(I.route[c.z*W+c.x]>=0?'path':'gate')+' at '+c.x+','+c.z+' is hidden by what stands at '+c.x+','+(c.z+d)); } });
  }],
  ['floating ground hides no land north of it',()=>{
    /* the same sight line as above, from every cell of land behind a floating island */
    const m=game();
    eachRealm(m,(r,M)=>{ const I=M.I, W=M.W;
      for(let z=0;z<M.D;z++) for(let x=0;x<W;x++){ const k=z*W+x; if(I.kind[k]===m.MK_SEA) continue;
        for(let d=1;z+d<M.D;d++){ const f=(z+d)*W+x; if(!I.base[f]||I.kind[f]===m.MK_SEA||I.base[k]) continue;
          const foot=Math.max(0,I.base[f]-4);
          assert(!(I.h[f]-I.h[k]>2*d&&foot<I.h[k]+2.4*(d+1)),'the floating ground at '+x+','+(z+d)+' stands in front of '+x+','+z); } } });
  }],
  ['running is faster than walking',()=>{
    const time=fast=>{ const m=game(); m.G.open=3; m.mapPlace(0); m.mapGo(m.mapDirAt(0).fwd); let n=0; while(m.MAPST.walk){ m.mapTick(1/120,null,fast); n++; assert(n<20000); } return n; };
    assert(time(true)<time(false)*0.8);
  }],
  ['a new stretch of path appears tile by tile and then opens its marker, on any map',()=>{
    for(const lv of [0,57]){ const m=game(); m.G.open=lv+1; m.mapPlace(lv); m.mapReveal(lv); const li=lv-m.MAPBASE;
      assert.strictEqual(m.mapSegShown(li),0); assert.strictEqual(m.mapMarkState(li+1),0);
      for(const d of COMPASS) assert.strictEqual(m.mapGo(d),'busy');
      m.mapTick(1/60,null,false); const early=m.mapSegShown(li);
      assert(early<m.MAPSEGS[li].length,'the whole stretch appeared at once');
      settle(m,null,0.1); /* as slow as a frame is ever allowed to be */
      assert.strictEqual(m.mapSegShown(li),m.MAPSEGS[li].length); assert.strictEqual(m.mapMarkState(li+1),1);
      assert.strictEqual(go(m,m.mapDirAt(lv).fwd),'go'); assert.strictEqual(m.MAPST.at,lv+1); }
  }],
  ['by the time the game is told a new path has finished appearing, its marker reads as open',()=>{
    const m=game(); globalThis.__heard=[]; m['mapRevealed=function(seg,k,done){ if(done) __heard.push(mapMarkState(seg+1)); }'];
    m.G.open=1; m.mapPlace(0); m.mapReveal(0); settle(m);
    assert.deepStrictEqual(globalThis.__heard,[1]);
  }],
  ['markers read as locked, open and cleared, counted on each map from its own first marker',()=>{
    const m=game(); m.G.open=2; m.mapUse(0);
    assert.deepStrictEqual([0,1,2,3].map(i=>m.mapMarkState(i)),[2,2,1,0]);
    assert.strictEqual(m.mapSegShown(1),m.MAPSEGS[1].length); assert.strictEqual(m.mapSegShown(2),0);
    m.G.open=27; m.mapUse(1); assert.deepStrictEqual([0,1,2,3].map(i=>m.mapMarkState(i)),[2,2,1,0]); assert.strictEqual(m.mapSegShown(2),0);
    m.mapUse(0); assert.strictEqual(m.mapMarkState(24),2); assert.strictEqual(m.mapSegShown(23),m.MAPSEGS[23].length);
    m.mapUse(2); assert.strictEqual(m.mapMarkState(0),0);
    m.G.open=m.LEVELS.length; m.mapUse(m.REALMS.length-1); assert.strictEqual(m.mapMarkState(24),2);
  }],
  ['an opened marker shows its three drops, lit for each one found',()=>{
    const m=game(); m.G.open=2; m.G.drops[0]=5; m.G.drops[3]=7; m.mapUse(0);
    const row=i=>[0,1,2].map(j=>m.mapMoonState(i,j));
    assert.deepStrictEqual(row(0),[2,1,2],'a cleared marker'); assert.deepStrictEqual(row(1),[1,1,1]); assert.deepStrictEqual(row(2),[1,1,1],'the open marker');
    assert.deepStrictEqual(row(3),[0,0,0],'a locked marker shows none, whatever was found there once');
    m.G.open=3; m.mapPlace(2); m.mapReveal(2); assert.deepStrictEqual(row(3),[0,0,0],'not while its path is still appearing');
    settle(m); assert.deepStrictEqual(row(3),[2,2,2]);
    m.G.open=30; m.G.drops[26]=2; m.mapUse(1); assert.deepStrictEqual(row(1),[1,2,1],'on the second map, marker 1 is level 26');
  }],
  ['the banner names the marker the hero stands on, shows its drops and who has cleared it, and at either end of a map where its gate leads',()=>{
    const m=game(), el=marksEl(3,'got'), who=marksEl(8,'on'), AR={N:'↑',E:'→',S:'↓',W:'←'}; begin(m); m.__els['map-drops']=el; m.__els['map-heroes']=who;
    m.G.open=12; m.G.drops[7]=6; m.G.done[7]=0b10000101; m.mapPlace(7); m.mapBanner();
    assert.strictEqual(m.__els['map-label'].textContent,'2-3'); assert.strictEqual(m.__els['map-name'].textContent,m.WORLDS[1].name);
    assert.deepStrictEqual(el.got,[false,true,true]); assert.strictEqual(m.__els['map-done'].hidden,false);
    assert.deepStrictEqual(who.got,[true,false,true,false,false,false,false,true]);
    m.mapPlace(12); m.mapBanner('a note'); assert.strictEqual(m.__els['map-label'].textContent,'3-3'); assert.strictEqual(m.__els['map-done'].hidden,true); assert.strictEqual(m.__els['map-note'].textContent,'a note');
    m.mapPlace(0); m.mapBanner(); assert.strictEqual(m.__els['map-note'].textContent,'','the first marker of all has a gate behind it');
    m.G.open=24; m.mapPlace(24); m.mapBanner(); assert.strictEqual(m.__els['map-note'].textContent,'','a shut gate is offered');
    m.G.open=25; m.mapBanner(); assert.strictEqual(m.__els['map-note'].textContent,AR[m.MAPGATES.exit.dir]+' gate to '+m.REALMS[1].name);
    m.mapPlace(25); m.mapBanner(); assert.strictEqual(m.__els['map-label'].textContent,'6-1'); assert.strictEqual(m.__els['map-note'].textContent,AR[m.MAPGATES.entry.dir]+' gate to '+m.REALMS[0].name);
  }],
  ['every realm\'s map can be drawn: it builds, keeps in step and animates without stopping the page, and is built afresh for each realm',()=>{
    const m=game(); begin(m); m.G.open=m.LEVELS.length; m.G.drops[4]=3; giveDrops(m,m.BRIDGE_DROPS);
    for(let r=0;r<m.REALMS.length;r++){ m.G.levelIdx=r*25; m.showMap(-1);
      assert.deepStrictEqual([m.MAPREALM,m.mapShown,m.mapBuilt],[r,r,true],'the map drawn is not realm '+(r+1)+'\'s');
      m.mapViewSync(); for(let i=r*25;i<r*25+25;i+=3){ m.mapPlace(i); for(let k=0;k<4;k++) m.mapViewFrame(1/30,i+k/30); }
      m.mapPlace(r*25); m.mapGo(m.mapDirAt(r*25).fwd); for(let k=0;k<12;k++){ m.mapTick(1/30,null,false); m.mapViewFrame(1/30,k/30); } settle(m); }
    m.G.open=3; m.G.levelIdx=2; m.showMap(-1); assert.strictEqual(m.mapShown,0); m.mapReveal(2); settle(m); m.mapViewShow(false); m.mapViewShow(true);
    for(const z of [1,2.6,4]){ m['mapZoom='+z]; m.mapCamera(0,true); }
    assert.strictEqual(m.mapZoom,4);
    m.mapViewClear(); assert.deepStrictEqual([m.mapBuilt,m.mapShown],[false,-1]); m.mapViewShow(true); assert.strictEqual(m.mapShown,0);
  }],
  ['going through a gate or choosing a realm in the atlas draws the new realm\'s map',()=>{
    const m=game(); begin(m); m.G.open=60; m.G.levelIdx=24; m.showMap(-1); assert.strictEqual(m.mapShown,0);
    m.mapPress(m.MAPGATES.exit.dir); assert.deepStrictEqual([m.MAPREALM,m.mapShown],[1,1]);
    m.act('atlas'); m.chooseRealm(2); assert.deepStrictEqual([m.MAPREALM,m.mapShown,m.G.state],[2,2,'map']);
    m.act('atlas'); m.chooseRealm(0); assert.deepStrictEqual([m.MAPREALM,m.mapShown,m.G.state],[0,0,'map']);
  }],
  ['the atlas: R opens it from the map, it shows which realms are open, a shut one cannot be chosen, an open one goes to its map, and Esc or R goes back',()=>{
    const m=game(), n=m.REALMS.length; begin(m); m.G.open=30; m.G.drops[3]=7; m.G.drops[27]=1; m.G.levelIdx=27; m.showMap(-1);
    m.keyDown(key('KeyR')); assert.strictEqual(m.G.state,'atlas');
    const html=m.__els['realms'].innerHTML, cards=html.split('<button').slice(1);
    assert.strictEqual(cards.length,n,'the atlas has '+cards.length+' cards');
    cards.forEach((c,r)=>{ assert.strictEqual(/locked/.test(c.split('>')[0]),r>1,'realm '+(r+1)+(r>1?' is not shown shut':' is shown shut')); assert(c.includes(m.REALMS[r].name)); });
    assert(/class="realm[^"]*here/.test(cards[1]),'the realm the hero is in is not marked');
    assert(cards[0].includes('25/25 levels')&&cards[0].includes('3/75 drops'),'realm 1 does not say how it stands');
    assert(cards[1].includes('5/25 levels')&&cards[1].includes('1/75 drops'),'realm 2 does not say how it stands');
    assert(m.__els['atlas-note'].textContent.includes(String(m.BRIDGE_DROPS)),'the note does not say what the bridge asks for');
    assert.deepStrictEqual([0,1,2,8].map(r=>m.realmState(r).open),[true,true,false,false]);
    assert.deepStrictEqual(m.realmState(0),{open:true,cleared:25,drops:3}); assert.deepStrictEqual(m.realmState(1),{open:true,cleared:5,drops:1});
    m.chooseRealm(2); assert.deepStrictEqual([m.G.state,m.MAPREALM],['atlas',1],'a shut realm was chosen');
    m.keyDown(key('Escape')); assert.deepStrictEqual([m.G.state,m.MAPREALM,m.MAPST.at],['map',1,27]);
    m.keyDown(key('KeyR')); m.keyDown(key('KeyR')); assert.strictEqual(m.G.state,'map','R does not close the atlas');
    m.act('atlas'); m.chooseRealm(1); assert.deepStrictEqual([m.G.state,m.MAPREALM,m.MAPST.at],['map',1,27],'choosing the realm the hero is in moved him');
    m.act('atlas'); m.chooseRealm(0); assert.deepStrictEqual([m.G.state,m.MAPREALM,m.MAPST.at,m.G.levelIdx],['map',0,0,0],'an earlier realm opens at its first marker');
    assert(m.__els['map-note'].textContent.includes(m.REALMS[0].name),'the banner does not name the realm');
    m.act('atlas'); m.chooseRealm(1); assert.deepStrictEqual([m.MAPREALM,m.MAPST.at],[1,30],'the realm the journey has reached opens at its furthest marker');
    m.mapGo(m.mapDirAt(30).back); m.act('atlas'); assert.strictEqual(m.G.state,'map','the atlas opened mid-walk'); settle(m);
    m.mapEnter(); assert.strictEqual(m.G.state,'card'); m.act('atlas'); assert.strictEqual(m.G.state,'card','the atlas opened in a level');
  }],
  ['choosing a marker starts that level',()=>{
    const m=game(); begin(m); m.G.open=4; m.mapPlace(2);
    assert.strictEqual(m.mapEnter(),true); assert.deepStrictEqual([m.G.state,m.G.levelIdx],['card',2]);
  }],
  ['a level cannot be chosen mid-walk or while a path is appearing',()=>{
    const m=game(); begin(m); m.G.open=4; m.mapPlace(0);
    m.mapGo(m.mapDirAt(0).fwd); m.mapTick(1/60,null,false);
    assert.strictEqual(m.mapEnter(),false); assert.strictEqual(m.G.state,'map');
    settle(m); m.mapReveal(2);
    assert.strictEqual(m.mapEnter(),false); assert.strictEqual(m.G.state,'map');
  }],
  ['a level cannot be chosen from anywhere but the map',()=>{
    const m=game(); assert.strictEqual(m.mapEnter(),false); assert.strictEqual(m.G.state,'title');
  }],
  ['back on the map after a first clear, the next stretch of path appears',()=>{
    const m=game(); begin(m); m.mapEnter(); m.levelClear(); m.primaryAction();
    assert.deepStrictEqual([m.G.state,m.MAPST.at,m.MAPST.reveal&&m.MAPST.reveal.seg],['map',0,0]);
    settle(m,null,1/30); assert.strictEqual(m.mapMarkState(1),1); assert.strictEqual(go(m,m.mapDirAt(0).fwd),'go');
  }],
  ['back on the map after first clearing a realm\'s last level, nothing appears, the banner says the gate is open, and it leads on',()=>{
    const m=game(); begin(m); m.G.open=49; m.G.levelIdx=49; m.showMap(-1); m.mapEnter(); m.levelClear();
    assert(m.__els['clear-note'].textContent.includes('The gate to '+m.REALMS[2].name+' is open'),'the clear screen does not say so: '+m.__els['clear-note'].textContent);
    m.primaryAction();
    assert.deepStrictEqual([m.G.state,m.MAPST.at,m.MAPST.reveal,m.G.open,m.MAPREALM],['map',49,null,50,1]);
    assert(m.__els['map-note'].textContent.includes(m.REALMS[2].name),'the banner says '+m.__els['map-note'].textContent);
    m.mapPress(m.MAPGATES.exit.dir); assert.deepStrictEqual([m.MAPREALM,m.MAPST.at,m.mapMarkState(0)],[2,50,1]);
  }],
  ['back on the map after clearing a level again, nothing appears',()=>{
    const m=game(); begin(m); m.G.open=5; m.mapPlace(2); m.mapEnter(); m.levelClear(); m.act('map');
    assert.deepStrictEqual([m.G.state,m.MAPST.at,m.MAPST.reveal,m.G.open],['map',2,null,5]);
  }],
  ['after the last level there is no more path to appear, and its marker reads as cleared',()=>{
    const m=game(), last=m.LEVELS.length-1; begin(m); m.G.open=last; m.mapPlace(last); m.mapEnter(); m.showWin(); m.primaryAction();
    assert.deepStrictEqual([m.G.state,m.MAPST.at,m.MAPST.reveal,m.mapMarkState(last-m.MAPBASE),m.MAPREALM],['map',last,null,2,m.REALMS.length-1]);
  }],
  ['leaving a level from the pause screen keeps lives, coins, score and form, and clears nothing',()=>{
    const m=game(); begin(m); m.mapEnter(); m.G.state='play'; m.G.score=900; m.G.coins=5; m.G.lives=2; m.player.form=1;
    m.togglePause(); assert.strictEqual(m.G.state,'pause'); m.act('map');
    assert.deepStrictEqual([m.G.state,m.G.score,m.G.coins,m.G.lives,m.player.form,m.G.open,m.MAPST.reveal],['map',900,5,2,1,0,null]);
  }],
  ['an arrow key or W A S D sets the hero off, and the way north does not start the level',()=>{
    const KEY={N:['ArrowUp','KeyW'],E:['ArrowRight','KeyD'],S:['ArrowDown','KeyS'],W:['ArrowLeft','KeyA']};
    for(const k of [0,1]){ const m=game(); begin(m); m.G.open=m.LEVELS.length; giveDrops(m,m.BRIDGE_DROPS);
      for(const d of COMPASS){ let i=0; while(i%25===24||dirAt(m,i).fwd!==d) i++;
        m.mapPlace(i); m.keyDown(key(KEY[d][k])); m.keyUp(key(KEY[d][k]));
        assert(m.MAPST.walk&&m.MAPST.walk.seg===i%25,KEY[d][k]+' did not set him off from marker '+i); assert.strictEqual(m.G.state,'map'); settle(m); } }
  }],
  ['Space, Enter, Z and K start the level the hero stands on',()=>{
    for(const code of ['Space','Enter','KeyZ','KeyK']){ const m=game(); begin(m); m.G.open=4; m.mapPlace(3); m.keyDown(key(code));
      assert.deepStrictEqual([m.G.state,m.G.levelIdx],['card',3],code); }
  }],
  ['H or C on the map chooses friends, and R opens the atlas; not while walking',()=>{
    for(const code of ['KeyH','KeyC']){ const m=game(); begin(m); m.keyDown(key(code)); assert.strictEqual(m.G.state,'hero',code); }
    const m=game(); begin(m); m.G.open=3; m.mapGo(m.mapDirAt(0).fwd);
    for(const code of ['KeyH','KeyC','KeyR']){ m.keyDown(key(code)); assert.strictEqual(m.G.state,'map',code+' worked mid-walk'); }
  }],
  ['a key that is only repeating because it is held does not count as a press',()=>{
    const m=game(); begin(m); m.G.open=3;
    m.keyDown(Object.assign(key('ArrowRight'),{repeat:true})); m.keyDown(Object.assign(key('Space'),{repeat:true}));
    assert.strictEqual(m.MAPST.walk,null); assert.strictEqual(m.G.state,'map');
  }],
  ['holding an arrow key carries the hero through a marker, and letting go stops him at the next',()=>{
    const m=game(), n=m.LEVELS.length; begin(m); m.G.open=n; giveDrops(m,m.BRIDGE_DROPS);
    let i=0; while(i<n-2&&!(i%25<23&&dirAt(m,i).fwd==='E'&&dirAt(m,i+1).fwd==='E')) i++;
    assert(i<n-2,'no two markers in a row are left eastward');
    m.mapPlace(i); m.keyDown(key('ArrowRight')); assert.strictEqual(m.heldDir(),'E');
    let t=0; do{ m.mapTick(1/60,m.heldDir(),false); assert(++t<20000); }while(m.MAPST.at<i+1||m.MAPST.walk===null);
    m.keyUp(key('ArrowRight')); assert.strictEqual(m.heldDir(),null);
    do{ m.mapTick(1/60,m.heldDir(),false); assert(++t<20000); }while(m.MAPST.walk);
    assert.strictEqual(m.MAPST.at,i+2);
  }],
  ['on the map the touch pad walks the hero in all four directions',()=>{
    const PAD={N:'up',E:'right',S:'down',W:'left'}, m=game(); begin(m); m.G.open=m.LEVELS.length; giveDrops(m,m.BRIDGE_DROPS);
    for(const d of COMPASS){ let i=0; while(i%25===24||dirAt(m,i).fwd!==d) i++;
      m.mapPlace(i); m.mapInput(); m.tk[PAD[d]]=true; m.mapInput(); assert.strictEqual(m.heldDir(),d); m.tk[PAD[d]]=false;
      assert(m.MAPST.walk&&m.MAPST.walk.seg===i%25,'the '+PAD[d]+' key did not set him off from marker '+i); settle(m); }
  }],
  ['a jump held from the level before does not start one on arriving at the map',()=>{
    const m=game(); m.tk.jump=true; begin(m); m.mapInput();
    assert.strictEqual(m.G.state,'map');
    m.tk.jump=false; m.mapInput(); m.tk.jump=true; m.mapInput();
    assert.strictEqual(m.G.state,'card');
  }],
  ['a direction held from the level before, or through a gate, does not walk the hero off on arriving at the map',()=>{
    const PAD={N:'up',E:'right',S:'down',W:'left'}, m=game(), flag=PAD[m.mapDirAt(0).fwd]; m.tk[flag]=true;
    begin(m); m.G.open=3; m.mapInput(); for(let k=0;k<20;k++) m.mapTick(1/60,m.heldDir(),false);
    assert.strictEqual(m.MAPST.walk,null); assert.strictEqual(m.MAPST.at,0);
    m.tk[flag]=false; m.mapInput(); m.tk[flag]=true; m.mapInput(); assert(m.MAPST.walk,'a fresh press did not set him off');
    const p=game(); begin(p); p.G.open=60; p.G.levelIdx=24; p.showMap(-1); const out=PAD[p.MAPGATES.exit.dir];
    p.mapInput(); p.tk[out]=true; p.mapInput(); assert.strictEqual(p.MAPREALM,1,'the pad did not take him through the gate');
    for(let k=0;k<20;k++){ p.mapInput(); p.mapTick(1/60,p.heldDir(),false); }
    assert.deepStrictEqual([p.MAPST.at,p.MAPST.walk],[25,null],'the press that went through the gate walked him on');
  }],
  ['the map has a tune of its own, as long as a level tune',()=>{
    const m=game(), t=m.SONGS.map;
    assert(t,'there is no map tune'); assert(t.tr.length>=3,'the map tune has only '+t.tr.length+' tracks');
    const lv=m.SONGS[m.THEMES[m.WORLDS[0].theme].music];
    assert(t.len>=lv.len/2,'the map tune is '+t.len+' steps long, a level tune '+lv.len);
    assert(t.tr[0].seq.filter(Boolean).length>=20,'the tune has hardly any notes');
  }],
  ['the map tune plays on the map and stops when a level starts',()=>{
    const m=game(), log=listen(m,['musicStart','musicStop']);
    begin(m); assert.deepStrictEqual(log.slice(-1),['musicStart map']);
    m.mapEnter(); assert.strictEqual(log[log.length-1],'musicStop');
    m.levelClear(); m.act('map'); assert.deepStrictEqual(log.slice(-1),['musicStart map']);
  }],
  ['hopping, a blocked way, the bridge, a new path, a gate and choosing a level each make their sound',()=>{
    const m=game(), log=listen(m,['sfx.mapHop','sfx.mapNo','sfx.mapTile','sfx.mapOpen','sfx.mapPlay']);
    begin(m); m.G.open=1;
    m.mapPress(m.mapDirAt(0).fwd); settle(m);
    assert.deepStrictEqual(log.splice(0),Array(m.MAPSEGS[0].length-2).fill('sfx.mapHop'),'one hop for each tile between the markers');
    m.mapPress(m.mapDirAt(1).fwd); assert.deepStrictEqual(log.splice(0),['sfx.mapNo'],'the way on is locked');
    const dead=COMPASS.find(d=>d!==m.mapDirAt(1).fwd&&d!==m.mapDirAt(1).back);
    m.mapPress(dead); assert.deepStrictEqual(log.splice(0),['sfx.mapNo'],'there is no path that way');
    m.mapReveal(1); settle(m);
    assert.deepStrictEqual(log.splice(0).map(x=>x.split(' ')[0]),[...Array(m.MAPSEGS[1].length-1).fill('sfx.mapTile'),'sfx.mapOpen'],'a blip for each tile, then the marker opening');
    m.mapEnter(); assert.deepStrictEqual(log.splice(0),['sfx.mapPlay']);
    const p=game(), plog=listen(p,['sfx.mapNo','sfx.mapPlay']); begin(p); p.G.open=p.BRIDGE_LEVEL; p.mapPlace(24); plog.splice(0);
    p.mapPress(p.MAPGATES.exit.dir); assert.deepStrictEqual(plog.splice(0),['sfx.mapPlay'],'through a gate');
    p.mapPlace(p.BRIDGE_LEVEL-1); p.mapPress(p.mapDirAt(p.BRIDGE_LEVEL-1).fwd); assert.deepStrictEqual(plog.splice(0),['sfx.mapNo'],'the bridge says no');
  }],
  ['the map sounds are safe when the browser has no sound',()=>{
    const m=game(); m.sfx.mapHop(); m.sfx.mapNo(); m.sfx.mapTile(3); m.sfx.mapOpen(); m.sfx.mapPlay(); m.musicStart('map'); m.musicStop();
  }],
  ['the map tune goes quiet while the page is hidden, and comes back with it; on the atlas too',()=>{
    const m=game(), log=listen(m,['musicPause']); begin(m);
    m.document.hidden=true; m.pageHidden(); assert.deepStrictEqual(log.splice(0),['musicPause true']);
    m.document.hidden=false; m.pageHidden(); assert.deepStrictEqual(log.splice(0),['musicPause false']);
    assert.strictEqual(m.G.state,'map');
    m.act('atlas'); m.document.hidden=true; m.pageHidden(); assert.deepStrictEqual(log.splice(0),['musicPause true']); assert.strictEqual(m.G.state,'atlas');
  }],
  ['a level still pauses when the page is hidden',()=>{
    const m=game(); begin(m); m.mapEnter(); m.G.state='play'; m.document.hidden=true; m.pageHidden();
    assert.strictEqual(m.G.state,'pause');
  }],
  ['the hero cannot dodge a death by pausing and leaving for the map',()=>{
    const m=game(); begin(m); m.mapEnter(); m.G.state='play'; m.player.form=2; m.player.dead=true;
    m.togglePause(); m.act('map'); m.act('restart');
    assert.deepStrictEqual([m.G.state,m.player.dead,m.G.lives],['play',true,3],'the game let him pause or leave while dying');
    m.afterDeath(); assert.deepStrictEqual([m.G.lives,m.player.form],[2,0]);
  }],
  ['arriving at a marker, or through a gate, saves where the hero stands',()=>{
    const s=storage(), m=game(s); begin(m); m.G.open=3; go(m,m.mapDirAt(0).fwd);
    assert.strictEqual(saved(s).level,1); assert.strictEqual(m.G.levelIdx,1);
    m.G.open=30; m.mapPlace(24); m.mapPress(m.MAPGATES.exit.dir); assert.strictEqual(saved(s).level,25);
    const p=game(s); assert.strictEqual(p.saved.level,25); p.act('continue'); assert.deepStrictEqual([p.G.state,p.MAPREALM,p.MAPST.at],['map',1,25],'Continue does not come back on the second map');
  }]
];

function printMap(m,r){
  m.mapUse(r); const W=m.MAP_W, D=m.MAP_D, I=m.ISLE, node=new Map(), gates=new Map(); m.MAPNODES.forEach((n,i)=>node.set(n.z*W+n.x,i));
  for(const g of [m.MAPGATES.entry,m.MAPGATES.exit]) if(g) gates.set(g.z*W+g.x,g===m.MAPGATES.entry?'<':'>');
  const head='    '+Array.from({length:W},(_,x)=>x%10===0?String(x/10|0):' ').join('')+'\n    '+Array.from({length:W},(_,x)=>x%10).join('');
  const names=m.REALM_MAPS[r].isles.map((q,s)=>'abcde'[s]+' '+m.WORLDS[r*PER+s].name+' ('+q[3]+')').join(', ');
  console.log('Realm '+(r+1)+', '+m.REALMS[r].name+': '+names+'\nRegions and route (digits: a marker, by its place in its world; + path; = bridge or stair; * a pool;\n< the gate in, > the gate out; a to e the five worlds, in order)\n'+head);
  for(let z=0;z<D;z++){ let s='';
    for(let x=0;x<W;x++){ const k=z*W+x;
      s+=node.has(k)?String(node.get(k)%5+1):gates.has(k)?gates.get(k):I.route[k]>=0?(I.deck[k]?'=':'+'):I.kind[k]===m.MK_LAND?'abcde'[I.world[k]-r*PER]:I.kind[k]===m.MK_SEA?'~':'*'; }
    console.log(String(z).padStart(3)+' '+s); }
  console.log('\nHeights in steps (a=10 and so on; . sea; upper case floats)\n'+head);
  for(let z=0;z<D;z++){ let s='';
    for(let x=0;x<W;x++){ const k=z*W+x, h=m.mapStandH(x,z)||(I.kind[k]!==m.MK_SEA?I.h[k]:0), c=h.toString(36); s+=h?(I.base[k]?c.toUpperCase():c):'.'; }
    console.log(String(z).padStart(3)+' '+s); }
}

const mi=process.argv.indexOf('--map');
if(mi>=0){ const m=game(), n=m.REALMS.length, a=process.argv[mi+1], one=a!==undefined&&/^\d+$/.test(a)?+a:0;
  if(one&&(one<1||one>n)){ console.error('there are realms 1 to '+n); process.exit(2); }
  for(let r=0;r<n;r++) if(!one||one===r+1){ printMap(m,r); console.log(''); }
  process.exit(0); }
let bad=0;
{ const n=game().__stubs; if(n) console.log('note '+n+' of the 45 worlds have no file loaded and are plain stand-ins; the maps do not depend on them'); }
for(const [name,run] of checks){
  try{ run(); console.log('ok   '+name); }
  catch(e){ bad++; console.log('FAIL '+name+'\n       '+String(e.message).split('\n')[0]); }
}
console.log(bad?bad+' of '+checks.length+' checks failed':'all '+checks.length+' checks pass');
process.exit(bad?1:0);
