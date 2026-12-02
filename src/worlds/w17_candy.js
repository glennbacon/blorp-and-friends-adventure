/* ================= World 17: Rock Candy Caverns ================= */
/* Caves of rock candy under a mountain of sugar. Walls of banded toffee close behind the lane, a roof hung with spun
   sugar, crystals that glow from inside, liquorice vines with crystal lanterns on them, gumdrop boulders, and a lake of
   pink syrup that mirrors it all. Every level is dark: crystals are the lamps to steer by, Glimmers carry their own,
   and here and there the only light is what the hero carries, or a Wisp. The crystals throw beams of light that burn,
   Mimics sleep among the blocks, Gobstoppers roll at whoever wakes them, and the miners' carts still run. The lake
   can be swum in; the amber syrup of level 4 cannot. Level 5 runs out of the caverns into daylight. */

/* ---------- the tune ---------- */
/* @song */
/* A music box in a cave. D major with a sharpened fourth (G sharp, which leans on F sharp and on the E major chord):
   a celesta picks out the tune over slow broken chords, a glass pad hangs far back in the room, the echo is long, and
   a soft kick and a shaker keep time. The last bar of every phrase is left empty for the cave to answer. */
SONGS.candy=(()=>{
  const h='F#5 . A5 . D6 - C#6 A5  G#5 - F#5 . D5 - . .  E5 . G#5 . B5 - A5 G#5  F#5 - E5 . B4 - . . ';
  const a=h+'D5 . F#5 . B5 - A5 F#5  G#5 - F#5 . D5 - F#5 .  E5 . G#5 . B5 . E6 .  D6 - - - A5 - F#5 . ';
  const a2=h+'D5 . F#5 . B5 - A5 F#5  G#5 . B5 . E6 - C#6 B5  A5 - F#5 . D5 . F#5 .  D5 - - - . . . . ';
  const b='C#6 - - A5 F#5 - A5 .  C#6 - B5 A5 F#5 - - .  B5 - - G#5 E5 - G#5 .  B5 - A5 G#5 E5 - - .  D6 - - B5 F#5 - B5 .  D6 - C#6 B5 F#5 - - .  E6 . . B5 . . G#5 .  E5 - - - . . E5 G#5 ';
  const ch='D D E E Bm Bm E D  D D E E Bm E D D  F#m F#m E E Bm Bm E E  D D E E Bm E D D';
  const d='k . r . . . r . ', q='. . . . . . . . ', s='. . r . . . r . ';
  return song({key:'D lydian',bpm:108,ec:1.5,fb:0.46},
    [{w:'sine',v:0.12,h:4,g:0.95,e:1,r:0.45,pan:-0.12},a+a2+b+a2],
    [{w:'triangle',v:0.05,h:2,g:0.9,lp:[5,1.4],e:1,r:0.5,pan:0.3},musArp(ch,8,'1 . 5 . 8 . 3^ .','D3')],
    [{w:'sine',v:0.04,a:0.3,s:0.85,g:1,vib:6,r:1,pan:-0.3},musChord(ch,8,'x - - - - - - -','A3')],
    [{w:'triangle',v:0.2,g:0.8,lp:[4,1.2]},musArp(ch,8,'1 - - . . . 5 .','D2')],
    [{dr:1,v:0.55},d.repeat(7)+q+d.repeat(7)+q+s.repeat(6)+q+q+d.repeat(7)+q]);
})();
/* @endsong */

/* ---------- models ---------- */
const w17Tof=['#b5763a','#d99a52','#8f5a2c','#e3b070','#a86a30','#c98a4a','#7d4c26','#f0cfa0'];
/* a stand of crystal as tall as a tree: every box is a light, so it goes in a glow list */
function w17Crystal(c,R){ const l=mixc(c,'#ffffff',0.45), d=shade(c,0.7), b=[], n=3+((R()*3)|0);
  for(let i=0;i<n;i++){ const mid=i===(n>>1), x=(i-(n-1)/2)*3.4+(R()-0.5)*1.4, z=(R()-0.5)*2.4, w=mid?3.6:2+R()*1.4, h=mid?15+R()*9:5+R()*8;
    b.push([x-w/2,0,z-w/2,w,h,w,i%2?d:c],[x-w*0.32,h,z-w*0.32,w*0.64,w*0.6,w*0.64,c],[x-w*0.14,h+w*0.6,z-w*0.14,w*0.28,w*0.45,w*0.28,l],[x-w/2-0.05,h*0.15,z+w/2-0.25,w*0.3,h*0.7,0.35,l]); }
  return b; }
/* a knee-high cluster, and a bud small enough for the front lip */
function w17Shards(c){ const l=mixc(c,'#ffffff',0.5); return [[-1,0,-1,2,4.5,2,c],[-0.5,4.5,-0.5,1,1.3,1,l],[1.1,0,-0.3,1.4,2.6,1.4,shade(c,0.8)],[-2.4,0,0.2,1.2,1.8,1.2,c],[-2.2,1.8,0.4,0.8,0.7,0.8,l]]; }
function w17Bud(c){ return [[-0.6,0,-0.6,1.2,2,1.2,c],[-0.3,2,-0.3,0.6,0.8,0.6,mixc(c,'#ffffff',0.5)],[0.7,0,0,0.8,1.2,0.8,shade(c,0.8)]]; }
function w17RockBase(){ return [[-6,0,-3.5,12,1.6,7,'#9a6238'],[-4,1.6,-2.5,8,0.8,5,'#b5763a'],[-5,1.5,3.3,3,0.5,0.4,'#fbeef6'],[1,1.9,2.4,3,0.5,0.4,'#fbeef6']]; }
/* a gumdrop boulder, sugared, with a face */
function w17Gumdrop(c){ const l=mixc(c,'#ffffff',0.45), d=shade(c,0.75); return [[-4,0,-3.5,8,3.6,7,c],[-3.2,3.6,-2.8,6.4,2,5.6,c],[-2,5.6,-1.8,4,1,3.6,l],[-4,0,3.5,8,0.6,0.15,d],
  ...eye(-2.6,1.6,3.5,1.9,1.9,0.9,1,0.6,0.4),...eye(0.7,1.6,3.5,1.9,1.9,0.9,1,0.4,0.4),[-0.9,0.8,3.5,1.8,0.45,0.2,INK],
  [-2.8,4.4,2.8,0.6,0.6,0.3,WHITE],[1.6,5,1.8,0.5,0.5,0.3,WHITE],[2.6,3.9,-1,0.5,0.5,0.3,WHITE],[-1,6.6,-0.4,0.5,0.3,0.5,WHITE]]; }
/* a stalagmite of toffee in bands, with a cap of sugar */
function w17Stalagmite(R){ const h=7+R()*8, b=[]; let w=4.4, y=0, i=0;
  while(y<h){ const hh=2+R()*1.6; b.push([-w/2,y,-w/2,w,hh,w,i%2?'#e3b070':'#c98a4a']); y+=hh; w=Math.max(1,w-0.9); i++; }
  b.push([-w/2,y,-w/2,w,0.6,w,'#fbeef6']); return b; }
