/* ================= World 12: Honeycomb Heights ================= */
/* A giant beehive among flower meadows. Outside: daisies and sunflowers as tall as houses, hives like towers on the
   hills, bees in the air. Inside: walls of six-sided comb, cells capped with wax, honey running down everything. The
   pits hold honey, and nobody gets out of that. This is the world of sticky things: honey floors that slow the feet,
   honey walls that hold whoever slides down them, honey falls that carry them up, belts of wax that carry them along,
   royal jelly to bounce on, and grubs that let go of the ceiling. The hive's guards patrol it with spears. */

/* ---------- the tune ---------- */
/* @song */
/* F major at a bustle, with the fourth raised wherever the harmony steps up to G: a buzzing sawtooth carries the tune,
   plucked chords answer on the off-beats, the bass hops in octaves, and a shaker and a wood block keep time. */
SONGS.honey=(()=>{
  const h='C5 F5 A5 C6 A5 F5 A5 .  C6 . A5 . G5 A5 F5 .  D5 G5 B5 D6 B5 G5 B5 .  D6 . B5 . A5 B5 G5 . ';
  const a=h+'D6 - Bb5 . D6 C6 Bb5 .  C6 - G5 . C6 Bb5 G5 .  A5 B5 C6 . F6 - E6 C6  G5 - - . C5 E5 G5 . ';
  const a2=h+'D6 - Bb5 . D6 C6 Bb5 .  C6 . E6 . G6 - E6 C6  F6 - - C6 A5 - C6 .  F5 - - . A5 . C6 . ';
  const b='D6 - - A5 F5 - A5 .  D6 E6 F6 - E6 - D6 .  D6 - - Bb5 F5 - Bb5 .  D6 C6 Bb5 - C6 - D6 .  Bb5 - - G5 D5 - G5 .  Bb5 A5 G5 - A5 - Bb5 .  C6 . E6 . G6 . E6 .  Bb5 - G5 - E5 C5 E5 G5 ';
  const ch='F F G G Bb C F C  F F G G Bb C F F  Dm Dm Bb Bb Gm Gm C C7  F F G G Bb C F F';
  const d='k r wr r kn r wr w ', f='k r wr r w w wn wn ';
  return song({key:'F major',bpm:148,ec:0.5,fb:0.24},
    [{w:'sawtooth',v:0.05,det:9,vib:13,vr:4.2,s:0.55,g:0.86,lp:[7,3],e:1,r:0.2},a+a2+b+a2],
    [{w:'triangle',v:0.08,h:2,g:0.3,lp:[6,1.4],pan:0.32,r:0.35},musChord(ch,8,'. x . x . . x .','A3')],
    [{w:'square',v:0.014,g:0.4,pan:-0.35},musArp(ch,8,'5 8 3^ 8 5 8 3^ 8','C4')],
    [{w:'triangle',v:0.23,g:0.55},musArp(ch,8,'1 8 . 8 1 8 5 8','F2')],
    [{dr:1,v:0.8},('kx r wr r kn r wr w '+d.repeat(6)+f).repeat(4)]);
})();
/* @endsong */

/* ---------- models ---------- */
/* a flower as tall as a house: a daisy, a sunflower, a cosmos. The head is a disc that faces the lane. */
function w12Bloom(R,petal,mid,big,face){ const g='#4fae4a',d='#3a8a3a', h=(big?19:13)+((R()*6)|0), s=big?1.25:1, x=(R()-0.5)*2.4, p2=shade(petal,0.9), y=h+1, b=[];
  for(let i=0;i<3;i++) b.push([-0.8+x*i/3,i*h/3,-0.8,1.6,h/3+0.2,1.6,i%2?d:g]);
  b.push([x*0.3,h*0.34,-0.5,4.2,0.7,2.2,g],[x*0.5-4.4,h*0.56,-0.5,4.2,0.7,2.2,d]);
  b.push([x-1.8*s,y+2*s,-0.2,3.6*s,3.6*s,1.4,petal],[x-1.8*s,y-5.6*s,-0.2,3.6*s,3.6*s,1.4,petal],[x+2*s,y-1.8*s,-0.2,3.6*s,3.6*s,1.4,petal],[x-5.6*s,y-1.8*s,-0.2,3.6*s,3.6*s,1.4,petal]);
  b.push([x+1.4*s,y+1.4*s,-0.3,3*s,3*s,1.2,p2],[x-4.4*s,y+1.4*s,-0.3,3*s,3*s,1.2,p2],[x+1.4*s,y-4.4*s,-0.3,3*s,3*s,1.2,p2],[x-4.4*s,y-4.4*s,-0.3,3*s,3*s,1.2,p2]);
  b.push([x-2.2*s,y-2.2*s,-0.4,4.4*s,4.4*s,2.2,mid],[x-1.4*s,y-1.4*s,1.8,2.8*s,2.8*s,0.4,shade(mid,1.18)]);
  if(face) b.push([x-1.1*s,y+0.1*s,2.2,0.7*s,0.9*s,0.15,INK],[x+0.4*s,y+0.1*s,2.2,0.7*s,0.9*s,0.15,INK],[x-0.7*s,y-1*s,2.2,1.4*s,0.35*s,0.15,INK]);
  return b; }
function w12Daisy(R){ return w12Bloom(R,R()<0.75?'#ffffff':'#ffc2dc','#ffd23e',false,false); }
function w12Sunflower(R){ return w12Bloom(R,'#ffc928','#8a5524',true,true); }
/* a straw hive on a board, with a door */
function w12Skep(){ const a='#f2b632',b='#d98a1c', o=[[-3.8,0,-3.4,7.6,0.8,6.8,'#8a5524']], w=[6.4,7,6.4,5.2,3.4]; let y=0.8;
  w.forEach((s,i)=>{ o.push([-s/2,y,-s/2,s,1.5,s,i%2?b:a]); y+=1.5; });
  o.push([-0.9,0.8,3.2,1.8,1.6,0.3,'#4a2608'],[-0.5,8.3,-0.5,1,0.6,1,'#8a5524']); return o; }
function w12Pot(){ return [[-2,0,-2,4,3.4,4,'#d9743a'],[-2.4,3.4,-2.4,4.8,0.8,4.8,'#b85a28'],[-1.6,4.2,-1.6,3.2,0.5,3.2,'#ffb428'],[1,1.8,2,0.8,2,0.2,'#ffb428'],[-1.4,1.2,2,1.6,1.2,0.15,'#fff2c9']]; }
function w12Candle(h){ return [[-1,0,-1,2,h,2,'#fff2c9'],[-1.4,0,-1.4,2.8,0.6,2.8,'#e8c58a'],[0.5,h-1.8,1,0.6,1.8,0.2,'#ffe9a8'],[-1.2,h-1,-0.4,0.3,1,0.8,'#ffe9a8'],[-0.15,h,-0.15,0.3,0.5,0.3,'#3a2a1a']]; }
function w12Flame(h){ return [[-0.5,h+0.4,-0.5,1,1.3,1,'#ffc23e'],[-0.25,h+0.8,-0.25,0.5,1.4,0.5,'#fff6d0']]; }
function w12Wax(){ return [[-2.4,0,-1.8,4.8,0.9,3.6,'#f6d98a'],[-1.4,0.9,-1,2.8,0.7,2.2,'#fff0c0']]; }
function w12Stack(){ const k='#8a4f14'; return [[-2.6,0,-1.5,5.2,2.2,3,'#e8a52e'],[-2,2.2,-1.2,4,1.8,2.6,'#f2b632'],[-2,0.5,1.5,1.3,1.2,0.15,k],[0.5,0.5,1.5,1.3,1.2,0.15,k],[-0.7,2.5,1.4,1.3,1.1,0.15,k],[-2.6,2.2,-1.5,0.6,0.2,3,'#ffd76a']]; }
function w12Pollen(){ return [[-2,0,-1.5,4,0.6,3,'#ffd84a'],[-1,0.6,-0.8,2.2,0.5,1.8,'#fff3a0']]; }
function w12Clover(){ return [[-1.8,0,-0.7,3.6,0.7,1.6,'#5fb84a'],[-0.9,0.7,-0.5,1.8,0.6,1.2,'#7fd66a'],[-0.35,1.3,-0.2,0.7,0.7,0.6,'#ffffff']]; }
function w12Drop(){ return [[-1,-1.6,-0.5,2,2.4,1,'#ffc23e'],[-0.6,0.8,-0.4,1.2,1,0.8,'#ffd76a']]; }
/* a beekeeper's frame of comb leaning on the bank: a wooden frame round a slab of capped cells */
function w12Frame(){ const w='#b97a3a',c='#f2c04a',k='#d99a2e'; return [[-3,0,-0.6,0.7,7,1.2,w],[2.3,0,-0.6,0.7,7,1.2,w],[-3.4,6.6,-0.7,6.8,0.7,1.4,w],[-2.3,0.6,-0.4,4.6,6,0.8,c],
  [-1.9,1.2,0.4,1.2,1,0.1,k],[0.4,1.2,0.4,1.2,1,0.1,k],[-0.8,2.8,0.4,1.2,1,0.1,k],[1.2,4.2,0.4,1,1,0.1,k],[-1.9,4.4,0.4,1.2,1,0.1,'#fff0a8']]; }
