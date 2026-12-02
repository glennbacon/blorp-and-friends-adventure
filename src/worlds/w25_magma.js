/* ================= World 25: Magma Mountain ================= */
/* A volcano, and the last world of the Scorchlands. Dark basalt and obsidian lit from below; every pit holds lava, and
   lava is the end at a touch. Flame jets fire in rhythm, cracked ledges drop away in strings, Emberlings leap from the
   lava, steam vents throw up columns to ride, rollers of molten rock bounce down the stairs, and the obsidian is as
   slippery as ice. From the foothills at dusk in 25-1, over the lava lake under a red sky, up the rising lava inside
   the mountain, through the eruption, to the crater rim by night, where Sir Scorchalot keeps his hot little court.
   Its own creatures: the Scorchling, which leaps from the lava like an Emberling but freezes like anything else (a
   frozen one is a ledge in mid-air); the Clinker, a lump of basalt with a molten heart; and the Puffcone, a little
   volcano on legs that lobs blobs of magma. */

/* ---------- the tune ---------- */
/* @song */
/* C minor at a gallop, the old mountain tune. A fat detuned saw carries the melody, which jabs at its first note and
   climbs the C minor triad to the octave; a square arpeggio boils underneath, a saw bass pumps eighths, a triangle
   holds the roots, and a brass stab of power chords lands on the off-beats. The middle climbs through E-flat and
   B-flat to a G7 and comes home. Toms roll in at the end of every eight. */
SONGS.magma=(()=>{
  const h='C5 C5 . Eb5 . G5 . Eb5  C6 - Bb5 G5 Eb5 - . .  Ab4 Ab4 . C5 . Eb5 . C5  Ab5 - G5 Eb5 C5 - . . ';
  const a=h+'F5 F5 . Ab5 . C6 . Ab5  F6 - Eb6 C6 Ab5 - . .  G5 . B5 . D6 . F6 .  Eb6 D6 B5 G5 D5 G5 B5 D6 ';
  const a2=h+'F5 F5 . Ab5 . C6 . F6  D6 . B5 . G5 . B5 D6  C6 - - G5 Eb5 - G5 .  C5 C5 . C5 . G4 C5 . ';
  const b='G5 - - Bb5 Eb6 - - .  D6 - Eb6 - Bb5 - G5 .  F5 - - Bb5 D6 - - .  C6 - D6 - Bb5 - F5 .  Eb5 - - Ab5 C6 - - .  Bb5 - C6 - Ab5 - Eb5 .  D5 . G5 . B5 . D6 .  F6 - D6 - B5 G5 F5 D5 ';
  const ch='Cm Cm Ab Ab Fm Fm G G  Cm Cm Ab Ab Fm G Cm Cm  Eb Eb Bb Bb Ab Ab G G7  Cm Cm Ab Ab Fm G Cm Cm';
  /* a low answering line in the middle eight only */
  const bar='. . . . . . . .  ', cb='Eb4 - - - G4 - - -  F4 - - - D4 - - -  D4 - - - F4 - - -  Bb3 - - - D4 - - -  C4 - - - Eb4 - - -  C4 - - - Ab3 - - -  B3 - - - D4 - - -  F4 - - - D4 - B3 - ';
  const A='k h s h k k s h ', F='k h s h k s s s ', R='k k s s m m l l ', X='kx h s h k k s h ';
  const drums=X+A.repeat(6)+F+X+A.repeat(6)+R+X+A.repeat(6)+F+X+A.repeat(6)+R;
  return song({key:'C minor',bpm:168,ec:0.5,fb:0.25},
    [{w:'sawtooth',v:0.055,det:10,g:0.8,e:1,pan:-0.1},a+a2+b+a2],
    [{w:'square',v:0.022,g:0.4,pan:0.3},musArp(ch,8,'8 5 3 5 8 5 3 5','G3')],
    [{w:'sawtooth',v:0.06,g:0.55,lp:[2.4,1.2]},musArp(ch,8,'1 1 8 1 1 1 8 1','C2')],
    [{w:'triangle',v:0.2,g:0.9},musArp(ch,8,'1 - - . 1 - . .','G2')],
    [{w:'square',v:0.022,det:12,g:0.3,r:0.2,pan:-0.3},musChord(ch,8,'. . x . . x . x','C4')],
    [{w:'sine',v:0.08,vib:14,a:0.05,s:0.7,g:0.95,e:1,pan:0.2},bar.repeat(16)+cb+bar.repeat(8)],
    [{dr:1,v:1},drums]);
})();
/* @endsong */

/* ---------- small helpers ---------- */
const W25_ROCK='#2e2638', W25_DARK='#231c2d', W25_LAVA='#ff6a14', W25_HOT='#ffc23e';
const w25Vents=[];
const w25Lamp=(x,y,z,power,col,reach)=>lamps.push({x,y,z,col:col||0xff7a2a,power:power||1.2,reach:reach||7.5});
const w25Put2=(S,m,x,y,z)=>{ put(S.near,m.near,x,y,z); put(S.glow,m.glow,x,y,z); };

/* ---------- props (units: 1/8 tile) ---------- */
/* a cluster of obsidian spikes, glassy and blue-black */
function w25dSpike(R){ const c='#2b2542',l='#4d4780',h='#8078c8', b=[], n=2+((R()*3)|0);
  for(let i=0;i<n;i++){ const x=(i-(n-1)/2)*2.6+(R()-0.5), z=(R()-0.5)*2, t=5+R()*9, w=2.2+R()*1.2;
    b.push([x-w/2,0,z-w/2,w,t*0.6,w,c],[x-w/2+0.4,t*0.6,z-w/2+0.4,w-0.8,t*0.3,w-0.8,l],[x-0.4,t*0.9,z-0.4,0.8,t*0.16,0.8,h],[x-w/2+0.3,t*0.15,z+w/2,0.5,t*0.35,0.12,h]); }
  return b; }
/* a cracked boulder: dark rock with seams of light in its face */
function w25dBoulder(R){ const c='#3a3248',d='#2a2438',l='#544a68', s=5+R()*3, g=pick(R,['#ff8a1f','#ff6a14']);
  return {near:[[-s/2,0,-s/2,s,s*0.7,s,c],[-s/2+0.6,s*0.7,-s/2+0.6,s-1.2,s*0.2,s-1.2,l],[-s/2-0.8,0,-s/2+1,1,s*0.35,s-2,d],[s/2-0.2,0,-s/2+1.4,1,s*0.3,s-2.4,d]],
    glow:[[-s*0.22,s*0.08,s/2,0.45,s*0.5,0.14,g],[-s*0.22,s*0.4,s/2,s*0.46,0.45,0.14,g],[s*0.2,s*0.4,s/2,0.45,s*0.22,0.14,W25_HOT],[-s*0.4,s*0.2,s/2,s*0.2,0.4,0.14,W25_HOT]]}; }
/* a charred tree with a few leaves still burning */
function w25dTree(R){ const c='#2a2030',d='#1c1622', h=12+R()*8, near=[[-1,0,-1,2,h,2,c],[-1.5,0,-1.5,3,2,3,d],[-0.6,h,-0.6,1.2,2,1.2,c]], glow=[[-0.8,h+2,-0.8,1.6,1.4,1.6,'#ffb02e']];
  for(let k=0, n=3+((R()*3)|0);k<n;k++){ const y=h*(0.4+R()*0.5), s=k%2?1:-1, len=3+R()*4, up=2+R()*2.5;
    near.push([s>0?1:-1-len,y,-0.5,len,1,1,c],[s>0?len:-1-len,y+1,-0.5,1,up,1,c]);
    if(R()<0.75) glow.push([s>0?len-0.3:-1.3-len,y+1+up,-0.8,1.6,1.5,1.6,pick(R,['#ff8a1f',W25_HOT,'#ff5a14'])]); }
  return {near,glow}; }
/* a steaming vent mound */
function w25dMound(){ const c='#4a4258',d='#2a2438'; return {near:[[-3,0,-3,6,1.2,6,c],[-2.2,1.2,-2.2,4.4,1,4.4,shade(c,1.12)],[-1.4,2.2,-1.4,2.8,0.5,2.8,d]],glow:[[-0.9,2.7,-0.9,1.8,0.1,1.8,'#ff7a1f']]}; }
/* a fire-flower, the only thing that blooms up here */
function w25dFireFlower(){ return {near:[[-0.4,0,-0.4,0.8,4,0.8,'#5a6a3a'],[0.4,1.4,-0.4,1.5,0.7,0.8,'#6f8046'],[-1.9,2.2,-0.4,1.5,0.7,0.8,'#6f8046']],
  glow:[[-1.5,4,-0.7,3,2.2,1.4,'#ff8a1f'],[-0.8,6.2,-0.6,1.6,1.3,1.2,W25_HOT],[-0.5,4.6,0.7,1,1,0.25,'#fff3a0']]}; }
function w25dFern(R){ const g='#4f8a5a',l='#7fb86a',t='#ffb347', b=[];
  for(const q of [[-1,0],[1,0],[-0.6,0.8],[0.6,-0.8],[0,0]]){ const h=3+R()*3; b.push([q[0]*1.2-0.4,0,q[1]*1.2-0.4,0.8,h,0.8,g],[q[0]*2.4-0.4,h,q[1]*2.4-0.4,0.8,1.6,0.8,l],[q[0]*3.5-0.4,h+0.9,q[1]*3.5-0.4,0.8,0.8,0.8,t]); }
  return b; }
function w25dRibs(){ const c='#e8e0d0',d='#bfb49e', b=[[-7,0,-0.6,14,1,1.2,c]]; for(let i=0;i<4;i++){ const x=-6+i*3.6; b.push([x,1,-0.5,1,5-i*0.7,1,c],[x,6-i*0.7,-0.5,2.6,1,1,d]); } return b; }
function w25dSkull(){ const c='#e8e0d0',d='#bfb49e'; return [[-2,0,-2,4,3.4,4,c],[-1.5,3.4,-1.6,3,0.8,3.2,c],[-1.3,1.4,2,0.9,1.2,0.15,INK],[0.4,1.4,2,0.9,1.2,0.15,INK],[-0.8,0,2,1.6,0.6,0.15,d],[-3,2.6,-0.5,1,1.6,1,d],[2,2.6,-0.5,1,1.6,1,d]]; }
/* a mine cart of glowing ore, inside the mountain */
function w25dCart(){ const c='#7a5a48',l='#a07a5c',k='#2c2630',r='#8a8aa3';
  return {near:[[-9,0,-3,18,0.3,0.5,r],[-9,0,2.5,18,0.3,0.5,r],[-7,0,-3.6,1,0.2,7.2,'#5a3c24'],[-1,0,-3.6,1,0.2,7.2,'#5a3c24'],[5,0,-3.6,1,0.2,7.2,'#5a3c24'],
      [-5,1.6,-3,10,4,6,c],[-5.4,5.2,-3.4,10.8,0.8,6.8,l],[-4.2,0.3,-3.4,2,2,0.8,k],[2.2,0.3,-3.4,2,2,0.8,k],[-4.2,0.3,2.6,2,2,0.8,k],[2.2,0.3,2.6,2,2,0.8,k],[-5,3,3,10,0.6,0.15,shade(c,0.7)]],
    glow:[[-3.6,6,-2,3,1.3,3,'#ffb02e'],[0.4,6,-1.4,2.6,1,2.8,'#ff7a1f'],[-1,6,0.6,1.6,1.6,1.6,W25_HOT]]}; }