function w17SugarPile(){ return [[-2.4,0,-1.6,4.8,0.6,3.2,'#fbeef6'],[-1.2,0.6,-0.9,2.6,0.5,1.8,WHITE]]; }
/* a liquorice vine, hanging `len` eighths down from where it is put, and the crystal lantern that hangs on its end */
function w17Vine(len){ const b=[]; for(let y=0,i=0;y<len;y+=4,i++) b.push([i%2?-0.5:-0.3,-Math.min(len,y+4),-0.4,0.8,Math.min(4,len-y),0.8,i%2?'#3a1f3d':'#5a2a52']);
  b.push([0.4,-len*0.4,-0.3,1.3,0.5,0.6,'#ff6fae'],[-1.6,-len*0.7,-0.3,1.3,0.5,0.6,'#ff6fae']); return b; }
function w17Lantern(c){ const l=mixc(c,'#ffffff',0.5); return [[-1.4,-5.2,-1.4,2.8,4,2.8,c],[-0.9,-6.6,-0.9,1.8,1.4,1.8,l],[-0.5,-7.6,-0.5,1,1,1,l]]; }
function w17LanternCap(){ return [[-1.8,-1.2,-1.8,3.6,1.2,3.6,'#3a1f3d'],[-0.4,0,-0.4,0.8,0.8,0.8,'#3a1f3d']]; }
/* the Glimmer, a glow-worm: a plump grub with feelers, and a lamp for a tail */
function w17GlimBody(){ const c='#8a6ab8',d='#5f458a',l='#d8c2f2'; return [[-2.2,0.4,0.6,4.4,3.6,3.2,c],[-1.8,0.4,-1.8,3.6,3,2.4,d],[-2,3.9,1,4,0.5,2.4,l],
  ...eye(-2,1.6,3.8,1.7,1.7,0.8,0.9,0.5,0.4),...eye(0.3,1.6,3.8,1.7,1.7,0.8,0.9,0.4,0.4),[-0.8,0.8,3.8,1.6,0.4,0.2,INK],
  [-0.9,4,2,0.5,1.5,0.5,d],[0.4,4,2,0.5,1.5,0.5,d],[-2.4,0,1.2,1,0.6,1.2,d],[1.4,0,1.2,1,0.6,1.2,d],[-2,0,-1.2,1,0.6,1,d],[1,0,-1.2,1,0.6,1,d]]; }
function w17GlimLamp(){ return [[-1.9,0.6,-4.6,3.8,3.4,2.8,'#bfffe0'],[-1.3,4,-4.2,2.6,0.8,2,'#e8fff4'],[-1,5.5,1.9,0.7,0.7,0.7,'#bfffe0'],[0.3,5.5,1.9,0.7,0.7,0.7,'#bfffe0']]; }
/* the shared monsters in sugar: a pink Wisp, and a Rattles of spun sugar with rose bones */
function w17Wisp(){ return mWisp('#ffc2ea','#fff2fb'); }
function w17Bones(){ return recolor(mBones(),{'#c9c2a8':'#ff9fd0'}); }

/* ---------- a monster of this world's own ---------- */
/* Glimmer: slow, turns back at a ledge, and lights the dark round itself. A stomp squashes it, and puts its lamp out. */
defEnemy('candyglim',{w:0.8,h:0.6,stomp:true, init(e){ e.vx=-1; },
  mesh(){ const g=G1('candyglim',w17GlimBody), lm=vmesh('candyglimLamp',w17GlimLamp,MAT.glow); lm.castShadow=false; g.add(lm); return g; },
  tick(e,dt){ if(ledgeAhead(e)) e.vx=-e.vx; walk(e,dt); },
  anim(e,m,dt,time){ m.rotation.y=(e.vx>0?1:-1)*1.15; const k=1+Math.sin(time*6+e.x)*0.07; m.scale.set(1,k,1/k); glowAt(e.x,e.y+0.4,0.7,0x9fffd0,0.9,6); }});

/* Gobstopper: a jawbreaker in rings of colour, with a face, as round as a boulder. It sits until the hero comes within
   seven tiles on its own level, rocks on the spot for half a second (the tell), and rolls at him, fast, until it hits a
   wall; then it sits dizzy for a second and a half, stars round its head. Its top is safe to stomp at any time. */
function w17GobBody(){ const R=['#ff5fa8','#fff2f9','#3fd8ee','#ffe14d','#a678ff','#fff2f9'], b=[];
  /* a ball in stripes of colour, built slab by slab */
  for(let i=0;i<8;i++){ const y=-3.6+i*0.9, m=(y+0.45)/3.6, r=3.6*Math.sqrt(Math.max(0.12,1-m*m)); b.push([-r,y,-r,r*2,0.9,r*2,R[i%6]]); }
  b.push(...eye(-2,0.1,3.4,1.5,1.7,0.7,0.8,0.5,0.4),...eye(0.5,0.1,3.4,1.5,1.7,0.7,0.8,0.4,0.4),[-1,-1.5,3.45,2,0.45,0.2,INK]);
  return b; }
defEnemy('candyGob',{w:0.9,h:0.9,stomp:true, init(e){ e.st=0; e.stT=0; e.dir=-1; },
  mesh(){ const g=new T.Group(), b=vmesh('candyGob',w17GobBody); b.position.y=0.45; g.add(b); return g; },
  tick(e,dt){ const p=player; e.stT-=dt;
    if(e.st===0){ e.vx=0; if(!p.dead&&Math.abs(p.x-e.x)<7&&Math.abs(p.y-e.y)<1.6&&onScreen(e)){ e.st=1; e.stT=0.55; e.dir=p.x<e.x?-1:1; soundAt(e.x); sfx.rattle(); } }
    else if(e.st===1){ e.vx=0; if(e.stT<=0){ e.st=2; soundAt(e.x); sfx.roll(); } }
    else if(e.st===2){ e.vx=e.dir*6.5; if(walk(e,dt)){ e.st=3; e.stT=1.5; e.vx=0; soundAt(e.x); sfx.thud(); } return; }
    else if(e.st===3&&e.stT<=0) e.st=0;
    walk(e,dt); },
  anim(e,m,dt,time){ const b=m.children[0]; b.rotation.z=e.st===2?-e.x/0.45:0; b.rotation.x=e.st===1?Math.sin(time*40)*0.12:0;
    if(e.st===3&&!e.dead){ b.rotation.z+=Math.sin(time*9)*0.25; } }});