/* Petalpuff in this world is a ball of pollen */
function w12Puff(){ const y='#ffd84a',l='#fff3a0',o='#ffab1f'; return [[-2.5,1,-2.5,5,5,5,y],[-1.8,0.4,-1.8,3.6,6.2,3.6,y],[-3.1,1.8,-1.8,6.2,3.4,3.6,y],[-1.8,1.8,-3.1,3.6,3.4,6.2,y],
  [-1.6,3.4,2.5,1,1.3,0.15,INK],[0.6,3.4,2.5,1,1.3,0.15,INK],[-0.6,2.4,2.5,1.2,0.4,0.15,INK],[-2.4,2.6,2.5,0.8,0.6,0.1,'#ff9a5c'],[1.6,2.6,2.5,0.8,0.6,0.1,'#ff9a5c'],
  [-3.7,5.2,-0.4,1,1,0.8,l],[2.7,5.6,-0.4,1,1,0.8,l],[-0.5,6.6,-0.5,1,1.2,1,l],[-3.6,0.6,0.6,0.9,0.9,0.9,o],[2.9,1.2,-1.4,0.9,0.9,0.9,o],[0.8,-0.5,1,0.9,0.9,0.9,o],[-1.4,6.3,-2,0.9,0.9,0.9,o]]; }
/* a bee grub: three fat rings and a head with a face */
function w12GrubModel(){ const c='#fff2c9',d='#f0d49a',k='#7a4a1a'; return [
  [-2,0.3,-3.8,4,3,2.2,d],[-2.5,0,-1.7,5,3.8,2.4,c],[-2.2,0.2,0.6,4.4,3.4,2,d],[-1.9,0.4,2.5,3.8,3.1,1.5,'#ffd98a'],
  ...eye(-1.7,1.7,4,1.5,1.4,0.7,0.7,0.6,0.3),...eye(0.2,1.7,4,1.5,1.4,0.7,0.7,0.2,0.3),[-0.7,0.8,4,1.4,0.4,0.2,k],[-1.9,1.2,4,0.6,0.5,0.1,'#ff9a8a'],[1.3,1.2,4,0.6,0.5,0.1,'#ff9a8a'],
  [-1.8,-0.4,-3,0.8,0.5,0.8,k],[1,-0.4,-3,0.8,0.5,0.8,k],[-2,-0.4,-0.6,0.8,0.5,0.8,k],[1.2,-0.4,-0.6,0.8,0.5,0.8,k],[-1.8,-0.4,1.4,0.8,0.5,0.8,k],[1,-0.4,1.4,0.8,0.5,0.8,k],[-0.4,3.8,-1,0.8,0.5,1,d]]; }
/* a guard bee of the queen's: a striped bee in a brass helmet with a red plume, a spear held level out in front */
function w12GuardModel(){ const y='#ffc928',k='#3a2a1a',br='#d9a93a',bl=shade(br,1.2); return [
  [-2.6,1.6,-4.2,5.2,4.2,3.2,y],[-2.7,1.5,-3.4,5.4,4.4,0.8,k],[-2.7,1.5,-1.9,5.4,4.4,0.8,k],[-0.5,2.6,-5,1,1,0.9,k],
  [-2,2,-1,4,3.8,2.4,k],[-2.3,2.2,1.4,4.6,4,3,'#ffd84a'],
  ...eye(-1.9,3.4,4.4,1.6,1.6,0.8,0.9,0.7,0.3),...eye(0.3,3.4,4.4,1.6,1.6,0.8,0.9,0.1,0.3),[-1.4,2.7,4.4,2.8,0.35,0.15,k],[-2.2,3.6,4.45,0.4,0.9,0.1,k],[1.8,3.6,4.45,0.4,0.9,0.1,k],
  [-2.6,5.4,1.1,5.2,1.4,3.8,br],[-2.8,5.2,4.6,5.6,0.5,0.5,bl],[-0.4,6.8,1.4,0.8,1.8,3.2,'#e8364f'],[-0.4,8.4,2,0.8,0.6,2,'#ff6f7f'],
  [-1.6,0.6,0.2,0.6,1.4,0.6,k],[1,0.6,0.2,0.6,1.4,0.6,k],[-1.6,0.6,-2.4,0.6,1.4,0.6,k],[1,0.6,-2.4,0.6,1.4,0.6,k],
  [2.3,2.8,-1.2,0.9,0.9,1.6,y],[2.6,3,-4.4,0.45,0.45,11.6,'#8a5524'],[2.4,2.8,7.2,0.85,0.85,1.2,'#e8eaf2'],[2.55,2.95,8.4,0.55,0.55,1,'#c4c8d6']]; }

/* ---------- monsters of this world's own ---------- */
/* The grub inches along a ceiling. When a hero walks beneath it shivers, lets go, and from then on is a slow walker
   that minds its step and can be stomped. Put it in the tile below a ceiling: enemy('honeygrub',x,y,{rx}), where rx is
   how far it creeps either way. */
defEnemy('honeygrub',{w:0.8,h:0.5,stomp:true,fly:true,
  init(e,d){ e.ox=d.x; e.rx=d.rx===undefined?1.5:d.rx; e.y=d.y+0.5; e.st=0; e.stT=0; e.dir=-1; e.vx=0; },
  mesh:()=>G1('honeyGrub',w12GrubModel),
  tick(e,dt){ const p=player;
    if(e.st===0){ const nx=e.x+Math.max(0,Math.sin(e.t*4.5))*0.9*e.dir*dt, ax=Math.floor(nx+e.dir*0.45);
      if(Math.abs(nx-e.ox)>e.rx||!solidAt(ax,Math.floor(e.y+0.6))||solidAt(ax,Math.floor(e.y+0.2))) e.dir=-e.dir; else e.x=nx;
      if(!p.dead&&Math.abs(p.x-e.x)<0.75&&p.y<e.y&&e.y-p.y<9){ e.st=1; e.stT=0.4; if(onScreen(e)){ soundAt(e.x); sfx.squelch(); } } }
    else if(e.st===1){ e.stT-=dt; if(e.stT<=0){ e.st=2; e.vx=0; e.vy=0; } }
    else if(e.st===2){ walk(e,dt); if(e.onGround){ e.st=3; e.vx=(p.x<e.x?-1:1)*1.1; } }
    else { if(ledgeAhead(e)) e.vx=-e.vx; walk(e,dt); } },
  anim(e,m,dt,time){ const hang=e.st<2;
    m.rotation.z=hang?Math.PI:0; m.position.y=hang?e.y+e.h:e.y; m.position.x=e.x+(e.st===1?Math.sin(time*70)*0.05:0);
    m.rotation.y=(hang?-1:1)*((e.st===3?e.vx:e.dir)>0?1:-1)*1.2; const k=1+Math.sin(e.t*4.5)*0.08; m.scale.set(1,1/k,k); }});