function w25dLantern(){ const w='#6b4526',k='#3a3040'; return {near:[[-0.5,0,-0.5,1,12,1,w],[-1.2,0,-1.2,2.4,0.8,2.4,shade(w,0.75)],[-0.5,11,-0.5,4.2,1,1,w],[2.9,9.2,-0.2,0.4,1.8,0.4,k],[2.2,8.8,-0.9,1.8,0.5,1.8,k],[2.2,6,-0.9,1.8,0.4,1.8,k]],
  glow:[[2.4,6.4,-0.7,1.4,2.4,1.4,'#ffd23e']]}; }
/* a little pool of lava in a ring of rock */
function w25dPuddle(){ return {near:[[-4.8,0,-3.2,9.6,0.4,0.9,'#3a3248'],[-4.8,0,2.3,9.6,0.4,0.9,'#3a3248'],[-4.8,0,-2.3,0.9,0.4,4.6,'#3a3248'],[3.9,0,-2.3,0.9,0.4,4.6,'#3a3248']],
  glow:[[-3.9,0,-2.3,7.8,0.22,4.6,W25_LAVA],[-2.4,0.22,-1.3,3.6,0.06,2,W25_HOT]]}; }
/* a basalt column, six-sided as near as boxes go */
function w25dColumn(R){ const c=pick(R,['#3a3248','#332c42','#403852']), h=8+R()*14, b=[[-2,0,-1.4,4,h,2.8,c],[-1.4,0,-2,2.8,h,4,c],[-1.4,h,-1.4,2.8,0.4,2.8,shade(c,1.25)]];
  if(R()<0.6){ const h2=h*(0.5+R()*0.3); b.push([1.8,0,-1,2.6,h2,2.4,shade(c,0.9)],[1.8,h2,-1,2.6,0.4,2.4,shade(c,1.2)]); } return b; }

/* ---------- pieces of the far view (units: tiles) ---------- */
/* a jagged ridge: a row of rock columns across the level at one depth */
function w25fRidge(list,R,x0,x1,z,base,lo,hi,col){
  let h=lo+R()*(hi-lo), x=x0;
  while(x<x1){ const w=1.6+R()*3.2; h=clamp(h+(R()-0.5)*(hi-lo)*0.7,lo,hi); const hh=R()<0.16?h+(hi-lo)*0.45:h, c=shade(col,0.9+R()*0.22);
    list.push([x,base-40,z-2,w+0.1,40+hh,4,c]);
    if(R()<0.6) list.push([x+w*0.25,base+hh,z-1.5,w*0.5,0.5+R()*1.4,3,shade(c,1.12)]);
    x+=w; } }
/* a jagged peak standing alone on the plain, the tallest column in the middle; some bleed lava */
function w25fPeak(S,R,cx,z,base,top,w,col,fall){
  const n=3+((R()*4)|0);
  for(let i=0;i<n;i++){ const u=n>1?i/(n-1)*2-1:0, cw=w/n*(1.1+R()*0.5), h=(top-base)*(1-Math.abs(u)*0.75)*(0.75+R()*0.35), x=cx+u*w/2-cw/2, c=shade(col,0.88+R()*0.26);
    S.far.push([x,base-30,z-2-R(),cw,30+h,4,c],[x+cw*0.2,base+h,z-1.6,cw*0.5,0.4+R()*1.2,3,shade(c,1.14)]);
    if(fall&&i===(n>>1)) S.glowFar.push([x+cw*0.3,base,z+2.06,0.8,h*0.85,0.08,W25_LAVA],[x+cw*0.3+0.2,base,z+2.1,0.25,h*0.85,0.05,W25_HOT],[x+cw*0.3-1.2,base+0.05,z+2.1,3.2,0.25,1,'#ff8a1f']); }
}
/* the great cone: stepped slabs, a glowing crater, rivers of lava down its face, and smoke that climbs and swells */
function w25fCone(S,R,cx,z,base,top,hw,rivers,smoke){
  const far=S.far, gf=S.glowFar, n=Math.round((top-base)/1.1), step=(top-base)/n, prof=k=>5+hw*Math.pow(1-k/n,1.7);
  for(let k=0;k<n;k++){ const w=prof(k), y=base+step*k, c=mixc('#35263f','#5a2e3c',k/n);
    far.push([cx-w,y-(k?0:40),z-4,w*2,step+(k?0:40),8,k%2?c:shade(c,1.1)]); }
  const tw=prof(n-1);
  far.push([cx-tw-0.4,top-0.2,z-4.2,1.6,1.3,8.4,'#4a2c3c'],[cx+tw-1.2,top-0.2,z-4.2,1.6,0.9,8.4,'#4a2c3c']);
  gf.push([cx-tw+1.2,top-0.3,z-3,tw*2-2.4,0.6,6,'#ffa02e'],[cx-tw+2.2,top+0.3,z-2,tw*2-4.4,0.5,4,'#ffe14d']);
  S.soft.push([cx-tw,top+0.7,z-2.5,tw*2,1.6,3,'#d8581c'],[cx-tw+0.6,top+2.3,z-2.5,tw*2-0.6,1.6,3,'#93381f']);
  for(let i=0;i<rivers;i++){ const s=i%2?1:-1; let f=(0.08+R()*0.55)*s, px=null; const stop=Math.max(0,n-4-((R()*(n-3))|0));
    for(let k=n-1;k>=stop;k--){ const x=cx+prof(k)*f, y=base+step*k;
      gf.push([x-0.45,y,z+4.03,0.9,step,0.1,k%2?'#ff7a1f':'#ffa02e']);
      if(px!==null) gf.push([Math.min(x,px)-0.45,y+step-0.2,z+4.03,Math.abs(x-px)+0.9,0.4,0.14,'#ffb02e']);
      px=x; f+=(R()-0.5)*0.1; } }
  for(let i=0;i<9;i++){ const m=new T.Mesh(tmpGeo(voxGeo(cloudBoxes(R,i%2?smoke:shade(smoke,1.3)),1)),MAT.soft), ph=i/9; world.add(m);
    critters.push({tick(dt,time){ const u=(time*0.03+ph)%1, s=1.5+u*4.5; m.position.set(cx-2.6*s+u*u*24,top+0.6+u*26,z-1-u*3); m.scale.set(s,s,1); }}); }
}
/* a fall of lava down a cliff just behind the shelf */
function w25fFall(S,R,x,base,h){
  S.far.push([x-3.4,base-8,-10,6.8,8+h,3.4,W25_DARK],[x-4.6,base-8,-9.4,2.2,8+h*0.7,3,shade(W25_DARK,1.2)],[x+2.6,base-8,-9.2,2.4,8+h*0.55,2.8,shade(W25_DARK,1.15)],[x-2.2,base+h,-9.6,1.6,0.8,2.6,W25_DARK]);
  S.glowFar.push([x-0.9,base-0.4,-6.58,1.8,h+0.5,0.12,W25_LAVA],[x-0.5,base-0.4,-6.5,0.5,h+0.5,0.06,W25_HOT],[x+0.3,base+h*0.3,-6.5,0.3,h*0.5,0.06,'#ffe14d'],[x-1.6,base-0.45,-6.6,3.2,0.5,0.5,W25_HOT]);
  w25Lamp(x,base+2.5,-4.6,1.5,0xff6a1f,9);
}

/* ---------- the world's own creatures ---------- */
/* The Scorchling: a blob of lava with a crust on its back, which leaps out of the lava like an Emberling, again and
   again from the same spot. It is too hot to stomp, but unlike an Emberling it can be frozen, and a frozen one stays
   where it was, in mid-leap: a ledge in the air. */
function w25mScorch(){ const a='#3a2a36',l='#56404e',d='#2e222c'; return [[-2.6,0.6,-2.4,5.2,4.2,4.8,a],[-2,4.8,-1.8,4,1,3.6,l],[-3,1.4,-1.8,0.6,2.4,3.6,d],[2.4,1.4,-1.8,0.6,2.4,3.6,d],[-1.2,5.8,-1,2.4,0.8,2,shade(l,1.15)]]; }
function w25mScorchGlow(){ return [[-2.2,0,-2,4.4,0.8,4,'#ff6a14'],[-1.6,1.4,2.42,3.2,0.5,0.1,'#ff8a1f'],[-2.6,3.9,2.42,1,0.3,0.1,'#ffb02e'],[1.6,4.1,2.42,1,0.3,0.1,'#ffb02e'],
  [-1.7,2.4,2.45,1.1,1.1,0.12,'#ffe14d'],[0.6,2.4,2.45,1.1,1.1,0.12,'#ffe14d'],[-0.6,6.6,-0.6,1.2,1.4,1.2,'#ffb02e'],[-0.3,8,-0.3,0.6,0.7,0.6,'#ffe14d']]; }
defEnemy('magmaScorch',{h:0.8,fly:true,fireproof:true,
  init(e,d){ e.base=d.y-1.6; e.y=e.base; e.rise=(d.rise||5)+1.6; e.gap=d.gap||1.6; e.wait=(d.phase||0)+0.2+Math.random()*0.3; },
  mesh(){ const g=new T.Group(); g.add(vmesh('w25Scorch',w25mScorch),vmesh('w25ScorchG',w25mScorchGlow,MAT.glow)); return g; },
  box:e=>e.wait>0?null:[e.y,e.h], tick:leaper,
  anim(e,m,dt,time){ m.visible=e.wait<=0||e.frozen>0; if(e.frozen>0) return; m.rotation.z=e.vy<0?Math.PI*0.9:0; m.rotation.y=Math.sin(time*4+e.x)*0.5;
    if(m.visible){ m.position.y=e.y+(e.vy<0?0.8:0); glowAt(e.x,e.y+0.4,0.6,0xff6a1f,0.9,5); } }});

