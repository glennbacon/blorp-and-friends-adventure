/* ================= World 39: Balloon Fiesta ================= */
/* A hot-air balloon festival high over the patchwork fields: dozens of balloons in every colour and pattern, near and
   far, rising at dawn, drifting at noon among the cumulus, black against the sunset, and glowing like lanterns at night
   while the fireworks go up. The hero goes from basket to deck to airship far above the ground, so a miss is a long
   fall into nothing. Here the balloons are the ground: baskets hung in pairs from one rope that sink as their partner
   rises, burners whose roar lifts whoever stands in the flame, bunting strung between balloons to swing on, little
   party balloons to bounce on, lantern balloons rising like bubbles, airship decks with cannons and propeller wind, a
   balloon race of baskets on cables, and a firework finale. Its own creatures: the Gull that dives from the sky, the
   Sandbag that drops on whoever passes underneath, the Pilot, a Grumblob in a tiny balloon who drops ballast, and the
   Fizzer, a firework with legs that rushes along its ledge. */

/* ---------- the tune ---------- */
/* @song */
/* A major in three, a fiesta waltz: a bright trumpet with a little vibrato carries the tune, a plucked guitar rolls the
   chords, an accordion goes oom-pah-pah on the second and third beats, the bass walks root and fifth, and a kick,
   snare and wood block keep it spinning. The middle eight climbs to D and soars like a balloon slipping its ropes,
   before the tune comes home. */
SONGS.fiesta=(()=>{
  const A1='E5 - C#5 E5 A5 -  G#5 - F#5 E5 C#5 -  F#5 - D5 F#5 A5 -  G#5 - - E5 - -  E5 - C#5 E5 A5 -  C#6 - B5 A5 F#5 -  B4 C#5 D5 E5 G#5 B5  A5 - - - . .  ';
  const A2='E5 - C#5 E5 A5 -  G#5 - F#5 E5 C#5 -  F#5 - D5 F#5 A5 -  G#5 - - E5 - -  E5 - C#5 E5 A5 -  C#6 - B5 A5 F#5 D5  C#5 - B4 - E5 -  A4 - - - . .  ';
  const Bm='F#5 - A5 - D6 -  C#6 - B5 - A5 -  B5 - G#5 - E5 -  A5 - - E5 - -  F#5 - A5 - D6 -  C#6 - A5 - F#5 -  G#5 - B5 - D6 -  B5 - - G#5 - -  ';
  const lead=A1+A2+Bm+A2;
  const chA='A E D E A F#m E A', chB='D A E A D F#m E7 E';
  const ch=[chA,chA,chB,chA].join(' ');
  let dr=''; for(let i=0;i<32;i++) dr+=i%8===0?'kx . s . s h ':i%8===7?'k m m l s s ':i%2?'k w s h s w ':'k . s . s r ';
  return song({key:'A major',bpm:138,spb:2,bpb:3,ec:0.5,fb:0.25},
    [{w:'sawtooth',v:0.065,lp:[3,5],a:0.02,s:0.75,g:0.85,vib:10,vr:5,e:1,r:0.25,pan:-0.1},lead],
    [{w:'triangle',v:0.09,g:0.4,r:0.15,pan:0.3},musArp(ch,6,'1 5 8 5 3^ 5','A3')],
    [{w:'square',v:0.026,det:8,lp:[3,1.5],g:0.45,pan:-0.3},musChord(ch,6,'. . x . x .','A3')],
    [{w:'triangle',v:0.24,g:0.7},musArp(ch,6,'1 - . 5 - .','E2')],
    [{dr:1,v:0.85},dr]);
})();
/* @endsong */

/* ---------- colours ---------- */
/* a balloon's two colours and its pattern: 0 gores (upright stripes), 1 bands, 2 zigzag, 3 a belt round its middle */
const w39Cols=[['#ff4f6b','#ffd23e',0],['#2f8fe8','#ffffff',1],['#ffd23e','#ff7a2a',2],['#9a5ae8','#7fe0ff',0],['#2fc68a','#fff4d0',3],
  ['#ff8fc7','#ffffff',2],['#ff7a2a','#2a3a8a',1],['#e83a3a','#ffffff',0],['#3ad0d0','#ff4f6b',3],['#ffffff','#2f8fe8',2],['#ffb020','#9a2a6a',0],['#7fd04e','#ffe14d',1]];
const w39Flags=['#ff4f6b','#ffd23e','#2f8fe8','#2fc68a','#ff8fc7','#ff7a2a','#ffffff'];
const w39Wick='#b9824a', w39WickD='#8a5a2a', w39WickL='#d8a46a';

/* ---------- models (eighths of a tile unless they say otherwise) ---------- */
/* A balloon's envelope, from its mouth (the origin) up: stacked rounds, widest two-thirds of the way up, in its
   pattern, with a crown on top and a dark skirt at the mouth. About 30 tall and 21 across. */
function w39Env(c1,c2,pat){ const b=[], R=[2.4,4,5.8,7.4,8.8,9.8,10.4,10.6,10.2,9.4,8,5.6];
  R.forEach((r,i)=>{ const y=i*2.4, c=pat===1&&(i>>1)%2?c2:c1;
    b.push([-r,y,-r*0.8,2*r,2.4,1.6*r,c],[-r*0.8,y,-r,1.6*r,2.4,2*r,c]);
    if(pat===0) for(const k of [-0.55,0.55]) b.push([k*r-r*0.14,y,-r-0.06,r*0.28,2.4,2*r+0.12,c2]);
    else if(pat===2){ const q=i%4, k=(q<2?q:4-q)*0.45-0.45; b.push([k*r-r*0.18,y,-r-0.06,r*0.36,2.4,2*r+0.12,c2]); }
    else if(pat===3&&i>=4&&i<=8) b.push([-r-0.06,y+0.6,-r*0.8-0.06,2*r+0.12,1.2,1.6*r+0.12,c2],[-r*0.8-0.06,y+0.6,-r-0.06,1.6*r+0.12,1.2,2*r+0.12,c2]); });
  b.push([-3,28.8,-3,6,1,6,pat===1?c1:c2],[-1.2,29.8,-1.2,2.4,0.5,2.4,shade(c1,0.8)],[-2.6,-0.6,-2.6,5.2,0.8,5.2,'#5a3a2a']);
  /* a little shine on the shoulder */
  b.push([-6.4,17,7.4,2.4,4,0.4,mixc(c1,'#ffffff',0.45)]);
  return b; }
/* the basket under it, its ropes and its burner; the basket's floor is 11 below the mouth */
function w39Basket(){ const b=[[-3,-11,-3,6,4.6,6,w39Wick],[-3.05,-10,-3.05,6.1,0.5,6.1,w39WickD],[-3.05,-8.4,-3.05,6.1,0.5,6.1,w39WickD],[-3.4,-6.6,-3.4,6.8,0.9,6.8,'#7a4a24'],
    [-1.4,-4.2,-1.4,2.8,0.6,2.8,'#4a4a52'],[-0.8,-3.6,-0.8,1.6,1.2,1.6,'#6a6a72']];
  for(const q of [[-1,-1],[1,-1],[-1,1],[1,1]]) b.push([q[0]*2.7-0.15,-5.8,q[1]*2.7-0.15,0.3,5.4,0.3,'#e8d8b8']);
  return b; }
function w39Flame(){ return [[-0.7,-2.4,-0.7,1.4,2.2,1.4,'#ffb040'],[-0.4,-0.6,-0.4,0.8,1.4,0.8,'#fff0a0']]; }
const w39Balloon=(c1,c2,pat)=>w39Env(c1,c2,pat).concat(w39Basket());
/* sandbags piled up */
function w39dSandbags(){ const c='#c8a070', d='#a07848', b=[];
  for(const q of [[-5,0],[-1,0],[3,0],[-3,2.6],[1,2.6],[-1,5.2]]) b.push([q[0]-0.2,q[1],-2.2,4.2,2.6,4.4,c],[q[0]+1.4,q[1]+0.8,2.25,1.2,1,0.1,d],[q[0]-0.25,q[1]+1.1,-2.25,4.3,0.4,4.5,d]);
  return b; }
/* a pair of gas cylinders for the burners */
function w39dTanks(){ const b=[]; for(const q of [[-2.2,'#3a7ad8'],[1.4,'#e8e8ee']]){ const x=q[0], c=q[1];
  b.push([x-1.6,0,-1.6,3.2,7,3.2,c],[x-1.2,7,-1.2,2.4,0.8,2.4,shade(c,0.85)],[x-0.4,7.8,-0.4,0.8,1,0.8,'#5a5a62'],[x-1.65,2,-1.65,3.3,0.5,3.3,shade(c,0.8)],[x-1.65,5,-1.65,3.3,0.5,3.3,shade(c,0.8)]); }
  return b; }