THEMES.candy={ music:'candy', air:'drips',
  sky:['#0c0617','#170a2a','#24103c'], skyMid:0.5, sunGlow:0, glowCol:0xff9fe0,
  fog:0x1d0e34, fogNear:12, fogFar:95,
  hemiSky:0xf2e2ff, hemiGround:0x7a5a8a, hemiI:0.66, sunI:0.42, sunCol:0xffe6f6, sunDir:[-0.3,0.82,0.48],
  top:'#fbeef6', topS:['#ffffff','#f3d9ea','#ffe6f4','#ecd0e4'], dirt:'#c98a4a', dirtS:['#b5763a','#dba664','#a86a30'], cap:'#fbeef6', capL:'#ffffff', capD:'#d9a8c8',
  brick:['#fff2f9','#e2b4d0','#ffffff'], hard:['#b48ad8','#dcc2f2','#7a4fa0'], pipe:['#e0405a','#ff9aa8','#a01f3a','#3a0a18'],
  semi:'slab', semiCols:['#e8a04a','#ffd08a','#a8642a'], plat:['#5fd6e6','#2a8fa8'], dust:'#fff2fa', back:-7,
  liquid:{kind:'water',a:'#ff6fae',b:'#ffe0f0',op:0.84,far:60,mirror:0.6,glint:'#fff0fa',flow:0.4}, pool:{kind:'water',a:'#ff7fb8',b:'#ffe0f0',op:0.7},
  bounce:{kind:'jelly',cols:['#7fe06a','#c8ffb0','#3f9a3a']}, bounceCol:'#c8ffb0', sticky:['#c9742a','#f0b060','#8a4a12'], stickyCol:'#f0b060',
  dark:0.6, darkAmb:0x2c1c50, bloom:0.85, hi:0.12, rays:0, vig:0.5, sat:1.1, grade:{shadow:[0.94,0.92,1.1],high:[1.05,1.0,0.98]},
  skins:{wisp:w17Wisp,bones:w17Bones}, wispCol:0xffb0e0,
  /* what the crystals of a level are made of, and whether daylight still finds its way in through the roof */
  crys:['#ff5fa8','#ff8fc7','#ff5fa8','#ffb3dc'], shafts:1, laser:'#ff4f9e',
  looks:[null,
    {crys:['#3fd8ee','#7fe8f6','#3fb8ff'],laser:'#3fe8ff',sky:['#050b1a','#0a1830','#0f2844'],fog:0x0c1c36,hemiSky:0xe2f2ff,hemiGround:0x4a6a8a,wispCol:0x9ff0ff,shafts:0,grade:{shadow:[0.9,0.96,1.12],high:[1.0,1.02,1.03]}},
    {crys:['#a678ff','#c9a0ff','#7a5cff'],laser:'#c08aff',sky:['#0a0518','#150a2e','#211044'],fog:0x180c38,hemiSky:0xeadcff,wispCol:0xc9a0ff,shafts:0},
    {crys:['#ffae38','#ffd060','#ff8a2a'],laser:'#ffb030',sky:['#120805','#22100a','#36180c'],fog:0x2a1408,hemiSky:0xffecd0,hemiGround:0x8a5a3a,sunCol:0xffe0b0,wispCol:0xffd27a,shafts:0,
      liquid:{kind:'syrup',a:'#ff9a1f',b:'#ffe9a0',op:1,mask:0.7,far:60,mirror:0.2,glint:'#fff2c0',flow:0.6},grade:{shadow:[1.06,0.94,0.9],high:[1.06,1.0,0.92]}},
    {crys:['#ff5fa8','#3fd8ee','#a678ff','#ffae38','#6fe08a'],laser:'#ff4f9e',sky:['#4a9af0','#b4deff','#ffeeda'],fog:0xe0d6f2,fogNear:18,fogFar:160,hemiSky:0xffffff,hemiGround:0xd8c2dc,hemiI:0.7,sunI:0.7,sunCol:0xfff1dc,sunDir:[-0.45,0.76,0.5],
      glowCol:0xfff1c8,sunGlow:0.9,cloud:0.45,cloudShade:'#f3d6ea',cloudY:0.66,spokes:0.4,disc:['#ffe14d','#fff3a0','#e08a12'],rays:0.35,wispCol:0xffe0f4,shafts:0,vig:0.4,
      liquid:{kind:'syrup',a:'#ff5fa8',b:'#ffd6ec',op:1,mask:0.75,far:60,mirror:0.3,glint:'#fff0fa',flow:0.5}}],
  /* The cave. A wall of toffee strata close behind the lane, with shelves of crystal on it, and a roof with spun-sugar
     stalactites; where the lake runs under the lane the wall falls away and a far cavern shows, with pillars, islets of
     giant crystal and its own far wall. Lanterns hang where the level asks, and a crystal grows by every monster that
     has no light of its own. A level that says `w17Open` ends in the open air from that column on. */
  scenery(S,R){
    const W=S.W, H=S.H, L=S.L, t=L.tiles, far=S.far, gf=S.glowFar, cols=TH.crys, open=L.w17Open, liq=L.liquidY, tall=H>18,
      roofY=tall?H-5:11.2, farZ=open===undefined?-52:-30, deep=Math.abs(farZ)-14, SUGAR='#fbeef6',
      out=x=>open!==undefined&&x>=open, dimIn=x=>(L.w17Dim||[]).some(q=>x>=q[0]&&x<=q[1]),
      sol=(x,y)=>x>=0&&x<W&&y>=0&&y<H&&SOLID[t[y*W+x]]===1;
    /* where the lake lies open: columns with no floor, eight or more of them, islets and all */
    const wet=x=>x>=0&&x<W&&t[W+x]!==GROUND&&t[W+x]!==HARD, lk=[], lakes=[];
    for(let x=0;x<W;x++) lk.push(wet(x));
    for(let x=1;x<W-1;x++) if(!lk[x]&&lk[x-1]){ let e=x; while(e<W&&!wet(e)) e++; if(e<W&&e-x<=4) for(let k=x;k<e;k++) lk[k]=true; }
    for(let x=0;x<W;x++) if(lk[x]){ let e=x; while(e+1<W&&lk[e+1]) e++; if(e-x>=7) lakes.push([x-1,e+1]); x=e; }
    const inLake=x=>lakes.some(q=>x>=q[0]&&x<=q[1]);
    /* the near wall and the roof, a stretch at a time; the strata run the length of the cave */
    const strata=[]; for(let y=-5,i=0;y<H+10;i++){ const hh=1.1+R()*1.5; strata.push([y,hh,w17Tof[(i*3+((R()*2)|0))%8]]); y+=hh; }
    for(let x=-28;x<W+28;){ const w=3+R()*3, x0=x, mid=x+w/2; x+=w; if(out(mid)||inLake(mid)) continue;
      const zf=-(7.4+R()*1.3), pale=open===undefined?0:clamp((mid-open+12)/12,0,1)*0.85, yr=roofY+R()*1.4, tint=c=>pale?mixc(c,SUGAR,pale):c;
      for(const s of strata){ if(s[0]>yr+0.6) break; far.push([x0,s[0],zf-2.6+(R()-0.5)*0.5,w+0.05,s[1]+0.02,2.6,tint(s[2])]); }
      far.push([x0,yr,zf-0.2,w+0.05,H+10-yr,-2.5-zf,tint(pick(R,['#6e4424','#7d4c26','#8a5630']))]);
      for(let k=(R()*3)|0;k>0;k--){ const sx=x0+0.5+R()*(w-1), sz=zf+0.8+R()*(-4.2-zf), ln=0.9+R()*2.7;
        far.push([sx-0.45,yr-ln*0.45,sz-0.45,0.9,ln*0.45+0.1,0.9,tint('#8a5630')],[sx-0.3,yr-ln*0.8,sz-0.3,0.6,ln*0.36,0.6,tint('#c98a4a')],[sx-0.15,yr-ln,sz-0.15,0.3,ln*0.21,0.3,SUGAR]);
        if(R()<0.35&&!dimIn(sx)) gf.push([sx-0.13,yr-ln-0.2,sz-0.13,0.26,0.22,0.26,pick(R,cols)]); }
      /* shelves on the wall, with crystals growing on them */
      for(let y=3.5+R()*4;y<yr-3;y+=6+R()*6){ if(R()>(tall?0.55:0.4)||dimIn(mid)) continue;
        const d=1.2+R()*1.2, c=pick(R,cols); far.push([x0+0.3,y,zf-0.1,w-0.6,0.6,d,tint('#e3b070')]);
        for(let k=1+((R()*3)|0);k>0;k--){ const cw=0.35+R()*0.4, chh=1+R()*2.2, px=x0+0.5+R()*Math.max(0.2,w-1.5);
          gf.push([px,y+0.6,zf+d*0.3,cw,chh,cw,k%2?shade(c,0.75):c],[px+cw*0.2,y+0.6+chh,zf+d*0.3+cw*0.2,cw*0.6,cw*0.9,cw*0.6,mixc(c,'#ffffff',0.4)]); } }
    }
    /* daylight through holes in the roof, where a look still has it */
    if(TH.shafts&&!tall) for(let x=14+R()*10;x<W-10;x+=24+R()*14){ if(inLake(x)||dimIn(x)) continue;
      S.addShaft(x,1.5,-3.6,2.4+R()*1.4,11.5,'#fff0d2',-0.32); gf.push([x+0.7,roofY-0.1,-2.44,2.6,1.5,0.08,'#e6f6ff']); lamps.push({x,y:4.2,z:-2.5,col:0xfff0d2,power:0.7,reach:10}); }
    /* the far wall, behind everything, so that no sky shows where there is none */
    const xr=open===undefined?W+60:open+6;
    far.push([-60,-12,farZ-8,xr+60,H+36,3,'#24122c']);
    for(let y=-9,i=0;y<H+16;i++){ const hh=2.4+R()*2.6; far.push([-60,y,farZ-5,xr+60,hh+0.02,3.4+(i%3)*0.7,shade(w17Tof[(i*5)%8],0.62)]); y+=hh; }
    /* the cavern over the lake */
    for(const q of lakes){ const a=q[0], b=q[1], len=b-a; if(out(a)) continue;
      for(let i=0;i<2+len/9;i++){ const px=a-4+R()*(len+8), pz=-11-R()*(deep-1), pw=1.8+R()*2.2, pc=shade(pick(R,w17Tof),0.8);
        far.push([px-pw/2,-8,pz-pw/2,pw,H+22,pw,pc],[px-pw*0.9,-8,pz-pw*0.9,pw*1.8,8.9+(liq>0?liq:1),pw*1.8,pc]);
        for(let y=(liq>0?liq:1)+1.5+R()*2;y<H+2;y+=5+R()*6){ const c=pick(R,cols), sd=R()<0.5?-1:1, ex=px+sd*(pw/2+0.5);
          gf.push([Math.min(px+sd*pw/2,ex),y,pz+pw/2-0.5,0.5,0.45,0.45,shade(c,0.75)],[ex-0.3,y,pz+pw/2-0.6,0.6,1.6+R()*2.6,0.6,c]); } }
      if(liq>0&&!tall) for(let i=0;i<1+len/6;i++){ const ix=a+1+R()*(len-2), iz=-10-R()*(deep-4), c=pick(R,cols), l=mixc(c,'#ffffff',0.4);
        far.push([ix-2,liq-1,iz-1.5,4,1.5,3,'#e9d6e4'],[ix-1.2,liq+0.5,iz-1,2.4,0.4,2,SUGAR]);
        for(let k=0,n=2+((R()*3)|0);k<n;k++){ const cw=0.7+R()*0.9, chh=k?2.5+R()*4:6+R()*6, cx=ix-1.4+k*0.9+R()*0.4;
          gf.push([cx,liq+0.9,iz-cw/2+(R()-0.5),cw,chh,cw,k%2?shade(c,0.78):c],[cx+cw*0.2,liq+0.9+chh,iz-cw*0.3,cw*0.6,cw*0.8,cw*0.6,l]); } }
      if(!tall){ for(let i=0;i<len/3;i++){ const sx=a+R()*len, sz=-11-R()*(deep-2), yb=8.5+R()*4.5; far.push([sx-0.9,yb+1.5,sz-0.9,1.8,H+10.5-yb,1.8,'#6e4424'],[sx-0.5,yb,sz-0.5,1,1.5,1,'#c98a4a']); }
        lamps.push({x:(a+b)/2,y:(liq>0?liq:1)+4.5,z:-12,col:pick(R,cols),power:1,reach:15}); } }
    /* lanterns on liquorice vines where the level asks for them; then a crystal by every monster with no light of its own */
    const lit=[];
    const lantern=(x,y,c)=>{ const tx=Math.floor(x); let top=Math.floor(y)+2; while(top<H&&top<y+8&&!sol(tx,top)) top++;
      put(S.near,w17Vine(Math.max(2,(top-y-0.6)*8)),x*8,top*8,-16); put(S.near,w17LanternCap(),x*8,(y+0.6)*8,-16); put(S.glow,w17Lantern(c),x*8,(y+0.6)*8,-16);
      lamps.push({x,y,z:-1.4,col:c,power:1.15,reach:9}); lit.push([x,y]); };
    for(const q of L.w17Lamps||[]) lantern(q[0]+0.5,q[1],pick(R,cols));
    const haz={icicle:1,clonk:1,mimic:1,spikit:1,bones:1,batty:1,ghost:1,candyGob:1};
    for(const e of L.enemies){ if(!haz[e.type]||dimIn(e.x)||out(e.x)||lit.some(q=>Math.abs(q[0]-e.x)<5.5&&Math.abs(q[1]-e.y)<6)) continue;
      const c=pick(R,cols), tx=Math.floor(e.x); let fy=Math.floor(e.y); while(fy>0&&!sol(tx,fy-1)&&t[(fy-1)*W+tx]!==SEMI) fy--;
      const gx=e.x+(R()<0.5?-1.3:1.3), gt=Math.floor(gx);
      if(fy>0&&gt>=0&&gt<W&&t[(fy-1)*W+gt]===GROUND&&!sol(gt,fy)&&!sol(gt,fy+1)){ put(S.near,w17RockBase(),gx*8,fy*8,-24); put(S.glow,scaled(w17Crystal(c,R),0.62),gx*8,fy*8+1.2,-24);
        lamps.push({x:gx,y:fy+2.4,z:-2.6,col:c,power:1.2,reach:11}); lit.push([gx,fy+2]); }
      else lantern(e.x+1,fy>0?fy+4.3:e.y+2.5,c); }
    /* out on the mountainside: slopes of sugar stepping up behind the lane, far peaks, clouds and the sun */
    if(open!==undefined){ const gy=L.goal?L.goal.y:2, d0=L.dark===undefined?(TH.dark||0):L.dark, fd=L.w17Fade||[H*0.4,H*0.75];
      for(let k=0;k<7;k++){ const top=gy+0.5+k, zb=-7.4-(k+1)*5; far.push([open-1+k*0.8,gy-30,zb,W-open+90,30.5+k,5,k%2?'#f6e8f2':'#fdf4fa']);
        for(let x=open+2+R()*8;x<W+30;x+=9+R()*14) far.push([x,top-0.2-R()*0.5,zb+5,5+R()*9,0.22,0.08,pick(R,['#ffb3d9','#aee6fa','#d9c2ff','#ffd9a0'])]); }
      for(let x=open-10;x<W+70;x+=20+R()*18) hill(far,x,gy+7+R()*9,-52-R()*36,20+R()*16,pick(R,['#fdf4fa','#f3e2ee','#ffe9f4']),R,false,'#ffffff');
      for(let x=-40;x<W+60;x+=16+R()*14) S.addCloud(x,gy+7+R()*7,-62-R()*20,R);
      skyDisc(TH.disc,null,gy+10.5);
      /* the dark thins as the climb nears the top, and is gone at the mouth of the cave */
      critters.push({tick(){ const u=clamp((camY-fd[0])/(fd[1]-fd[0]),0,1), v=clamp((camX-(open-9))/10,0,1); L.dark=d0*(1-Math.max(u*0.55,v)); }}); }
    /* glitter in the air, near and far */
    S.addWeather('star',{n:70,cols:cols.concat(['#ffffff','#fff3a0'])}); S.addWeather('star',{n:14,z:6,size:[0.17,0.17],box:[46,18,4],cols:cols.concat(['#ffffff'])});
    S.addWeather('spore',{n:36,cols:cols});
    /* drops of syrup falling from the roof */
    for(let i=0;i<9;i++){ const m=new T.Mesh(geo('candyDrip',()=>[[-0.4,-1.2,-0.4,0.8,2.4,0.8,'#ffd6ee'],[-0.25,1.2,-0.25,0.5,0.8,0.5,'#ffd6ee']]),MAT.glow), x0=R()*30, z=-2.4-R()*3, sp=0.22+R()*0.2, ph=R();
      m.position.set(0,-50,z); world.add(m);
      critters.push({tick(dt,time){ const u=(time*sp+ph)%1, dx=((x0-camX)%30+45)%30-15; m.position.x=camX+dx; m.position.y=camY+7.5-u*u*15; m.visible=!out(camX+dx); }}); }
  },
  /* on the sugar: tall crystals that are lamps, small ones, stalagmites, gumdrop boulders, toffee and drifts of sugar */
  decor(S,D,R){
    const r=R(), y=D.ty*8, cols=TH.crys, dim=(S.L.w17Dim||[]).some(q=>D.x>=q[0]&&D.x<=q[1]);
    if(D.wet) return;
    if(r<0.05&&D.free(4)&&D.open&&!dim){ const c=pick(R,cols), x=D.jx(), z=D.zb(2.8,5.4); put(S.near,w17RockBase(),x,y,z); put(S.glow,w17Crystal(c,R),x,y+1.4,z); lamps.push({x:x/8,y:D.ty+1.8,z:z/8+0.5,col:c,power:1.25,reach:10}); }
    else if(r<0.12&&D.free(2)&&!dim) put(S.glow,w17Shards(pick(R,cols)),D.jx(),y,D.zb(1.5,5.6));
    else if(r<0.17&&D.free(3)&&D.open) put(S.near,w17Stalagmite(R),D.jx(),y,D.zb(2.2,5.6));
    else if(r<0.26) put(S.near,w17Gumdrop(pick(R,CANDY)),D.jx(),y,D.zb(1.7,5.4));
    else if(r<0.34) put(S.near,dRock(pick(R,['#b5763a','#9a6238','#d99a52'])),D.jx(),y,D.zb(1.3,5.6));
    else if(r<0.44) put(S.near,w17SugarPile(),D.jx(),y,D.zb(1.2,5.8));
    const f=R();
    if(f<0.1&&!dim) put(S.glow,w17Bud(pick(R,cols)),D.jx(),y,D.zf());
    else if(f<0.2) put(S.near,w17SugarPile(),D.jx(),y,D.zf());
  }
};
/* a lantern on a liquorice vine, hung at a tile: the scenery reads the list */
function w17Lamp(B,x,y){ (B.L.w17Lamps=B.L.w17Lamps||[]).push([x,y]); return B; }