/* The Clinker: a lump of basalt on stubby feet, lava glowing in its cracks, plodding along and turning at ledges. A
   stomp cracks its crust off and out pops its core, small and hot and quick, which scurries away from the hero. Stomp
   the core too; left alone for five seconds it grows a new crust. */
function w25mClinker(){ const c='#4a4258',l='#5a5068',t='#6a6078',d='#2a2438'; return [[-3.6,0.8,-3,7.2,5.6,6,c],[-3,6.4,-2.6,6,1.2,5.2,l],[-2,7.6,-1.6,3,0.8,2.6,t],[-4,2,-2,0.6,3,4,shade(c,0.85)],[3.4,2.4,-2,0.6,2.6,4,shade(c,0.85)],
  [-3,0,-2,2.2,1,3,d],[0.8,0,-2,2.2,1,3,d],[-2.6,5.3,3,2,0.5,0.2,d],[0.6,5.3,3,2,0.5,0.2,d]]; }
function w25mClinkerGlow(){ const o='#ff6a14',y='#ffb02e'; return [[-2.4,1.6,3.02,0.4,2.6,0.1,o],[-2.4,4,3.02,2,0.4,0.1,o],[1,2.4,3.02,1.8,0.4,0.1,y],[1.6,2.8,3.02,0.4,2.4,0.1,y],[-3.62,2.4,-1,0.1,2.6,0.4,o],
  [-2,4.4,3.04,1.4,0.6,0.1,'#ffe14d'],[0.6,4.4,3.04,1.4,0.6,0.1,'#ffe14d'],[-1,1.4,3.04,2,0.4,0.1,'#ff8a1f']]; }
function w25mCore(){ return [[-2.2,0.6,-2.2,4.4,3.6,4.4,'#ff7a1f'],[-1.6,4.2,-1.6,3.2,0.8,3.2,'#ffb02e'],[-0.6,5,-0.6,1.2,0.8,1.2,'#ffe14d'],[-2,0,-1,1.4,0.6,2,'#c8400c'],[0.6,0,-1,1.4,0.6,2,'#c8400c'],
  [-1.4,2.2,2.22,0.8,1.1,0.1,INK],[0.6,2.2,2.22,0.8,1.1,0.1,INK],[-0.6,1.2,2.22,1.2,0.4,0.1,'#7a1a08']]; }
defEnemy('magmaClinker',{w:0.9,h:0.95,stomp:true,fireproof:true,
  init(e){ e.st=0; e.stT=0; e.vx=-1; },
  mesh(){ const g=new T.Group(), u=g.userData; u.crust=vmesh('w25Clinker',w25mClinker); u.seams=vmesh('w25ClinkerG',w25mClinkerGlow,MAT.glow); u.core=vmesh('w25Core',w25mCore,MAT.glow); u.core.visible=false; g.add(u.crust,u.seams,u.core); return g; },
  stomped(e){
    if(e.st===0){ e.st=1; e.stT=5; e.h=0.6; e.vx=(player.x<e.x?1:-1)*3.6; burst(e.x,e.y+0.6,'#4a4258',10,5,0.16,0.5); burst(e.x,e.y+0.5,'#ff8a1f',6,4,0.1,0.4,true); if(onScreen(e)){ soundAt(e.x); sfx.crumble(); } }
    else killEnemy(e,'squish'); },
  tick(e,dt){
    if(e.st===1){ e.stT-=dt; if(e.onGround&&Math.abs(e.vx)<3.6) e.vx=(player.x<e.x?1:-1)*3.6;
      if(e.stT<=0){ e.st=0; e.h=0.95; e.vx=sgn(e.vx)*1; puff(e.x,e.y+0.6,'#8a8090',6,0.22,0.6); if(onScreen(e)){ soundAt(e.x); sfx.pop(); } } }
    if(ledgeAhead(e)) e.vx=-e.vx; walk(e,dt); },
  anim(e,m,dt,time){ const u=m.userData, core=e.st===1; u.crust.visible=u.seams.visible=!core; u.core.visible=core;
    m.rotation.y=(e.vx<0?-1:1)*0.5;
    if(core){ m.position.y=e.y+Math.abs(Math.sin(time*16+e.x))*0.12; m.rotation.z=Math.sin(time*20)*0.12; if(e.stT<1.2&&Math.random()<dt*20) spawnPart(e.x,e.y+0.6,0,'#8a8090',0,1,0,0.4,0.1,-0.3); glowAt(e.x,e.y+0.4,0.6,0xff7a1f,0.8,4); }
    else { m.rotation.z=Math.sin(time*5+e.x)*0.06; m.position.y=e.y+Math.abs(Math.sin(time*5+e.x))*0.04; } }});

/* The Puffcone: a little volcano on legs. It stands its ground; when a hero comes within nine tiles it rumbles and
   smokes for most of a second, then lobs a blob of magma in an arc to land where the hero stands, and cools off for a
   while. Its rim is cool enough to stomp at any time. */
function w25mCone(){ const a='#4a4258',b='#3e3650',d='#2a2438'; return [[-4,0.8,-4,8,2,8,a],[-3.2,2.8,-3.2,6.4,2,6.4,b],[-2.4,4.8,-2.4,4.8,1.6,4.8,a],[-1.8,6.4,-1.8,3.6,0.6,3.6,d],
  [-3.4,0,-2,1.6,0.8,2.4,d],[1.8,0,-2,1.6,0.8,2.4,d],[-2.6,3,3.22,1.6,1.6,0.12,WHITE],[0.8,3,3.22,1.6,1.6,0.12,WHITE],[-2,3.2,3.3,0.8,1,0.1,INK],[1.4,3.2,3.3,0.8,1,0.1,INK],[-2.8,4.6,3.24,2,0.4,0.1,d],[0.8,4.6,3.24,2,0.4,0.1,d]]; }
function w25mConeGlow(){ return [[-1.2,6.6,-1.2,2.4,0.5,2.4,'#ff8a1f'],[-0.6,7.1,-0.6,1.2,0.3,1.2,'#ffe14d'],[0.2,5.2,2.42,0.5,1.4,0.1,'#ff6a14'],[-1.4,4.8,2.42,0.5,1.8,0.1,'#ff8a1f'],[-1.2,1.4,4.02,2.4,0.6,0.1,'#ff6a14']]; }
function w25mBlob(){ return [[-2.4,-2.4,-2.4,4.8,4.8,4.8,'#ff7a1f'],[-1.8,-2.8,-1.8,3.6,5.6,3.6,'#ff9a2e'],[-1,-1,2.4,2,2,0.3,'#ffe14d'],[-0.6,2.6,-0.6,1.2,0.8,1.2,'#ffe14d']]; }
defEnemy('magmaCone',{w:1,h:1,stomp:true,fireproof:true,
  init(e){ e.st=0; e.stT=0; e.cool=1; e.dir=-1; },
  mesh(){ const g=new T.Group(); g.add(vmesh('w25Cone',w25mCone),vmesh('w25ConeG',w25mConeGlow,MAT.glow)); return g; },
  tick(e,dt){ const p=player; e.vx=0; walk(e,dt); e.cool-=dt; e.stT-=dt; if(Math.abs(p.x-e.x)>0.3) e.dir=p.x<e.x?-1:1;
    if(e.st===0){ if(e.cool<=0&&!p.dead&&Math.abs(p.x-e.x)<9&&Math.abs(p.y-e.y)<6&&onScreen(e)){ e.st=1; e.stT=0.8; soundAt(e.x); sfx.crackle(); } return; }
    if(Math.random()<dt*10) spawnPart(e.x+(Math.random()-0.5)*0.3,e.y+1,0,'#6a6070',(Math.random()-0.5)*0.4,1.4,0,0.7,0.16,-0.4);
    if(e.stT<=0){ e.st=0; e.cool=2.6;
      const vy=10, g=18, y0=e.y+1, dy=y0-(p.y+0.4), t=(vy+Math.sqrt(Math.max(0,vy*vy+2*g*dy)))/g;
      throwAt(e.x,y0,clamp((p.x-e.x)/t,-6,6),vy,w25mBlob,'w25Blob',{g,r:0.34,glow:true,col:'#ff8a1f'});
      if(onScreen(e)){ soundAt(e.x); sfx.spit(); } } },
  anim(e,m,dt,time){ m.rotation.y=e.dir*0.45; if(e.st===1){ m.position.x=e.x+Math.sin(time*55)*0.05; m.scale.set(1,1+Math.sin(time*30)*0.06,1); } else m.scale.set(1,1,1); }});

/* skins for shared monsters: rollers are boulders of molten rock, Clonks are slabs of basalt with a temper */
function w25mRoller(){ const a='#3a2a36',o='#ff7a1f',y='#ffc23e'; return [[-3.2,-3.2,-3.2,6.4,6.4,6.4,a],[-3.8,-2.4,-2.4,7.6,4.8,4.8,a],[-2.4,-3.8,-2.4,4.8,7.6,4.8,a],[-2.4,-2.4,-3.8,4.8,4.8,7.6,a],
  [-3.9,-0.3,-2,0.2,0.6,4,o],[3.7,-1.8,-1,0.2,3,0.6,o],[-2,-0.4,3.7,4,0.5,0.2,y],[-0.3,-2.4,3.7,0.6,4,0.2,o],[-1.4,3.7,-1.4,2.8,0.2,0.6,y],[-1,-3.9,-0.4,2,0.2,2,o]]; }
function w25mClonk(){ const c='#3a3248',l='#5a5068',d='#241c2e',o='#ff6a14'; return [[-8,0,-5,16,16,10,c],[-8,15,-5,16,1,10.1,l],[-8,0,5,16,1,0.2,d],[-8,0,5,1,16,0.2,l],[7,0,5,1,16,0.2,d],
  [-5,7,5,3.4,3,0.3,WHITE],[1.6,7,5,3.4,3,0.3,WHITE],[-3.8,7.4,5.3,1.6,1.8,0.2,INK],[2.6,7.4,5.3,1.6,1.8,0.2,INK],[-5.6,10.4,5.1,4.4,1,0.4,d],[1.2,10.4,5.1,4.4,1,0.4,d],
  [-4,2.6,5.1,8,1.4,0.3,o],[-3,2.6,5.3,1,0.8,0.1,'#ffe14d'],[1,2.6,5.3,1,0.8,0.1,'#ffe14d'],[-7.9,4,5.1,2,0.4,0.2,o],[5,12,5.1,2.4,0.4,0.2,o],[5.4,9,5.1,0.4,3,0.2,o]]; }