/* The Lancer, a guard bee. It hovers just off the floor and patrols its beat, `rx` tiles either way of where it is put.
   When a hero is ahead of it and on its level, within 7 tiles, it stops, draws its spear back and buzzes (half a
   second), then charges straight ahead for up to 6 tiles, and hangs there blowing for a second before it turns back
   to its beat. Its spear points the way it faces; from above it is a bee like any other, and a stomp ends it. A wall
   stops a charge. enemy('honeyGuard',x,2,{rx}) */
defEnemy('honeyGuard',{w:0.95,h:0.95,stomp:true,fly:true,
  init(e,d){ e.ox=d.x; e.oy=d.y+0.15; e.y=e.oy; e.rx=d.rx===undefined?3:d.rx; e.st=0; e.stT=0; e.dir=-1; e.run=0; },
  mesh(){ const g=G1('honeyGuard',w12GuardModel), u=g.userData; u.wl=vmesh('honeyGuardWL',()=>mBuzzWing(-1),MAT.soft); u.wr=vmesh('honeyGuardWR',()=>mBuzzWing(1),MAT.soft);
    u.wl.position.set(-1.8*S8,6*S8,-1.6*S8); u.wr.position.set(1.8*S8,6*S8,-1.6*S8); u.wl.castShadow=u.wr.castShadow=false; g.add(u.wl,u.wr); return g; },
  tick(e,dt){ const p=player, blocked=x=>solidAt(Math.floor(x+e.dir*0.5),Math.floor(e.y+0.4));
    e.y=e.oy+Math.sin(e.t*3.2)*0.12;
    if(e.st===0){ const nx=e.x+e.dir*1.5*dt;
      if(Math.abs(nx-e.ox)>e.rx||blocked(nx)) e.dir=-e.dir; else e.x=nx;
      const ahead=(p.x-e.x)*e.dir;
      if(!p.dead&&ahead>0.6&&ahead<7&&Math.abs(p.y-e.oy)<1.4){ e.st=1; e.stT=0.55; if(onScreen(e)){ soundAt(e.x); sfx.buzz(); } } }
    else if(e.st===1){ e.stT-=dt; if(e.stT<=0){ e.st=2; e.run=0; } }
    else if(e.st===2){ const s=7.5*dt; if(blocked(e.x+e.dir*s)||e.run>=6){ e.st=3; e.stT=1.1; } else { e.x+=e.dir*s; e.run+=s; } }
    else if(e.st===3){ e.stT-=dt; if(e.stT<=0){ e.st=4; e.dir=e.ox<e.x?-1:1; } }
    else { const nx=e.x+e.dir*2.2*dt; if(Math.abs(e.ox-e.x)<0.15||blocked(nx)){ e.st=0; } else e.x=nx; } },
  anim(e,m,dt,time){ const u=m.userData, f=e.st===3?18:46; u.wl.rotation.z=Math.sin(time*f+e.ox)*0.8; u.wr.rotation.z=-u.wl.rotation.z;
    m.rotation.y=e.dir*1.25; m.rotation.x=e.st===2?0.18:e.st===3?-0.12:0;
    m.position.x=e.x-(e.st===1?e.dir*(0.12+Math.sin(time*70)*0.05):0); m.position.y=e.y-(e.st===3?0.1:0); }});

/* ---------- looks for ledges ---------- */
/* one-way ledges are slabs of comb: a row of cells along the edge, some of them full */
SEMI_LOOKS.honeyComb=function(g,part){ const c='#ffcf4a',l='#fff0a8',d='#c9841a';
  PX(g,c,0,0,16,16); PX(g,l,0,0,16,1); PX(g,d,0,7,16,1);
  if(part===0){ for(let y=1;y<16;y+=5) for(let x=((y/5|0)%2)*4;x<16;x+=8){ PX(g,d,x+1,y,3,1); PX(g,d,x,y+1,1,2); PX(g,d,x+4,y+1,1,2); PX(g,d,x+1,y+3,3,1); PX(g,l,x+1,y+1,3,2); } return; }
  for(let x=0;x<16;x+=4){ PX(g,d,x+1,2,2,1); PX(g,d,x,3,1,2); PX(g,d,x+3,3,1,2); PX(g,d,x+1,5,2,1); PX(g,'#ffb02e',x+1,3,2,2); }
  if(part===2){ PX(g,INK,5,3,2,2); PX(g,INK,9,3,2,2); } };
SEMI_UNDER.honeyComb='#a8641a';

/* ---------- scenery helpers ---------- */
/* a wall of comb: a slab, and on it cell after cell in rows that lock together. Most are open and dark, some are
   capped with pale wax, some brim with honey and glow. */
function w12Wall(S,R,x0,x1,y0,y1,z){
  const far=S.far, glow=S.glowFar, cw=2.4, ch=1.5, dim=!!TH.dark;
  far.push([x0,y0,z-2,x1-x0,y1-y0,2,dim?'#b97a22':'#c98a2a']);
  for(let j=0,y=y0;y+1.95<=y1;y+=ch,j++) for(let x=x0+(j%2?cw/2:0);x+cw<=x1;x+=cw){
    const r=R();
    if(r<0.17){ const c=r<0.09?'#f6d98a':'#eec66a'; far.push([x+0.65,y+0.04,z,1.1,1.86,0.28,c],[x+0.14,y+0.47,z,2.12,1,0.28,c]); }
    else if(r<0.23){ glow.push([x+0.65,y+0.04,z,1.1,1.86,0.07,'#f0a01c'],[x+0.14,y+0.47,z,2.12,1,0.07,r<0.2?'#f0a01c':'#f7b436']); }
    else { const c=r<0.66?'#8a4f14':'#7a4410'; far.push([x+0.65,y+0.04,z,1.1,1.86,0.05,c],[x+0.14,y+0.47,z,2.12,1,0.05,c]); }
  }
}
/* a hive like a tower: a dome of straw in bands, with a door at its foot */
function w12Tower(S,x,y,z,r,lit){ const f=[0.9,1,1,0.94,0.84,0.68,0.46,0.22], bh=r*0.36, a='#f2b632', b='#d98a1c';
  f.forEach((k,i)=>{ const w=r*2*k; S.far.push([x-w/2,y+i*bh,z-w/2,w,bh*1.02,w,i%2?b:a]); if(i<7) S.far.push([x-w/2-r*0.04,y+(i+0.86)*bh,z-w/2-r*0.04,w+r*0.08,bh*0.14,w+r*0.08,'#ffd76a']); });
  S.far.push([x-r*0.1,y+8*bh,z-r*0.1,r*0.2,bh*0.5,r*0.2,'#8a5524']);
  const dw=r*0.5, dh=bh*1.5; S.far.push([x-dw/2-r*0.06,y,z+r*0.9,dw+r*0.12,dh+r*0.06,r*0.06,'#8a5524']);
  (lit?S.glowFar:S.far).push([x-dw/2,y,z+r*0.93,dw,dh,r*0.05,lit?'#ffd27a':'#4a2608']);
  if(lit) for(const q of [[-0.5,2.6],[0.4,3.7],[-0.1,5]]) S.glowFar.push([x+q[0]*r-r*0.08,y+q[1]*bh,z+r*f[Math.floor(q[1])]+0.02,r*0.16,bh*0.5,0.05,'#ffd27a']); }