/* ---------- the levels ---------- */
/* 17-1: Glimmer Lane. Into the caverns, half lit by the last of the daylight through the roof: Glimmers to follow,
   a Mimic asleep between two real blocks, the first shards of crystal underfoot, a Gobstopper to dodge, and a hall
   where crystal beams shine down from the roof by turns. After the checkpoint a shelf of blocks climbs to a drop, and
   a pipe at the end goes down to a crystal vault. */
function w17l1(){
  const B=LevelBuilder(240,'candy');
  B.room(0,209).room(214,239,0,15,true).set('dark',0.45);
  B.ground(0,40).ground(45,99).ground(104,139).ground(145,209);
  B.coins(5,3,3).sign(8,'It is dark in the caverns. Glimmers carry lamps: follow their light.').row(12,5,'?M?');
  B.enemy('candyglim',19).enemy('candyglim',26);
  B.row(29,5,'B?B');
  /* a Mimic between two real blocks */
  B.sign(32,'Not every block is a block. A Mimic wakes when you come near.').row(35,2,'?').enemy('mimic',37).row(39,2,'?');
  /* the first drop hangs over the first gap, where a jump goes anyway */
  B.arc(41,4,4).drop(42,7);
  /* shards of crystal: hop them */
  B.spikes(50,52).coins(50,5,3).enemy('candyglim',56).spikes(60,61);
  /* for Blorp: a lone pillar of rock candy with coins on top */
  B.row(64,5,'?H?').fill(65,6,65,13,HARD).coinCol(65,14,2);
  B.sign(69,'A Gobstopper rolls at whoever comes near. Jump it, then stomp it while it is dizzy.').enemy('candyGob',78);
  B.row(88,5,'B?B').enemy('candyglim',93);
  B.arc(99,4,6);
  /* the beam hall: crystals in the roof shine down by turns. Stand between them while they shine */
  B.sign(105,'Crystal beams flicker before they shine. Wait between them, and go in the dark.');
  B.fill(108,9,134,15,GROUND).laser(112,8,'d',6,3,0).laser(118,8,'d',6,3,1.5).laser(124,8,'d',6,3,0).laser(130,8,'d',6,3,1.5);
  B.coins(114,2,3).coins(120,2,3).coins(126,2,3).enemy('candyglim',121);
  /* for Pip: coins far out over the gap */
  B.coins(137,8,10).arc(139,4,6);
  B.checkpoint(149);
  B.row(153,5,'?M?').enemy('candyglim',158);
  /* a shelf of blocks, then a ledge, and the second drop at the end of it */
  B.row(162,5,'?B?B').row(167,8,'=====').coins(167,9,3).drop(171,9);
  B.row(166,2,'?').enemy('mimic',168).row(170,2,'?').row(172,5,'I');
  B.warp(175,2,'in').warp(179,3,'out',true).stairs(182,4).fill(186,2,186,5,HARD);
  B.goal(190);
  /* the crystal vault: bounce up a gumdrop to the third drop */
  B.fill(210,2,213,15,GROUND).ground(214,239).fill(214,2,214,15,HARD).fill(239,2,239,15,HARD);
  B.warp(216,2,'in',true).coinBox(220,3,223,5).row(227,2,'J').coinCol(227,5,4).row(229,9,'====').coins(229,10,2).drop(232,10).warp(235,2,'out');
  w17Lamp(B,42,9); w17Lamp(B,65,8); w17Lamp(B,140,10); w17Lamp(B,169,12); w17Lamp(B,226,8);
  return B.L;
}
/* 17-2: The Prism Gallery. Blue crystal, and the beams it throws are red and blue by turns: a switch puts out the
   beams of one colour and lights the other, and turns the red and blue crystal blocks over with them. Two galleries
   where every stretch has its own switch, a stair of blue crystal up a cliff, and the first thunderplum, whose
   lightning shatters cracked crystal from a distance; a closet of it holds the third drop. */