/* ---------- Sir Scorchalot, the world's boss ---------- */
/* a knight in armour of cooling lava: basalt plates with molten seams, a visor that burns, a plume of flame */
function w25bKnight(){ const a='#3a3046',l='#5a4e66',d='#241c2e',k='#140e18'; return [
  [-2.8,0,-1.8,2.2,4.4,3.6,a],[0.6,0,-1.8,2.2,4.4,3.6,a],[-3,0,-2,2.6,1.2,4.8,d],[0.4,0,-2,2.6,1.2,4.8,d],[-2.9,2.4,1.8,2.4,1.2,0.3,l],[0.5,2.4,1.8,2.4,1.2,0.3,l],
  [-3.6,4.2,-2.4,7.2,1.4,4.8,d],[-3.4,5.4,-2.2,6.8,4.6,4.4,a],[-2.8,5.8,2.2,5.6,3.8,0.5,l],[-0.4,6,2.7,0.8,3.4,0.3,a],
  [-5.2,8.4,-2.4,2.4,1.8,4.8,l],[2.8,8.4,-2.4,2.4,1.8,4.8,l],[-5,5,-1,1.6,3.4,2,a],[-5.2,4.2,-1.2,2,1,2.4,d],
  [-2,10,-1.8,4,0.6,3.6,d],[-2.4,10.6,-2.2,4.8,3.8,4.4,a],[-2,14.4,-1.8,4,0.8,3.6,l],[-2.2,11,2.2,4.4,2.6,0.4,l],[-1.8,12.2,2.62,3.6,0.6,0.1,k],[-0.4,15.2,-1.2,0.8,0.6,2.4,d],
  [-1.2,11.2,2.62,0.4,0.4,0.1,k],[-0.2,11.2,2.62,0.4,0.4,0.1,k],[0.8,11.2,2.62,0.4,0.4,0.1,k]]; }
function w25bKnightGlow(){ const o='#ff6a14',y='#ff8a1f'; return [
  [-1.6,12.3,2.7,1.2,0.4,0.1,'#ffe14d'],[0.4,12.3,2.7,1.2,0.4,0.1,'#ffe14d'],
  [-2.4,7.4,2.72,1.6,0.3,0.1,o],[-1,7.4,2.72,0.3,1.6,0.1,o],[1,6.4,2.72,1.4,0.3,0.1,y],[1.4,6.4,2.72,0.3,2.2,0.1,y],[-2.6,6.2,2.72,0.3,1.2,0.1,y],
  [-2.4,1.4,1.82,0.3,1,0.1,o],[1.4,1.6,1.82,0.3,0.8,0.1,o],[-5.22,8.9,0,0.1,0.3,2,o],[5.22,8.9,-1,0.1,0.3,2,o],
  [-0.5,15.8,-1.4,1,1.6,2.8,'#ff8a1f'],[-0.4,17.4,-1,0.8,1.2,2,'#ffb02e'],[-0.3,18.6,-0.6,0.6,0.8,1.2,'#ffe14d']]; }
/* his mace, a great ladle full of lava, held from the shoulder: the arm hangs down, the handle stands up */
function w25bMace(){ const a='#3a3046',d='#241c2e',i='#5a5060',l='#7a7088'; return [[-0.8,-3.6,-0.8,1.6,3.6,1.6,a],[-1,-4.6,-1,2,1.2,2,d],[-0.3,-4.4,-0.3,0.6,11,0.6,'#6a4a3a'],
  [-2.4,6.6,-2.4,4.8,0.8,4.8,i],[-2.4,7.4,-2.4,0.8,1.8,4.8,i],[1.6,7.4,-2.4,0.8,1.8,4.8,i],[-1.6,7.4,-2.4,3.2,1.8,0.8,i],[-1.6,7.4,1.6,3.2,1.8,0.8,i],
  [-3,8,-0.4,0.6,0.8,0.8,l],[2.4,8,-0.4,0.6,0.8,0.8,l],[-0.4,8,-3,0.8,0.8,0.6,l],[-0.4,8,2.4,0.8,0.8,0.6,l]]; }
function w25bMaceGlow(){ return [[-1.6,7.4,-1.6,3.2,1.4,3.2,'#ff8a1f'],[-1,8.8,-1,2,0.2,2,'#ffe14d']]; }
function w25mMagmaBall(){ return [[-2.8,-2.8,-2.8,5.6,5.6,5.6,'#ff7a1f'],[-2.2,-3.2,-2.2,4.4,6.4,4.4,'#ff9a2e'],[-3.2,-2.2,-2.2,6.4,4.4,4.4,'#ff8a1f'],[-1,0,2.8,2,2,0.3,'#ffe14d'],[-1.6,-2.6,2.6,1.4,1,0.3,'#3a2a36']]; }
const W25_KNIGHT=1.6;
/* He strides at the hero and stops a few tiles short. Then, by turns: he winds his ladle back over his shoulder (it
   flares), and brings it down on the floor in front of him, sending a shockwave both ways to be jumped; or he dips it
   and flings three blobs of magma in high arcs, the first at the hero; and every fourth time he stamps, his visor
   blazing, and charges the length of the arena, low, trailing sparks, to be jumped. He hits the wall, his armour
   overheats and he must sit down to cool, steaming and dark, for a good two seconds: stomp him then. Once he is
   hurt he goes faster, and when he is down to his last stomps he charges every third time and flings four blobs. */
defBoss('scorchalot','Sir Scorchalot','Sir Scorchalot cools to plain grey rock from plume to boots, and clanks off down into the crater to sulk. The mountain grumbles, and goes back to sleep.',{
  init(e,d){ bossInit(e,d); e.w=1.9; e.h=2.9; e.st='idle'; e.stT=1.2; e.k=0; e.dir=-1; e.spiky=true; e.thrown=0; },
  mesh(){ const g=new T.Group(), q=new T.Group(), u=g.userData, arm=new T.Group();
    u.body=vmesh('w25Knight',w25bKnight); u.glow=vmesh('w25KnightG',w25bKnightGlow,MAT.glow); u.mace=vmesh('w25Mace',w25bMace); u.maceG=vmesh('w25MaceG',w25bMaceGlow,MAT.glow);
    arm.add(u.mace,u.maceG); arm.position.set(4.2*S8,8.8*S8,0); u.arm=arm; q.add(u.body,u.glow,arm); q.scale.setScalar(W25_KNIGHT); g.add(q); return g; },
  box:e=>[e.y,e.st==='charge'?2.1:e.st==='cool'?1.9:e.h],
  tick(e,dt){ const p=player, rage=(e.hp0-e.hp)/e.hp0, fast=1+rage*0.6; e.inv=Math.max(0,e.inv-dt); e.stT-=dt;
    if(e.st==='walk'&&e.stT>50) e.st='idle';
    e.spiky=e.st!=='cool';
    const face=()=>{ if(Math.abs(p.x-e.x)>0.4) e.dir=p.x<e.x?-1:1; };
    const pattern=rage>=0.5?['slam','lob','charge']:['slam','lob','slam','charge'];
    if(e.st==='idle'){ e.vx=0; face(); if(e.stT<=0&&e.onGround){ e.st='walk'; e.stT=1.5; } }
    else if(e.st==='walk'){ face(); const next=pattern[e.k%pattern.length];
      e.vx=Math.abs(p.x-e.x)>3.4&&next!=='charge'?e.dir*2.3*fast:0;
      if(e.stT<=0||e.vx===0){ e.vx=0; e.k++;
        if(next==='slam'){ e.st='raise'; e.stT=0.75/fast+0.1; soundAt(e.x); sfx.bossRoar(); }
        else if(next==='lob'){ e.st='scoop'; e.stT=0.7/fast+0.1; soundAt(e.x); sfx.crackle(); }
        else { e.st='paw'; e.stT=0.9; soundAt(e.x); sfx.bossRoar(); } } }
    else if(e.st==='raise'){ e.vx=0; if(e.stT<=0){ e.st='slam'; e.stT=0.16; } }
    else if(e.st==='slam'){ e.vx=0; if(e.stT<=0){ const x=clamp(e.x+e.dir*1.9,e.x0+0.6,e.x1-0.6);
        shockwave(x,e.y); shake(0.3); soundAt(e.x); sfx.thud(); burst(x,e.y+0.3,'#ff8a1f',12,6,0.14,0.5,true); dust(x,e.y,4,-1); dust(x,e.y,4,1);
        e.st='recover'; e.stT=0.7/fast; } }
    else if(e.st==='scoop'){ e.vx=0; face(); if(e.stT<=0){ e.st='lob'; e.stT=0; e.thrown=0; } }
    else if(e.st==='lob'){ e.vx=0;
      if(e.stT<=0){ const n=rage>=0.5?4:3, i=e.thrown, sx=e.x+e.dir*0.9, sy=e.y+3.3, vy=10, g=18, dy=sy-(p.y+0.4), t=(vy+Math.sqrt(Math.max(0,vy*vy+2*g*dy)))/g;
        const tx=i===0?p.x:clamp(p.x+(i%2?-1:1)*(2+i*1.2),e.x0+1,e.x1-1);
        throwAt(sx,sy,clamp((tx-sx)/t,-10,10),vy,w25mMagmaBall,'w25Ball',{g,r:0.42,glow:true,col:'#ff8a1f'});
        soundAt(e.x); sfx.spit(); e.thrown++; e.stT=0.3; if(e.thrown>=n){ e.st='recover'; e.stT=0.8/fast; } } }
    else if(e.st==='recover'){ e.vx=0; if(e.stT<=0){ e.st='walk'; e.stT=1.4; } }
    else if(e.st==='paw'){ e.vx=0; face(); if(Math.random()<dt*14) dust(e.x-e.dir*0.8,e.y,1,-e.dir);
      if(e.stT<=0){ e.st='charge'; e.vx=e.dir*(7.5+rage*2.5); } }
    else if(e.st==='cool'){ e.vx=0; if(Math.random()<dt*14) spawnPart(e.x+(Math.random()-0.5)*1.6,e.y+1.6+Math.random(),0,'#e8e0ec',(Math.random()-0.5)*0.5,1.8,0,0.8,0.2,-0.6);
      if(e.stT<=0){ e.st='idle'; e.stT=0.5; e.k=0; } }
    else if(e.st==='huff'){ e.vx=0; if(e.stT<=0){ e.st='idle'; e.stT=0.4; e.k=0; } }
    bossMove(e,dt);
    if(e.st==='charge'){ if(Math.random()<dt*40) spawnPart(e.x-e.dir*0.9,e.y+0.3+Math.random()*0.8,0,pick(Math.random,['#ff8a1f','#ffc23e','#ff6a14']),-e.dir*1.5,1.2,0,0.5,0.14,-0.6,true);
      if(e.wall){ e.vx=0; shake(0.4); soundAt(e.x); sfx.thud(); ripple(e.x,e.y+1,0.02,0.5,0.5); burst(e.x+e.dir,e.y+1.5,'#ff8a1f',10,5,0.16,0.5,true);
        e.st='cool'; e.stT=Math.max(1.9,2.7-rage*0.8); soundAt(e.x); sfx.fire(); } } },
  hurt(e){ e.st='huff'; e.stT=0.9; e.vx=0; e.dir=player.x<e.x?-1:1; },
  anim(e,m,dt,time){ const u=m.userData, q=m.children[0], st=e.st;
    const atk=st==='raise'||st==='slam'||st==='recover'||st==='paw'||st==='charge'||st==='scoop'||st==='lob';
    q.rotation.y=(e.dir||-1)*(atk?1.1:0.6);
    const step=st==='walk'&&e.vx?Math.sin(time*9):0;
    q.position.y=st==='cool'?-0.55:st==='charge'?-0.2:Math.abs(step)*0.06;
    q.rotation.x=st==='charge'?0.35:st==='cool'?0.15:0; q.rotation.z=st==='charge'?0:step*0.05+(st==='huff'?Math.sin(time*25)*0.06:0);
    u.arm.rotation.x=st==='raise'?-1.1-Math.sin(time*30)*0.05:st==='slam'||st==='recover'?2.1:st==='scoop'?1.3:st==='lob'?-0.9:st==='paw'||st==='charge'?1.45:st==='cool'?2.4:-0.35+step*0.1;
    u.glow.visible=st!=='cool'||(e.stT<0.5&&((time*12|0)%2===0));
    u.maceG.visible=st!=='cool';
    if(st==='raise'||st==='paw'){ if(Math.random()<dt*20) spawnPart(e.x+(Math.random()-0.5)*1.2,e.y+3.2,0,'#ffc23e',0,2,0,0.4,0.12,-0.3,true); }
    if(st!=='cool') glowAt(e.x,e.y+2.4,1.2,0xff7a2a,st==='raise'||st==='paw'?1.8:1.1,7);
    if(st==='cool') bossStars(e,time);
    bossBlink(e,m,time); }});