/* bees about their business behind the lane: half the size of a Buzzby, and never in the way */
function w12Bees(R,n,x0,x1,y0,y1){
  for(let i=0;i<n;i++){ const g=new T.Group(), body=new T.Mesh(geo('honeyBee',mBuzz),MAT.vox), wl=new T.Mesh(geo('honeyBeeWL',()=>mBuzzWing(-1)),MAT.soft), wr=new T.Mesh(geo('honeyBeeWR',()=>mBuzzWing(1)),MAT.soft);
    wl.position.set(-1.6*S8,5*S8,-0.4*S8); wr.position.set(1.6*S8,5*S8,-0.4*S8); g.add(body,wl,wr);
    const cx=x0+R()*(x1-x0), cy=y0+R()*(y1-y0), z=-3.6-R()*3.6, ph=R()*9, sp=0.6+R()*0.6, rx=2+R()*3; g.position.set(cx,cy,z); g.scale.setScalar(0.4+R()*0.12); world.add(g);
    critters.push({tick(dt,time){ const a=time*sp+ph; g.position.x=cx+Math.sin(a)*rx; g.position.y=cy+Math.sin(a*2.1)*0.7; g.rotation.y=Math.cos(a)>0?1.2:-1.2; const f=Math.sin(time*40+ph)*0.8; wl.rotation.z=f; wr.rotation.z=-f; }}); } }

/* what the three indoor looks share: wax underfoot, a wall of comb close behind, amber light */
const w12In={inside:true, air:'hum', back:-3.4, fringe:null, cloud:0, spokes:0, rays:0,
  top:'#eebf52', topS:['#f6cc66','#e2b044','#f2c65c','#ffd97a'], dirt:'#b97a2c', dirtS:['#a96c24','#c98a38','#9a5e1c'], cap:'#eebf52', capL:'#fff0a8', capD:'#8a5210',
  sky:['#5a3410','#b8741e','#ffc24a'], fog:0xc98a2a, fogNear:16, fogFar:110, hemiSky:0xffe6b0, hemiGround:0xc98a3a, hemiI:0.6, sunI:0.55, sunCol:0xffd08a, sunDir:[-0.4,0.8,0.5],
  glowCol:0xffc24a, sunGlow:0.4, bloom:0.72, hi:0.26, grade:{shadow:[1.05,0.95,0.84],high:[1.08,1.01,0.9]}};