function w17l2(){
  const B=LevelBuilder(240,'candy');
  B.ground(0,83).ground(90,99).ground(100,125,8).ground(126,239);
  B.coins(5,3,3).sign(8,'A thunderplum! Press {run} to throw lightning. It shatters cracked crystal from afar.').row(12,5,'?T?');
  B.enemy('candyglim',18);
  /* for Tumble, or for lightning: a cracked cache */
  B.fill(22,2,26,4,HARD).clear(23,2,25,3).cracked(22,2,22,3).coinBox(23,2,25,3);
  /* the first gallery: a switch before each beam */
  B.sign(30,'A switch turns the crystal over: red beams go out, and blue ones shine.');
  B.fill(34,10,66,15,GROUND);
  B.row(37,5,'X').laser(39,9,'r',2,0,0,{sw:'red'}).laser(42,9,'d',7,0,0,{sw:'red'}).drop(45,3).coins(44,2,3);
  B.row(48,5,'X').laser(49,9,'r',3,0,0,{sw:'blue'}).laser(53,9,'d',7,0,0,{sw:'blue'}).coins(55,2,3);
  B.row(59,5,'X').laser(64,9,'d',7,0,0,{sw:'red'}).enemy('candyglim',61);
  /* a Gobstopper beyond the gallery; for Rocko, coins along the shards */
  B.enemy('candyGob',75).spikes(70,72).coins(70,3,3).row(78,5,'?M?');
  /* the lake: a swim, if the jump falls short */
  B.arc(83,4,8);
  B.enemy('wisp',86,7,{rx:2});
  /* the cliff: blue crystal steps, a nook above them for the second drop, and a switch at the top */
  B.sign(92,'No way up? Turn the crystal blue.').row(95,5,'X').row(97,3,'UU').row(99,5,'U').row(97,7,'UU').row(94,10,'===').coins(94,11,2).drop(96,11);
  B.fill(103,13,125,15,GROUND).row(106,10,'X').laser(110,12,'d',5,0,0,{sw:'blue'}).coins(112,8,6).enemy('candyglim',118,8);
  B.checkpoint(130);
  B.row(134,5,'?T?').enemy('candyglim',138);
  /* the closet of cracked crystal */
  B.sign(141,'Cracked crystal. Lightning breaks it: once low, once with a hop.');
  B.fill(146,2,150,4,HARD).clear(147,2,149,3).cracked(146,2,146,3).drop(148,2,'storm').coins(147,2,1).coins(149,2,1);
  B.row(153,2,'?').enemy('mimic',155);
  /* the second gallery: red and blue by turns, a switch to every stretch */
  B.fill(158,10,190,15,GROUND);
  B.row(160,5,'X').laser(161,9,'r',2,0,0,{sw:'red'}).laser(164,9,'d',7,0,0,{sw:'red'});
  B.row(167,5,'X').laser(168,9,'r',2,0,0,{sw:'blue'}).laser(171,9,'d',7,0,0,{sw:'blue'}).enemy('candyglim',169);
  B.row(174,5,'X').laser(175,9,'r',2,0,0,{sw:'red'}).laser(178,9,'d',7,0,0,{sw:'red'});
  B.row(181,5,'X').laser(182,9,'r',2,0,0,{sw:'blue'}).laser(185,9,'d',7,0,0,{sw:'blue'}).coins(187,2,2);
  B.row(194,5,'B?B').enemy('candyGob',203).row(196,8,'I');
  /* for Blorp: a lone pillar with coins on top */
  B.fill(200,6,200,13,HARD).row(199,5,'?H?').coinCol(200,14,2);
  B.stairs(206,4).fill(210,2,210,5,HARD);
  B.goal(214);
  w17Lamp(B,45,7); w17Lamp(B,85,9); w17Lamp(B,96,13); w17Lamp(B,148,7); w17Lamp(B,170,7); w17Lamp(B,200,4.6);
  return B.L;
}
/* 17-3: The Old Sugar Mine. Violet crystal and the deepest dark yet, where the miners' carts still run on their rails
   over the lake. A sunbloom to shine by; a first cart to learn on; a long ride under a roof whose crystals shine down
   across the rails by turns, timed so that a cart boarded as the first goes dark slips under every one; a ride that
   climbs past a ledge to jump up to; and a pipe down to the miners' stash, where a little cart runs up to the last drop. */