/* ---------- the theme ---------- */
THEMES.magma={ music:'magma', air:'embers', w25:0,
  /* 25-1: the foothills at dusk */
  sky:['#2a1440','#d0482a','#ffc85a'], skyMid:0.8, glowCol:0xff8a3a, sunGlow:0.9,
  fog:0x8a3238, fogNear:14, fogFar:180,
  hemiSky:0xb8a8d8, hemiGround:0xff7a3a, hemiI:0.64, sunI:0.5, sunCol:0xffc890, sunDir:[-0.5,0.6,0.55],
  top:'#857f8e', topS:['#96909e','#76707f','#a39da9','#6a6474'], dirt:W25_ROCK, dirtS:['#3a3046','#241d2e','#43364f'], cap:'#6f6977', capL:'#a29caa', capD:'#ff7a1f',
  brick:['#b5523a','#6e2a22','#e08660'], hard:['#5c5878','#8f8ab8','#35314d'], pipe:['#6f8fd8','#b8ccff','#4560a8','#1c2548'],
  semi:'slab', semiCols:['#5a5068','#7a7090','#2e2638'], plat:['#cfc8d8','#d0603a'], dust:'#cfc6d0', back:-6, fringe:['#5d5766','#8a8492','#c8582a'],
  liquid:{kind:'lava',a:'#ff5a14',b:'#ffe14d',op:1,mask:0.3,flow:0.35},
  geyser:['#d8d0dc','#ffffff'], crack:['#4a4258','#6a6078','#2a2438'], rope:['#4a4452','#2e2838','#ff8a1f'], bumper:['#3a3248','#ff8a1f','#ffe14d'],
  cart:['#7a5a48','#a07a5c','#2c2630'], rail:['#8a8aa3','#5a3c24'], rollerCol:'#ff8a1f', door:['#3a3248','#7a5a48','#ffb02e'],
  skins:{roller:w25mRoller,clonk:w25mClonk},
  disc:['#ff5a2a','#ffb347','#7a1408'], discY:9.5, bloom:1, hi:0.1, vig:0.5, haze:0.0009, cloudTint:'#5a2c3c', smoke:'#3a2838', embers:70,
  grade:{shadow:[0.96,0.92,1.08],high:[1.08,1.0,0.92]},
  looks:[null,
    /* 25-2: the lava lake under a red sky */
    {w25:1, sky:['#3a0f1f','#d83a1c','#ffa03a'], skyMid:0.82, fog:0x8a2a1c, glowCol:0xff6a2a, hemiSky:0xc8a0b8, hemiGround:0xff6a2a, sunCol:0xffb080,
      liquid:{kind:'lava',a:'#d9400c',b:'#ffa530',op:1,mask:0.62,flow:0.3,far:150}, disc:['#ff3a1a','#ff8a3a','#6a0c06'], discY:8, cloudTint:'#6a2428', embers:110},
    /* 25-3: inside the mountain */
    {w25:2, sky:['#1a0a1c','#c8401c','#ffb04a'], fog:0x1a0f1c, fogNear:10, fogFar:70, hemiSky:0x7a6aa8, hemiGround:0xff6a2a, hemiI:0.52, sunI:0.36, sunCol:0xffb070, sunDir:[-0.2,0.5,0.84],
      disc:null, bloom:1.1, vig:0.62, cloudTint:'#3a1c28', embers:60, air:'drips'},
    /* 25-4: the eruption */
    {w25:3, sky:['#8a2410','#ff7a1a','#ffe070'], fog:0xd8581c, glowCol:0xffc04a, hemiSky:0xffc8a0, hemiGround:0xff5a1a, hemiI:0.68, sunI:0.55, sunCol:0xffa050,
      disc:null, cloudTint:'#5a2420', smoke:'#4a2a2c', embers:230, haze:0.0014, air:'wind'},
    /* 25-5: the crater rim at night */
    {w25:4, sky:['#07061a','#2a1240','#b83a2a'], skyMid:0.78, fog:0x3a1428, glowCol:0xff5a2a, stars:0.9, hemiSky:0x8a88d8, hemiGround:0xff6a2a, hemiI:0.64, sunI:0.46, sunCol:0xc8b8ff,
      disc:null, cloudTint:'#2a1c38', smoke:'#2c2238', embers:95, grade:{shadow:[0.9,0.92,1.14],high:[1.08,1.0,0.94]}}],
  /* The far view: the cone and its smoke, ridges at three depths, a plain of dark rock crossed by rivers of lava (or a
     lake of it), basalt columns and spires close behind the shelf, cinder birds, and embers and ash in the air. Inside
     the mountain: a wall of rock veined with lava, timber props, lanterns and a few cold crystals. */
  scenery(S,R){
    const W=S.W, far=S.far, gf=S.glowFar, look=S.TH.w25, L0=S.L, t=L0.tiles, cave=look===2, gy=cave?(L0.roof||S.H)-2:0, cone=L0.cone===undefined?0.6:L0.cone;
    w25Vents.length=0;
    if(cave){
      /* the back wall, its strata and bulges, veins of lava and a few cold crystals */
      const roof=gy+2, wc='#261d30';
      far.push([-30,-10,-12,W+60,roof+10,5.6,wc]);
      for(let y=0.4;y<roof-1.5;y+=1.3+R()*2.2){ let x=-20; while(x<W+20){ const w=5+R()*13; if(R()<0.62) far.push([x,y,-6.7,w,0.5+R()*1.1,0.5,shade(wc,1.12+R()*0.3)]); x+=w+R()*5; } }
      for(let i=0;i<W*roof/26;i++){ const x=R()*W, y=R()*(roof-3), s=1+R()*2.4; far.push([x,y,-7,s*1.3,s,0.9,shade(wc,0.8+R()*0.5)]); }
      for(let i=0;i<W*roof/90;i++){ let x=R()*W, y=1+R()*(roof-4); const c=R()<0.5?'#ff6a14':'#ff8a1f';
        for(let k=0;k<5+R()*5;k++){ const len=0.6+R()*1.8; if(k%2){ gf.push([x,y,-6.38,0.16,len,0.05,c]); y+=len; } else { const d=R()<0.5?-1:1; gf.push([d>0?x:x-len,y,-6.38,len+0.16,0.16,0.05,c]); x+=d*len; } if(y>roof-1) break; } }
      for(let i=0;i<W*roof/120;i++){ const x=R()*W, y=R()*(roof-3), c=pick(R,['#6a58d8','#4a78d0','#8a5ad0']);
        gf.push([x,y,-6.4,0.3,0.9+R()*0.6,0.2,c],[x+0.35,y,-6.4,0.25,0.5+R()*0.4,0.2,shade(c,0.8)],[x-0.3,y,-6.4,0.22,0.4,0.2,shade(c,0.8)]); }
      /* props under the ledges: posts and beams, lanterns on chains, teeth of stone */
      for(let x=2;x<W-2;x++) for(let y=2;y<roof-2;y++){ const k=y*W+x; if((t[k]!==GROUND&&t[k]!==HARD)||t[k-W]===GROUND||t[k-W]===HARD) continue;
        if(t[k-W]===AIR&&R()<0.3){ const len=0.4+R()*1.5; far.push([x+R()*0.5,y-len,-1.7-R()*4,0.5,len,0.5,shade(wc,1.3)]); }
        if(x%11===6&&t[k-W]===AIR&&t[k-2*W]===AIR){ far.push([x+0.45,y-1.3,-3.05,0.1,1.3,0.1,'#3a3040'],[x+0.25,y-1.45,-3.25,0.5,0.15,0.5,'#3a3040']); gf.push([x+0.3,y-1.95,-3.2,0.4,0.5,0.4,'#ffd23e']); w25Lamp(x+0.5,y-1.8,-2.2,1.25,0xffb04a,8.5); } }
      for(let y=4;y<roof;y+=8) w25Lamp(W*0.3+(y%16?6:-6),y,-4.4,1.3,0xff6a1f,9);
    }
    /* the land behind the shelf; rivers of lava running back from every pit */
    if(look!==1) far.push([-90,gy-12,-190,W+180,13.4,cave?178:184,'#35283f']);
    if(!cave&&look!==1) for(let x=1;x<W-1;x++){ if(t[x]!==AIR||t[W+x]!==AIR) continue; let x1=x; while(x1<W-2&&t[x1+1]===AIR&&t[W+x1+1]===AIR) x1++;
      let px=(x+x1+1)/2, pw=Math.min(x1-x+1,4), z=-6;
      for(let k=0;k<5;k++){ const len=4+k*2.5; (k?S.soft:gf).push([px-pw/2,1.41,z-len,pw,0.05,len+0.3,k?'#e8540f':'#ff6a14']); z-=len; px+=(R()-0.5)*2.2; pw=Math.max(0.6,pw*0.55); }
      w25Lamp((x+x1+1)/2,2.3,-1.8,1.1,0xff6a1f,8); x=x1; }
    /* lone peaks on the plain, nearer ones darker, some bleeding lava; a ridge along the horizon; rivers from the cone */
    for(let x=-80;x<W+80;x+=13+R()*18){ const z=-20-R()*78, k=(-z-20)/78; w25fPeak(S,R,x,z,gy,gy+2+R()*2.6+k*3.6,6+R()*7+k*9,mixc('#2f2238','#5c3a54',k),R()<0.4); }
    w25fRidge(far,R,-230,W+230,-138,gy,2,6.5,'#5a3a50');
    if(look!==1) for(let i=0;i<W/50;i++){ let px=W*cone+(R()-0.5)*80, pw=0.7; for(let k=0;k<8;k++){ const nx=px+(R()-0.5)*7+(i*50-px)*0.12;
      S.soft.push([px-pw/2,gy+1.43,-92+k*9,pw,0.05,9.2,'#e8540f'],[Math.min(px,nx)-pw/2,gy+1.43,-92+k*9+8.6,Math.abs(nx-px)+pw,0.05,pw,'#e8540f']); px=nx; pw*=1.1; } }
    /* basalt columns and split spires close behind the shelf */
    for(let x=-12;x<W+12;x+=4+R()*7){ const z=-8-R()*6, h=1+R()*3, w=0.9+R()*1.3, c=pick(R,['#2b2542','#332a48','#262038']);
      if(R()<0.4){ for(let j=0;j<3+R()*4;j++){ const cw=0.5+R()*0.4, ch=h*(0.6+R()*0.9); far.push([x+j*0.55,gy-1,z+R()*0.4,cw,ch+1,cw,shade(c,0.9+R()*0.3)],[x+j*0.55+0.05,gy+ch,z+0.05,cw-0.1,0.12,cw-0.1,shade(c,1.4)]); } continue; }
      far.push([x,gy-1,z,w,h+1,w,c],[x+w*0.2,gy+h,z+0.15,w*0.6,h*0.3,w*0.6,shade(c,1.3)],[x-w*0.7,gy-1,z+0.3,w*0.8,1+h*0.45,w*0.8,shade(c,0.9)]);
      if(R()<0.3){ gf.push([x+w*0.3,gy+h*0.2,z+w+0.02,0.14,h*0.5,0.05,'#ff8a1f'],[x+w*0.3,gy+h*0.5,z+w+0.02,w*0.5,0.14,0.05,W25_HOT]); } }
    for(const x of (cave?[]:(L0.falls||[]))) w25fFall(S,R,x,1.3,8+R()*2);
    /* the mountain itself */
    const cy=gy+(look===0?10:look===3?12.5:11.5);
    w25fCone(S,R,W*cone,-96,gy-1,cy,look===0?40:48,look===3?9:look===4?7:5,S.TH.smoke);
    /* in the eruption the crater throws rocks */
    if(look===3) for(let i=0;i<7;i++){ const m=new T.Mesh(geo('w25bomb',()=>[[-0.6,-0.6,-0.6,1.2,1.2,1.2,'#ffa02e'],[-0.35,-0.35,0.6,0.7,0.7,0.2,'#fff3a0']],1),MAT.glow), ph=R()*6, vx=(R()-0.5)*16, vy=10+R()*8, T0=3+R()*2.6, cx=W*cone;
      world.add(m); critters.push({tick(dt,time){ const u=(time+ph)%T0; m.position.set(cx+vx*u,cy+vy*u-5*u*u,-93); m.rotation.z=time*3; }}); }
    /* what is left of the moon hangs over the rim at night */
    if(look===4){ const c='#c4cbf0',d='#99a1d0', m=new T.Mesh(tmpGeo(voxGeo([[-3,-1.5,0,3.4,3,1,c],[-2.5,-2.5,0,3.2,5,1,c],[-1.5,-3,0,2.4,6,1,c],[0.9,-2.6,0,1,2.2,1,c],[0.4,0.6,0,0.9,1.6,1,c],
        [-1.8,0.4,1,1.2,1.2,0.1,d],[-0.6,-1.8,1,0.9,0.9,0.1,d],[-2.3,-1.2,1,0.6,0.6,0.1,d],
        [2.6,1.4,0,1.3,1.3,1,c],[3.2,-1.6,0,1.6,1.4,1,c],[4.6,0.2,0,0.9,0.9,1,d],[5.6,2,0,0.6,0.6,1,c],[5.4,-2.6,0,0.7,0.7,1,d],[6.8,-0.6,0,0.5,0.5,1,c]],1)),new T.MeshBasicMaterial({vertexColors:true,fog:false}));
      m.material.userData.tmp=true; world.add(m); critters.push({tick(dt,time){ m.position.set(camX-viewHalfW*1.7,camY*0.5+9.4,-74); m.rotation.z=Math.sin(time*0.3)*0.04; }}); }
    /* cinder birds cross the sky */
    if(!cave) for(let i=0;i<Math.ceil(W/60);i++){ const k='#2a1c2c', g=new T.Group(), wl=new T.Mesh(geo('w25wingL',()=>[[-4,0,-0.8,4,0.5,1.6,k],[-5.2,0,-0.5,1.2,0.4,1,'#ff7a1f']]),MAT.soft), wr=new T.Mesh(geo('w25wingR',()=>[[0,0,-0.8,4,0.5,1.6,k],[4,0,-0.5,1.2,0.4,1,'#ff7a1f']]),MAT.soft);
      g.add(new T.Mesh(geo('w25bird',()=>[[-0.8,-0.5,-2,1.6,1.1,4,k],[-0.4,-0.1,2,0.8,0.5,0.9,'#ffb02e']]),MAT.soft),wl,wr);
      const z=-9-R()*14, y0=gy+9+R()*4, v=1.4+R()*1.4, ph=R()*9; g.position.set(R()*W,y0,z); g.rotation.y=Math.PI/2; world.add(g);
      critters.push({tick(dt,time){ g.position.x+=v*dt; if(g.position.x>W+30) g.position.x=-30; g.position.y=y0+Math.sin(time*0.7+ph)*0.8; const f=Math.sin(time*7+ph)*0.6; wl.rotation.z=-f; wr.rotation.z=f; }}); }
    for(let x=-50;x<W+50;x+=11+R()*13) S.addCloud(x,gy+9.5+R()*8,-30-R()*38,R,S.TH.cloudTint);
    if(S.TH.disc) skyDisc(S.TH.disc,null,S.TH.discY);
    /* embers rising, and ash drifting down */
    const tall=Math.max(1,S.H/22);
    S.addWeather('ember',{n:Math.round(S.TH.embers*tall)});
    S.addWeather('dust',{n:Math.round(50*tall),size:[0.08,0.08],vel:[0.4,-0.45,0],cols:['#8a8290','#6a6474','#b0a8b4'],op:0.75});
    /* steam from the vent mounds */
    critters.push({tick(dt,time){
      for(const v of w25Vents) if(Math.abs(v[0]-camX)<viewHalfW+2&&Math.abs(v[1]-camY)<9&&Math.random()<dt*2.4) spawnPart(v[0]+(Math.random()-0.5)*0.2,v[1],v[2],'#d8d0dc',(Math.random()-0.5)*0.3,0.9+Math.random()*0.6,0,1.3,0.13+Math.random()*0.08,-0.6);
    }});
  },
  /* On the rock: charred trees, obsidian spikes, basalt columns, split boulders, vents and bones at the back; cinders
     along the lip. Inside the mountain: lantern posts, mine carts, crystals. */
  decor(S,D,R){
    const r=R(), y=D.ty*8, cave=S.TH.w25===2&&D.ty<(S.L.roof||99)-1;
    if(S.L.goal&&S.L.goal.y>2&&D.x>=S.L.goal.x+3&&D.x<=S.L.goal.x+10) return;
    if(cave){
      if(r<0.045&&D.free(3)&&D.open){ const x=D.jx(), z=D.zb(2.4,4.6); w25Put2(S,w25dLantern(),x,y,z); w25Lamp(x/8+0.4,D.ty+0.95,z/8+0.6,1.3,0xffb04a,8.5); }
      else if(r<0.085&&D.free(2)&&D.open) w25Put2(S,w25dCart(),D.jx(),y,D.zb(3,4.6));
      else if(r<0.17) put(S.near,dRock(pick(R,['#4a4258','#3a3248','#5a5068'])),D.jx(),y,D.zb(1.2,5.2));
      else if(r<0.23) put(S.glow,dCrystal(pick(R,['#6a58d8','#4a78d0','#8a5ad0'])),D.jx(),y,D.zb(2,5.2));
      else if(r<0.28) put(S.near,dBones(),D.jx(),y,D.zb(1.2,5));
      else if(r<0.34&&D.free(2)) put(S.near,w25dSpike(R),D.jx(),y,D.zb(3,5.2));
    } else {
      if(r<0.05&&D.free(5)&&D.open){ const x=D.jx(), z=D.zb(2.6,5); w25Put2(S,w25dTree(R),x,y,z); if(R()<0.5) w25Lamp(x/8,D.ty+1.6,z/8+0.8,1,0xff8a3a,7); }
      else if(r<0.1&&D.free(3)&&D.open) put(S.near,w25dSpike(R),D.jx(),y,D.zb(2.2,5.2));
      else if(r<0.14&&D.free(3)&&D.open) put(S.near,w25dColumn(R),D.jx(),y,D.zb(3,5.4));
      else if(r<0.2&&D.free(2)){ const x=D.jx(), z=D.zb(2,4.8); w25Put2(S,w25dBoulder(R),x,y,z); w25Lamp(x/8,D.ty+0.5,z/8+1,1.15); }
      else if(r<0.235){ const x=D.jx(), z=D.zb(1.6,5); w25Put2(S,w25dMound(),x,y,z); w25Vents.push([x/8,D.ty+0.45,z/8]); }
      else if(r<0.295){ const x=D.jx(), z=D.zb(1.2,5.2); w25Put2(S,w25dFireFlower(),x,y,z); w25Lamp(x/8,D.ty+0.9,z/8+0.5,0.9,0xffa040,6); }
      else if(r<0.38) put(S.flora,w25dFern(R),D.jx(),y,D.zb(1.2,5.4),1.5);
      else if(r<0.41) put(S.near,R()<0.5?w25dRibs():w25dSkull(),D.jx(),y,D.zb(1.6,5));
      else if(r<0.44) put(S.near,dBones(),D.jx(),y,D.zb(1.2,5.2));
      else if(r<0.52) put(S.near,dRock(pick(R,['#4a4258','#3a3248','#5a5068'])),D.jx(),y,D.zb(1.2,5.4));
      else if(r<0.545&&D.free(1)){ const x=D.jx(), z=D.zb(2.4,4.6); w25Put2(S,w25dPuddle(),x,y,z); w25Lamp(x/8,D.ty+0.7,z/8,1.1,0xff6a1f,6.5); }
    }
    const f=R();
    if(f<0.1) put(S.glow,[[-0.6,0,-0.6,1.2,0.7,1.2,pick(R,['#ff8a1f','#ff6a14',W25_HOT])]],D.jx(),y,D.zf());
    else if(f<0.22) put(S.near,[[-1,0,-0.8,2,1,1.6,'#4a4258'],[-0.4,1,-0.4,1,0.5,1,'#5a5068']],D.jx(),y,D.zf());
    if(R()<0.14) put(S.near,dRock('#3a3248'),D.jx(),y,D.zb(1.1,5.6));
  }
};