THEMES.honey={ music:'honey', air:'birds',
  sky:['#3f9cf0','#a8dcff','#fff6cf'], skyMid:0.52, glowCol:0xfff1b0, sunGlow:0.9, cloud:0.45, cloudShade:'#ffe9b8', cloudY:0.66, spokes:0.45,
  fog:0xf4efc4, fogNear:18, fogFar:150,
  hemiSky:0xffffff, hemiGround:0xe6d8a0, hemiI:0.62, sunI:0.72, sunCol:0xfff0cc, sunDir:[-0.45,0.76,0.5],
  top:'#86d456', topS:['#98e068','#74c448','#8cda5e','#aaec7a'], dirt:'#c48a4a', dirtS:['#b47a3e','#d49a5a','#a46a34'], cap:'#86d456', capL:'#b8f08a', capD:'#4c9a38',
  brick:['#e8697f','#b03a58','#ffb0c0'], hard:['#c98a45','#f0bd7a','#8a5524'], pipe:['#6cc24e','#c6f29a','#3e8a32','#1d4a1c'],
  semi:'honeyComb', plat:['#ffe9a8','#d99a2e'], dust:'#fff3c2', back:-6, fringe:['#98e068','#74c448','#ffe14d','#b2ec8a'],
  liquid:{kind:'honey',a:'#ffb428',b:'#ffe9a0',op:1,mask:0.6,mirror:0.3,glint:'#fff6d0',flow:0.3},
  bounce:{kind:'jelly',cols:['#ffe98a','#fffbd6','#f0b93a']}, bounceCol:'#fff3c2', stickyCol:'#ffc23e', geyser:['#ffb428','#ffe9a0'],
  disc:['#ffe14d','#fff3a0','#e08a12'], bloom:0.9, hi:0.14, rays:0.3, grade:{shadow:[0.98,0.97,1.03],high:[1.05,1.02,0.95]},
  door:['#8a5524','#f2b632','#ffe14d'], crack:['#f6d98a','#fff0c0','#c9a050'],
  skins:{puff:w12Puff},
  /* midday in the meadow; the gold of late afternoon; the amber dusk inside the hive; deeper in, by candlelight;
     and the climb, which comes out on the roof at sunset */
  looks:[null,
    {sky:['#4a94e6','#b6dcf2','#ffe7a0'],fog:0xf6e4a8,sunCol:0xffe4a8,sunDir:[-0.6,0.6,0.5],cloud:0.55,cloudCol:'#fff6dc',cloudShade:'#ffd98a',glowCol:0xffe08a,rays:0.42,
      disc:['#ffd23e','#fff0a0','#d97a12'],grade:{shadow:[1.0,0.96,1.0],high:[1.07,1.02,0.92]}},
    w12In,
    Object.assign({},w12In,{dark:0.5,darkAmb:0x8a5420,hemiI:0.52,sunI:0.42,fog:0x8a5216,sky:['#3a200a','#8a5216','#d99a2e'],grade:{shadow:[1.06,0.93,0.8],high:[1.1,1.0,0.86]}}),
    Object.assign({},w12In,{dusk:true,sky:['#4a3a8f','#e8707a','#ffc97a'],skyMid:0.45,fog:0xf0a878,fogNear:18,fogFar:150,sunCol:0xffb890,hemiSky:0xffd9c0,hemiGround:0xc98a4a,hemiI:0.58,sunI:0.6,sunDir:[-0.7,0.42,0.5],
      glowCol:0xff9a50,sunGlow:1,disc:['#ff9a3d','#ffd27a','#b3520f'],cloud:0.5,cloudCol:'#ffd9c0',cloudShade:'#e87a8a',cloudY:0.5,rays:0.5,stars:0.25,grade:{shadow:[1.02,0.93,1.0],high:[1.09,1.0,0.9]}})],
  /* Outside: a meadow running back to hills with hives on them, the great hive on the horizon, flowers as tall as
     houses on the far side of the path, bees, and pollen on the wind. Inside: a wall of comb close behind the lane,
     honey running down it and dripping, lanterns of lit cells, and gold dust in the air. A level that says `roof` is
     inside up to that height and out in the evening above it. */
  scenery(S,R){
    const W=S.W, L=S.L, far=S.far, inside=!!TH.inside, roof=L.roof, hasRoof=roof!==undefined, gy=hasRoof?roof:(L.rise?L.liquid0||1.3:L.liquidY), bk=TH.back||-2.5;
    if(inside){
      const top=hasRoof?roof-0.4:S.H+12, z=bk-0.06;
      w12Wall(S,R,-24,W+24,-9,top,z);
      for(let x=-10+R()*8;x<W+10;x+=7+R()*9){ const y1=Math.min(top-1,7+R()*(S.H-4)), len=4+R()*7;
        S.glowFar.push([x,y1-len,z+0.34,0.5,len,0.1,'#ffb428'],[x-0.12,y1-len-0.35,z+0.34,0.74,0.5,0.14,'#ffcf5a']);
        const m=new T.Mesh(geo('honeyDrop',w12Drop),MAT.glow), ph=R(), sp=0.22+R()*0.2, y0=y1-len-0.5, fall=Math.min(9,y0+7); m.position.set(x+0.25,y0,z+0.5); world.add(m);
        critters.push({tick(dt,time){ const u=(time*sp+ph)%1; m.position.y=y0-u*u*fall; }}); }
      for(let x=3+R()*5;x<W;x+=8+R()*6) for(let y=4.6+R()*2;y<top-3;y+=8+R()*4){
        far.push([x-0.75,y-0.25,z,1.5,0.25,0.5,'#8a5524'],[x-0.75,y+1.5,z,1.5,0.25,0.5,'#8a5524']); S.glowFar.push([x-0.55,y,z+0.1,1.1,1.5,0.3,'#ffd76a'],[x-0.3,y+0.3,z+0.4,0.6,0.9,0.08,'#fff6d0']);
        lamps.push({x,y:y+0.7,z:z+1.4,col:0xffc24a,power:1.4,reach:9}); }
      S.addWeather('spore',{n:70,cols:['#ffd23e','#fff3a0','#ffb02e'],size:[0.08,0.08],box:[46,22,6],z:-0.5});
      S.addWeather('dust',{n:24,z:6,size:[0.16,0.16],cols:['#ffe9a0','#ffd23e'],op:0.5,box:[46,18,4]});
      if(!hasRoof){ for(let x=6+R()*10;x<W;x+=15+R()*14) S.addShaft(x,3+R()*4,bk+1,2.4+R()*2,11,'#ffc24a',-0.3); return; }
      /* the top of the hive, curving away behind the roof */
      ['#eebf52','#e2ae40','#d99a2e','#c98a2a'].forEach((c,k)=>far.push([-60,roof-40,bk-7-k*5,W+120,39.4-k*k*1.1,5,c]));
    }
    const lit=!!TH.dusk, greens=lit?['#5a9a5a','#4f8f58','#66a460']:['#86d456','#7ccc50','#92dc62'];
    if(hasRoof){
      /* from the roof: other hives standing up out of the evening, the land far below, cloud drifting past at eye level */
      far.push([-240,roof-48,-300,W+480,2,240,'#5a8f5a']);
      for(let x=-140;x<W+140;x+=34+R()*30) hill(far,x,roof-38+R()*8,-110-R()*60,34+R()*30,pick(R,greens),R,false);
      for(let i=0;i<8;i++){ const x=-46+i*(W+92)/7+(R()-0.5)*8, z=-34-R()*50, r=4+R()*5.5, y=roof-12-R()*20;
        w12Tower(S,x,y,z,r,true); far.push([x-r*0.88,y-60,z-r*0.88,r*1.76,60.1,r*1.76,'#d98a1c'],[x-r*0.9,y-8,z-r*0.9,r*1.8,1,r*1.8,'#f2b632'],[x-r*0.9,y-17,z-r*0.9,r*1.8,1,r*1.8,'#f2b632']); }
      for(let x=-60;x<W+60;x+=9+R()*9) S.addCloud(x,roof-9+R()*15,-24-R()*56,R,pick(R,['#ffd9c0','#ffc2b0','#fff0dc']));
      skyDisc(TH.disc,null,roof+5.5);
      S.addWeather('dust',{n:60,cols:['#ffe14d','#fff3a0','#ffc928'],size:[0.09,0.09],op:0.9,vel:[0.6,0.1,0]});
      w12Bees(R,5,4,W-4,roof+3,roof+7);
      return;
    }
    /* the meadow: its bank along the back of the path, then stripes of grass rising a little toward the hills, and
       flowers by the hundred, too far off to be more than dots */
    far.push([-90,gy-6,bk-0.4,W+180,6.4,0.36,'#b47a3e']);
    for(let k=0;k<8;k++) far.push([-120,gy-6,bk-0.4-(k+1)*17,W+240,6.45+k*0.55,17,greens[k%3]]);
    for(let i=0;i<W*1.3;i++){ const z=bk-1-R()*R()*70, x=-30+R()*(W+60), y=gy+0.45+Math.floor((bk-0.4-z)/17)*0.55, s=0.3+R()*0.3;
      far.push([x,y,z,s,s,s,pick(R,['#ffffff','#ffe14d','#ff9fc6','#ffffff','#ffc928','#b58cff'])]); }
    for(let x=-60;x<W+60;x+=20+R()*22){ const z=-46-R()*40, w=18+R()*20, top=gy+5+R()*8;
      hill(far,x,top,z,w,pick(R,greens),R,false);
      if(R()<0.62) w12Tower(S,x+(R()-0.5)*w*0.25,top-0.4,z+0.4,2.2+R()*1.8,lit);
      for(let k=0;k<3;k++){ const px=x+(R()-0.5)*w*0.6, c=pick(R,['#ffffff','#ffc928','#ff9fc6']); far.push([px-0.15,top-2,z+1.8,0.3,3.2,0.3,'#4fae4a'],[px-0.9,top+0.9,z+1.7,1.8,1.8,0.5,c],[px-0.35,top+1.45,z+2.2,0.7,0.7,0.2,c==='#ffc928'?'#8a5524':'#ffd23e']); } }
    /* the great hive, nearer in the second level than in the first */
    if(L.stage) w12Tower(S,W*0.6,gy+3,-70,17,true); else w12Tower(S,W*0.58,gy+3,-98,13,false);
    for(let x=-16;x<W+16;x+=9+R()*11){ const z=-8.4-R()*9, k=1.5+R()*1.3;
      put(S.flora,scaled(R()<0.4?w12Sunflower(R):w12Daisy(R),k),x*8,(gy+0.45)*8,z*8,0.18); }
    for(let x=-50;x<W+50;x+=13+R()*13) S.addCloud(x,gy+9+R()*8,-36-R()*40,R,TH.cloudCol&&mixc(TH.cloudCol,'#ffffff',0.5));
    skyDisc(TH.disc,null,gy+13.4);
    S.addWeather('dust',{n:90,cols:['#ffe14d','#fff3a0','#ffc928','#ffffff'],size:[0.09,0.09],op:0.9,vel:[0.5,-0.12,0]});
    S.addWeather('petal',{n:22,cols:['#ffffff','#fff3a0','#ffd0e4']});
    S.addWeather('dust',{n:14,z:6,size:[0.2,0.2],cols:['#ffe14d','#fff3a0'],op:0.6,box:[46,18,4]});
    for(let x=10;x<W;x+=14+R()*14) S.addShaft(x,gy+4+R()*3,-3.5-R()*2,2.2+R()*2,9,'#fff1c8',-0.42);
    w12Bees(R,Math.ceil(W/20),0,W,gy+3.5,gy+8);
  },
  /* on the grass: giant daisies and sunflowers, straw hives, frames of comb, clover and small flowers. On the wax:
     candles, pots of honey, stacks of comb, heaps of pollen. */
  decor(S,D,R){
    const r=R(), y=D.ty*8, L=S.L;
    if(D.wet) return;
    if(TH.inside){
      const out=L.roof!==undefined&&D.ty>=L.roof;
      if(r<(TH.dark?0.11:0.07)&&D.free(2)&&!out){ const x=D.jx(), z=D.zb(1.4,2.7), h=3.5+R()*3; put(S.near,w12Candle(h),x,y,z); put(S.glow,w12Flame(h),x,y,z); lamps.push({x:x/8,y:D.ty+h/8+0.3,z:z/8,col:0xffc24a,power:1.2,reach:7}); }
      else if(r<0.17&&D.free(2)) put(S.near,w12Pot(),D.jx(),y,D.zb(1.5,2.8));
      else if(r<0.29) put(S.near,w12Wax(),D.jx(),y,D.zb(1.3,2.9));
      else if(r<0.36&&D.free(2)) put(S.near,w12Stack(),D.jx(),y,D.zb(1.5,2.8));
      else if(r<0.46) put(S.near,w12Pollen(),D.jx(),y,D.zb(1.3,2.9));
      else if(r<0.5&&out&&D.free(3)) put(S.near,w12Skep(),D.jx(),y,D.zb(1.8,2.8));
      const f=R(); if(f<0.1) put(S.near,w12Pollen(),D.jx(),y,D.zf()); else if(f<0.16) put(S.near,scaled(w12Wax(),0.7),D.jx(),y,D.zf());
      return;
    }
    if(r<0.075&&D.free(8)&&D.open) put(S.flora,w12Daisy(R),D.jx(),y,D.zb(2.6,5.2),0.3);
    else if(r<0.115&&D.free(9)&&D.open) put(S.flora,w12Sunflower(R),D.jx(),y,D.zb(3,5.2),0.25);
    else if(r<0.155&&D.free(3)) put(S.near,w12Skep(),D.jx(),y,D.zb(1.9,4.8));
    else if(r<0.175&&D.free(3)&&D.open) put(S.near,w12Frame(),D.jx(),y,D.zb(2,4.6));
    else if(r<0.3) put(S.flora,dFlower(pick(R,['#ffffff','#ffe14d','#ff9fc6','#b58cff','#ff8f3c'])),D.jx(),y,D.zb(1.2,5.4),1.2);
    else if(r<0.42) put(S.near,w12Clover(),D.jx(),y,D.zb(1.2,5.4));
    else if(r<0.48) put(S.near,dRock(pick(R,['#d9cfb8','#c4b89a'])),D.jx(),y,D.zb(1.3,5));
    else if(r<0.58) put(S.flora,dTuft(pick(R,['#74c448','#98e068'])),D.jx(),y,D.zb(1.2,5.4),1.4);
    const f=R();
    if(f<0.13) put(S.near,w12Clover(),D.jx(),y,D.zf());
    else if(f<0.23) put(S.flora,dFlower(pick(R,['#ffffff','#ffe14d','#ff9fc6'])),D.jx(),y,D.zf(),1);
  }
};