function w17l3(){
  const B=LevelBuilder(272,'candy');
  B.room(0,239).room(244,271,0,15,true).set('dark',0.7).set('lightR',5);
  B.ground(0,33).ground(64,79,5).ground(80,104).ground(138,159).ground(195,239);
  B.coins(5,3,3).sign(8,'Deep and dark. A sunbloom makes you shine: look in the blocks.').row(11,5,'?O?');
  B.enemy('candyglim',17).row(21,5,'B?B').enemy('candyGob',29);
  /* the first cart: along, up, and onto the shelf; the first drop over the rails */
  B.sign(25,'A mine cart! Step aboard and it runs along its rails.');
  B.cart(34,2,3,[[16,0],[5,3],[6,0]]).coins(38,5,3).drop(45,6).enemy('batty',52,7,{rx:2,ry:0.6});
  B.row(68,9,'?M?').enemy('candyglim',72,5).row(76,5,'H');
  B.row(84,2,'?').enemy('mimic',86).row(88,2,'?').enemy('candyGob',96);
  /* the beam run: crystals shine down across the rails, each one later than the last by the time the cart takes to reach it */
  B.sign(99,'Beams across the rails! Board the cart just as the first one goes dark, and ride it through.');
  B.cart(105,2,3,[[30,0]],4.5).fill(108,10,136,15,GROUND);
  B.laser(112,9,'d',9,3,0).laser(118,9,'d',9,3,1.667).laser(124,9,'d',9,3,0.333).laser(130,9,'d',9,3,2);
  B.coins(114,4,3).coins(120,4,3).coins(126,4,3);
  B.checkpoint(142);
  B.row(146,5,'?M?').enemy('candyglim',151).row(154,9,'I');
  /* the climbing cart: from the top of its rise, a ledge to jump up to, the second drop on it, and ledges down the far side */
  B.sign(156,'Jump from the cart at the top of the rise. The ledge above is worth it.');
  B.cart(160,2,3,[[6,0],[6,5],[8,0],[6,-5],[6,0]]).arc(163,4,5);
  B.row(174,10,'=====').coins(174,11,3).drop(178,11).row(184,9,'===').coins(184,10,3).row(190,6,'===');
  B.enemy('wisp',168,12,{rx:1,ry:0.5});
  B.row(199,5,'?B?').enemy('candyGob',208).row(204,2,'H');
  /* for Blorp: a lone pillar with coins on top */
  B.fill(212,5,212,13,HARD).coinCol(212,14,2);
  B.warp(215,2,'in').warp(218,3,'out',true).stairs(221,4).fill(225,2,225,5,HARD);
  B.goal(229);
  /* the miners' stash: a little cart up a ramp to the third drop */
  B.fill(240,2,243,15,GROUND).ground(244,271).fill(244,2,244,15,HARD).fill(271,2,271,15,HARD);
  B.warp(246,2,'in',true).coinBox(249,4,250,5).clear(252,0,263,1).cart(252,2,3,[[2,0],[6,5],[2,0]]).row(265,6,'===').drop(266,7).coins(265,9,3).warp(268,2,'out');
  w17Lamp(B,45,9); w17Lamp(B,74,10); w17Lamp(B,114,8); w17Lamp(B,166,12); w17Lamp(B,212,4.6); w17Lamp(B,258,10);
  return B.L;
}
/* 17-4: The Amber Works. Amber crystal over pits of hot syrup, which is not for swimming. Crystal scales are the lifts:
   stand on one pan and the other rises, then jump across to climb. Crystal buttons hold the red beams off for a few
   seconds, and lay a blue bridge, or take the red doors away: step on one and run. The last drop is under a floor
   with cracks in it. */