/* ---------- the levels ---------- */
/* a walled cellar beyond the end of a level, for a secret room: x0 is its left wall */
function w25Cellar(B,x0,x1){ B.fill(x0-4,0,x0-1,15,GROUND).ground(x0,x1).fill(x0,2,x0,15,HARD).fill(x1,2,x1,15,HARD).fill(x0,15,x1,15,HARD); return B; }

/* 25-1: Cinder Foothills. Dusk on the lower slopes, one danger at a time: a Clinker to stomp twice, an Emberling in a
   narrow pit, a row of flame jets firing in a wave, a Puffcone lobbing magma. Then a shelf of cracked ledges over
   solid rock, to learn them where a slip costs nothing, and the same over lava. After the checkpoint, rocks in the
   lava with an Emberling between each, and a pipe down to a cellar with a cracked ledge over a lava pool. */
function w25l1(){
  const B=LevelBuilder(246,'magma');
  B.room(0,215).room(220,245,0,15,true).set('cone',0.7).set('falls',[106]);
  B.ground(0,30).ground(34,100).ground(113,150).ground(154,156).ground(160,162).ground(166,215);
  B.sign(4,'Lava burns at a touch. Mind the pits!');
  B.coins(7,3,3).row(11,5,'?M?');
  B.sign(17,'Stomp a Clinker, then stomp its hot core!');
  B.enemy('magmaClinker',23);
  B.enemy('ember',32,2,{rise:4,gap:1.8}).arc(30,4,5);
  /* flame jets firing in a wave, and the first drop over the middle one */
  B.sign(37,'Flame jets fire in turn. Follow the gap!');
  B.jet(41,2,3,3,0).jet(44,2,3,3,1).jet(47,2,3,3,2).coins(42,3,2).coins(45,3,2).drop(44,7);
  B.row(52,5,'B?B').enemy('magmaCone',58);
  /* a shelf of cracked ledges over solid rock; the second drop above the second ledge */
  B.stairs(62,3).ground(65,68,5).sign(66,'Cracked ledges drop soon after you land. Keep moving!',5);
  B.fall(70,5,3).fall(75,5,3).coins(70,6,3).coins(75,6,3).drop(76,9).ground(80,84,5);
  /* for Tumble: a cracked niche in the foot of the shelf */
  B.clear(81,2,83,3).cracked(80,2,80,3).coinBox(81,2,83,3);
  B.stairs(85,3,-1).row(90,5,'?B?').row(91,9,'I').enemy('magmaClinker',96);
  /* cracked ledges over the lava */
  B.fall(102,2,3).fall(107,3,3).coins(102,3,3).coins(107,4,3);
  B.checkpoint(118).row(121,5,'?M?').enemy('magmaClinker',128);
  B.fill(132,2,136,4,HARD).enemy('magmaCone',134,5);
  /* for Blorp: a pillar standing on a block */
  B.row(141,5,'?H?').fill(142,6,142,12,HARD).coinCol(142,13,2);
  /* rocks in the lava, an Emberling in every gap; for Pip, coins high over them */
  B.enemy('ember',152,2,{rise:4,gap:1.8}).enemy('ember',158,2,{rise:4,gap:1.8,phase:0.6}).enemy('ember',164,2,{rise:4,gap:1.8,phase:1.2}).coins(151,9,15);
  B.row(172,5,'?B?').enemy('magmaClinker',178);
  /* for Pogo: a shelf out of reach */
  B.row(182,8,'==').coins(182,9,2);
  B.warp(185,2,'a').warp(190,3,'b',true);
  B.goal(196);
  /* the cellar: a cracked ledge over a lava pool, and the third drop over it */
  w25Cellar(B,220,245); B.clear(228,0,234,1);
  B.warp(222,2,'a',true).coinBox(225,3,226,4).fall(230,2,3).coins(230,3,3).drop(231,5).row(236,5,'?L?').warp(241,2,'b');
  return B.L;
}
/* 25-2: The Lava Lake. Under a red sky, almost no ground: a sliding ledge, cracked ledges in strings, rocks with
   Scorchlings leaping between them, a steam vent up to a shelf, and the frostberry: a frozen Scorchling is a ledge in
   mid-air, and one leaps under the second drop. Past the checkpoint, ledges that rise and sink by turns, a wheel, a
   pipe down to a cellar under the lake, and a last string of cracked ledges to the far shore. */