/* a coil of rope */
function w39dCoil(){ return [[-3,0,-3,6,0.8,6,'#e8d8b8'],[-2.6,0.8,-2.6,5.2,0.8,5.2,'#d8c8a0'],[-2.8,1.6,-2.8,5.6,0.8,5.6,'#e8d8b8'],[-1.4,1.7,-1.4,2.8,0.8,2.8,'#8a6a4a']]; }
/* a picnic hamper with a checked cloth */
function w39dHamper(){ return [[-3,0,-2.4,6,3.4,4.8,w39Wick],[-3.05,1.2,-2.45,6.1,0.4,4.9,w39WickD],[-3.2,3.4,-2.6,6.4,0.6,5.2,w39WickD],[-0.4,4,-2.6,0.8,1.6,0.6,'#7a4a24'],[-0.4,5.2,-2.6,0.8,0.5,5.2,'#7a4a24'],
  [-5.6,0,1.6,4,0.2,4,'#ff4f6b'],[-4.6,0,1.6,1,0.25,1,'#ffffff'],[-2.6,0,1.6,1,0.25,1,'#ffffff'],[-5.6,0,3.6,1,0.25,1,'#ffffff'],[-3.6,0,3.6,1,0.25,1,'#ffffff']]; }
/* a flagpole with a long pennant */
function w39dPennant(c){ return [[-0.4,0,-0.4,0.8,14,0.8,'#f4f0e6'],[-0.7,14,-0.7,1.4,0.8,1.4,'#ffd23e'],[0.4,10.4,-0.15,6,3,0.3,c],[6.4,11,-0.15,3,1.8,0.3,c],[9.4,11.4,-0.15,2,1,0.3,c]]; }
/* bunting on a line between two poles: little flags in every colour */
function w39dBunting(R){ const k='#f4f0e6', b=[[-12,0,-0.4,0.8,15,0.8,k],[11.2,0,-0.4,0.8,15,0.8,k]];
  for(let i=0;i<10;i++){ const x=-11+i*2.3, y=14.6-Math.sin((i+0.5)/10*Math.PI)*2.6, c=w39Flags[(i+((R()*7)|0))%w39Flags.length];
    b.push([x,y,-0.1,2.3,0.2,0.2,'#e8d8b8'],[x+0.3,y-1.4,-0.12,1.6,1.4,0.24,c],[x+0.7,y-2.2,-0.12,0.8,0.8,0.24,c]); }
  return b; }
/* a bunch of party balloons on strings, for the lip */
function w39dParty(R){ const b=[]; for(let i=0;i<3;i++){ const c=pick(R,w39Flags), x=(i-1)*1.6, h=5+i%2*1.6+R();
  b.push([x-0.1,0,-0.1,0.2,h,0.2,'#f4f0e6'],[x-1,h,-1,2,2.4,2,c],[x-0.7,h+2.4,-0.7,1.4,0.6,1.4,c],[x-0.6,h+1.4,0.95,0.5,0.6,0.15,'#ffffff']); }
  return b; }
/* the inflator fan that blows the envelope up on the ground: a ring of a cage on a frame */
function w39dFan(){ const g='#6a6a72', b=[[-3,0,-2,6,1,4,'#3a3a42'],[-0.6,1,-0.6,1.2,2,1.2,g]];
  for(let i=0;i<8;i++){ const a=i/8*6.283; b.push([Math.cos(a)*3.4-0.4,6+Math.sin(a)*3.4-0.4,-0.8,0.8,0.8,1.6,g]); }
  b.push([-1,5,0.2,2,2,0.5,'#ff7a2a'],[-3.2,5.6,0.4,6.4,0.4,0.2,'#c8c8d0'],[-0.2,2.8,0.4,0.4,6.4,0.2,'#c8c8d0']); return b; }
/* a lantern on a pole, for the night */
function w39dLantern(){ const k='#4a3a2a'; return [[-0.4,0,-0.4,0.8,12,0.8,k],[-0.4,11.4,-0.4,3.6,0.6,0.8,k],[2.6,10.2,-0.1,0.3,1.2,0.3,k],[1.7,6.8,-0.9,2.2,0.6,2.2,k]]; }
function w39dLanternGlass(){ return [[1.9,7.4,-0.7,1.8,2.8,1.8,'#ffd27a']]; }

/* far away, in whole tiles: an airship, a cigar of silver with a band of colour, fins, a gondola and a propeller */
function w39fShip(c){ const s='#e8e4dc', d='#bcb6ac', b=[];
  [[-8,0.9],[-6.6,1.4],[-4.6,1.7],[4,1.7],[6,1.4],[7.4,0.9]].forEach((q,i,a)=>{ const x0=q[0], x1=i<a.length-1?a[i+1][0]:8.4, r=q[1]; b.push([x0,-r,-r,x1-x0,2*r,2*r,i%2?d:s]); });
  b.push([-4.6,-1.75,-1.75,8.6,3.5,3.5,s],[-1,-1.78,-1.78,1.4,3.56,3.56,c],[1.6,-1.78,-1.78,0.6,3.56,3.56,c]);
  b.push([-9.2,-0.15,-2.2,2,0.3,4.4,c],[-9.2,-2.2,-0.15,2,4.4,0.3,c],[-1.8,-2.8,-0.6,4,1.1,1.2,'#5a4a3a'],[-1.6,-2.4,0.62,3.6,0.4,0.05,'#ffe8a0'],[-10,-0.6,-0.1,0.3,1.2,0.2,'#5a5a62']);
  return b; }
function w39fShipGlow(){ return [[-1.6,-2.45,0.63,3.6,0.45,0.06,'#ffd27a']]; }
/* an airship over a gondola deck in the lane, from x0 to x1 with its deck's surface at y: a long silver envelope with a
   band of colour behind the lane, the cables down to the deck, fins at the tail and a keel under the deck */
function w39Hull(S,x0,x1,y,c,lit){ const far=S.far, s='#e8e4dc', d='#c8c2b8', cx=(x0+x1)/2, L=x1-x0+6, r=2.6, z=-5.5, yc=y+6+r;
  [[0,0.45],[0.06,0.75],[0.14,0.92],[0.26,1],[0.74,0.92],[0.86,0.75],[0.94,0.45],[1,0]].reduce((a,q)=>{ const xa=cx-L/2+a[0]*L, xb=cx-L/2+q[0]*L, k=Math.max(a[1],q[1])*r;
    far.push([xa,yc-k,z-k,xb-xa,2*k,2*k,q[0]>0.5?d:s]); return q; });
  far.push([cx-L*0.1,yc-r-0.05,z-r-0.05,1.2,2*r+0.1,2*r+0.1,c],[cx+L*0.05,yc-r-0.05,z-r-0.05,0.5,2*r+0.1,2*r+0.1,c],[cx-L/2-1.8,yc-0.15,z-2.8,2.4,0.3,5.6,c],[cx-L/2-1.8,yc-2.6,z-0.15,2.4,5.2,0.3,c]);
  if(lit) for(let x=x0+2;x<x1-1;x+=4) S.glowFar.push([x,yc-r*0.55,z+r*0.92,1,0.6,0.1,'#ffd27a']);
  for(let x=x0+1;x<=x1;x+=5){ far.push([x,y,-1.6,0.12,yc-r*0.7-y,0.12,'#5a5a62']); }
  far.push([x0,y-3.2,-1,x1-x0+1,1.2,2,'#8a5a3a'],[x0+2,y-4.2,-0.8,x1-x0-3,1,1.6,'#6a4228'],[x0-0.2,y-2.1,-1.05,x1-x0+1.4,0.2,2.1,'#ffd23e']); }
/* a festival tent, for the map */
function w39dTent(c){ const b=[[-5,0,-4,10,4,8,'#fff4e0']]; for(let i=0;i<5;i++) b.push([-5+i*2,0,4,1,4,0.2,c]);
  [[6,1],[4.6,1.4],[3,1.4],[1.4,1.4]].reduce((y,q)=>{ b.push([-q[0],y,-q[0]*0.8,2*q[0],q[1],1.6*q[0],(y|0)%2?c:'#fff4e0']); return y+q[1]; },4);
  b.push([-0.2,9.2,-0.2,0.4,2.4,0.4,'#4a3a2a'],[0.2,10.6,-0.1,2,1,0.2,c]); return b; }

/* ---------- the world's own creatures ---------- */
/* The Gull: a big festival gull that glides to and fro over its beat. When it spots the hero below it hangs in the
   air, flapping and crying, and then dives straight at where he stood, and flies home. Stomp it as it goes back up. */
function w39mGull(){ const w='#ffffff', g='#c8d0dc', k='#2c2447';
  return [[-3,1,-1.6,6,2.6,3.2,w],[-3,3.4,-1.4,5,0.6,2.8,g],[2,2.6,-1.2,2.6,2.6,2.4,w],[4.6,3.2,-0.4,1.8,0.7,0.8,'#ffb020'],[5.8,2.9,-0.4,0.6,0.5,0.8,'#e8503a'],
    [-5,2.2,-1,2.2,1.2,2,g],[-5.6,2.4,-0.8,0.8,0.8,1.6,k],[-0.6,0,-0.4,0.4,1,0.3,'#ffb020'],[0.8,0,-0.4,0.4,1,0.3,'#ffb020'],
    ...eye(3,3.8,1.2,1.1,1.1,0.6,0.7,0.4,0.2),[2.8,5,1.3,1.6,0.3,0.2,k]]; }