/* ---------- the levels ---------- */
/* a secret room past the hut: walled in to the top, a pipe in at the left and a pipe out at the right */
function w12Hut(B,x0,x1,H){ B.fill(x0-4,2,x0-1,H-1,GROUND).ground(x0,x1).fill(x0,2,x0,H-1,HARD).fill(x1,2,x1,H-1,HARD); return B; }

/* 12-1: Clover Gate, at midday. The meadow below the great hive, and the honey in it: puddles that hold the feet,
   honey walls that hold whoever slides down them (a pair to kick up for fun, then a cliff to kick up for real),
   royal jelly to bounce on, and the first of the queen's guards, who patrol with their spears down. */
function w12l1(){
  const B=LevelBuilder(254,'honey');
  B.room(0,225).room(230,253,0,15,true);
  B.ground(0,40).ground(45,84).ground(90,128).ground(140,225);
  B.coins(6,3,3).row(10,5,'?M?');
  B.sign(15,'Honey is sticky. It slows your feet, and a jump out of it is a small one.');
  B.sticky(18,1,23,1).coins(19,3,4).enemy('gloop',27).enemy('buzz',31,6.5).row(33,5,'B?B');
  /* the first drop, over the first gap */
  B.arc(39,3,7).drop(42,6);
  B.sign(48,'A guard bee! It points its spear and charges. Jump over it, or land on it.');
  B.row(52,6,'?B?').enemy('honeyGuard',59,2,{rx:3});
  /* royal jelly, up to a ledge of comb; for Pogo, a ledge too high to jump to */
  B.sign(64,'Royal jelly! Land on it to bounce. Hold {jump} as you land to bounce high.');
  B.row(67,2,'JJ').coinCol(67,5,3).coinCol(68,5,3).row(70,9,'====').coins(70,10,4);
  B.row(82,8,'==').coins(82,9,2);
  B.arc(85,4,5).enemy('puff',87,7.5,{rx:2});
  B.row(93,5,'?B?').enemy('gloop',97);
  /* the first honey walls: the low road walks under them, the high road kicks up between them to the second drop */
  B.sign(100,'Honey walls hold on to you. Jump at one, then press {jump} to kick across to the other, and up you go.');
  B.sticky(104,4,104,12).sticky(108,4,108,12).coinCol(106,4,7).row(109,11,'===').drop(110,12);
  B.checkpoint(116);
  B.row(119,5,'?M?');
  /* the wide pit, with a ledge that slides; for Pip, coins far out */
  B.plat(130,2,3,'x',5,1.1).coins(130,9,8);
  B.row(143,5,'B?B').enemy('honeyGuard',152,2,{rx:3}).enemy('buzz',156,7);
  /* a cliff too tall to jump: kick up between the honey post and the cliff's honeyed face */
  B.sign(158,'Too tall to jump? Kick up between the honey post and the honey cliff.');
  B.sticky(162,5,162,12).fill(166,2,180,9,GROUND).sticky(166,2,166,9).coinCol(164,4,6);
  B.coins(169,11,4).enemy('gloop',175,10);
  /* for Tumble: a wax shed with a cracked door */
  B.fill(184,2,188,4,HARD).clear(185,2,187,3).cracked(184,2,184,3).coinBox(185,2,187,3);
  B.warp(190,2,'cel').enemy('gloop',193).warp(194,3,'back',true);
  B.stairs(197,4).fill(201,2,201,5,HARD);
  B.goal(207);
  /* the honey-pot cellar: bounce up to the comb for the third drop */
  w12Hut(B,230,253,16);
  B.warp(232,2,'cel',true).coinBox(236,3,238,4).row(236,7,'?L?').row(242,2,'J').coinCol(242,5,3).row(244,10,'===').drop(245,11).warp(249,2,'back');
  return B.L;
}
/* 12-2: Honeyfall Terraces, in the gold of the afternoon. The meadow climbs in terraces toward the hive, and honey
   runs down them in falls that carry whoever steps in up to the top. Bridges of wax that crumble underfoot, a cliff
   with only one honey wall (the other is plain wood, so the kicking has to be quick), honey falls standing up out of
   the honey river on posts, and guards on the terraces. */
function w12l2(){
  const B=LevelBuilder(258,'honey',20);
  B.room(0,227).room(234,257,0,19,true);
  B.ground(0,40).ground(53,112).ground(136,227);
  B.coins(5,3,3).row(9,5,'?M?').enemy('gloop',16);
  /* the first honey fall, up to the first terrace */
  B.sign(19,'Honey falls carry you up. Step in while one runs, and jump off the top.');
  B.geyser(24,2,7,4.5).coinCol(24,4,5).fill(27,2,40,8,GROUND);
  B.row(31,12,'?B?').enemy('honeyGuard',36,9,{rx:2});
  /* a wax bridge to the second terrace, with the first drop over the middle of it */
  B.sign(38,'Wax crumbles under your feet. Keep moving!',9);
  B.row(41,8,'KKKKKKKKKKKK').coins(43,10,3).drop(47,10).coins(49,10,3);
  B.fill(53,2,60,8,GROUND).coins(55,9,3);
  B.row(64,5,'?B?').enemy('gloop',67);
  /* one honey wall and one plain: kick off the honey to the wooden post, and quickly back */
  B.sign(69,'One honey wall will do. Kick off it to the plain post, and quickly back again.');
  B.fill(74,5,74,14,HARD).fill(78,2,92,11,GROUND).sticky(78,2,78,11).coinCol(76,4,7);
  B.row(82,15,'?F?').enemy('honeyGuard',87,12,{rx:3});
  /* for Pogo: a ledge too high to jump to */
  B.row(89,17,'==').coins(89,18,2);
  B.checkpoint(98);
  B.row(101,5,'?M?').enemy('gloop',108);
  /* honey falls standing up out of the river on posts; from the top of the middle one, a jump reaches the second drop.
     For Pip, coins far out over the river. */
  B.sign(110,'Honey falls in the river! Wait for one to run, ride it up, and jump on.');
  B.fill(116,0,117,1,HARD).geyser(116,2,7,4.5,0).fill(123,0,124,1,HARD).geyser(123,2,7,4.5,1.5).fill(130,0,131,1,HARD).geyser(130,2,7,4.5,3);
  B.drop(126,12).coins(117,16,12);
  B.row(139,5,'B?B').enemy('honeyGuard',143,2,{rx:2});
  /* a long puddle under two bees */
  B.sticky(147,1,154,1).enemy('buzz',149,7).enemy('buzz',153,9).coins(148,3,6);
  /* the tallest fall, up to a ledge of comb and a life */
  B.geyser(159,2,11,5).coinCol(159,4,9).row(161,13,'=====').coins(161,14,5).row(163,17,'L');
  B.enemy('gloop',168).enemy('gloop',172).row(170,5,'?B?');
  /* for Rocko: coins on a bed of spikes */
  B.spikes(178,181).coins(178,3,4);
  B.warp(186,2,'cel').enemy('honeyGuard',191,2,{rx:1}).warp(195,3,'back',true);
  B.stairs(199,5).fill(204,2,204,6,HARD);
  B.goal(209);
  /* a storeroom of comb: a honey fall up to the third drop */
  w12Hut(B,234,257,20);
  B.warp(236,2,'cel',true).geyser(241,2,10,4.5).coinCol(241,4,8).row(243,13,'===').drop(244,14).coinBox(247,3,250,4).warp(253,2,'back');
  return B.L;
}
/* 12-3: The Wax Works, inside the hive. The workers' halls, where wax goes by on belts: a belt that helps, a low
   corridor on a belt that hinders, with grubs letting go of the ceiling, a cliff of comb to kick up, and belts over the
   honey that carry whoever stands on them toward the edge, with royal jelly between. */