function w25l2(){
  const B=LevelBuilder(262,'magma');
  B.room(0,229).room(234,261,0,15,true).set('cone',0.5);
  B.ground(0,20).ground(31,35).ground(52,58).ground(62,64).ground(68,87).ground(91,101).ground(115,118,5).ground(135,142,4).ground(147,148).ground(166,229);
  B.sign(3,'The lava lake! Calm ledges carry you; cracked ones fall.');
  B.coins(6,3,3).row(10,5,'?M?').enemy('magmaClinker',16);
  B.plat(22,2,3,'x',5,1.3).coins(24,5,3);
  B.fall(37,3,3).fall(42,4,3).fall(47,3,3).coins(37,4,3).coins(42,5,3).coins(47,4,3);
  /* Scorchlings between the rocks */
  B.sign(53,'Scorchlings leap from the lava. Wait, then jump!');
  B.enemy('magmaScorch',60,2,{rise:4,gap:2}).enemy('magmaScorch',66,2,{rise:4,gap:2,phase:1});
  /* a steam vent up to a shelf with the first drop */
  B.geyser(73,2,7,4).fill(76,8,80,8,HARD).coins(76,9,3).drop(79,9);
  /* the frostberry, and a Scorchling to freeze on the way up to the second drop */
  B.sign(82,'Freeze a Scorchling in mid-leap, and stand on it!').row(83,5,'?N?');
  B.fill(86,2,87,4,HARD).enemy('magmaScorch',89,2,{rise:5,gap:2.2}).drop(89,12,'frost');
  B.checkpoint(94).row(97,5,'?M?');
  /* ledges that rise and sink by turns, then a wheel and a cracked ledge; for Pip, coins over the lake */
  B.plat(103,3,3,'y',3,1.1).plat(109,4,3,'y',3,1.1,Math.PI).coins(104,11,10);
  B.plat(122,6,3,'c',2.5,1.1).row(122,12,'L').fall(129,6,3).coins(129,7,3);
  B.warp(139,2,'s',false,4);
  /* a Scorchling, an island, and three cracked ledges to the shore */
  B.enemy('magmaScorch',144,2,{rise:4,gap:2}).fall(151,4,3).fall(156,5,3).fall(161,4,3).coins(151,5,3).coins(156,6,3).coins(161,5,3);
  B.warp(170,3,'r',true).row(176,5,'?B?').enemy('magmaCone',182).enemy('magmaClinker',188);
  /* for Rocko: coins on a bed of obsidian shards; for Nutmeg, a Spikit on a ledge of coins */
  B.spikes(192,194).coins(192,3,3);
  B.row(198,6,'HHHHH').coins(198,7,5).enemy('spikit',200,7);
  B.goal(208);
  /* the cellar under the lake: a sliding ledge over a pool, and the third drop over it */
  w25Cellar(B,234,261); B.clear(243,0,251,1);
  B.warp(236,2,'s',true).coinBox(239,3,240,4).plat(244,2,3,'x',4,1.1).drop(248,6).row(253,5,'?B?').warp(256,2,'r');
  return B.L;
}
/* 25-3: The Rising Vent. Inside the mountain, and the lava is coming up the shaft behind you. A zigzag of ledges up
   the inside of the cone, past a Puffcone, to a floor of rock with the checkpoint and a Clonk in the roof; then a
   string of cracked ledges, and a steam vent that throws you up to the last ledge and out onto the mountainside by
   the smoking crater. A drop hangs off the vent's way, and the last is under a cracked roof on the mountainside. */
function w25l3(){
  const SY=46, B=LevelBuilder(90,'magma',56); /* SY: where the mountainside lies, at the top of the shaft */
  B.set('roof',SY).set('cone',0.75).rise(0.3,40,6);
  B.fill(0,0,89,SY-1,GROUND).clear(2,2,37,SY-1);
  B.sign(4,'The lava is rising! Climb!');
  /* the first zigzag */
  B.row(7,5,'?M?').row(12,8,'====').row(18,11,'====').row(24,14,'HHHHHH').enemy('magmaCone',28,15);
  B.row(32,17,'=====').drop(34,19).row(26,20,'====');
  /* for Pogo: coins high over the ledge */
  B.coins(33,25,3);
  /* a floor to rest on, with a Clonk in the roof */
  B.fill(8,22,23,22,HARD).checkpoint(19,23).row(10,26,'?M?').enemy('clonk',15,27);
  /* up the left side, and a string of cracked ledges */
  B.row(4,25,'====').row(9,28,'====').fall(15,31,3).fall(20,33,3).coins(15,32,3).coins(20,34,3).row(25,35,'HHHH');
  /* the steam vent to the top; the second drop off its way; for Pip, coins over the shaft */
  B.geyser(27,36,6,3.6).row(22,43,'==').drop(23,45).row(32,42,'======').coins(24,50,10);
  /* the mountainside: a cracked roof over a pocket with the third drop */
  B.clear(50,43,53,44).cracked(50,45,53,45).drop(52,43).coins(50,46,4).row(46,SY+3,'?L?');
  B.enemy('magmaClinker',57,SY).enemy('magmaCone',61,SY);
  B.goal(66,SY);
  return B.L;
}
/* 25-4: The Eruption. The mountain is awake and throwing rocks. A level to run through: boulders of molten rock
   bouncing down a stair, an obsidian slide with lava gaps to jump at full tilt, a crumbling bridge, a second stair of
   boulders, a mine cart across a lake of lava, flame jets firing in a wave, and boost pads to fling you over the last
   of the lava. */