function w39mGullWing(s){ const g='#c8d0dc', k='#2c2447'; return [[-2,0,0,4,0.5,s*5,g],[-1.4,0.1,s*5,2.8,0.4,s*2,k]].map(q=>q[5]<0?[q[0],q[1],q[2]+q[5],q[3],q[4],-q[5],q[6]]:q); }
defEnemy('fiestaGull',{w:0.9,h:0.6,stomp:true,fly:true,
  init(e,d){ e.ox=d.x; e.oy=d.y; e.rx=d.rx===undefined?3:d.rx; e.st=0; e.stT=1+Math.random(); e.tx=0; e.ty=0; e.face=-1; e.u=Math.random()*6; },
  mesh(){ const g=G1('w39Gull',w39mGull), u=g.userData; u.wl=vmesh('w39GullWL',()=>w39mGullWing(-1)); u.wr=vmesh('w39GullWR',()=>w39mGullWing(1));
    u.wl.position.set(-0.4*S8,3.6*S8,-1*S8); u.wr.position.set(-0.4*S8,3.6*S8,1*S8); g.add(u.wl,u.wr); return g; },
  tick(e,dt){ const p=player; e.stT-=dt; e.u+=dt;
    if(e.st===0){ const nx=e.ox+Math.sin(e.u*0.7)*e.rx; if(Math.abs(nx-e.x)>0.001) e.face=nx<e.x?-1:1; e.x=nx; e.y=e.oy+Math.sin(e.u*2.2)*0.25;
      if(e.stT<=0&&!p.dead&&Math.abs(p.x-e.x)<5&&p.y<e.y-1&&e.y-p.y<8){ e.st=1; e.stT=0.65; e.face=p.x<e.x?-1:1; e.tx=p.x; e.ty=p.y+0.3; if(onScreen(e)){ soundAt(e.x); sfx.caw(); } } }
    else if(e.st===1){ e.y+=dt*0.8; if(e.stT<=0){ e.st=2; e.stT=1.4; } }
    else if(e.st===2){ const dx=e.tx-e.x, dy=e.ty-e.y, d=Math.hypot(dx,dy); if(d<0.3||e.stT<=0){ e.st=3; e.stT=2; } else { const v=Math.min(d,10*dt); e.x+=dx/d*v; e.y+=dy/d*v; } }
    else { const hx=e.ox+Math.sin(e.u*0.7)*e.rx, dx=hx-e.x, dy=e.oy-e.y, d=Math.hypot(dx,dy); if(Math.abs(dx)>0.05) e.face=dx<0?-1:1;
      if(d<0.2||e.stT<=0){ e.x=hx; e.y=e.oy; e.st=0; e.stT=1.6; } else { const v=Math.min(d,4.5*dt); e.x+=dx/d*v; e.y+=dy/d*v; } } },
  anim(e,m,dt,time){ const u=m.userData, f=e.st===1?Math.sin(time*26)*0.9:e.st===2?0.5:Math.sin(time*(e.st===3?12:5)+e.ox)*0.6;
    m.scale.x=e.face; u.wl.rotation.x=f; u.wr.rotation.x=-f; m.rotation.z=e.st===2?-0.5:e.st===3?0.25:0; }});

/* The Sandbag: ballast hung on a rope from a basket somewhere overhead. When the hero walks underneath it twitches,
   drops like a stone, sits a moment, and is hauled back up. Its top is safe to stand on, and it can carry a hero up. */
function w39mSandbag(){ const c='#c8a070', d='#a07848', k='#2c2447'; return [[-3,0,-3,6,5,6,c],[-3.4,0.8,-3.4,6.8,3,6.8,c],[-1.4,5,-1.4,2.8,0.9,2.8,d],[-0.8,5.9,-0.8,1.6,0.6,1.6,c],
  [-2.6,1.2,3.42,5.2,0.6,0.1,'#b03a2a'],...eye(-2.4,2.2,3.4,1.6,1.4,0.8,0.8,0.4,0.1),...eye(0.8,2.2,3.4,1.6,1.4,0.8,0.8,0.4,0.1),[-2.6,3.7,3.5,2,0.4,0.2,k],[0.6,3.7,3.5,2,0.4,0.2,k]]; }
defEnemy('fiestaSandbag',{w:0.85,h:0.8,fly:true,heavy:true,fireproof:true,bouncy:true,noFreeze:true,
  init(e,d){ e.oy=d.y; e.st=0; e.wait=0; e.vy=0; },
  mesh(){ const g=G1('w39Sandbag',w39mSandbag), u=g.userData; u.rope=vmesh('w39Rope',()=>[[-0.3,0,-0.3,0.6,8,0.6,'#e8d8b8']]); u.rope.position.y=6.4*S8; g.add(u.rope); return g; },
  tick(e,dt){ const p=player;
    if(e.st===0){ e.wait-=dt; if(Math.abs(p.x-e.x)<1.6&&p.y<e.y&&e.y-p.y<12&&!p.dead&&e.wait<=0){ e.st=1; e.wait=0.35; if(onScreen(e)){ soundAt(e.x); sfx.rattle(); } } }
    else if(e.st===1){ e.wait-=dt; if(e.wait<=0){ e.st=2; e.vy=0; } }
    else if(e.st===2){ e.vy=Math.max(-20,e.vy-60*dt); e.y+=e.vy*dt; const ty=Math.floor(e.y);
      if(e.y<-3){ e.st=4; }
      else if(ty>=0&&(solidAt(Math.floor(e.x-0.4),ty)||solidAt(Math.floor(e.x+0.4),ty)||semiAt(Math.floor(e.x),ty))){ e.y=ty+1; e.st=3; e.wait=1.2; if(onScreen(e,2)){ soundAt(e.x); sfx.thud(); dust(e.x-0.5,e.y,3,-1); dust(e.x+0.5,e.y,3,1); } } }
    else if(e.st===3){ e.wait-=dt; if(e.wait<=0) e.st=4; }
    else { e.y+=3*dt; if(e.y>=e.oy){ e.y=e.oy; e.st=0; e.wait=0.8; } } },
  anim(e,m,dt,time){ const u=m.userData; m.position.x=e.x+(e.st===1?Math.sin(time*60)*0.05:0); m.rotation.z=e.st===0?Math.sin(time*1.4+e.oy)*0.05:0;
    u.rope.scale.y=Math.max(0.1,e.oy+12-e.y); }});

/* The Pilot: a Grumblob in goggles, in a balloon of his own just big enough for him. He drifts after the hero and,
   whenever his burner flares and his basket shakes, drops a bag of ballast straight down. Stomp his balloon. */
function w39mPilot(){ const g='#9b5de5', d='#5a2ea6', k='#2c2447', b=scaled(w39Env('#ff7a2a','#ffd23e',0),0.42).map(q=>[q[0],q[1]+9.2,q[2],q[3],q[4],q[5],q[6]]);
  b.push([-2.8,0,-2.8,5.6,3.4,5.6,w39Wick],[-2.85,1.2,-2.85,5.7,0.4,5.7,w39WickD],[-3.1,3.2,-3.1,6.2,0.7,6.2,'#7a4a24']);
  for(const q of [[-1,-1],[1,-1],[-1,1],[1,1]]) b.push([q[0]*2.6-0.12,3.8,q[1]*2.6-0.12,0.24,5.4,0.24,'#e8d8b8']);
  b.push([-2,3.2,-1.8,4,3.4,3.6,g],[-2.1,5.6,-1.9,4.2,1,3.8,'#7a4a24'],[-2.2,4.6,1.6,1.8,1.4,0.4,'#8a8a92'],[0.4,4.6,1.6,1.8,1.4,0.4,'#8a8a92'],[-1.9,4.8,1.9,1.2,1,0.2,'#bfe8ff'],[0.7,4.8,1.9,1.2,1,0.2,'#bfe8ff'],
    [-1,3.5,1.85,2,0.4,0.15,k],[-2.2,3.2,-0.4,0.8,1.2,0.8,d]);
  return b; }