function w17l4(){
  const B=LevelBuilder(224,'candy');
  B.ground(0,17).ground(18,25,5).ground(38,58,8).ground(67,82,8).ground(83,88,5).ground(89,121).ground(119,121,5).ground(135,170,9).ground(171,175,6).ground(176,223);
  B.coins(5,3,3).row(9,5,'?M?').enemy('candyglim',14);
  /* the first scales: a pan to sink, a pan to rise, and the bank above */
  B.sign(20,'Crystal scales! One pan sinks and the other rises. Jump from the low pan to the high one.',5);
  B.scales(27,5,33,5,3,2.5).coins(28,8,2).coins(34,9,2);
  B.enemy('candyglim',42,8);
  /* the first button: beams out and a bridge of blue crystal, for seven seconds */
  B.sign(39,'A crystal button puts the red beams out, and lays a blue bridge. Step on it, and run!',8).button(41,8,7);
  B.fill(44,12,58,15,GROUND).laser(47,11,'d',3,0,0,{sw:'red'}).laser(52,11,'d',3,0,0,{sw:'red'}).laser(56,11,'d',3,0,0,{sw:'red'});
  B.row(59,7,'UUUUUUUU').coins(49,8,2).coins(54,8,1).drop(62,10);
  /* Mimics on the far bank */
  B.row(70,8,'?').enemy('mimic',72,8).row(74,8,'?').row(77,11,'?M?');
  B.enemy('candyGob',98).spikes(102,105).coins(102,3,4);
  B.checkpoint(108).row(112,5,'?M?').enemy('candyglim',116);
  /* the second scales, higher; the second drop hangs over the rising pan */
  B.scales(123,5,130,5,3,3).drop(131,12);
  B.enemy('candyglim',139,9);
  /* the second button: two red doors and a beam between them */
  B.sign(136,'Two red doors! Step on the button and run through.',9).button(138,9,6);
  B.fill(142,9,142,12,RED).fill(142,13,142,15,HARD).fill(144,14,149,15,GROUND).laser(146,13,'d',4,0,0,{sw:'red'}).fill(149,9,149,12,RED).fill(149,13,149,15,HARD);
  /* a cellar under a cracked floor: pound through, with the third drop inside and a step to climb out by */
  B.clear(155,5,165,7).cracked(158,8,159,8).row(158,5,'H').drop(163,5).coins(156,5,2).coins(164,6,1);
  B.row(167,12,'B?B');
  B.row(182,5,'?B?').enemy('candyGob',192).row(186,2,'H');
  /* for Blorp: a lone pillar with coins on top */
  B.fill(196,5,196,13,HARD).coinCol(196,14,2);
  B.stairs(198,3).fill(201,2,201,4,HARD);
  B.goal(205);
  w17Lamp(B,31,10); w17Lamp(B,62,13); w17Lamp(B,127,11); w17Lamp(B,161,5.6); w17Lamp(B,184,8);
  return B.L;
}
/* 17-5: Daybreak Gate. The way out, with everything the caverns have taught: the crystal turns red and blue on its
   own clock, so stepping stones over the syrup come and go and the beams shine by turns; sugar bricks that only a dash
   breaks, round a tunnel and a vault; a cart over the last lake, and a gallery of beams with a door in it to a stash.
   Then the cave mouth: the dark lifts, and the flag stands on the mountainside in the morning sun. */