function w25l4(){
  const B=LevelBuilder(286,'magma');
  B.room(0,255).room(260,285,0,15,true).set('cone',0.45).set('falls',[60,170]);
  B.ground(0,19).ground(26,32,8).ground(33,44,11).ground(83,96).ground(107,118).ground(123,130,6).ground(131,140,9).ground(145,150).ground(177,198).ground(209,255);
  B.sign(3,'The mountain is erupting! Run!');
  B.coins(6,3,3).row(10,5,'?M?').enemy('magmaClinker',16);
  /* boulders bounce down the stair: hop them, or bounce on their tops */
  B.stairs(20,6).chute(33,8,3.2,-1).coins(27,10,4);
  /* the obsidian slide: steps of glassy rock down to the lava, and the first drop over the first gap */
  B.sign(41,'Obsidian is slippery! Jump the gaps as you slide.',11);
  [[45,9],[48,7],[51,5],[54,3]].forEach(q=>B.fill(q[0],0,q[0]+2,q[1]-1,GROUND).ice(q[0],q[0]+2,q[1]-1));
  B.ground(57,64).ice(57,64).ground(69,78).ice(69,78).drop(66,5).coins(70,4,3).arc(79,4,4);
  B.enemy('magmaClinker',88).warp(91,2,'c').enemy('magmaCone',95);
  /* a crumbling bridge */
  B.row(97,2,'KKKKKKKKKK').coins(98,4,8);
  B.warp(108,3,'d',true).checkpoint(113).row(115,5,'?M?');
  /* the second stair of boulders; for Pogo, a ledge out of reach; for Tumble, a cracked niche in the terrace */
  B.stairs(119,4).chute(131,6,2.8,-1).row(125,12,'==').coins(125,13,2);
  B.clear(137,6,139,7).cracked(140,6,140,7).coinBox(137,6,139,7);
  B.stairs(141,4,-1);
  /* the mine cart across the lake; the second drop over its way; for Pip, coins up high */
  B.cart(151,2,3,[[22,0]],5).drop(162,7).coins(156,5,3).coins(166,5,3).coins(154,11,16);
  /* flame jets firing in a wave */
  B.jet(183,2,3,2.4,0).jet(186,2,3,2.4,0.8).jet(189,2,3,2.4,1.6).coins(184,3,2).coins(187,3,2);
  /* boost pads over the last lava, with a cracked ledge in the middle for anyone who stops */
  B.boost(193,198,1).fall(203,3,2).coins(200,6,8);
  B.enemy('magmaCone',214).enemy('magmaClinker',220).row(224,5,'?B?');
  /* for Rocko: coins on obsidian shards */
  B.spikes(228,230).coins(228,3,3);
  B.goal(235);
  /* the cellar: a step up to the third drop */
  w25Cellar(B,260,285);
  B.warp(262,2,'c',true).stairs(266,3).ground(269,276,5).drop(273,8).row(270,9,'?L?').coins(270,6,3).coinBox(278,3,279,4).warp(281,2,'d');
  return B.L;
}
/* 25-5: The Crater Rim. Night, the broken moon over the crater. Everything the mountain has, in tighter turns:
   Scorchlings and an Emberling between rocks (and a frostberry to stop them), an ember chain by the path, a string of
   cracked ledges, a ride under another chain, a steam vent up to a shelf. Then the gate in the crater wall, and Sir
   Scorchalot's court: walled to the sky, with nowhere to hide from his shockwaves, his magma and his charge. */
function w25l5(){
  const B=LevelBuilder(192,'magma');
  B.room(0,163).room(168,191,0,15,true).set('cone',0.6).set('falls',[60]);
  B.ground(0,24).ground(28,30).ground(34,36).ground(40,52).ground(73,90).ground(107,163);
  B.sign(3,'The crater rim! Sir Scorchalot is near.');
  B.coins(6,3,3).row(10,5,'?M?').enemy('magmaClinker',18);
  /* rocks in the lava: two Scorchlings and an Emberling */
  B.enemy('magmaScorch',26,2,{rise:4,gap:2}).enemy('magmaScorch',32,2,{rise:4,gap:2,phase:0.7}).enemy('ember',38,2,{rise:4,gap:2,phase:1.4}).coins(28,4,3).coins(34,4,3);
  /* a frostberry, and an ember chain by the path */
  B.row(42,5,'?N?').firebar(48,5,4,1.6);
  /* cracked ledges, down and up */
  B.fall(54,3,3).fall(59,4,3).fall(64,3,3).fall(69,2,3).coins(54,4,3).coins(59,5,3).coins(64,4,3);
  B.checkpoint(76).row(79,5,'?M?').enemy('magmaClinker',84);
  /* for Rocko: coins on obsidian shards */
  B.spikes(87,88).coins(87,3,2).enemy('magmaCone',90);
  /* a ride under an ember chain; for Pip, coins high over the lava */
  B.plat(92,2,3,'x',9,0.9).firebar(98,7,4,1.3).coins(93,12,12);
  /* the steam vent up to a shelf with the first drop; the second is plain on the way */
  B.geyser(110,2,7,4).fill(113,8,115,8,HARD).drop(114,9).drop(102,4);
  /* for Blorp: a pillar on a block */
  B.row(118,5,'?H?').fill(119,6,119,12,HARD).coinCol(119,13,2);
  B.warp(121,2,'e').warp(116,3,'f',true);
  B.sign(124,'Jump his shockwaves. Stomp him while he cools!');
  /* the court: a gate at floor level, and walls to the sky */
  B.fill(126,5,126,15,HARD).fill(158,2,163,15,HARD);
  B.boss(150,128,156,12,'scorchalot');
  /* the cellar: cracked ledges over a pool, and the third drop over them */
  w25Cellar(B,168,191); B.clear(175,0,183,1);
  B.warp(170,2,'e',true).fall(176,2,2).fall(180,3,2).coins(176,3,2).coins(180,4,2).drop(178,6).row(185,5,'L').coins(173,3,2).warp(188,2,'f');
  return B.L;
}

/* ---------- the island on the map ---------- */
/* the volcano: a stepped cone of dark rock, rivers of lava down its face and a glowing crater */
function w25dVolcano(){ const b=[], n=9;
  for(let k=0;k<n;k++){ const w=16-k*1.55, y=k*2.4, c=mixc('#3a2c44','#5a3448',k/n); b.push([-w,y,-w,w*2,2.4,w*2,k%2?c:shade(c,1.1)]); }
  const tw=16-(n-1)*1.55; b.push([-tw-0.6,n*2.4,-tw-0.6,1.6,1.2,tw*2+1.2,'#4a2c3c'],[tw-1,n*2.4,-tw-0.6,1.6,1,tw*2+1.2,'#4a2c3c'],[-tw-0.6,n*2.4,-tw-0.6,tw*2+1.2,1.1,1.6,'#4a2c3c'],[-tw-0.6,n*2.4,tw-1,tw*2+1.2,1.3,1.6,'#4a2c3c']);
  return b; }
function w25dVolcanoGlow(){ const b=[], n=9, tw=16-(n-1)*1.55;
  b.push([-tw+1,n*2.4-0.2,-tw+1,tw*2-2,0.6,tw*2-2,'#ffa02e'],[-tw+2,n*2.4+0.3,-tw+2,tw*2-4,0.3,tw*2-4,'#ffe14d']);
  for(const q of [[-2,1],[3,-1]]){ let x=q[0]; for(let k=n-1;k>=1;k--){ const w=16-k*1.55; b.push([x-0.6,k*2.4,w+0.02,1.2,2.4,0.2,k%2?'#ff7a1f':'#ffa02e']); x+=q[1]*0.5; } }
  return b; }
defWorld({n:25,name:'Magma Mountain',theme:'magma',levels:[w25l1,w25l2,w25l3,w25l4,w25l5],
  map:{
    /* ash and basalt, with cinders glowing in the darker patches */
    ground:(h,p)=>[p<0.3?['#4a4258','#433c50']:p<0.6?['#6f6977','#67616f']:['#857f8e','#7d7786'],['#2e2638','#262030']],
    pond:['#ffb02e','#ff6a14','#c8320c'],
    scatter(M,c){ const r=c.r;
      if(r<0.07&&c.clear(1.6)){ const m=w25dTree(c.R); M.put(M.land,m.near,c.x,c.y,c.z,0.5); M.put(M.glow,m.glow,c.x,c.y,c.z,0.5); }
      else if(r<0.15&&c.clear(1.4)) M.put(M.land,w25dSpike(c.R),c.x,c.y,c.z,0.6);
      else if(r<0.22&&c.clear(1.4)) M.put(M.land,w25dColumn(c.R),c.x,c.y,c.z,0.5);
      else if(r<0.27){ const m=w25dBoulder(c.R); M.put(M.land,m.near,c.x,c.y,c.z,0.6); M.put(M.glow,m.glow,c.x,c.y,c.z,0.6); }
      else if(r<0.31){ const m=w25dMound(); M.put(M.land,m.near,c.x,c.y,c.z,0.7); M.put(M.glow,m.glow,c.x,c.y,c.z,0.7); M.smoke({x:c.x,y:c.y+0.2,z:c.z,col:'#d8d0dc',rise:1,drift:0.25,size:0.16,rate:0.2+c.r2*0.1}); }
      else if(r<0.36){ const m=w25dFireFlower(); M.put(M.land,m.near,c.x,c.y,c.z,0.7); M.put(M.glow,m.glow,c.x,c.y,c.z,0.7); }
      else if(r<0.4) M.put(M.land,dBones(),c.x,c.y,c.z,0.7);
      if(r>0.9) M.mote({kind:1,x:c.x,y:c.y+0.4+c.r2*0.5,z:c.z,col:pick(c.R,['#ff8a1f','#ffc23e','#ff6a14']),size:0.05,span:0.9,rate:0.3+c.r2*0.2}); },
    /* the volcano itself, smoking, its crater lit */
    landmark(M,x,y,z){ const k=0.9;
      M.put(M.land,w25dVolcano(),x,y,z,k); M.put(M.glow,w25dVolcanoGlow(),x,y,z,k);
      const top=y+9*2.4*k*S8;
      for(let i=0;i<6;i++) M.smoke({x:x+(i%3-1)*0.25,y:top+0.2,z:z+((i>>1)%2-0.5)*0.3,col:i%2?'#4a3a48':'#6a5a68',rise:2.4,drift:0.6,size:0.45,rate:0.18,ph:i/6});
      M.lamp(x,top+0.5,z,0xff6a1f,2,8); M.lamp(x,y+0.6,z+1.6,0xff7a2a,1,5); }
  }});