function w39mPellet(){ return [[-2,-2,-2,4,3.6,4,'#c8a070'],[-0.8,1.6,-0.8,1.6,0.8,1.6,'#a07848']]; }
defEnemy('fiestaPilot',{w:1,h:2.3,stomp:true,fly:true,
  init(e,d){ e.ox=d.x; e.oy=d.y; e.rx=d.rx===undefined?5:d.rx; e.st=0; e.stT=2+Math.random(); e.u=Math.random()*6; },
  mesh(){ const g=G1('w39Pilot',w39mPilot), u=g.userData; u.fl=vmesh('w39PilotFlame',()=>scaled(w39Flame(),1.2).map(q=>[q[0],q[1]+10.6,q[2],q[3],q[4],q[5],q[6]]),MAT.glow); u.fl.visible=false; g.add(u.fl); return g; },
  onKill(e){ burst(e.x,e.y+1.6,'#ff7a2a',10,5,0.14,0.5); },
  tick(e,dt){ const p=player; e.u+=dt; e.stT-=dt; const tx=clamp(p.x,e.ox-e.rx,e.ox+e.rx); e.x+=clamp(tx-e.x,-1,1)*1.3*dt; e.y=e.oy+Math.sin(e.u*1.3)*0.3;
    if(e.st===0){ if(e.stT<=0&&!p.dead&&Math.abs(p.x-e.x)<9&&onScreen(e)){ e.st=1; e.stT=0.7; soundAt(e.x); sfx.fuse(); } }
    else if(e.stT<=0){ e.st=0; e.stT=2.6+Math.random()*0.8; throwAt(e.x,e.y-0.1,0,-1,w39mPellet,'w39Pellet',{col:'#c8a070',r:0.35}); } },
  anim(e,m,dt,time){ const u=m.userData; u.fl.visible=e.st===1&&Math.sin(time*40)>-0.3; m.rotation.z=e.st===1?Math.sin(time*50)*0.06:Math.sin(time*1.1+e.ox)*0.04; }});

/* The Fizzer: a firework rocket on little legs, its fuse fizzing. It ambles along its ledge; when the hero is on its
   level and near, it hisses, then rushes at him, stops short of the edge, and stands smoking for a moment. A stomp
   puts it out at any time. Head toward +z. */
function w39mFizz(){ const r='#e83a5a', y='#ffd23e', k='#2c2447';
  return [[-2,1,-2,4,5.8,4,r],[-2.05,2.2,-2.05,4.1,0.8,4.1,y],[-2.05,4.6,-2.05,4.1,0.8,4.1,y],[-1.5,6.8,-1.5,3,1.4,3,y],[-0.8,8.2,-0.8,1.6,1,1.6,r],[-0.2,9.2,-0.2,0.4,1.2,0.4,'#4a3a2a'],
    ...eye(-1.7,3,2,1.4,1.4,0.7,0.8,0.4,0.2),...eye(0.3,3,2,1.4,1.4,0.7,0.8,0.3,0.2),[-0.6,1.8,2.05,1.2,0.4,0.1,k],[-1.6,0,-0.8,1.2,1,1.6,k],[0.4,0,-0.8,1.2,1,1.6,k]]; }
defEnemy('fiestaFizz',{w:0.7,h:1.1,stomp:true,
  init(e){ e.dir=-1; e.st=0; e.stT=0.5; },
  mesh:()=>G1('w39Fizz',w39mFizz),
  onKill(e){ burst(e.x,e.y+0.6,'#ffd23e',10,5,0.12,0.5,true); },
  tick(e,dt){ const p=player; e.stT-=dt;
    if(e.st===0){ e.vx=e.dir*1.1; if(ledgeAhead(e)){ e.dir=-e.dir; e.vx=-e.vx; } if(walk(e,dt)) e.dir=-e.dir;
      if(e.stT<=0&&!p.dead&&Math.abs(p.y-e.y)<1.5&&Math.abs(p.x-e.x)<6){ e.st=1; e.stT=0.6; e.dir=p.x<e.x?-1:1; if(onScreen(e)){ soundAt(e.x); sfx.fuse(); } } }
    else if(e.st===1){ e.vx=0; walk(e,dt); if(e.stT<=0){ e.st=2; e.stT=1.3; } }
    else if(e.st===2){ e.vx=e.dir*7; if(ledgeAhead(e)||e.stT<=0){ e.vx=0; e.st=3; e.stT=1.4; } else if(walk(e,dt)){ e.st=3; e.stT=1.4; } }
    else { e.vx=0; walk(e,dt); if(e.stT<=0){ e.st=0; e.stT=1; } }
    if(e.st<3&&Math.random()<dt*(e.st?40:8)) spawnPart(e.x,e.y+1.25,0.1,e.st?'#ffe070':'#ffb040',(Math.random()-0.5)*2,1+Math.random()*2,(Math.random()-0.5),0.3,0.07,8,true);
    else if(e.st===3&&Math.random()<dt*10) spawnPart(e.x,e.y+1.2,0,'#c8c8d0',0,0.8,0,0.6,0.12,-1); },
  anim(e,m,dt,time){ m.rotation.y=e.dir*0.5; m.rotation.z=e.st===1?Math.sin(time*50)*0.08:e.st===2?-e.dir*0.25:0; if(e.st===0) m.position.y+=Math.abs(Math.sin(time*9+e.x))*0.04; }});

/* a firework rocket takes the place of a cannon's rocket: it is still a rocket, stompable, and flies straight */
function w39mRocket(){ const r='#e83a5a', y='#ffd23e'; return [[-1.8,1.4,-3,3.6,3.6,6,r],[-1.9,1.3,-1.6,3.8,3.8,0.8,y],[-1.9,1.3,1.2,3.8,3.8,0.8,y],[-1.2,2,3,2.4,2.4,1.2,y],[-0.6,2.6,4.2,1.2,1.2,0.8,'#ffffff'],[-0.3,2.9,-7,0.6,0.6,4,'#c8a070'],
  [1.8,3.2,0.2,0.15,1.2,1.2,WHITE],[1.9,3.4,0.6,0.12,0.6,0.6,INK],[-1.95,3.2,0.2,0.15,1.2,1.2,WHITE],[-2.02,3.4,0.6,0.12,0.6,0.6,INK]]; }