function w12l3(){
  const B=LevelBuilder(264,'honey',18);
  B.room(0,233).room(240,263,0,17,true);
  B.ground(0,40).ground(45,140).ground(171,233);
  B.coins(5,3,3).row(9,5,'?M?').enemy('gloop',15);
  /* for Blorp, a lone post of wax by the gate with coins on top */
  B.fill(0,2,0,9,HARD).coins(0,10,1);
  /* a belt that helps, and the first drop over the gap at its end */
  B.sign(18,'Belts of wax carry you along. Go with them and you fly; go against them and you crawl.');
  B.conveyor(22,40,1,1).coins(26,3,4).arc(39,3,7).drop(42,6);
  /* the grub corridor, on a belt that runs against you */
  B.fill(50,6,80,17,GROUND);
  B.sign(46,'Grubs let go of the ceiling when you pass beneath. Keep moving, then hop on one once it has landed.');
  B.conveyor(53,78,1,-1).enemy('honeygrub',58,5,{rx:2}).enemy('honeygrub',66,5,{rx:2}).enemy('honeygrub',74,5,{rx:2}).coins(55,3,3).coins(63,3,3).coins(71,3,3);
  /* a cliff of comb: kick up between the post and the face, where patches of honey hold on */
  B.sign(82,'A cliff! Kick up between the post and the cliff. The patches of honey hold you while you look.');
  B.fill(87,4,87,14,HARD).sticky(87,6,87,9).fill(91,2,140,9,GROUND).sticky(91,2,91,4).sticky(91,7,91,9).coinCol(89,4,6);
  B.checkpoint(96,10);
  B.row(99,13,'?M?');
  /* a belt against you on the high floor */
  B.conveyor(104,114,9,-1).coins(106,11,6);
  B.enemy('honeyGuard',126,10,{rx:3}).fill(130,15,140,17,GROUND).enemy('honeygrub',135,14,{rx:3});
  /* belts over the honey, running for the edge, and royal jelly in the middle: a held bounce reaches the second drop */
  B.sign(138,'These belts carry you to the edge. Jump before they tip you in!',10);
  B.conveyor(143,147,8,1).conveyor(151,155,8,-1).row(159,8,'JJ').drop(160,15).conveyor(164,168,8,1).enemy('buzz',166,13);
  B.row(174,5,'B?B').enemy('gloop',178).enemy('honeyGuard',186,2,{rx:3});
  /* a tunnel one tile high, full of coins, for whoever can roll or is small */
  B.fill(192,3,198,5,HARD).coins(192,2,7);
  B.warp(202,2,'cel').warp(207,3,'back',true);
  B.stairs(208,4).fill(212,2,212,5,HARD);
  B.goal(215);
  /* a cell of comb: a pair of honey walls up to the third drop, and a life */
  w12Hut(B,240,263,18);
  B.warp(242,2,'cel',true).coinBox(245,3,247,4).row(245,7,'?L?').sticky(250,4,250,12).sticky(254,4,254,12).coinCol(252,4,7).row(255,11,'===').drop(256,12).warp(259,2,'back');
  return B.L;
}
/* 12-4: The Flooded Cellar, by candlelight. Down where the honey is stored a vat has burst, and the honey is rising,
   slowly, from the moment the level begins. The way through climbs floor by floor ahead of it (and each floor goes
   under once it is left behind): a pit and a puddle, a corridor of grubs, a guard, a cliff to kick up out of the
   flood, and then, above the honey's mark, sticky stepping stones and royal jelly on posts. */
function w12l4(){
  const B=LevelBuilder(240,'honey',20);
  B.room(0,211).room(216,239,0,19,true);
  B.rise(0.07,8,6);
  /* the bottom of the cellar, first under */
  B.ground(0,19).ground(23,36);
  B.coins(4,3,3).row(7,5,'?M?');
  B.sign(11,'The cellar is filling with honey! Keep climbing, and do not dawdle.');
  B.arc(18,3,6).sticky(26,1,31,1).coins(27,3,4).enemy('buzz',29,7);
  /* the second floor: the first drop over a pit, and a corridor of grubs */
  B.ground(37,52,4).ground(57,78,4);
  B.row(42,7,'B?B').enemy('gloop',46,4).arc(52,6,6).drop(54,9);
  B.fill(61,9,76,19,GROUND).enemy('honeygrub',64,8,{rx:2}).enemy('honeygrub',71,8,{rx:2}).coins(63,5,3).coins(70,5,3);
  /* the third floor, and a cliff to kick up out of the flood */
  B.ground(79,103,6);
  B.row(83,9,'?B?').enemy('honeyGuard',90,6,{rx:3});
  B.sign(94,'Climb out of the flood: kick up between the post and the wall!',6);
  B.fill(99,9,99,16,HARD).sticky(99,11,99,14).fill(103,0,149,9,GROUND).sticky(103,6,103,9).coinCol(101,7,6);
  /* above the honey's mark */
  B.checkpoint(108,10);
  B.row(112,13,'?M?').enemy('gloop',118,10);
  /* for Nutmeg: a Prickle on a ledge of coins */
  B.row(124,14,'=====').enemy('prickle',126,15).coins(124,15,2).coins(127,15,2);
  B.enemy('honeyGuard',133,10,{rx:2}).warp(139,2,'cel',false,10).warp(145,3,'back',true,10);
  /* sticky stepping stones; for Pip, coins far out over the honey */
  B.sign(147,'Stepping stones, and every one of them sticky. Small hops!',10);
  for(const x of [152,157,162]) B.fill(x,0,x+2,9,GROUND).sticky(x,9,x+2,9).coins(x+1,11,1);
  B.coins(151,16,14);
  B.fill(167,0,174,9,GROUND).row(169,13,'?B?');
  /* royal jelly on posts; a held bounce from the second reaches the second drop */
  B.fill(178,0,179,8,HARD).row(178,9,'JJ').fill(184,0,185,8,HARD).row(184,9,'JJ').drop(184,17);
  B.fill(189,0,211,9,GROUND);
  B.goal(193,10);
  /* the queen's pantry, high and dry: a bounce up to the third drop, and a life */
  B.fill(212,10,215,19,GROUND).fill(216,0,239,9,GROUND).fill(216,10,216,19,HARD).fill(239,10,239,19,HARD);
  B.warp(218,2,'cel',true,10).coinBox(221,11,223,12).row(221,14,'?L?').row(226,10,'J').coinCol(226,13,3).row(228,16,'===').drop(229,17).warp(234,2,'back',false,10);
  return B.L;
}
/* 12-5: The Royal Climb. Up the inside of the great hive, from the cellar floor to the roof, where the flag flies in
   the sunset. Six floors, each crossed the other way from the one below, and each left by a different sticky thing:
   a honey fall, a chimney of two honey walls, royal jelly, steps of comb, another honey fall, and at the last a
   chimney with only one honey wall. A door on the fourth floor opens into the queen's own cell. */