function w17l5(){
  const B=LevelBuilder(280,'candy');
  B.room(0,239).room(244,279,0,15,true).set('dark',0.62).set('lightR',5).set('w17Open',204).set('w17Fade',[40,50]);
  B.beat(3);
  B.ground(0,33).ground(56,114).ground(152,239);
  B.coins(5,3,3).sign(8,'A sunbloom! In sun form, press {run} to dash. A dash breaks sugar bricks.').row(12,5,'?O?');
  B.enemy('candyglim',18).row(22,5,'B?B');
  /* stepping stones on the clock, with a hard perch halfway and the first drop over it */
  B.sign(27,'The crystal turns over by itself: red, then blue. Count the ticks, and jump as it turns.');
  B.row(36,3,'RR').row(40,4,'UU').fill(44,5,45,5,HARD).row(48,4,'UU').row(52,3,'RR').drop(44,8).coins(45,8,1);
  B.enemy('candyglim',61);
  /* a mound of rock candy with a tunnel through it, stopped at both ends with sugar bricks; Mimics on top */
  B.sign(60,'Sugar bricks give way to a dash, and to nothing else.');
  B.fill(64,2,80,4,HARD).clear(65,2,79,3).fill(64,2,64,3,BRICK).fill(80,2,80,3,BRICK).coins(66,2,13);
  B.row(68,5,'?').enemy('mimic',71,5).row(74,5,'?');
  /* the sugar vault: only a dash gets in, and the second drop is inside */
  B.fill(86,2,92,4,HARD).clear(87,2,91,3).fill(86,2,86,3,BRICK).drop(90,2,'sun').coins(88,2,2);
  B.row(96,6,'I');
  B.checkpoint(100);
  B.row(105,5,'?O?');
  /* the last lake: a cart up and over, and coins to jump for at the top */
  B.sign(110,'The last lake. All aboard!');
  B.cart(115,2,3,[[6,0],[6,4],[10,0],[6,-4],[6,0]]).coins(127,10,5).enemy('batty',134,9,{rx:2,ry:0.5}).arc(122,4,5);
  /* for Rocko: coins on a bed of shards */
  B.spikes(155,158).coins(155,3,4);
  /* the beam gallery: red beams and blue by turns, and a door in the middle of it */
  B.sign(158,'Beams on the clock. Wait between them, and go as one goes out.');
  B.fill(161,10,190,15,GROUND);
  B.laser(162,9,'r',2,0,0,{sw:'red'}).laser(165,9,'d',7,0,0,{sw:'red'}).laser(172,9,'d',7,0,0,{sw:'blue'}).laser(179,9,'d',7,0,0,{sw:'red'}).laser(186,9,'d',7,0,0,{sw:'blue'}).laser(189,9,'l',2,0,0,{sw:'blue'});
  B.door(169,2,'stash').coins(175,2,3).enemy('candyglim',182);
  B.row(193,2,'?').enemy('mimic',195).row(197,2,'?').door(200,2,'back',true);
  /* for Blorp: a lone pillar of crystal at the cave mouth */
  B.fill(203,5,203,13,HARD).coinCol(203,14,2);
  B.enemy('candyGob',207).stairs(209,3).fill(212,2,212,4,HARD);
  B.goal(216);
  /* the miners' stash: scales up to the third drop, and a life */
  B.fill(240,2,243,15,GROUND).ground(244,279).fill(244,2,244,15,HARD).fill(279,2,279,15,HARD);
  B.door(247,2,'stash',true).coinBox(250,3,252,5).scales(255,4,262,4,3,3).row(266,9,'===').drop(267,10).row(262,12,'L').door(275,2,'back');
  w17Lamp(B,44,10); w17Lamp(B,72,9); w17Lamp(B,89,7); w17Lamp(B,128,13); w17Lamp(B,169,7); w17Lamp(B,258,10);
  return B.L;
}

/* ---------- the island on the map ---------- */
/* the mouth of the caverns: a great geode split open, lined with crystals of every colour */
function w17Geode(){ const r='#8a6a9a',d='#5f4a72',w='#fbeef6',k='#2a1238', b=[];
  for(const s of [-1,1]){ const x=s<0?-11.5:4.5; b.push([x,0,-8,7,9,14,r],[x+(s<0?0.8:0.2),9,-7,6,4,12,r],[x+(s<0?2:0.8),13,-5.5,4.2,2.6,9,d],[s<0?-5.2:4.5,0,-7.2,0.7,12.5,13,w]); }
  b.push([-4.5,0,-8.6,9,13,2.4,k],[-4.5,0,-6.2,9,0.5,12,d]);
  return b; }
function w17GeodeGlow(){ const C=['#ff5fa8','#3fd8ee','#a678ff','#ffae38','#6fe08a','#ff8fc7','#7fe8f6'], b=[];
  for(let i=0;i<9;i++){ const s=i%2?1:-1, x=s*(1.2+((i*7)%5)*0.6), z=-5+i*1.2, h=3+((i*5)%7), w=1.4+(i%3)*0.4, c=C[i%7];
    b.push([x-w/2,0.5,z-w/2,w,h,w,c],[x-w*0.3,0.5+h,z-w*0.3,w*0.6,w*0.7,w*0.6,mixc(c,'#ffffff',0.45)]); }
  b.push([-4.4,12.5,-3,1,2.4,1,C[1]],[-4.4,12.5,1,1,1.8,1,C[0]],[3.5,12.5,-1,1,2.2,1,C[3]],[3.5,12.5,3,1,1.6,1,C[2]]);
  return b; }
defWorld({n:17,name:'Rock Candy Caverns',theme:'candy',levels:[w17l1,w17l2,w17l3,w17l4,w17l5],
  map:{
    /* sugar-white slopes with veins of pink, blue and violet */
    ground:(h,p)=>[p<0.16?['#ffc4e4','#ffb6dc']:p<0.3?['#c4ecff','#b4e4fa']:p<0.4?['#e2d2ff','#d6c4fa']:['#fdf5fa','#f4e8f1'],['#e2bd92','#d4ad80']],
    pond:['#ff9fd0','#ff6fae','#d94a8a'],
    scatter(M,c){ const r=c.r, C=['#ff5fa8','#3fd8ee','#a678ff','#ffae38'];
      if(r<0.09&&c.clear(2)){ const col=pick(c.R,C); M.put(M.glow,w17Crystal(col,c.R),c.x,c.y,c.z,0.55); if(c.r2<0.5) M.lamp(c.x,c.y+0.9,c.z+0.2,col,1.1,5); }
      else if(r<0.2) M.put(M.glow,w17Shards(pick(c.R,C)),c.x,c.y,c.z,0.7);
      else if(r<0.3) M.put(M.land,w17Gumdrop(pick(c.R,CANDY)),c.x,c.y,c.z,0.55);
      else if(r<0.38) M.put(M.land,w17SugarPile(),c.x,c.y,c.z,0.9);
      else if(r<0.43&&c.clear(1.6)) M.put(M.land,w17Stalagmite(c.R),c.x,c.y,c.z,0.6);
      if(r>0.88) M.mote({kind:2,x:c.x,y:c.y+0.4+c.r2*0.7,z:c.z,col:pick(c.R,C),size:0.05,span:0.5,rate:0.5+c.r2*0.5}); },
    landmark(M,x,y,z){ M.put(M.land,w17Geode(),x,y,z,1); M.put(M.glow,w17GeodeGlow(),x,y,z,1); M.lamp(x,y+1.2,z+0.6,0xff9fe0,1.6,7); M.lamp(x,y+1,z+1.6,0x7fe8f6,1.1,5); }
  }});