/* ---------- the theme ---------- */
THEMES.fiesta={ music:'fiesta', air:'wind',
  sky:['#5a5aa8','#ff9ab0','#ffd890'], skyMid:0.5, glowCol:0xffc890, sunGlow:1.1, disc:['#ffb03a','#ffe08a','#d0601a'], discX:-0.5,
  cloud:0.45, cloudCol:'#ffd8d0', cloudShade:'#c890b8', cloudY:0.6, rays:0.55, spokes:0.25,
  fog:0xf0b8b0, fogNear:24, fogFar:260,
  hemiSky:0xffe0e0, hemiGround:0xd8a890, hemiI:0.6, sunI:0.66, sunCol:0xffd0a0, sunDir:[-0.7,0.4,0.5],
  top:'#e8b874', topS:['#f0c484','#deac68','#ecbe7c','#d8a464'], dirt:'#b98248', dirtS:['#a87440','#c88e52','#9a6a3a'], cap:'#e0ae68', capL:'#f8d498', capD:'#9a6a34',
  brick:['#e07848','#a0442a','#f8b088'], hard:['#c8945a','#f0c48a','#8a5a2a'], pipe:['#e0b040','#fff0a0','#a07010','#5a3a00'],
  semi:'plank', plat:['#c8904a','#8a5a2a'], dust:'#fff0e0', back:-3,
  liquid:{kind:'void'}, bloom:0.9, hi:0.14, sat:1.08, vig:0.32, dof:0.45,
  bounce:{kind:'tramp',cols:['#ff5a6a','#fff0e0','#c02a3a']}, bounceCol:'#ffd0d8', bumper:['#ff6aa0','#ffffff','#ffd23e'],
  rope:['#f4e8d0','#d8c8a8','#ff4f6b'], cart:[w39Wick,'#ffd23e','#5a3a20'], rail:['#9a9ab0','#5a5a70'], scale:[w39Wick,w39WickD],
  geyser:['#ff8a2a','#ffe070'], crack:['#d8c0a0','#f4e0c4','#a08a6a'], door:['#7a4a24','#2a6ab0','#ffd23e'],
  kiteCols:['#ff4f6b','#ffd23e','#2f8fe8','#2fc68a','#ff8fc7'], stackCols:['#ff7a2a','#ffd23e','#ff4f6b'],
  grade:{shadow:[1.0,0.94,1.04],high:[1.08,1.0,0.92]},
  skins:{rocket:w39mRocket},
  w39:{field:['#8ec860','#a8d070','#d8c868','#c8a860','#7ab858','#b8d080','#e0d090'],far:0,glow:0,rise:1},
  looks:[null,
    /* 39-2: a clear morning, blue and fresh, the whole sky full of balloons */
    {sky:['#3a8ae8','#a8d8ff','#f0f8ff'],fog:0xd8ecfa,glowCol:0xfff4d0,sunGlow:0.85,disc:['#ffe14d','#fff3a0','#e8a018'],discX:0.5,cloud:0.5,cloudCol:'#ffffff',cloudShade:'#d0e0f4',cloudY:0.66,rays:0.35,
      hemiSky:0xffffff,hemiGround:0xd0d8c0,hemiI:0.64,sunI:0.72,sunCol:0xfff4e0,sunDir:[-0.4,0.75,0.5],grade:{shadow:[0.97,0.98,1.04],high:[1.04,1.02,0.97]},
      w39:{field:['#7ec850','#98d060','#d8d060','#c8a858','#6ab048','#a8d870','#e8d880'],far:0,glow:0,rise:0}},
    /* 39-3: noon among the cumulus: towers of cloud close by, the sun high, the airships out */
    {sky:['#2a72d8','#88c4f8','#e8f4ff'],fog:0xe0eefa,fogNear:20,fogFar:220,glowCol:0xffffff,sunGlow:0.9,cloud:0.85,cloudCol:'#ffffff',cloudShade:'#c0d4ee',cloudY:0.55,rays:0.3,spokes:0.4,
      hemiSky:0xffffff,hemiGround:0xc8d8e8,hemiI:0.7,sunI:0.76,sunCol:0xffffff,sunDir:[-0.2,0.92,0.4],disc:['#fff8c0','#ffffff','#f0d060'],discX:0.2,grade:{shadow:[0.96,0.98,1.05],high:[1.03,1.02,1.0]},
      w39:{field:['#78c050','#90c858','#d0c858','#b8a050','#68a848','#a0d068','#e0d078'],far:0,glow:0,rise:0,cumulus:1,ships:1}},
    /* 39-4: sunset, the balloons black against an orange sky */
    {sky:['#3a2a6a','#ff7a4a','#ffd080'],fog:0xff9a70,fogNear:20,fogFar:220,glowCol:0xff8040,sunGlow:1.3,disc:['#ff7030','#ffc060','#b0300a'],discX:0.1,cloud:0.4,cloudCol:'#ffb080',cloudShade:'#a04a6a',cloudY:0.58,rays:0.75,
      hemiSky:0xffc8a0,hemiGround:0x9a6070,hemiI:0.54,sunI:0.62,sunCol:0xffa060,sunDir:[-0.8,0.3,0.5],grade:{shadow:[1.0,0.9,1.06],high:[1.1,0.98,0.86]},
      w39:{field:['#6a6a48','#7a7048','#9a7a48','#8a6440','#5a6040','#807848','#a08450'],far:1,glow:0,rise:0}},
    /* 39-5: night, every balloon lit from inside like a lantern, and fireworks over the field */
    {sky:['#0a0c30','#22205a','#5a2a5a'],fog:0x2a2048,fogNear:20,fogFar:200,glowCol:0xc0c8ff,sunGlow:0.4,disc:['#f4f0e0','#fffdf2','#c8c0d8'],discX:-0.7,cloud:0,rays:0.12,stars:0.9,shoot:1,
      hemiSky:0xa8a0e0,hemiGround:0x4a3a60,hemiI:0.44,sunI:0.34,sunCol:0xb8c0ff,sunDir:[-0.5,0.6,0.5],lit:true,air:'crowd',grade:{shadow:[0.9,0.92,1.14],high:[1.08,1.0,0.94]},
      w39:{field:['#1a2030','#20283a','#2a2a3a','#1a1a2a','#22303a','#28283a','#2a2a40'],far:0,glow:1,rise:0,fireworks:1}}],

  /* The far view: the patchwork of fields far below, with hedges, a river and the festival ground; the sky full of
     balloons, near and far, bobbing and drifting (rising at dawn); towers of cumulus and airships at noon; black
     shapes against the sunset; at night the balloons glow and fireworks burst. A balloon hangs over every pair of
     baskets and every swinging or bobbing basket in the lane. */
  scenery(S,R){
    const W=S.W, far=S.far, soft=S.soft, C=TH.w39, Lv=S.L, lit=!!TH.lit;
    /* the fields far below: bigger patches the farther off they are */
    for(let z=-30;z>-460;){ const d=8+(-z)*0.09; let x=-200;
      while(x<W+200){ const w=d*(1+R()*1.4), c=pick(R,C.field); far.push([x,-34,z-d,w,0.2,d,c]); if(R()<0.35) far.push([x,-33.85,z-d,w,0.2,0.5,shade(c,0.7)]); x+=w; }
      z-=d; }
    /* a river winding through them */
    for(let z=-40;z>-440;z-=6){ const x=W*0.4+Math.sin(z*0.02)*60+Math.sin(z*0.007)*80; far.push([x,-33.8,z-6,4+(-z)*0.02,0.2,6.2,lit?'#2a3a6a':'#6ab0e0']); }
    /* the festival ground far below, its tents and the balloons laid out on the grass */
    for(let x=-60;x<W+60;x+=90+R()*60){ const z=-70-R()*40; far.push([x-14,-33.7,z-10,28,0.2,20,lit?'#2a3a2a':'#9ad070']);
      for(let i=0;i<10;i++) put(far,scaled(w39dTent(pick(R,w39Flags)),0.18),x-12+R()*24,-33.6,z-R()*9);
      if(lit) for(let i=0;i<14;i++) S.glowFar.push([x-12+R()*24,-33.5,z-R()*9,0.4,0.4,0.4,pick(R,['#ffd27a','#ff8a4a','#ffffff'])]); }
    /* towers of cumulus at noon */
    if(C.cumulus) for(let x=-50;x<W+50;x+=36+R()*30){ const z=-50-R()*40; let w=22+R()*14, y=-30; for(let k=0;k<9;k++){ far.push([x-w/2,y,z-w*0.3,w,6,w*0.6,k%2?'#f4f8ff':'#ffffff']); y+=6; w*=k<4?0.98:0.8; } }
    /* balloons near and far; static ones out at the back, moving ones nearer */
    const dark=C.far?'#2a1a3a':null;
    for(let x=-60;x<W+60;x+=6+R()*8){ const q=pick(R,w39Cols), z=-60-R()*90, k=(1.6+R()*1.4)/8, y=-14+R()*36;
      const c1=dark?mixc(q[0],dark,0.82):q[0], c2=dark?mixc(q[1],dark,0.82):q[1];
      put(far,scaled(w39Basket(),k),x,y,z);
      if(C.glow) put(S.glowFar,scaled(w39Env(mixc(c1,'#fff0c0',0.3),mixc(c2,'#fff0c0',0.3),q[2]),k),x,y,z); else put(far,scaled(w39Env(c1,c2,q[2]),k),x,y,z); }
    for(let i=0;i<Math.ceil(W/9);i++){ const q=pick(R,w39Cols), k=(0.9+R()*0.9)/8, z=-12-R()*40, x0=-20+R()*(W+40), y0=-4+R()*20, ph=R()*9, v=C.rise?0.35+R()*0.3:0, dx=(R()-0.5)*0.4;
      const c1=dark?mixc(q[0],dark,0.85):q[0], c2=dark?mixc(q[1],dark,0.85):q[1], key='w39B'+c1+c2+q[2]+(C.glow?'g':'');
      const g=new T.Group(); g.add(new T.Mesh(geo(key+'b',()=>scaled(w39Basket(),k),1),MAT.vox));
      g.add(new T.Mesh(geo(key+'e',()=>scaled(C.glow?w39Env(mixc(c1,'#fff0c0',0.3),mixc(c2,'#fff0c0',0.3),q[2]):w39Env(c1,c2,q[2]),k),1),C.glow?MAT.glow:MAT.vox));
      if(C.glow) g.add(new T.Mesh(geo('w39Fl'+k.toFixed(3),()=>scaled(w39Flame(),k),1),MAT.glow));
      g.position.set(x0,y0,z); world.add(g);
      critters.push({tick(dt,time){ let y=y0+Math.sin(time*0.5+ph)*0.6+(v?((time*v+ph*3)%40):0); if(v&&y>y0+30) y-=40; g.position.set(x0+time*dx%30,y,z); g.rotation.z=Math.sin(time*0.7+ph)*0.04; }}); }
    /* airships cruising at noon */
    if(C.ships) for(let i=0;i<Math.max(2,Math.round(W/90));i++){ const c=pick(R,['#e83a3a','#2f8fe8','#ffd23e']), m=new T.Mesh(geo('w39Ship'+c,()=>w39fShip(c),1),MAT.vox), x0=R()*W, sp=(R()<0.5?-1:1)*(0.6+R()*0.5), span=W+120, z=-30-R()*30, y=10+R()*8, sc=1+R()*0.5;
      m.scale.setScalar(sc); if(sp<0) m.rotation.y=Math.PI; world.add(m);
      critters.push({tick(dt,time){ m.position.set(((x0+time*sp)%span+span)%span-60,y+Math.sin(time*0.4+x0)*0.3,z); }}); }
    /* clouds, and the sun */
    if(TH.cloud) for(let x=-50;x<W+50;x+=12+R()*12) S.addCloud(x,R()<0.5?-6+R()*6:8+R()*8,-20-R()*50,R,TH.cloudCol&&TH.cloudCol!=='#ffffff'?mixc(TH.cloudCol,'#ffffff',0.4):undefined,0.4+R()*0.3);
    if(TH.cloud) for(let x=10;x<W;x+=30+R()*30) S.addCloud(x,-3-R()*3,-6-R()*3,R,TH.cloudCol&&TH.cloudCol!=='#ffffff'?mixc(TH.cloudCol,'#ffffff',0.4):undefined,0.5);
    skyDisc(TH.disc,null,lit?13:C.cumulus?16:C.far?9:10);
    /* the balloons over the lane's baskets: over the pulley of every pair of scales, and above every swinging or bobbing basket */
    for(const d of Lv.plats){ if(d.axis==='k'&&d.mate===1){ const m=Lv.plats[Lv.plats.indexOf(d)+1], cx=((d.x+d.w/2)+(m.x+m.w/2))/2, top=Math.max(d.y,m.y)+d.range+2.6;
        const q=w39Cols[Math.floor(cx)%w39Cols.length]; put(S.near,w39Env(q[0],q[1],q[2]),cx*8,top*8+5,-14);
        if(lit) put(S.glow,w39Env(mixc(q[0],'#fff0c0',0.4),mixc(q[1],'#fff0c0',0.4),q[2]).slice(0,30),cx*8,top*8+5,-13.6); }
      else if(d.axis==='s'){ const q=w39Cols[Math.floor(d.x*3)%w39Cols.length]; put(S.near,scaled(w39Env(q[0],q[1],q[2]),0.8),(d.x+d.w/2)*8,(d.y+d.range)*8+2,-13); } }
    /* the airships whose gondola decks the lane runs along: the envelope over each deck, its cables, and a keel under it */
    for(const q of (Lv.w39ships||[])) w39Hull(S,q[0],q[1],q[2],w39Cols[q[0]%w39Cols.length][0],lit);
    /* a propeller at the upwind end of every wind that blows along the lane */
    for(const w of Lv.winds) if(w.ax){ const px=w.ax<0?w.x1+0.6:w.x0-0.6, py=(w.y0+Math.min(w.y1,w.y0+3))/2+0.4, g=new T.Group();
      g.add(new T.Mesh(geo('w39Prop',()=>{ const b=[[-0.6,-0.6,-0.6,1.2,1.2,1.2,'#5a5a62']]; for(let k=0;k<3;k++){ const a=k/3*6.283; for(let i=1;i<6;i++) b.push([-0.3,Math.cos(a)*i*1.4-0.7,Math.sin(a)*i*1.4-0.7,0.6,1.4,1.4,i>4?'#e83a3a':'#e8e4dc']); } return b; }),MAT.vox));
      g.position.set(px,py,-0.2); world.add(g); far.push([px+(w.ax<0?0.2:-1.2),py-0.5,-0.7,1,1,1,'#4a4a52'],[px-0.2,(w.y0|0),-0.3,0.4,py-(w.y0|0),0.4,'#4a4a52']);
      critters.push({tick(dt,time){ g.rotation.x=time*14; }});
      for(let i=0;i<14;i++) soft.push([w.x0+R()*(w.x1-w.x0),w.y0+0.4+R()*(w.y1-w.y0-0.8),-0.8-R()*1.5,1.2+R()*1.6,0.05,0.05,'#ffffff']); }
    const bobs=Lv.plats.filter(d=>d.axis==='y');
    if(bobs.length){ const ms=bobs.map(d=>{ const q=w39Cols[Math.floor(d.x*7)%w39Cols.length], m=new T.Mesh(geo('w39Bob'+q[0]+q[1]+q[2],()=>scaled(w39Env(q[0],q[1],q[2]),0.7)),lit?MAT.glow:MAT.vox); world.add(m); m.position.set(d.x+d.w/2,d.y+2.4,-1.6); return m; });
      critters.push({tick(){ if(typeof plats==='undefined') return; let i=0; for(const pl of plats) if(pl.ax==='y'&&ms[i]){ ms[i].position.set(pl.x+pl.w/2,pl.y+2.2,-1.6); i++; } }}); }
    /* fireworks at night: rockets climb, burst into a ball of sparks, and fall away */
    if(C.fireworks) for(let i=0;i<5;i++){ const c=pick(R,['#ff4f6b','#ffd23e','#7fe0ff','#ff8fc7','#7fe07a','#ffffff']), g=new T.Group(), n=16, ps=[];
      for(let k=0;k<n;k++){ const m=new T.Mesh(geo('w39Spark'+c,()=>[[-1.2,-1.2,-1.2,2.4,2.4,2.4,c]]),MAT.glow); g.add(m); ps.push(m); }
      const rk=new T.Mesh(geo('w39SparkW',()=>[[-0.8,-2,-0.8,1.6,4,1.6,'#fff0c0']]),MAT.glow); g.add(rk); world.add(g); g.visible=false;
      critters.push({t:-i*1.3,p:3.2+i*0.37,x:0,y:0,z:0,tick(dt){ this.t+=dt; if(this.t<0) return; const u=this.t%this.p;
        if(u<dt*1.5){ this.x=camX+(Math.random()-0.5)*50; this.z=-25-Math.random()*30; this.y=10+Math.random()*6; }
        g.visible=u<2.4; if(u<0.8){ rk.visible=true; rk.position.set(this.x,this.y-9+u/0.8*9,this.z); for(const m of ps) m.visible=false; return; }
        rk.visible=false; const v=(u-0.8)/1.6, r=v*6*(1-v*0.35), s=Math.max(0.05,1-v);
        ps.forEach((m,k)=>{ const a=k/n*6.283, b=(k%2?0.5:-0.3); m.visible=true; m.position.set(this.x+Math.cos(a)*r,this.y+Math.sin(a)*r*0.9+b*r*0.3-v*v*3,this.z); m.scale.setScalar(s*2); }); }}); }
    /* the air: petals of light at dawn, a few motes at noon, confetti at sunset, sparks at night */
    if(lit) S.addWeather('firefly',{n:40,cols:['#ffd890','#ff8a4a','#fff0c0']});
    else if(C.far) S.addWeather('confetti',{n:40,cols:w39Flags,op:0.9});
    else S.addMotes(C.rise?'#ffe0d0':'#ffffff',40,0.07,0);
    if(!lit) for(let x=12;x<W;x+=30+R()*20) S.addShaft(x,1,-5-R()*3,2+R()*2,12,C.far?'#ffb070':C.rise?'#ffd0b0':'#fff4d8',-0.4);
  },
  /* On the decks: balloons tethered at the back ready to go, bunting on poles, pennants, piles of sandbags, gas
     cylinders, coils of rope, picnic hampers and inflator fans; party balloons on the lip; lanterns at night. */
  decor(S,D,R){
    if(D.wet||[3,4,5,6].some(k=>tileAt(D.x,D.ty+k)===GROUND)) return;
    const r=R(), y=D.ty*8, lit=!!TH.lit, cp=S.L.checkpoint;
    /* nothing but small things by the checkpoint flag, wherever its deck is */
    if(cp&&Math.abs(D.x+0.5-cp.x)<3.5&&Math.abs(D.ty-cp.y)<1) return;
    if(r<0.05&&D.free(6)&&D.open){ const q=pick(R,w39Cols), x=D.jx(), z=D.zb(4.6,5.6), k=0.8; put(S.near,scaled(w39Balloon(q[0],q[1],q[2]),k),x,y+11*k,z);
      if(lit){ put(S.glow,scaled(w39Env(mixc(q[0],'#fff0c0',0.35),mixc(q[1],'#fff0c0',0.35),q[2]).slice(0,30),k),x,y+11*k,z+0.4); lamps.push({x:x/8,y:D.ty+2.5,z:z/8+1,col:0xffb860,power:1.1,reach:7}); }
      put(TH.lit?S.glow:S.near,scaled(w39Flame(),k),x,y+11*k,z); }
    else if(r<0.08&&D.free(3)&&D.open) put(S.near,w39dBunting(R),D.x*8+4,y,D.zb(2.6,3.4));
    else if(r<0.11&&D.free(3)&&D.open) put(S.flora,w39dPennant(pick(R,w39Flags)),D.jx(),y,D.zb(1.8,3.4),0.5);
    else if(lit&&r<0.14&&D.free(2)&&D.open){ const x=D.jx(), z=D.zb(1.6,2.6); put(S.near,w39dLantern(),x,y,z); S.glow.push(...w39dLanternGlass().map(b=>[b[0]+x,b[1]+y,b[2]+z,b[3],b[4],b[5],b[6]])); lamps.push({x:(x+2.8)/8,y:D.ty+1.1,z:z/8,col:0xffc870,power:1.2,reach:6}); }
    else if(r<0.19) put(S.near,w39dSandbags(),D.jx(),y,D.zb(1.6,4));
    else if(r<0.23) put(S.near,w39dTanks(),D.jx(),y,D.zb(1.6,4));
    else if(r<0.27) put(S.near,w39dCoil(),D.jx(),y,D.zb(1.3,3.6));
    else if(r<0.3) put(S.near,w39dHamper(),D.jx(),y,D.zb(1.5,3.6));
    else if(r<0.33&&D.free(2)) put(S.near,w39dFan(),D.jx(),y,D.zb(2,4));
    const f=R();
    if(f<0.07) put(S.flora,w39dParty(R),D.jx(),y,D.zf(),1);
    else if(f<0.12) put(S.near,scaled(w39dSandbags(),0.4),D.jx(),y,D.zf());
  }
};