function w12l5(){
  const RY=51, B=LevelBuilder(82,'honey',64);
  B.set('roof',RY).room(0,55,0,63).room(58,81,0,15,true);
  B.fill(0,0,1,RY-1,GROUND).fill(54,0,57,63,GROUND);
  /* the cellar floor, left to right, and a honey fall up through the hole */
  B.ground(2,53);
  B.coins(5,3,3).row(8,5,'?M?');
  B.sign(12,'Up through the great hive to the roof! Every floor has its own way up.');
  B.enemy('gloop',19).sticky(24,1,29,1).coins(25,3,4).enemy('buzz',27,6.5).row(34,5,'B?B');
  B.geyser(46,2,10,4.5).coinCol(46,4,6);
  /* floor 1, right to left: grubs over a belt that helps, and a chimney of two honey walls in the corner.
     For Rocko, coins on spikes in the far corner. */
  B.fill(2,9,53,10,GROUND).clear(43,9,48,10).spikes(50,53,11).coins(50,12,4);
  B.conveyor(14,40,10,-1).row(34,14,'?B?').enemy('honeygrub',30,16,{rx:2}).enemy('honeygrub',21,16,{rx:2}).coins(24,12,3);
  B.fill(6,17,53,18,GROUND).fill(5,13,5,18,GROUND).sticky(5,13,5,18).sticky(1,11,1,18).coinCol(3,12,5);
  /* floor 2, left to right: the first drop, a guard, a puddle under a bee, and royal jelly up through the hole */
  B.arc(8,20,5).drop(10,23).row(14,22,'?F?').enemy('honeyGuard',22,19,{rx:3});
  B.sticky(28,18,33,18).coins(29,20,4).enemy('buzz',31,23.5).enemy('gloop',38,19);
  B.row(49,19,'JJ').coinCol(49,22,3).coinCol(50,22,3);
  /* floor 3, right to left, from the halfway flag: belts against you under grubs, a door, and steps of comb */
  B.fill(2,25,45,26,GROUND);
  B.checkpoint(42,27);
  B.row(37,30,'?M?').conveyor(14,31,26,1).enemy('honeygrub',28,32,{rx:2}).enemy('honeygrub',19,32,{rx:2}).coins(17,28,3).coins(25,28,3);
  B.door(10,27,'cell');
  B.row(4,29,'KK').row(2,32,'==').coins(4,30,2);
  /* floor 4, left to right: a guard, a cubby with a cracked door for Tumble, and a honey fall at the far end; from its
     top a jump reaches the second drop */
  B.fill(8,33,53,34,GROUND);
  B.row(18,38,'?B?').enemy('honeyGuard',26,35,{rx:3}).fill(34,35,38,37,HARD).clear(35,35,37,36).cracked(34,35,34,36).coinBox(35,35,37,36);
  B.enemy('gloop',42,35).geyser(48,35,9,4.5).coinCol(48,37,6).drop(51,47);
  /* floor 5, right to left: a puddle under a bee, and the last chimney: one honey wall, one plain */
  B.fill(2,41,44,42,GROUND);
  B.sticky(30,42,36,42).coins(31,44,5).enemy('buzz',33,47).enemy('gloop',24,43).row(16,46,'?');
  B.sign(9,'The last climb: one honey wall, one plain. Kick quickly!',43);
  B.fill(6,49,53,50,GROUND).fill(5,45,5,50,HARD).sticky(1,44,1,RY-1).coinCol(3,45,5);
  /* the roof, at sunset */
  B.coins(8,RY+1,4).arc(14,RY+1,6);
  B.goal(30,RY);
  /* the queen's cell: a pair of honey walls up to the third drop, and a life */
  B.ground(58,81).fill(58,2,58,15,HARD).fill(81,2,81,15,HARD).fill(58,16,81,63,GROUND);
  B.door(61,2,'cell').coinBox(64,3,66,4).row(64,7,'?L?').sticky(70,4,70,12).sticky(74,4,74,12).coinCol(72,4,7).row(75,11,'===').drop(76,12);
  return B.L;
}

/* ---------- the island on the map ---------- */
/* which six-sided cell of a honeycomb a spot lies in, and whether it is on the line between two cells */
function w12HexAt(x,z){ const s=2.6, cw=1.5*s, rh=Math.sqrt(3)*s, i0=Math.round(x/cw); let d1=1e9, d2=1e9, id=0;
  for(let i=i0-1;i<=i0+1;i++){ const j0=Math.round(z/rh-(i&1)*0.5); for(let j=j0-1;j<=j0+1;j++){ const dx=x-i*cw, dz=z-(j+(i&1)*0.5)*rh, d=dx*dx+dz*dz; if(d<d1){ d2=d1; d1=d; id=i*7+j*13; } else if(d<d2) d2=d; } }
  return [Math.sqrt(d2)-Math.sqrt(d1)<0.8,((id%3)+3)%3]; }
function w12MapHive(){ const a='#f2b632',b='#d98a1c',l='#ffd76a', o=[[-11.5,0,-11.5,23,1.2,23,'#c98a45']], w=[20,22,22,21,19,16,12,7]; let y=1.2;
  w.forEach((s,i)=>{ o.push([-s/2,y,-s/2,s,3.4,s,i%2?b:a],[-s/2-0.4,y+2.9,-s/2-0.4,s+0.8,0.6,s+0.8,l]); y+=3.4; });
  o.push([-1.5,y,-1.5,3,1.6,3,b],[-0.5,y+1.6,-0.5,1,1.4,1,'#8a5524'],[-3.4,1.2,10,6.8,6.4,0.8,'#8a5524']); return o; }
function w12MapHiveGlow(){ return [[-2.6,1.2,10.82,5.2,5.4,0.12,'#ffc24a'],[-1.5,1.2,10.94,3,3.8,0.1,'#fff3c2'],[-7,9,11.02,1.6,1.6,0.1,'#ffd27a'],[5.4,12.4,10.52,1.6,1.6,0.1,'#ffd27a'],[-1,16.4,9.52,1.6,1.6,0.1,'#ffd27a']]; }
defWorld({n:12,name:'Honeycomb Heights',theme:'honey',levels:[w12l1,w12l2,w12l3,w12l4,w12l5],
  map:{
    /* meadow below, and on the terraces a honeycomb in three golds, each cell edged in amber */
    ground:(h,p,x,z)=>{ if(h<4) return [p<0.3?['#a2e070','#98d868']:['#86d456','#7ccc50'],['#c48a4a','#b47a3e']];
      const q=w12HexAt(x+0.5,z+0.5); return [q[0]?['#d9962a','#d08c22']:q[1]===0?['#ffd76a','#f9cf60']:q[1]===1?['#f6c44a','#eebc42']:['#ffe08a','#f8d87e'],['#c98a3c','#b97a30']]; },
    pond:['#ffcf5a','#ffb428','#e08a12'],
    scatter(M,c){ const r=c.r;
      if(r<0.1&&c.clear(2)) M.put(M.flora,w12Daisy(c.R),c.x,c.y,c.z,0.5+c.r2*0.2,0.25);
      else if(r<0.17&&c.clear(2.6)) M.put(M.flora,w12Sunflower(c.R),c.x,c.y,c.z,0.55,0.22);
      else if(r<0.24){ M.put(M.land,w12Skep(),c.x,c.y,c.z,0.6); if(c.r2<0.5){ M.glow.push([c.x-0.07,c.y+0.06,c.z+0.26,0.14,0.12,0.02,'#ffd27a']); M.lamp(c.x,c.y+0.4,c.z+0.4,0xffc24a,1,4); } }
      else if(r<0.38) M.put(M.flora,dFlower(pick(c.R,['#ffffff','#ffe14d','#ff9fc6','#b58cff'])),c.x,c.y,c.z,0.75,1);
      else if(r<0.44) M.put(M.land,w12Pot(),c.x,c.y,c.z,0.55);
      else if(r<0.5) M.put(M.land,w12Clover(),c.x,c.y,c.z,0.9);
      if(r>0.86) M.mote({kind:1,x:c.x,y:c.y+0.5+c.r2*0.7,z:c.z,col:'#ffd23e',size:0.055,span:0.8,rate:0.3+c.r2*0.25}); },
    /* the great hive: a tall dome in bands, its door alight, and bees going round it */
    landmark(M,x,y,z){ M.put(M.land,w12MapHive(),x,y,z,1); M.put(M.glow,w12MapHiveGlow(),x,y,z,1); M.lamp(x,y+0.6,z+1.8,0xffc24a,1.6,7);
      for(let i=0;i<9;i++) M.mote({kind:1,x:x,y:y+0.9+i*0.36,z:z+0.3,col:i%3?'#ffd23e':'#fff3a0',size:0.07,span:1.5+((i*7)%4)*0.18,rate:0.3+i*0.05,ph:i*1.7}); }
  }});