/* ---------- the levels ---------- */
/* a secret room past the hut: walled in to the top, a pipe in at the left and a pipe out at the right */
function w39Hut(B,x0,x1,H){ B.fill(x0-4,2,x0-1,H-1,GROUND).ground(x0,x1).fill(x0,2,x0,H-1,HARD).fill(x1,2,x1,H-1,HARD); return B; }

/* 39-1: Dawn Ascent. The mass ascent at first light, balloons rising all round: a burner to ride up to a ledge, the
   first pair of baskets on one rope, a deck with a sandbag hung over it, a bunting rope over the gap, two burners on
   posts to climb from deck to deck, a Gull, a second pair of baskets up to the last deck, and a pipe down to the
   crew's tent, where a burner lifts you to the third drop. */
function w39l1(){
  const B=LevelBuilder(266,'fiesta');
  B.room(0,232).room(238,265,0,15,true);
  B.ground(0,30).ground(36,52).fill(64,6,80,7,GROUND).ground(84,100).ground(112,128).ground(132,133).fill(137,7,141,8,HARD).ground(146,147).fill(151,6,166,7,GROUND).fill(170,2,182,3,GROUND).fill(195,7,206,8,GROUND).ground(207,232);
  B.coins(5,3,3).row(9,5,'?M?').enemy('blob',15);
  /* the first burner: ride the flame up to the ledge and the first drop */
  B.sign(18,'A burner! When it roars, stand in the flame and ride it up.');
  B.geyser(22,2,7,4.2).row(24,9,'=====').coins(24,10,2).drop(27,10);
  B.enemy('balloon',33,5);
  B.row(39,5,'B?B').enemy('blob',47);
  /* for Pogo: a rail too high to jump to */
  B.row(43,9,'==').coins(43,10,2);
  /* the first pair of baskets: sink in one, and jump to the other as it rises */
  B.sign(49,'Two baskets on one rope: the one you stand in sinks and the other rises.');
  B.scales(54,4,60,4,3,3).drop(58,10);
  B.sign(66,'Look up! Sandbags drop on whoever passes under.',8).enemy('fiestaSandbag',72,13).coins(69,9,5);
  B.row(76,12,'?B?');
  B.row(87,5,'B?B').enemy('blob',91);
  /* for Blorp: a lone post */
  B.row(95,5,'?H?').fill(96,6,96,13,HARD).coinCol(96,14,2);
  /* a bunting rope over the gap; for Pip, coins far out above it */
  B.vine(106,11,7).coins(102,14,9);
  B.checkpoint(116).row(120,5,'?M?').enemy('fiestaGull',126,9,{rx:2});
  /* two burners on posts, from deck to deck */
  B.geyser(132,2,8,4.4,0).coins(138,10,3);
  B.geyser(146,2,9,4.4,2.2);
  B.row(155,12,'B?B').enemy('fiestaGull',158,13,{rx:2.5}).enemy('fiestaSandbag',163,13);
  B.warp(176,2,'h',false,4).enemy('blob',180,4);
  /* the second pair of baskets, up to the last deck */
  B.scales(185,5,191,5,3,4).coins(188,11,2);
  B.warp(199,2,'k',true,9);
  B.goal(212);
  /* the crew's tent: a burner up to the third drop */
  w39Hut(B,238,265,16);
  B.warp(240,2,'h',true).coinBox(243,3,245,5).geyser(248,2,8,4).row(250,10,'====').drop(252,11).row(256,5,'?L?').warp(261,2,'k');
  return B.L;
}

/* 39-2: Bunting Lines. A clear blue morning, the sky full of balloons: a Pilot drifting overhead, bunting strung
   between two balloons to swing across, two baskets swinging under their balloons, three baskets bobbing up and down
   to climb to a high deck, kites across the long gap (and for the candyfloss, a drop far out over it), and a pipe down
   to the ticket tent, where party balloons bounce you up to the third drop. */
function w39l2(){
  const B=LevelBuilder(266,'fiesta');
  B.room(0,232).room(238,265,0,15,true);
  B.ground(0,28).ground(50,68).ground(90,110).fill(131,8,145,9,GROUND).fill(161,4,175,5,GROUND).ground(187,232);
  B.coins(5,3,3).row(9,5,'?F?').enemy('blob',16);
  B.sign(19,'A Pilot! When his burner roars, he drops his ballast.').enemy('fiestaPilot',25,8,{rx:5});
  /* bunting between two balloons; for Pip, coins far up */
  B.vine(34,11,7).vine(43,11,7,0.9,1.7,1.6).coins(31,14,16);
  B.row(54,5,'B?B').enemy('blob',59);
  /* for Tumble: a crate with a cracked side */
  B.fill(63,2,67,4,HARD).clear(64,2,66,3).cracked(63,2,63,3).coinBox(64,2,66,3);
  /* two baskets swinging under their balloons */
  B.plat(73,3,3,'s',5,1.5,0).plat(82,3,3,'s',5,1.5,3.14);
  B.row(94,5,'?B?').enemy('fiestaGull',100,9,{rx:3});
  /* for Pogo: a rail too high to jump to */
  B.row(104,9,'==').coins(104,10,2);
  /* three baskets bobbing up and down, up to the high deck; the first drop hangs over them */
  B.plat(113,2,3,'y',5,1.3,0).plat(119,4,3,'y',5,1.3,2).plat(125,6,3,'y',4,1.3,4).drop(122,12);
  B.checkpoint(134,10).row(138,14,'?F?');
  /* kites across the long gap; far out over it, a drop for the candyfloss */
  B.flock(146,162,8,1.7,-1,0.5).drop(153,13,'fluff');
  B.enemy('fiestaGull',170,11,{rx:3});
  B.vine(181,13,7).coins(184,12,3);
  B.row(190,5,'B?B').warp(196,2,'h').enemy('fiestaPilot',200,9,{rx:4}).warp(203,3,'k',true);
  B.goal(212);
  /* the ticket tent: party balloons up to the rail and the third drop */
  w39Hut(B,238,265,16);
  B.warp(240,2,'h',true).coinBox(243,3,245,5).enemy('balloon',248,4).enemy('balloon',251,7).row(253,10,'====').drop(255,11).row(258,5,'?L?').warp(261,2,'k');
  return B.L;
}

/* 39-3: Airship Armada. Noon among the cumulus, and the airships are out: a gangway up to the first gondola deck, a
   propeller blowing in your face, Fizzers pacing the decks, firework cannons, lantern balloons rising to the higher
   deck, a burner up into the rigging, a bunting rope down to the flagship, a row of bumpers to the last deck, and a
   door into the flagship's hold. */
function w39l3(){
  const B=LevelBuilder(274,'fiesta',20);
  B.room(0,239,0,19).room(244,273,0,19,true);
  B.ground(0,26).stairs(22,3).fill(28,4,70,5,GROUND).fill(79,9,110,10,GROUND).fill(122,7,160,8,GROUND).fill(178,6,200,7,GROUND).ground(204,239);
  B.set('w39ships',[[30,68,6],[81,108,11],[124,158,9],[180,198,8]]);
  B.coins(5,3,3).row(9,5,'?M?').enemy('blob',15);
  /* the first deck: a propeller blowing against you, a Fizzer, and a cannon at the far end */
  B.sign(32,'A propeller! Lean into the wind.',6).wind(42,6,52,10,-16,0).coins(43,7,8);
  B.sign(55,'A Fizzer rushes at you. Jump it, or stomp it!',6).enemy('fiestaFizz',60,6).cannon(69,6,3.6);
  /* lantern balloons rising to the higher deck; the first drop at the top */
  B.bubbles(74,1,13,1.7).drop(76,15);
  B.checkpoint(84,11).row(88,15,'?M?');
  /* a burner up into the rigging, for the second drop */
  B.geyser(94,11,5,4.4).row(96,17,'===').drop(98,18).coins(96,18,1);
  B.enemy('fiestaFizz',103,11).enemy('fiestaGull',100,16,{rx:3});
  /* a bunting rope down to the flagship; for Pip, coins far out */
  B.vine(116,18,7).coins(112,17,8);
  /* the flagship: spikes on deck (for Rocko, coins over them), a propeller, two Fizzers, a cannon, and the door to the hold */
  B.spikes(128,130,9).coins(128,11,3).enemy('fiestaFizz',136,9);
  B.door(141,9,'c').wind(146,9,154,13,-16,0).enemy('fiestaFizz',152,9).cannon(159,9,3.4,1.2);
  /* bumpers to the last deck */
  B.bumper(164,7).bumper(169,8).bumper(174,9).coins(168,13,7);
  B.enemy('fiestaPilot',190,13,{rx:6}).door(196,8,'d',true);
  /* for Blorp: a mooring post */
  B.row(207,5,'?H?').fill(208,6,208,15,HARD).coinCol(208,16,2);
  B.goal(215);
  /* the flagship's hold: a bouncy bale up to the rail and the third drop */
  w39Hut(B,244,273,20);
  B.door(246,2,'c',true).coinBox(249,3,251,5).row(254,2,'J').row(256,10,'====').drop(258,11).row(262,5,'?L?').door(268,2,'d');
  return B.L;
}

/* 39-4: The Sundown Race. The balloons black against the setting sun, and the race is on: baskets on cables from deck
   to deck, banners to hop over as you ride, a Gull and a Sandbag over the course, a relay where one basket hands you to
   the next in mid-air, a burner by the course for the second drop, kites across the last gap, and a pipe down to the
   judges' tent, where a basket carries you up to the third drop. */
function w39l4(){
  const B=LevelBuilder(286,'fiesta');
  B.room(0,249).room(256,285,0,15,true);
  B.ground(0,20).fill(57,4,72,5,GROUND).fill(141,6,160,7,GROUND).ground(206,249);
  B.coins(5,3,3).row(8,5,'?M?').enemy('blob',14);
  /* the first leg: a banner across the cable to hop */
  B.sign(16,'The race! Step into the basket, and hop the banners.');
  B.cart(21,2,3,[[14,0],[6,4],[12,0]],5).fill(31,4,31,4,HARD).arc(29,5,5).enemy('fiestaGull',42,11,{rx:3});
  /* the first deck: spikes (for Rocko, coins over them), a burner with the second drop over it, and a Fizzer */
  B.row(59,10,'?B?').spikes(61,62,6).coins(61,7,2).geyser(66,6,7,4.4).drop(66,13).enemy('fiestaFizz',70,6);
  /* the second leg, and the relay: the first basket hands you to the next over the gap */
  B.cart(73,6,3,[[12,0],[8,-4],[14,0]],5.5).fill(81,8,81,8,HARD).drop(78,9).enemy('fiestaSandbag',98,8);
  B.cart(110,2,3,[[10,0],[8,6],[10,0]],5.5).coins(113,4,6).coins(124,10,6);
  B.checkpoint(146,8).row(150,12,'?M?').warp(155,2,'h',false,8);
  /* the third leg, downhill, under a Pilot */
  B.cart(161,8,3,[[10,0],[10,-5],[8,0]],6).enemy('fiestaPilot',176,12,{rx:5});
  /* kites across the last gap; for Pip, coins far up */
  B.flock(193,206,5,1.6,-1,0.5).coins(194,12,10);
  B.row(210,5,'B?B').enemy('blob',214).warp(218,3,'k',true);
  /* for Blorp: a mooring post */
  B.row(221,5,'?H?').fill(222,6,222,13,HARD).coinCol(222,14,2);
  B.goal(228);
  /* the judges' tent: a basket up to the rail and the third drop */
  w39Hut(B,256,285,16);
  B.warp(258,2,'h',true).coinBox(261,3,263,5).clear(265,0,271,1).cart(265,2,3,[[4,0],[6,6]],4).row(276,7,'====').drop(278,8).row(271,12,'?L?').warp(281,2,'k');
  return B.L;
}

/* 39-5: Night Glow. The last night of the fiesta, every balloon lit from inside and fireworks going up, and everything
   the festival has shown, one after another: a pair of baskets under firework fire, a lantern balloon up to the high
   deck, a bunting rope down, burners on posts, kites under the rockets, bumpers down to the field, a last run past
   Fizzers and a cannon to the flag, and a pipe down to the fireworks store, where lanterns rise to the third drop. */
function w39l5(){
  const B=LevelBuilder(286,'fiesta',18);
  B.room(0,250,0,17).room(256,285,0,17,true);
  B.ground(0,22).fill(36,5,52,6,GROUND).fill(60,10,80,11,GROUND).fill(92,5,104,6,GROUND).ground(108,109).ground(116,117).fill(122,8,140,9,GROUND).fill(161,6,176,7,GROUND).ground(191,250);
  B.coins(5,3,3).row(8,5,'?M?').enemy('blob',14);
  B.sign(17,'The night glow! Watch out for the fireworks.');
  /* a pair of baskets, and a cannon at the far end of the deck */
  B.scales(26,4,32,4,3,3).coins(29,9,2).enemy('fiestaFizz',44,7).cannon(52,7,3.6);
  /* a lantern balloon up to the high deck; the first drop at the top */
  B.bubbles(56,1,14,1.7).drop(58,15);
  /* a party balloon over the deck, for the second drop */
  B.enemy('balloon',68,14).drop(71,16).enemy('fiestaGull',75,16,{rx:2});
  /* a bunting rope down to the next deck; for Pip, coins far out */
  B.vine(86,17,6).coins(83,16,8);
  B.row(95,11,'?B?').enemy('fiestaSandbag',100,12);
  /* burners on posts, with a firework cannon high on the right */
  B.geyser(108,2,8,4.4,0).geyser(116,2,9,4.4,2.2).cannon(141,14,3.8);
  B.checkpoint(126,10).row(130,14,'?M?').enemy('fiestaFizz',136,10);
  /* kites across the gap under the rockets */
  B.flock(143,161,8,1.7,-1,0.5).cannon(165,15,3.2,1).coins(150,15,4);
  B.enemy('fiestaPilot',168,13,{rx:5});
  /* for Nutmeg: a Prickle on a shelf of coins */
  B.row(170,12,'HHHH').coins(170,13,2).enemy('prickle',172,13);
  /* bumpers down to the field */
  B.bumper(181,6).bumper(186,5);
  /* the last run: Fizzers, a cannon on the field, a cracked crate for Tumble, and a post for Blorp */
  B.enemy('fiestaFizz',200).row(204,5,'B?B').warp(208,2,'h').enemy('fiestaFizz',214);
  B.fill(218,2,222,4,HARD).clear(219,2,221,3).cracked(218,2,218,3).coinBox(219,2,221,3).cannon(227,2,3.4).warp(229,3,'k',true);
  B.goal(232);
  /* the fireworks store: lanterns rising to the third drop */
  w39Hut(B,256,285,18);
  B.warp(258,2,'h',true).coinBox(261,3,263,5).bubbles(266,1,10,1.6).row(269,10,'=====').drop(271,11).row(275,5,'?L?').warp(281,2,'k');
  return B.L;
}

/* ---------- the island on the map ---------- */
defWorld({n:39,name:'Balloon Fiesta',theme:'fiesta',levels:[w39l1,w39l2,w39l3,w39l4,w39l5],
  map:{
    /* the festival meadow, mown in stripes, with patches of buttercups; earth under the floating ground */
    ground:(h,p)=>[p<0.25?['#a8e070','#9cd866']:p>0.8?['#e8d870','#e0d066']:['#8ed860','#84d058'],['#b98248','#a87240']],
    pond:['#9fe0f8','#4ab0e0','#2a78b8'],
    under:['#b98248','#9a6a3a','#7a5230'],
    scatter(M,c){ const r=c.r;
      if(r<0.07&&c.clear(2.4)){ const q=w39Cols[(c.r2*w39Cols.length)|0]; M.bob(M.part(w39Balloon(q[0],q[1],q[2]),c.x,c.y+11*0.3*S8+0.3,c.z,0.3),0.08,0.9+c.r2,0.04); }
      else if(r<0.14&&c.clear(1.4)) M.put(M.land,w39dTent(w39Flags[(c.r2*w39Flags.length)|0]),c.x,c.y,c.z,0.5);
      else if(r<0.2) M.put(M.land,w39dSandbags(),c.x,c.y,c.z,0.6);
      else if(r<0.25&&c.clear(1.4)) M.put(M.flora,w39dPennant(w39Flags[(c.r2*w39Flags.length)|0]),c.x,c.y,c.z,0.6,0.5);
      else if(r<0.3) M.put(M.land,w39dHamper(),c.x,c.y,c.z,0.6);
      else if(r<0.38) M.put(M.flora,w39dParty(c.R),c.x,c.y,c.z,0.7,1); },
    /* three great striped balloons bobbing over the festival ground, tethered by their baskets' ropes, with tents and
       bunting round them */
    landmark(M,x,y,z){
      const set=[[0,'#ff4f6b','#ffd23e',0,1.1,0.8],[-1.2,'#2f8fe8','#ffffff',1,0.85,0.3],[1.25,'#9a5ae8','#7fe0ff',2,0.9,0.5]];
      set.forEach((q,i)=>{ const px=x+q[0], pz=z+(i?-0.5:0.4), k=q[4]*0.8, m=M.part(w39Balloon(q[1],q[2],q[3]),px,y+11*k*S8+q[5]+0.4,pz,k); M.bob(m,0.12,0.7+i*0.25,0.05);
        M.put(M.land,w39dSandbags(),px+0.5,y,pz+0.4,0.5); });
      M.put(M.land,w39dBunting(()=>0.3),x,y,z+1.2,0.6);
      M.lamp(x,y+1.2,z+1.2,0xffc870,1.1,6); }
  }});
