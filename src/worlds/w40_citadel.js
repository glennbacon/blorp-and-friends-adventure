/* ================= World 40: Comet Citadel ================= */
/* The last world of the High Places, and the highest of all: a citadel of blue stone and crystal built on a comet at
   the edge of space. The pull here is weak, so every jump goes higher and floats further: the levels are built for it,
   with long leaps between rocks over nothing at all (the pits are empty space). Far off stand the citadel's towers
   with their lit windows, crystal spires and dishes and masts, asteroids drift over the crust, a ringed planet hangs in
   the sky and the comet's tail streams past overhead. Meteors come down where their shadows show, tractor beams carry
   the hero up, launch pods fire him from rock to rock, and Zapbots and lasers guard the halls. Its own creatures are
   the Glorp, a little green alien in a saucer who beams down at whoever passes under; the Space Jelly, whose dome is a
   bouncy stepping stone over the void but whose tentacles sting; the Sputnik, a satellite circling its beacon; and the
   Meteor, which falls where its shadow grows. Grumblobs here are moon-rock Mooners, and Puffs are little comets. In
   the observatory at the top waits Professor Pulsar, a mad astronomer in a flying pod with a telescope for a cannon.
   From a violet night at the landing, through the blue of the comet's dawn, the magenta glow inside the crystal
   spire, a spacewalk under the full tail, to the red light of the observatory. */

/* ---------- the tune ---------- */
/* @song */
/* E minor at a run, the old citadel tune: a bright detuned saw climbs the chord in leaps and falls back, over a
   bass that pulses in eighths like an engine. The middle sixteen bars drift: long notes through G and D, as if the
   pull let go, with a glassy arpeggio twinkling under them and a soft pad, before the climb comes back and lands on
   E. A zap on the off-beats and a rim click keep it in orbit. */
SONGS.citadel=(()=>{
  const a1='E5 . G5 B5 E6 . B5 G5  F#5 - G5 . E5 - . .  C5 . E5 G5 C6 . G5 E5  D5 - E5 . G5 - . .  ';
  const a2='A5 . C6 E6 A5 . C6 E6  G6 - E6 . C6 - A5 .  B5 . D#6 . F#6 . D#6 .  B5 D#6 F#6 B6 F#6 D#6 B5 .  ';
  const a3='A5 . C6 E6 A5 . C6 E6  G6 - E6 . C6 - A5 .  B5 . D#6 . F#6 . A6 .  G6 - - - E6 . . .  ';
  const b='G5 - - - B5 - D6 -  F#6 - - - E6 - D6 -  E6 - - - B5 - G5 -  A5 - - - - - . .  C6 - - - A5 - E5 -  F#5 - - - A5 - C6 -  B5 - - - G5 - E5 -  D#5 - F#5 - B5 - - -  ';
  const lead=a1+a2+b+a1+a3;
  const ch='Em Em C D Am Am B B  G D Em C Am D7 Em B  Em Em C D Am Am B Em';
  const d1='k h n h k k s h ', d2='k h n z k h s z ', fill='k h s s k s s x ';
  const drive=k=>(d1+d2+d1+d2+d1+d2+d1+(k?fill:d2));
  const float='k . . h . . s . k . . h . . s z ';
  return song({key:'E minor',bpm:156,ec:0.75,fb:0.36},
    [{w:'sawtooth',v:0.05,det:8,a:0.01,s:0.6,g:0.86,lp:[3,6],vib:14,vr:5.5,e:1,r:0.3,pan:-0.1},lead],
    [{w:'square',v:0.03,lp:[8,1.4],g:0.4,e:1,r:0.4,pan:0.35},musArp(ch,8,'1 5 8 5 3^ 5 8 5','E4')],
    [{w:'triangle',v:0.26,g:0.55},musArp(ch,8,'1 1 8 1 1 1 8 1','E2')],
    [{w:'sine',v:0.07,a:0.25,s:0.8,g:0.98,r:0.6,pan:-0.3},musChord(ch,8,'x - - - - - - -','E3')],
    [{dr:1,v:0.8},drive(0)+float+float+float+float+drive(1)]);
})();
/* @endsong */

/* ---------- small helpers ---------- */
const W40_STONE='#6f7fb8', W40_DEEP='#434f85', W40_INK='#1a1440';
const W40_GLOWS=['#3ff0ff','#ff7ad9','#ffe14d','#b58cff'];
/* a mesh drawn without fog, far behind everything, that drifts a little with the camera like the sky disc */
function w40SkyMesh(model,x,y,z,par){ const m=new T.Mesh(tmpGeo(voxGeo(model,1)),new T.MeshBasicMaterial({vertexColors:true,fog:false})); m.material.userData.tmp=true; m.position.set(x,y,z); world.add(m);
  critters.push({tick(dt,time){ const cx=(typeof camX==='number')?camX:0; m.position.x=cx*par+x; }}); return m; }

/* ---------- props (eighths of a tile) ---------- */
/* an antenna mast: a lattice of struts, crossbars and a lamp on top that blinks (the lamp is returned apart) */
function w40dMast(R){ const m='#8fa0e6',d=W40_DEEP, h=18+R()*10, b=[[-2,0,-2,4,1,4,d]];
  for(let y=1;y<h;y+=3){ const k=1.6-y/h*1.1; b.push([-k,y,-k,0.5,3,0.5,m],[k-0.5,y,-k,0.5,3,0.5,m],[-k,y,k-0.5,0.5,3,0.5,m],[k-0.5,y,k-0.5,0.5,3,0.5,m],[-k,y+1.4,k-0.5,k*2,0.35,0.4,d]); }
  b.push([-0.25,h,-0.25,0.5,4,0.5,m],[-2.4,h-2,-0.2,4.8,0.4,0.4,m],[-1.6,h+1,-0.2,3.2,0.4,0.4,m]);
  return {near:b,lamp:[[-0.7,h+4,-0.7,1.4,1.4,1.4,'#ff4f7b']]}; }
/* a moon buggy, parked: a low tub on six fat wheels, a seat, a whip aerial and a little dish */
function w40dBuggy(){ const c='#e8ecf6',d='#9aa6c8',k='#2c2447',y='#ffc23e', b=[[-7,2.4,-3,14,2.2,6,c],[-6,4.6,-2.6,4,0.6,5.2,d],[-1,4.6,-2.4,3,2.6,0.8,y],[-1,4.6,-2.4,0.8,2.6,4.8,y],[-7.4,2.2,-3.2,14.8,0.5,6.4,d],
  [4,4.6,-1,1.6,1.2,2,d],[4.6,5.8,-0.3,0.3,6,0.3,k],[-5.4,4.6,-0.4,0.4,2,0.4,d],[-7,6.6,-1.4,3,0.4,2.8,d],[-6.6,7,-1,2.2,0.6,2,c],[6.6,3,-2.4,0.6,1,1.4,'#ffe14d'],[6.6,3,1,0.6,1,1.4,'#ffe14d']];
  for(const x of [-5.6,0,5.6]) for(const z of [-3.6,2.6]) b.push([x-1.6,0,z,3.2,3.2,1,k],[x-0.6,1,z+(z>0?1:-0.2),1.2,1.2,0.2,'#8a94ab']);
  return b; }
/* a little flag planted on the crust */
function w40dFlag(c){ return [[-0.2,0,-0.2,0.4,8,0.4,'#c8d0e0'],[0.2,5.4,-0.1,4,2.6,0.2,c],[0.2,6.4,-0.12,4,0.6,0.24,WHITE],[-0.8,0,-0.8,1.6,0.6,1.6,W40_DEEP]]; }
/* a lump of the comet's crust, blue-grey and pitted, with a cap of frost */
function w40dRock(R){ const c=pick(R,['#5a6aa0','#64749c','#52608f']), s=2+R()*2.4;
  return [[-s,0,-s*0.8,s*2,s*0.9,s*1.6,c],[-s*0.7,s*0.9,-s*0.6,s*1.4,s*0.6,s*1.2,shade(c,1.1)],[-s*0.5,s*1.5,-s*0.4,s,0.5,s*0.8,'#dfe8ff'],[s*0.2,s*0.4,s*0.81,s*0.5,s*0.4,0.1,shade(c,0.7)]]; }
/* a cluster of crystal, for the glow list */
function w40dCrystals(R,c){ const b=[], n=2+((R()*3)|0);
  for(let i=0;i<n;i++){ const x=(i-(n-1)/2)*2.2+(R()-0.5), h=3+R()*6, w=0.8+R()*0.8; b.push([x-w,0,-w,w*2,h,w*2,i%2?c:shade(c,1.2)],[x-w*0.5,h,-w*0.5,w,h*0.3,w,shade(c,1.4)]); }
  return b; }
/* a lamp post of the citadel's: the shared lamp, with a light on top in one of the crystal colours */
function w40dLampGlow(c){ return [[-1.2,9.6,-1.2,2.4,2.4,2.4,c],[-0.6,12,-0.6,1.2,0.6,1.2,WHITE]]; }
/* a tractor beam's emitter, a ring in the floor */
function w40dEmitter(){ return [[-6,0,-3,12,1,6,W40_DEEP],[-5,1,-2.4,10,0.5,4.8,'#8fa0e6'],[-4,1.5,-1.6,8,0.2,3.2,'#2c3566']]; }

/* ---------- pieces of the far view (tiles) ---------- */
/* a tower of the citadel: a shaft of stone with a cap, a spire and rows of lit windows */
function w40fTower(S,R,x,z,base,h,w){ const col=shade('#2a1f5c',0.8+R()*0.5), far=S.far, gf=S.glowFar;
  far.push([x,base,z,w,h,w*0.8,col],[x-0.3,base+h,z-0.3,w+0.6,0.6,w*0.8+0.6,shade(col,1.3)],[x+w*0.25,base+h+0.6,z+0.1,w*0.5,1.5+R()*2,w*0.5,col]);
  const sp=base+h+2+R()*2; gf.push([x+w*0.4,sp,z+w*0.3,w*0.2,1.2+R()*2,w*0.2,pick(R,W40_GLOWS)]);
  for(let wy=base+1.2;wy<base+h-0.8;wy+=1.8) for(let wx=x+0.4;wx<x+w-0.6;wx+=1.1) if(R()<0.25) gf.push([wx,wy,z+w*0.8+0.02,0.4,0.6,0.1,pick(R,['#ffe680','#7df9ff','#ff9be0'])]); }
/* a crystal spire: stacked glowing prisms, narrowing */
function w40fSpire(S,R,x,z,base,h,c){ let w=2.2+R()*1.4, y=base; const n=4+((R()*3)|0);
  for(let k=0;k<n;k++){ const hh=h/n; S.glowFar.push([x-w/2,y,z-w/2,w,hh,w,k%2?c:shade(c,1.15)]); y+=hh; w*=0.72; }
  S.glowFar.push([x-w/2,y,z-w/2,w,h*0.25,w,shade(c,1.4)]);
  S.far.push([x-2.2,base-1,z-2.2,4.4,1.4,4.4,W40_DEEP]); }
/* an asteroid: a lumpy rock in the sky */
function w40fRock(k,col){ return [[-k,-k*0.6,-k*0.7,k*2,k*1.2,k*1.4,col],[-k*0.6,k*0.6,-k*0.5,k*1.2,k*0.5,k,shade(col,1.15)],[-k*0.7,-k,-k*0.5,k*1.3,k*0.4,k,shade(col,0.8)],[k*0.6,-k*0.3,-k*0.4,k*0.7,k*0.8,k*0.8,col]]; }
/* the big planet low in the sky, with its ring, and a moon */
function w40fPlanet(c,ring){ const b=[], r=9;
  for(let i=-r;i<r;i+=1.5){ const h=Math.sqrt(Math.max(0,r*r-(i+0.75)*(i+0.75))); b.push([i,-h,0,1.5,h*2,1,(i>-2&&i<3)?shade(c,1.12):i<-5?shade(c,0.85):c]); }
  b.push([-r,1.6,1.2,r*2,1.2,0.2,shade(c,0.9)],[-r,-3.4,1.2,r*2,1.6,0.2,shade(c,1.08)],[-r*1.9,-1.2,1.4,r*3.8,0.9,0.3,ring],[-r*1.6,-2,1.5,r*3.2,0.5,0.3,shade(ring,0.8)]);
  return b; }

/* ---------- the world's own creatures ---------- */
/* The Glorp: a little green alien in a silver saucer. He floats at his height and drifts after the hero, and when the
   hero passes underneath he stops, his beam flickers for a moment, and then it shines straight down to the ground
   and stings. Stomp the saucer, or be out from under it by the time the beam is lit. */
function w40mSaucer(){ const s='#d8dff0',d='#8a94ab',g='#7dff6a',gd='#3ab83a', b=[[-5.4,1.2,-3.6,10.8,1.4,7.2,s],[-4.4,0.4,-2.8,8.8,0.8,5.6,d],[-6,1.6,-2.4,12,0.6,4.8,d],[-2.4,0,-1.6,4.8,0.6,3.2,'#5a6ab0'],
  [-1.8,2.6,-1.6,3.6,2.6,3.2,g],[-1.4,5.2,-1.2,2.8,0.6,2.4,g],...eye(-1.6,3.4,1.6,1.4,1.5,0.8,0.9,0.4,0.3),...eye(0.2,3.4,1.6,1.4,1.5,0.8,0.9,0.2,0.3),[-0.6,2.9,1.62,1.2,0.3,0.1,gd],
  [-1.2,5.8,-0.2,0.3,1.6,0.3,gd],[0.9,5.8,-0.2,0.3,1.6,0.3,gd],[-1.5,7.2,-0.5,0.9,0.9,0.9,g],[0.6,7.2,-0.5,0.9,0.9,0.9,g]];
  return b; }
function w40mSaucerGlow(){ const b=[[-3,2.6,-2.6,6,4.2,0.3,'#9ff8ff']]; for(let i=0;i<6;i++) b.push([-5.6+i*2.1,1.5,3.5,0.8,0.6,0.3,i%2?'#ffe14d':'#3ff0ff']); return b; }
function w40mBeam(){ return [[-2.6,-8,-2.6,5.2,8,5.2,'#9dff8a']]; }
const w40BeamMat=seeThrough(voxMat({opacity:0.42,emissive:0x5aff5a}));
const w40TellMat=seeThrough(voxMat({opacity:0.22,emissive:0x5aff5a}));
const w40Floor=(x,y)=>{ let gy=Math.floor(y); while(gy>0&&!solidAt(Math.floor(x),gy-1)&&!semiAt(Math.floor(x),gy-1)) gy--; return gy; };
defEnemy('citadelSaucer',{w:1.2,h:0.8,stomp:true,fly:true,
  init(e,d){ e.ox=d.x; e.oy=d.y; e.rx=d.rx===undefined?4:d.rx; e.st='roam'; e.stT=1; e.gy=w40Floor(d.x,d.y); },
  mesh(){ const g=new T.Group(), u=g.userData; g.add(vmesh('w40Saucer',w40mSaucer),vmesh('w40SaucerG',w40mSaucerGlow,MAT.glow));
    u.beam=new T.Mesh(geo('w40Beam',w40mBeam),w40BeamMat); u.tell=new T.Mesh(geo('w40Beam',w40mBeam),w40TellMat); u.beam.visible=u.tell.visible=false; g.add(u.beam,u.tell); return g; },
  tick(e,dt){ const p=player; e.stT-=dt;
    if(e.st==='roam'){ const tx=clamp(p.x,e.ox-e.rx,e.ox+e.rx); e.x+=clamp(tx-e.x,-1,1)*2.2*dt; e.y=e.oy+Math.sin(e.t*2.2)*0.18;
      if(e.stT<=0&&Math.abs(p.x-e.x)<1.1&&p.y<e.y&&!p.dead){ e.st='tell'; e.stT=0.65; e.gy=w40Floor(e.x,e.y); if(onScreen(e)){ soundAt(e.x); sfx.bleep(); } } }
    else if(e.st==='tell'){ if(e.stT<=0){ e.st='beam'; e.stT=0.9; if(onScreen(e)){ soundAt(e.x); sfx.zap(); } } }
    else if(e.st==='beam'){ if(!p.dead&&Math.abs(p.x-e.x)<0.42+p.w/2&&p.y<e.y&&p.y+p.h>e.gy) hurtPlayer();
      if(e.stT<=0){ e.st='roam'; e.stT=1.3; } } },
  anim(e,m,dt,time){ const u=m.userData, len=Math.max(0.5,e.y-e.gy)/8*8;
    u.beam.visible=e.st==='beam'; u.tell.visible=e.st==='tell'&&((time*14|0)%2===0);
    for(const b of [u.beam,u.tell]){ b.scale.set(e.st==='tell'?0.4:1,len,e.st==='tell'?0.4:1); }
    m.rotation.z=e.st==='roam'?Math.sin(time*2+e.ox)*0.08:0; m.rotation.y=Math.sin(time*0.8)*0.4;
    if(e.st==='beam') glowAt(e.x,e.gy+0.4,0.4,0x7dff6a,1.4,4); }});

/* The Space Jelly: it drifts on the void in a slow loop. Its dome is a cushion: land on it and it throws you up (hold
   jump for more), as often as you like. Its trailing tentacles sting, so come at it from above. */
const w40JellyMat=seeThrough(voxMat({opacity:0.82,emissive:0x5a2a8a}));
function w40mJelly(){ const c='#c58cff',l='#ecd8ff',d='#8a4ad0', b=[[-4,3,-3.6,8,3,7.2,c],[-3.2,6,-3,6.4,1.4,6,c],[-2,7.4,-1.8,4,0.8,3.6,l],[-4.4,2.4,-4,8.8,0.8,8,d],
  [-2.2,4,3.6,1.2,1.4,0.15,INK],[1,4,3.6,1.2,1.4,0.15,INK],[-1.8,4.9,3.65,0.4,0.4,0.1,WHITE],[1.4,4.9,3.65,0.4,0.4,0.1,WHITE],[-0.8,3.4,3.6,1.6,0.3,0.15,INK],[-2.8,6.4,3.1,1.4,0.6,0.1,WHITE]];
  for(const q of [[-3,-2],[-1,-3],[1.2,-2.4],[2.6,-0.8],[-2.6,1.6],[0.2,2.2],[2.2,2]]) b.push([q[0],-1.6,q[1],0.8,4,0.8,l],[q[0]+0.1,-3,q[1]+0.1,0.6,1.4,0.6,'#ff8fe0']);
  return b; }
defEnemy('citadelJelly',{w:1.1,h:1.1,fly:true,bouncy:true,
  init(e,d){ e.ox=d.x; e.oy=d.y; e.rx=d.rx||0; e.ry=d.ry===undefined?1.2:d.ry; e.sp=d.sp||0.9; e.t=d.phase||0; e.sq=0; },
  mesh:()=>G1('w40Jelly',w40mJelly,w40JellyMat),
  tick(e,dt){ e.x=e.ox+Math.sin(e.t*e.sp)*e.rx; e.y=e.oy+Math.sin(e.t*e.sp*1.3)*e.ry; e.sq=Math.max(0,e.sq-dt*3); },
  box:e=>[e.y-0.3,1.55],
  bounced(e){ e.sq=1; soundAt(e.x); sfx.boing(); },
  anim(e,m,dt,time){ const k=1-Math.sin(e.sq*Math.PI)*0.35+Math.sin(time*3+e.ox)*0.04; m.scale.set(1/Math.sqrt(k),k,1/Math.sqrt(k)); m.position.y=e.y+0.25; }});

/* The Sputnik: a satellite on a tether of light, going round and round its beacon. Its panels are sharp: keep clear. */
function w40mSat(){ const g='#ffc23e',gd='#c98a10',p='#3a5ad0',pl='#7a9aff',k='#2c2447', b=[[-1.8,-1.8,-1.8,3.6,3.6,3.6,g],[-1.9,-0.4,-1.9,3.8,0.5,3.8,gd],[-0.3,1.8,-0.3,0.6,2.2,0.6,'#c8d0e0'],
  [-6.6,-1.4,-0.2,4.4,2.8,0.4,p],[2.2,-1.4,-0.2,4.4,2.8,0.4,p],[-2.2,-0.2,-0.1,0.4,0.4,0.2,k],[1.8,-0.2,-0.1,0.4,0.4,0.2,k]];
  for(const x of [-5.6,-4.2,3.2,4.6]) b.push([x,-1.4,0.22,0.2,2.8,0.1,pl]);
  b.push(...eye(-1.4,-0.4,1.8,1.2,1.3,0.7,0.8,0.3,0.2),...eye(0.3,-0.4,1.8,1.2,1.3,0.7,0.8,0.1,0.2));
  return b; }
function w40mSatGlow(){ return [[-0.5,4,-0.5,1,1,1,'#ff4f7b']]; }
function w40mBeacon(){ return [[-1.4,-1.4,-1.4,2.8,2.8,2.8,'#3ff0ff'],[-0.6,-2.2,-0.6,1.2,4.4,1.2,'#bffcff']]; }
function w40mTether(){ return [[0,-0.2,-0.2,8,0.4,0.4,'#7df9ff']]; }
defEnemy('citadelSat',{w:0.9,h:0.8,fly:true,heavy:true,fireproof:true,
  init(e,d){ e.cx=d.x; e.cy=d.y; e.r=d.r||2.5; e.sp=d.sp||1.1; e.t=d.phase||0; e.dir=d.ccw?1:-1; },
  mesh(){ const g=new T.Group(), u=g.userData; u.sat=vmesh('w40Sat',w40mSat); u.lamp=vmesh('w40SatG',w40mSatGlow,MAT.glow); u.sat.add(u.lamp);
    u.bea=vmesh('w40Beacon',w40mBeacon,MAT.glow); u.teth=vmesh('w40Tether',w40mTether,MAT.soft); u.teth.castShadow=false; g.add(u.sat,u.bea,u.teth); return g; },
  tick(e,dt){ const a=e.t*e.sp*e.dir; e.x=e.cx+Math.cos(a)*e.r; e.y=e.cy+Math.sin(a)*e.r-0.4; },
  anim(e,m,dt,time){ const u=m.userData, dx=e.cx-e.x, dy=e.cy-(e.y+0.4); u.sat.position.y=0.4; u.sat.rotation.z=Math.sin(time*1.5)*0.2;
    u.bea.position.set(dx,dy+0.4,-0.2); u.bea.rotation.y=time*2; u.teth.position.set(dx,dy+0.4,-0.3); u.teth.rotation.z=Math.atan2(-dy,-dx); u.teth.scale.x=Math.hypot(dx,dy)/1*0.95;
    u.lamp.visible=((time*3+e.cx)|0)%2===0; }});

/* The Meteor: nothing at all until its shadow shows on the ground. The shadow grows and reddens for a second, and
   then a burning rock comes down on it from the sky and bursts. It falls every `period` seconds; stand clear. */
function w40mMeteor(){ const c='#5a4a5a',l='#7a6a78'; return [[-3,-3,-3,6,6,6,c],[-3.6,-2,-2,7.2,4,4,c],[-2,-3.6,-2,4,7.2,4,l],[-2,-2,-3.6,4,4,7.2,c],[-1,1,3,2,1.4,0.8,shade(l,1.2)]]; }
function w40mMeteorGlow(){ return [[-2.6,-4,-2.6,5.2,2,5.2,'#ff8a1f'],[-2,-3,-2,4,10,4,'#ffc23e'],[-1.2,6,-1.2,2.4,8,2.4,'#ff6a14'],[-0.6,13,-0.6,1.2,5,1.2,'#ffe14d']]; }
function w40mShadow(){ return [[-5,0,-3,10,0.2,6,'#160a20'],[-3.6,0.05,-4,7.2,0.2,8,'#160a20']]; }
function w40mMark(){ return [[-6,0.25,-0.3,12,0.2,0.6,'#ff4f5a'],[-0.3,0.25,-5,0.6,0.2,10,'#ff4f5a'],[-6,0.25,-5,1.2,0.2,1.2,'#ff4f5a'],[4.8,0.25,-5,1.2,0.2,1.2,'#ff4f5a'],[-6,0.25,3.8,1.2,0.2,1.2,'#ff4f5a'],[4.8,0.25,3.8,1.2,0.2,1.2,'#ff4f5a']]; }
const w40ShadowMat=seeThrough(voxMat({opacity:0.6}));
const W40_DROP=11, W40_TELL=1.1, W40_FALLV=14;
defEnemy('citadelMeteor',{w:0.9,h:0.9,fly:true,heavy:true,fireproof:true,glowing:true,noFreeze:true,
  init(e,d){ e.gy=d.y; e.y=d.y; e.period=d.period||3.2; e.clock=-(d.phase||0); e.st='wait'; e.fy=0; },
  mesh(){ const g=new T.Group(), u=g.userData; u.rock=new T.Group(); u.rock.add(vmesh('w40Meteor',w40mMeteor),vmesh('w40MeteorG',w40mMeteorGlow,MAT.glow)); u.rock.visible=false;
    u.sh=new T.Mesh(geo('w40Shadow',w40mShadow),w40ShadowMat); u.mk=vmesh('w40Mark',w40mMark,MAT.glow); u.mk.castShadow=false; g.add(u.rock,u.sh,u.mk); return g; },
  box:e=>e.st==='fall'?[e.y+e.fy-0.45,0.9]:null,
  tick(e,dt){ e.clock+=dt;
    if(e.st==='wait'){ if(e.clock>=e.period-W40_TELL){ e.st='tell'; if(onScreen(e)){ soundAt(e.x); sfx.rocket(); } } }
    else if(e.st==='tell'){ if(e.clock>=e.period){ e.st='fall'; e.fy=W40_DROP; } }
    else if(e.st==='fall'){ e.fy-=W40_FALLV*dt;
      if(e.fy<=0.45){ e.st='wait'; e.clock=0; e.fy=0; if(onScreen(e)){ soundAt(e.x); sfx.thud(); shake(0.08); burst(e.x,e.gy+0.3,'#ff8a1f',10,5,0.14,0.5,true); dust(e.x,e.gy,3,-1); dust(e.x,e.gy,3,1); } } } },
  anim(e,m,dt,time){ const u=m.userData, k=e.st==='tell'?clamp(1-(e.period-e.clock)/W40_TELL,0,1):e.st==='fall'?1:0;
    u.rock.visible=e.st==='fall'; u.rock.position.y=e.fy; u.rock.rotation.set(time*3,time*2,0);
    u.sh.visible=e.st!=='wait'; u.sh.scale.set(0.3+k*0.7,1,0.3+k*0.7);
    u.mk.visible=e.st==='tell'&&((time*10|0)%2===0); u.mk.scale.setScalar(0.4+k*0.6);
    if(e.st==='fall') glowAt(e.x,e.gy+e.fy,0.3,0xff8a1f,1.4,5); }});

/* skins for shared monsters: Grumblobs are Mooners, lumps of moon rock with a glass bowl on; Puffs are little comets */
function w40mMooner(){ const c='#9aa6c8',d='#6a7498',l='#c8d0e6'; return [[-3.5,1,-3,7,4.5,6,c],[-3,0.6,-2.6,6,0.5,5.2,d],[-2,1.8,-3.1,1.2,1,0.2,d],[1.4,3.8,-3.1,1,0.8,0.2,d],
  ...eye(-2.8,2.6,3,2.2,1.9,1,1,1.0,0.3),...eye(0.6,2.6,3,2.2,1.9,1,1,0.2,0.3),[-1.2,1.6,3,2.4,0.5,0.2,INK],[-2.6,5.5,-2.4,5.2,1.2,4.8,l],[-0.3,6.7,-0.3,0.6,1.6,0.6,'#c8d0e0'],[-0.6,8.3,-0.6,1.2,1.2,1.2,'#ff4f7b'],[-3.7,0,-3,1.6,1,1.4,d],[2.1,0,-3,1.6,1,1.4,d]]; }
function w40mComet(){ const w='#e6f4ff',b='#9ad8ff',y='#ffe14d'; return [[-2.5,1,-2.5,5,5,5,w],[-3,1.6,-2,6,3.8,4,w],[-2,0.4,-2,4,6.2,4,w],[2.5,1.4,-1.6,3,3.2,3.2,b],[5.3,1.9,-1.1,2.6,2.2,2.2,shade(b,1.1)],[7.6,2.5,-0.6,2.4,1,1.2,'#d4f2ff'],
  [-1.6,3.4,2.5,1,1.3,0.15,INK],[0.4,3.4,2.5,1,1.3,0.15,INK],[-0.6,2.4,2.5,1.2,0.4,0.15,INK],[-2.4,2.6,2.5,0.8,0.6,0.1,'#ffb3c7'],[1.4,2.6,2.5,0.8,0.6,0.1,'#ffb3c7'],[-0.4,6.6,-0.4,0.8,0.8,0.8,y]]; }

/* ---------- Professor Pulsar, the world's boss ---------- */
/* a flying observatory pod: a brass and silver bowl with thrusters underneath, a glass dome, and inside it the
   Professor, wild white hair, goggles, a violet coat with stars on it; on the side, his telescope cannon */
function w40bPod(){ const s='#c8d0e6',sd='#8a94ab',br='#d8a23a',bd='#9a6a1a',k='#2c2447',coat='#6a3ab0',skin='#ffd6b0',hair='#f4f4ff', b=[
  [-8,2,-6,16,3,12,s],[-7,0.6,-5,14,1.4,10,sd],[-9,4.6,-6.6,18,1.2,13.2,br],[-8.4,5.8,-6,16.8,0.4,12,bd],[-5,-0.6,-3.6,10,1.2,7.2,k],
  [-6.6,-2.2,-1.4,2.8,1.8,2.8,sd],[3.8,-2.2,-1.4,2.8,1.8,2.8,sd],[-1.4,-2.2,-3.6,2.8,1.8,2.8,sd],
  [-3.4,6.2,-2.4,6.8,4,4.6,coat],[-3.6,7.6,2.2,7.2,0.5,0.4,'#ffe14d'],[-2.8,10.2,-2,5.6,4,4,skin],[-3.4,13.6,-2.6,6.8,1.6,5.2,hair],[-4,11.6,-2.2,1.6,2.6,4.4,hair],[2.4,11.6,-2.2,1.6,2.6,4.4,hair],[-3,14.8,-1.6,1.6,1.2,2.4,hair],[1.4,14.8,-1.2,1.8,1,2,hair],
  [-2.6,11.8,2,5.2,1.2,0.4,'#5a4a3a'],[-2.2,12,2.3,1.8,0.8,0.3,'#9ff8ff'],[0.4,12,2.3,1.8,0.8,0.3,'#9ff8ff'],[-1.2,10.6,2,2.4,0.4,0.3,'#c8504a'],[-0.4,9.8,2,0.8,0.6,0.3,hair],
  [-1.8,8.6,2.25,0.6,0.6,0.1,'#ffe14d'],[1,9.2,2.25,0.6,0.6,0.1,'#ffe14d'],[-0.4,7,2.25,0.6,0.6,0.1,'#ffe14d']];
  /* the dome's frame */
  b.push([-7.4,6,-0.3,0.6,9,0.6,br],[6.8,6,-0.3,0.6,9,0.6,br],[-7.4,14.6,-0.3,14.8,0.6,0.6,br],[-0.3,16.4,-0.3,0.6,1.8,0.6,br],[-0.8,18,-0.8,1.6,1.6,1.6,'#ff4f7b']);
  return b; }
const w40DomeMat=seeThrough(voxMat({opacity:0.32,emissive:0x2a5a8a}));
function w40bDome(){ return [[-7,6,-5.4,14,6,10.8,'#bfefff'],[-5.6,12,-4.4,11.2,2.6,8.8,'#bfefff'],[-3.6,14.6,-3,7.2,1.6,6,'#bfefff']]; }
function w40bGlow(){ return [[-5.4,-3,-1,1.6,0.8,2,'#3ff0ff'],[4.6,-3,-1,1.6,0.8,2,'#3ff0ff'],[-0.8,-3,-3.2,1.6,0.8,2,'#3ff0ff'],[-8.6,3,6.1,1.2,1,0.2,'#ffe14d'],[-4.6,3,6.1,1.2,1,0.2,'#ff7ad9'],[-0.6,3,6.1,1.2,1,0.2,'#3ff0ff'],[3.4,3,6.1,1.2,1,0.2,'#ffe14d'],[7.4,3,6.1,1.2,1,0.2,'#ff7ad9']]; }
function w40bFlame(){ return [[-1,-4,-1,2,4,2,'#ff8a1f'],[-0.6,-6,-0.6,1.2,2,1.2,'#ffe14d']]; }
/* the telescope, its pivot at the origin, pointing along +x */
function w40bScope(){ const br='#d8a23a',bd='#9a6a1a',k='#2c2447'; return [[-1.6,-1.6,-1.6,3.2,3.2,3.2,bd],[0,-1.2,-1.2,6,2.4,2.4,br],[6,-1.6,-1.6,3,3.2,3.2,br],[9,-2,-2,1.4,4,4,bd],[2,-1.4,-1.4,0.6,2.8,2.8,bd],[4.4,-1.4,-1.4,0.6,2.8,2.8,bd],[1,1.2,-0.4,2,1,0.8,k]]; }
function w40bLens(){ return [[10.4,-1.4,-1.4,0.4,2.8,2.8,'#9ff8ff']]; }
function w40mStarBolt(){ return [[-2.6,-0.6,-0.6,5.2,1.2,1.2,'#ffe14d'],[-0.6,-2.6,-0.6,1.2,5.2,1.2,'#ffe14d'],[-1.6,-1.6,-0.8,3.2,3.2,1.6,'#fff6c0']]; }
function w40mFloorBeam(){ return [[-6,-1.4,-1.2,12,2.8,2.4,'#ff7ad9'],[-7,-0.6,-0.6,14,1.2,1.2,'#ffe0f6']]; }
function w40mBossRock(){ return w40mMeteor().concat(w40mMeteorGlow().map(b=>[b[0],b[1]+2,b[2],b[3],b[4],b[5],b[6]])); }
const W40_POD=1.15;
/* He floats high over the arena, following the hero about. Then, in turn: his telescope swings round and its lens
   glows, and he fires a spray of star-bolts at the hero; he raps on the dome, red marks show on the floor and meteors
   come down on them; he dips low at one end of the arena, points his telescope down, and sends a beam skimming the
   length of the floor, to be jumped. Then his pod overheats: it steams and flashes, and sinks to the floor, where he
   sits dazed with his dome open for a good three seconds: stomp him then. Hurt, he is quicker, sends more bolts, more
   meteors and a second beam. */
defBoss('pulsar','Professor Pulsar','Professor Pulsar\'s pod coughs, sputters and drifts off into the dark with the Professor shaking his fist at the stars. The comet sails on, and the citadel lights up again from end to end.',{
  init(e,d){ bossInit(e,d); e.w=2.2; e.h=2.6; e.fy=d.y; e.hy=d.y+7; e.y=e.hy; e.st='hover'; e.stT=2; e.k=0; e.dir=-1; e.spiky=true; e.n=0; e.aim=0; e.m0=0; e.m1=0; e.m2=0; e.m3=0; e.mT=0; e.side=1; },
  mesh(){ const g=new T.Group(), q=new T.Group(), u=g.userData, sc=new T.Group();
    u.pod=vmesh('w40Pod',w40bPod); u.dome=new T.Mesh(geo('w40Dome',w40bDome),w40DomeMat); u.glow=vmesh('w40PodG',w40bGlow,MAT.glow); u.flame=vmesh('w40Flame',w40bFlame,MAT.glow);
    u.scope=vmesh('w40Scope',w40bScope); u.lens=vmesh('w40Lens',w40bLens,MAT.glow); sc.add(u.scope,u.lens); sc.position.set(8*S8,7*S8,1*S8); u.sc=sc;
    q.add(u.pod,u.dome,u.glow,u.flame,sc); q.scale.setScalar(W40_POD); q.position.y=2.2*S8*W40_POD; g.add(q); u.q=q; return g; },
  box:e=>[e.y,e.st==='open'||e.st==='hit'?2.2:e.h],
  tick(e,dt){ const p=player, rage=(e.hp0-e.hp)/e.hp0, fast=1+rage*0.5; e.inv=Math.max(0,e.inv-dt); e.stT-=dt; e.n+=dt;
    e.spiky=e.st!=='open';
    const toward=(tx,ty,sp)=>{ const dx=tx-e.x, dy=ty-e.y, d=Math.hypot(dx,dy); if(d<0.05) return true; const s=Math.min(d,sp*dt); e.x+=dx/d*s; e.y+=dy/d*s; return d<0.1; };
    const lx=e.x0+1.6, rx=e.x1-1.6, aimAt=()=>{ e.aim=Math.atan2(p.y+0.5-(e.y+1),p.x-e.x); };
    const pattern=['bolts','meteors','sweep'];
    if(e.st==='hover'){ toward(clamp(p.x+(p.x<(e.x0+e.x1)/2?3:-3),lx,rx),e.hy+Math.sin(e.n*1.6)*0.4,3*fast); aimAt();
      if(e.stT<=0){ const next=pattern[e.k%3]; e.k++;
        if(next==='bolts'){ e.st='aim'; e.stT=0.8/fast+0.1; e.m3=0; soundAt(e.x); sfx.laser(); }
        else if(next==='meteors'){ const n=rage>=0.4?4:3, xs=[p.x]; for(let i=1;i<n;i++) xs.push(p.x+(i%2?1:-1)*(2.2+((i-1)>>1)*2.4));
          e.m0=clamp(xs[0],e.x0+0.6,e.x1-0.6); e.m1=clamp(xs[1],e.x0+0.6,e.x1-0.6); e.m2=clamp(xs[2],e.x0+0.6,e.x1-0.6); e.m3=n>3?clamp(xs[3],e.x0+0.6,e.x1-0.6):-99;
          e.st='call'; e.stT=1.25; soundAt(e.x); sfx.rocket(); }
        else { e.side=p.x<(e.x0+e.x1)/2?1:-1; e.st='dip'; e.stT=3; } } }
    else if(e.st==='aim'){ aimAt(); toward(e.x,e.hy,2);
      if(e.stT<=0){ const n=rage>=0.4?4:3; if(e.m3<n){ const sx=e.x+Math.cos(e.aim)*1.6, sy=e.y+1+Math.sin(e.aim)*1.6, sp=7.5; throwAt(sx,sy,Math.cos(e.aim)*sp,Math.sin(e.aim)*sp,w40mStarBolt,'w40Star',{g:0,r:0.34,glow:true,col:'#ffe14d',life:4}); soundAt(e.x); sfx.shot(); e.m3++; e.stT=0.38; }
        else { e.st='hover'; e.stT=1.1/fast; } } }
    else if(e.st==='call'){ toward(e.x,e.hy,2);
      for(const mx of [e.m0,e.m1,e.m2,e.m3]) if(mx>-50&&Math.random()<dt*10) ring(mx,e.fy+0.1,'#ff4f5a',0.9,0.3);
      if(e.stT<=0){ for(const mx of [e.m0,e.m1,e.m2,e.m3]) if(mx>-50) throwAt(mx,e.fy+9.5,0,-7,w40mBossRock,'w40BossRock',{g:6,r:0.5,glow:true,col:'#ff8a1f'});
        soundAt(e.x); sfx.thunder(); e.st='hover'; e.stT=1.6/fast; } }
    else if(e.st==='dip'){ const tx=e.side>0?rx:lx; e.aim=e.side>0?Math.PI:0; e.dir=-e.side;
      if(toward(tx,e.fy+3.6,6)||e.stT<=0){ e.st='charge'; e.stT=0.9/fast+0.15; e.m3=0; soundAt(e.x); sfx.laser(); } }
    else if(e.st==='charge'){ e.aim=e.side>0?Math.PI*0.86:Math.PI*0.14;
      if(e.stT<=0){ const n=rage>=0.4?2:1; if(e.m3<n){ throwAt(e.x-e.side*1.4,e.fy+0.45,-e.side*7,0,w40mFloorBeam,'w40FloorBeam',{g:0,r:0.4,glow:true,col:'#ff7ad9',flat:true,life:5}); soundAt(e.x); sfx.zap(); e.m3++; e.stT=1.1; }
        else { e.st='heat'; e.stT=1.1; soundAt(e.x); sfx.fuse(); } } }
    else if(e.st==='heat'){ if(Math.random()<dt*16) spawnPart(e.x+(Math.random()-0.5)*2,e.y+2+Math.random(),0,'#e8e0ec',(Math.random()-0.5)*0.6,1.6,0,0.8,0.2,-0.5);
      if(e.stT<=0){ e.st='sink'; } }
    else if(e.st==='sink'){ e.y-=4*dt; if(e.y<=e.fy){ e.y=e.fy; e.st='open'; e.stT=3.2; shake(0.25); soundAt(e.x); sfx.thud(); dust(e.x-1,e.y,3,-1); dust(e.x+1,e.y,3,1); } }
    else if(e.st==='open'){ if(Math.random()<dt*8) spawnPart(e.x+(Math.random()-0.5)*1.6,e.y+1.6,0,'#c8c0d8',(Math.random()-0.5)*0.4,1.2,0,0.7,0.16,-0.4);
      if(e.stT<=0){ e.st='rise'; } }
    else if(e.st==='hit'){ if(e.stT<=0) e.st='rise'; }
    else if(e.st==='rise'){ if(toward(clamp(e.x,lx,rx),e.hy,5)){ e.st='hover'; e.stT=1.2/fast; e.k=0; } }
    e.x=clamp(e.x,e.x0+0.4,e.x1-0.4); },
  hurt(e){ e.st='hit'; e.stT=0.7; },
  anim(e,m,dt,time){ const u=m.userData, st=e.st, q=u.q, low=st==='open'||st==='hit';
    q.rotation.z=st==='heat'?Math.sin(time*40)*0.05:low?-0.12:Math.sin(time*1.4)*0.06; q.rotation.y=Math.sin(time*0.7)*0.25;
    u.sc.rotation.z=low?-0.6:e.aim; u.sc.position.x=Math.cos(e.aim)>=0||low?8*S8:-8*S8;
    u.lens.visible=!((st==='aim'||st==='charge')&&((time*16|0)%2));
    u.flame.visible=!low&&st!=='sink'; u.flame.scale.y=0.8+Math.sin(time*30)*0.2;
    u.glow.visible=!low||((time*3|0)%2===0); u.dome.visible=!low;
    if(st==='aim'||st==='charge') glowAt(e.x+Math.cos(e.aim)*1.6,e.y+1.2,0.6,st==='aim'?0xffe14d:0xff7ad9,1.8,6);
    if(st==='heat'&&((time*10|0)%2)) glowAt(e.x,e.y+1,0.6,0xff4f3a,1.6,6);
    if(st==='call'||st==='heat') glowAt(e.x,e.y+2.6,0.4,0xff4f7b,1.2,5);
    if(st==='open') bossStars(e,time);
    bossBlink(e,m,time); }});

/* ---------- the theme ---------- */
THEMES.citadel={ music:'citadel', air:'hum', grav:0.6,
  sky:['#05041a','#170b3d','#3b1466'], skyMid:0.55, stars:1, shoot:1, neb:['#5a2ab0','#1a4aa0'], nebI:0.55, glowCol:0x8fd8ff, sunGlow:0.35, cloud:0,
  fog:0x1d0f47, fogNear:18, fogFar:120,
  hemiSky:0xdfe6ff, hemiGround:0x8f7fd0, hemiI:0.72, sunI:0.55, sunCol:0xcfd8ff, sunDir:[-0.4,0.78,0.5],
  top:'#6f7fb8', topS:['#8090c8','#6070a8','#7888c0','#8a9ad2'], dirt:'#434f85', dirtS:['#3a4578','#4f5c96','#3e4a80'], cap:'#8fa0e6', capL:'#bfcaff', capD:'#2c3566', stone:true,
  brick:['#b04fd6','#6a2499','#dd9cff'], hard:['#6f7fb8','#aab8ea','#434f85'], pipe:['#ffb02e','#ffe08a','#c97a10','#6b3d00'],
  semi:'beam', plat:['#3ff0ff','#1a9fb3'], dust:'#bfcaff', back:-6,
  liquid:{kind:'void',a:'#05041a',b:'#3b1466',op:1},
  crack:['#8a9ad2','#c4ceff','#4f5c96'], laser:'#ff4f7b', rope:['#c8d0e0','#8a94ab','#3ff0ff'], bumper:['#3ff0ff','#ffffff','#ff7ad9'],
  door:['#aab8ea','#5a2ab0','#ffe14d'], cart:['#e8ecf6','#ff4f7b','#2c2447'], rail:['#c8d0e0','#434f85'], scale:['#aab8ea','#434f85'],
  bounce:{kind:'jelly',cols:['#c58cff','#ecd8ff','#8a4ad0']}, bounceCol:'#ecd8ff', kiteCols:['#3ff0ff','#ff7ad9','#ffe14d','#b58cff','#7dff6a'],
  disc:['#3fc9b8','#3fc9b8','#2fa898'], ring:'#ff8fc7', discX:0.7, planet:['#ff9a5a','#ffe0a0'],
  bloom:1.05, hi:0.24, rays:0, sat:1.1, con:1.04, vig:0.48, dof:0.45, grade:{shadow:[0.94,0.94,1.12],high:[1.04,1.0,1.04]},
  skins:{blob:w40mMooner, puff:w40mComet},
  looks:[null,
    /* 40-2: the comet's dawn: a blue sky, a white star coming up, the tail lit bright */
    {sky:['#04101f','#0b2a4d','#145a7a'],neb:['#1a6aa0','#2ad0c0'],nebI:0.45,fog:0x0f3050,hemiSky:0xd8f4ff,hemiGround:0x5a8ab0,sunCol:0xe0f8ff,glowCol:0xc8f4ff,sunGlow:0.7,
      disc:['#e8f4ff','#ffffff','#b0c8e0'],ring:null,planet:['#7a6aff','#d0c8ff'],tail:1.4,grade:{shadow:[0.92,0.98,1.1],high:[1.02,1.04,1.06]}},
    /* 40-3: up the crystal spire, in its magenta glow */
    {sky:['#1a0418','#4d0b3d','#8a1458'],neb:['#ff3a9a','#5a2ab0'],nebI:0.5,fog:0x4a1040,hemiSky:0xffd8f4,hemiGround:0x8a3a80,sunCol:0xffd0f0,glowCol:0xff9ad8,
      disc:['#ffd06a','#ffd06a','#d8a040'],ring:'#9ad8ff',planet:['#3fc9b8','#bff8ee'],spires:1,grade:{shadow:[1.0,0.92,1.08],high:[1.06,1.0,1.04]}},
    /* 40-4: the spacewalk, deep violet, under the whole length of the tail and a ribbon of light */
    {sky:['#05041a','#1c1060','#5a2ab0'],neb:['#7a3ad0','#2a8ad0'],nebI:0.7,fog:0x241470,band:'#7dffd0',hemiSky:0xe0dcff,hemiGround:0x6a5ab0,
      disc:['#3fc9b8','#3fc9b8','#2fa898'],ring:'#ffe14d',planet:['#ff7ad9','#ffd0f0'],tail:1.8},
    /* 40-5: the observatory, in a red light */
    {sky:['#120208','#4a0a1c','#a8242c'],neb:['#ff4a2a','#6a1aa0'],nebI:0.5,fog:0x4a0f20,hemiSky:0xffe0d8,hemiGround:0x9a4a5a,sunCol:0xffd8c8,glowCol:0xff8a6a,
      disc:['#ffb03a','#ffb03a','#c8620f'],ring:'#ffe0a0',planet:['#6a5aff','#c8c0ff'],grade:{shadow:[1.02,0.92,1.02],high:[1.06,0.98,0.96]}}],

  /* The far view: the comet's crust in ledges below and behind the lane, the citadel's towers with their windows
     and the crystal spires further back, asteroids drifting overhead (a few of them tumbling slowly), masts with
     blinking lamps, a ringed planet and a bigger one rising low on the horizon, and the comet's tail streaming past
     high up. Every tractor beam in the lane gets a column of light. */
  scenery(S,R){
    const W=S.W, far=S.far, gf=S.glowFar, Lv=S.L, tail=TH.tail||1;
    /* the crust, in broken shelves falling away into the dark */
    for(let x=-70;x<W+70;x+=8+R()*12){ const z=-14-R()*10, w=5+R()*8, top=-7+R()*4.5, col=pick(R,['#3a4578','#434f85','#3e4a80','#4a5690']);
      far.push([x,top-20,z-3,w,20,4,col],[x+0.5,top,z-2.4,w-1,0.4,3,shade(col,1.25)]);
      if(R()<0.4) far.push([x+1+R()*(w-3),top+0.4,z-1.8,1.2+R(),0.7+R(),1.2,shade(col,1.15)]); }
    /* the citadel: towers in two rows, the near ones bigger */
    for(let x=-40;x<W+40;x+=14+R()*16) w40fTower(S,R,x,-40-R()*8,-8,8+R()*12,3+R()*3);
    for(let x=-60;x<W+60;x+=12+R()*12) w40fTower(S,R,x,-64-R()*12,-6,18+R()*16,4+R()*4);
    /* crystal spires behind them; more inside the spire's level */
    for(let x=-50;x<W+50;x+=(TH.spires?16:34)+R()*24) w40fSpire(S,R,x,-72-R()*14,-2,12+R()*14,pick(R,W40_GLOWS));
    /* masts with lamps that blink together */
    const blink=[]; for(let x=-30;x<W+30;x+=20+R()*26){ const z=-20-R()*6, m=w40dMast(R), k=0.16; put(far,scaled(m.near,k),x,-1,z); put(blink,scaled(m.lamp,k),x,-1,z); }
    if(blink.length){ const lm=new T.Mesh(tmpGeo(voxGeo(blink,1)),MAT.glow); world.add(lm); critters.push({tick(dt,time){ lm.visible=(time*1.2%1)<0.5; }}); }
    /* asteroids: still ones, and a few tumbling */
    for(let x=-20;x<W+20;x+=12+R()*14){ const y=8+R()*7, z=-14-R()*10, k=0.8+R()*1.2; put(far,w40fRock(k,shade('#5a4a8f',0.8+R()*0.4)),x,y,z); }
    for(let i=0;i<Math.ceil(W/60);i++){ const k=1.4+R()*1.6, c=shade('#6a5a9f',0.8+R()*0.4), m=new T.Mesh(geo('w40Rock'+((k*10)|0),()=>w40fRock(k,c),1),MAT.vox), x0=R()*W, y0=10+R()*5, z=-22-R()*14, sp=0.2+R()*0.3, ph=R()*6;
      world.add(m); critters.push({tick(dt,time){ m.position.set(x0+Math.sin(time*0.05+ph)*4,y0+Math.sin(time*0.3+ph)*0.6,z); m.rotation.set(time*sp,time*sp*0.7+ph,0); }}); }
    /* the planets: the ringed one is the sky disc; the big one sits low and moves less */
    skyDisc(TH.disc,TH.ring||null,12.5);
    if(TH.planet) w40SkyMesh(w40fPlanet(TH.planet[0],TH.planet[1]),-30+R()*20,-2,-110,0.9);
    /* the comet's tail: long streaks of light streaming past high up, and a haze of them further off */
    S.addWeather('dust',{n:Math.round(60*tail),size:[0.9,0.06],vel:[-11,-0.6,0],sway:[0.1,0.1,0.2],cols:['#bff8ff','#ffffff','#9ad8ff','#ffd0f4'],glow:1,op:0.9,box:[70,7,16],z:-14});
    S.addWeather('dust',{n:Math.round(30*tail),size:[2.2,0.12],vel:[-16,-1,0],sway:[0.1,0.1,0.2],cols:['#7df9ff','#d8c8ff'],glow:1,op:0.6,box:[90,8,20],z:-34});
    S.addMotes('#bfd4ff',50,0.09,0,true);
    /* tractor beams */
    for(const d of (Lv.winds||[])) if(d.ay>0){ const cx=(d.x0+d.x1)/2; S.addShaft(cx,d.y0,-0.2,d.x1-d.x0+0.4,d.y1-d.y0,'#9dfff0',0); put(S.near,w40dEmitter(),cx*8,d.y0*8,0); }
  },
  /* On the crust: lamp posts with crystal lights, crates of supplies, dishes and masts, clusters of crystal, parked
     moon buggies and their tracks, little flags, and lumps of frosted rock along the front. */
  decor(S,D,R){
    if(D.wet) return;
    const r=R(), y=D.ty*8;
    /* buggy tracks along the shelf, unbroken */
    if(D.free(1)) S.near.push([D.x*8,y,-30,8.05,0.08,1.4,'#3a4578'],[D.x*8,y,-23,8.05,0.08,1.4,'#3a4578'],[D.x*8+2,y,-30.1,1,0.1,1.6,'#2c3566'],[D.x*8+6,y,-23.1,1,0.1,1.6,'#2c3566']);
    if(r<0.07&&D.free(2)&&D.open){ const c=pick(R,W40_GLOWS), x=D.jx(), z=D.zb(1.6,3); put(S.near,dLamp(),x,y,z); put(S.glow,w40dLampGlow(c),x,y,z); lamps.push({x:x/8,y:D.ty+1.4,z:z/8,col:_col.set(c).getHex(),power:0.9,reach:5}); }
    else if(r<0.1&&D.free(3)&&D.open){ const m=w40dMast(R), x=D.jx(), z=D.zb(3.6,5); put(S.near,m.near,x,y,z); put(S.glow,m.lamp,x,y,z); }
    else if(r<0.13&&D.free(2)&&D.open) put(S.near,w40dBuggy(),D.jx(),y,D.zb(3.4,4.4));
    else if(r<0.2) put(S.near,dCrate(pick(R,['#8fa0e6','#b04fd6','#ffb02e','#5a6ab0'])),D.jx(),y,D.zb(1.6,3.4));
    else if(r<0.25&&D.free(1)) put(S.near,dDish(),D.jx(),y,D.zb(1.6,3.2));
    else if(r<0.36) put(S.glow,w40dCrystals(R,pick(R,W40_GLOWS)),D.jx(),y,D.zb(1.4,4));
    else if(r<0.4&&D.free(1)) put(S.near,w40dFlag(pick(R,['#ff4f7b','#3ff0ff','#ffe14d'])),D.jx(),y,D.zb(1.5,3));
    else if(r<0.5) put(S.near,w40dRock(R),D.jx(),y,D.zb(1.4,4.5));
    const f=R(); if(f<0.16) put(S.near,scaled(w40dRock(R),0.45),D.jx(),y,D.zf()); else if(f<0.24) put(S.glow,scaled(dCrystal(pick(R,W40_GLOWS)),0.6),D.jx(),y,D.zf());
  }
};

/* ---------- the levels ---------- */
/* A walled vault beyond the end of a level, for a secret room: x0 is its left wall, and the hero comes in by a pipe. */
function w40Vault(B,x0,x1){ const t=B.L.H-1; B.fill(x0-4,0,x0-1,t,GROUND).ground(x0,x1).fill(x0,2,x0,t,HARD).fill(x1,2,x1,t,HARD).fill(x0,t,x1,t,HARD); return B; }
/* an asteroid: a lump of ground hanging in space, its walking surface at row y */
function w40Rock(B,x0,x1,y){ B.fill(x0,y-2,x1,y-1,GROUND); return B; }

/* 40-1: Comet Landing. The violet night at the landing field, and the first lesson: the pull is weak, so everything
   jumps high and floats far. Asteroids to hop between, a first wide gap to take at a run, Glorps in their saucers,
   space jellies to bounce across the void on, a Zapbot, and a high asteroid over the jellies for the hero who holds
   jump as he bounces. A pipe past the last jelly leads into a vault of the citadel. */
function w40l1(){
  const B=LevelBuilder(270,'citadel',18);
  B.room(0,239).room(244,269,0,17,true);
  B.ground(0,30).ground(56,90).ground(101,111).ground(133,170).ground(196,239);
  B.sign(4,'Low gravity! Every jump goes higher, and floats further.');
  B.coins(8,3,3).row(12,5,'?M?').enemy('blob',20);
  /* for Pogo: a ledge far overhead */
  B.row(24,14,'===').coins(24,15,3);
  /* the first asteroids */
  w40Rock(B,36,41,7); w40Rock(B,47,51,10); B.coins(37,7,4).coins(48,10,3).drop(49,13);
  B.enemy('blob',60);
  B.sign(62,'A Glorp beams down on whoever passes under. Stomp the saucer!');
  B.enemy('citadelSaucer',70,8,{rx:4}).row(72,5,'B?B');
  /* for Tumble: a store with a cracked door */
  B.fill(78,2,82,4,HARD).clear(79,2,81,3).cracked(78,2,78,3).coinBox(79,2,81,3);
  B.sign(85,'Wide gaps out here. Hold {run} and leap!');
  B.arc(91,8,9);
  B.enemy('puff',106,7,{rx:3});
  /* space jellies over the void; for Pip, coins far out over it */
  B.sign(103,'A space jelly! Bounce on its dome. Its stingers hurt.');
  B.enemy('citadelJelly',117,5,{ry:1}).enemy('citadelJelly',126,6,{ry:1,phase:1.5}).coins(114,13,16);
  B.checkpoint(138);
  B.row(142,5,'?M?').enemy('drone',152,6);
  /* for Blorp: a lone pillar hung over the lane, to walk under */
  B.fill(158,5,158,13,HARD).coinCol(158,14,2).enemy('blob',164);
  /* a string of asteroids, and a jelly under a high one: bounce with jump held to reach the drop */
  w40Rock(B,176,178,6); w40Rock(B,184,186,9); w40Rock(B,191,193,5);
  B.enemy('citadelJelly',180,10,{ry:0.6}).fill(179,15,181,15,HARD).drop(180,16).coins(176,6,3).coins(184,9,3);
  B.row(198,5,'B?B').enemy('citadelSaucer',202,8,{rx:3});
  B.warp(206,2,'v').warp(212,3,'w',true).enemy('blob',216);
  B.goal(222);
  /* the vault: a rock to bounce up to, and the drop above it */
  w40Vault(B,244,269);
  B.warp(246,2,'v',true).coinBox(250,3,252,4).enemy('citadelJelly',256,5,{ry:0.5}).row(259,12,'===').drop(260,14).coins(259,13,1).coins(261,13,1).row(263,5,'?L?').warp(266,2,'w');
  return B.L;
}
/* 40-2: Meteor Alley. Dawn on the comet, a white star rising and the tail lit up overhead: a run along the crust
   while meteors come down where their shadows grow, a stretch where they fall in a wave to be followed, the first
   tractor beam up to a high road over the void (the low road is rocks), lasers that hang from the gantries, Zapbots
   and Glorps, and a pipe into a vault with a beam of its own. */
function w40l2(){
  const B=LevelBuilder(280,'citadel',18);
  B.room(0,247).room(252,279,0,17,true);
  B.ground(0,40).ground(51,96).ground(116,150).ground(161,204).ground(214,247);
  B.sign(4,'Meteors! Where a shadow grows, a rock is coming down.');
  B.coins(8,3,3).row(12,5,'?M?');
  B.enemy('citadelMeteor',21,2,{period:3}).enemy('blob',26).enemy('citadelMeteor',31,2,{period:3,phase:1.5}).enemy('citadelMeteor',36,2,{period:3,phase:0.7});
  B.arc(42,9,8);
  /* the alley: a wave of meteors marching left to right, and the first drop in among them */
  B.enemy('citadelMeteor',57,2,{period:2.6}).enemy('citadelMeteor',62,2,{period:2.6,phase:0.65}).enemy('citadelMeteor',67,2,{period:2.6,phase:1.3}).enemy('citadelMeteor',72,2,{period:2.6,phase:1.95});
  B.drop(64,3).coins(58,3,3).coins(69,3,3);
  B.enemy('citadelSaucer',79,8,{rx:3});
  /* for Tumble: a store with a cracked door */
  B.fill(83,2,87,4,HARD).clear(84,2,86,3).cracked(87,2,87,3).coinBox(84,2,86,3);
  /* the first tractor beam, up to the high road; the low road is rocks in the void */
  B.sign(89,'A tractor beam! Step in and float up.');
  B.wind(93,2,94,13,0,70).coinCol(93,5,6);
  w40Rock(B,96,105,14); B.coins(97,14,6).drop(104,15).enemy('drone',101,10,{ry:1});
  w40Rock(B,100,102,4); w40Rock(B,107,109,6); B.coins(100,4,3).coins(107,6,3);
  B.checkpoint(121);
  B.row(125,5,'?M?');
  /* lasers from the gantries, on and off by turns */
  B.sign(129,'Lasers hang from the gantries. Wait for the gap.');
  B.fill(131,10,140,10,HARD).laser(133,9,'d',7,2.6,0).laser(138,9,'d',7,2.6,1.3).coins(135,3,2);
  B.enemy('citadelMeteor',144,2,{period:2.8}).enemy('drone',147,6).enemy('citadelMeteor',148,2,{period:2.8,phase:1.4});
  w40Rock(B,154,157,6); B.coins(154,6,4);
  B.enemy('citadelSaucer',167,8,{rx:3});
  /* for Pogo: a ledge far overhead */
  B.row(171,15,'==').coins(171,16,2).enemy('blob',174);
  B.enemy('citadelMeteor',178,2,{period:2.4}).enemy('citadelMeteor',182,2,{period:2.4,phase:0.8}).enemy('citadelMeteor',186,2,{period:2.4,phase:1.6});
  /* for Blorp: a lone pillar hung over the lane, to walk under */
  B.fill(192,5,192,14,HARD).coinCol(192,15,2).row(196,5,'B?B');
  /* for Pip: coins far out over the last gap */
  B.coins(205,12,8).enemy('puff',210,8,{rx:2});
  B.warp(218,2,'v').warp(223,3,'w',true).enemy('blob',226);
  B.goal(229);
  /* the vault: a beam up to a shelf */
  w40Vault(B,252,279);
  B.warp(254,2,'v',true).coinBox(258,3,260,4).wind(263,2,264,11,0,70).fill(266,11,270,11,HARD).drop(268,12).coins(266,12,2).row(272,5,'?L?').warp(275,2,'w');
  return B.L;
}
/* 40-3: The Crystal Spire. A climb up the inside of the great spire, in its magenta glow: crystal beams to leap up
   between, a Sputnik circling where the way crosses it, a tractor beam up the middle, ledges that drop away, a lift,
   a space jelly to bounce from at the top, and the flag on the spire's crown. Pound through the cracked lid of the
   crystal store at the foot of the spire for the drop sealed inside. */
function w40l3(){
  const B=LevelBuilder(52,'citadel',64);
  B.ground(0,51).fill(0,2,1,63,HARD).fill(50,2,51,63,HARD);
  B.sign(5,'The crystal spire! The way is up.');
  B.row(8,5,'?M?').enemy('blob',17);
  /* for Tumble: a cupboard with a cracked door */
  B.fill(22,2,25,4,HARD).clear(23,2,25,3).cracked(22,2,22,3).coinBox(23,2,25,3);
  /* the crystal store, sealed: a pound breaks its cracked lid */
  B.sign(36,'Cracked crystal gives way to a pound. Jump, then {down}.');
  B.fill(40,2,49,6,HARD).clear(41,2,48,5).cracked(44,6,45,6).drop(47,3).coins(41,2,3).coins(44,2,2);
  /* crystal beams up the left, past a Sputnik */
  B.row(13,8,'=====').row(21,13,'=====').row(10,18,'======').coins(21,14,3);
  B.enemy('citadelSat',19,17,{r:2.6,sp:1});
  B.drop(12,20);
  B.row(22,23,'=======').row(30,23,'HHHHHHHHHHHHHHHHHHHH');
  /* for Rocko: coins on crystal shards */
  B.spikes(42,47,24).coins(42,25,6).enemy('citadelSaucer',40,30,{rx:3});
  /* the tractor beam up the middle */
  B.sign(31,'Ride the beam up.',24);
  B.wind(34,24,35,36,0,70).coinCol(34,27,6);
  B.row(37,36,'=============').checkpoint(45,37).row(40,41,'?M?');
  /* for Pogo: a ledge far overhead */
  B.row(45,47,'===').coins(45,48,3);
  /* ledges that drop away, a lift, and a Sputnik across the way */
  B.fall(30,38,3).fall(23,40,3).enemy('citadelSat',34,44,{r:2.4,sp:0.9,ccw:true});
  B.plat(14,40,3,'y',6,0.8).enemy('drone',6,41,{ry:3});
  B.row(3,46,'======').coins(3,47,4);
  /* a space jelly to bounce from: holding jump, up to the high shelf and the second drop */
  B.enemy('citadelJelly',13,51,{ry:0.5}).row(5,57,'===').drop(6,58).row(17,53,'=====').coins(17,54,5);
  /* the crown of the spire */
  B.fill(23,55,49,56,GROUND).enemy('puff',36,60,{rx:3});
  B.goal(27,57);
  return B.L;
}
/* 40-4: Spacewalk. Out on the citadel's hull under the whole length of the comet's tail: chains of launch pods that
   fire the hero from one to the next over the void, a blue bridge held up only while a button ticks, with lasers
   over it, an asteroid field with jellies, Sputniks and a Zapbot, a pod up to a high rock for the second drop, lasers
   across the deck to time, and a last chain of pods home. Long stretches with nothing under them. */
function w40l4(){
  const B=LevelBuilder(290,'citadel',18);
  B.room(0,261).room(266,289,0,17,true);
  B.ground(0,30).ground(54,80).ground(100,140).ground(190,209).ground(229,261);
  B.sign(4,'Out on the hull. Mind your step: there is nothing below.');
  B.coins(7,3,3).row(11,5,'?M?').enemy('blob',18).enemy('citadelSaucer',23,8,{rx:3});
  /* the first chain of launch pods */
  B.sign(26,'Launch pods! Step in, and hold {jump} to go far.');
  B.pod(29,2,40,19).pod(40,9,45,18).coins(34,8,3).coins(45,13,3);
  B.enemy('drone',63,6);
  /* for Tumble: a locker with a cracked door */
  B.fill(66,2,70,4,HARD).clear(67,2,69,3).cracked(70,2,70,3).coinBox(67,2,69,3);
  /* the blue bridge, held while the button ticks; lasers over it */
  B.sign(72,'The button holds the blue bridge up while it ticks. Run!');
  B.button(76,2,5).row(81,2,'UUUUUUUUUUUUUUUUUUU').fill(86,12,94,12,HARD).laser(88,11,'d',8,2.4,0).laser(93,11,'d',8,2.4,1.2);
  /* for Pip and Zig: coins far out over the bridge */
  B.coins(83,8,14);
  B.checkpoint(106);
  B.row(110,5,'?M?').enemy('citadelMeteor',117,2,{period:2.6}).enemy('citadelMeteor',121,2,{period:2.6,phase:1.3}).enemy('citadelSat',128,6,{r:2.5});
  /* for Pogo: a ledge far overhead */
  B.row(133,15,'==').coins(133,16,2).enemy('blob',136);
  /* the asteroid field */
  w40Rock(B,146,149,5); w40Rock(B,155,158,8); w40Rock(B,164,167,6); w40Rock(B,174,176,9); w40Rock(B,183,186,5);
  B.enemy('citadelJelly',151,4,{ry:0.8}).enemy('citadelSat',161,11,{r:2.4,sp:1.1}).enemy('drone',171,12,{ry:2}).enemy('citadelJelly',179,5,{ry:0.8,phase:1});
  B.coins(146,5,4).coins(155,8,4).coins(174,9,3).coins(183,5,4);
  /* a pod on a rock fires up and back to a high rock and the second drop */
  B.pod(167,6,-30,20); w40Rock(B,155,159,14); B.drop(157,14).coins(155,14,2);
  /* lasers across the deck, and a drop in plain sight between them */
  B.laser(198,2,'l',6,2.6,0).laser(205,2,'l',6,2.6,1.3).drop(201,4).enemy('puff',194,7,{rx:2});
  /* the last chain of pods home */
  B.pod(209,2,40,19).pod(220,9,45,18).coins(214,12,10);
  B.warp(233,2,'v').warp(238,3,'w',true);
  B.goal(243);
  /* the vault: pods up a shaft to a shelf */
  w40Vault(B,266,289);
  B.warp(268,2,'v',true).coinBox(272,3,273,4).pod(276,2,0,19).row(278,12,'====').drop(280,13).coins(278,13,2).row(282,5,'L').warp(285,2,'w');
  return B.L;
}
/* 40-5: The Observatory. The finale, in a red light: everything the comet has, one after another and close
   together (a Glorp over the landing, rocks over the void, lasers on a gantry, a wave of meteors, a Sputnik, jellies
   over the widest gap, a tractor beam up to a rock with the second drop, a pod over the last gap), and then the gate
   of the observatory and Professor Pulsar in his pod, walled in to the sky. */
function w40l5(){
  const B=LevelBuilder(220,'citadel',18);
  B.room(0,185).room(190,219,0,17,true);
  B.ground(0,26).ground(39,70).ground(87,120).ground(132,185);
  B.sign(3,'The observatory! Professor Pulsar is up there, watching.');
  B.coins(6,3,3).row(9,5,'?M?').enemy('citadelSaucer',17,8,{rx:3}).enemy('citadelMeteor',22,2,{period:2.6});
  w40Rock(B,31,34,7); B.coins(31,7,4);
  /* lasers on a gantry, then meteors and a Sputnik */
  B.fill(44,11,52,11,HARD).laser(46,10,'d',8,2.2,0).laser(50,10,'d',8,2.2,1.1).coins(48,3,2);
  B.enemy('citadelMeteor',56,2,{period:2.4}).enemy('citadelMeteor',60,2,{period:2.4,phase:0.8}).enemy('citadelMeteor',64,2,{period:2.4,phase:1.6}).drop(60,4);
  B.enemy('citadelSat',67,7,{r:2.4}).enemy('blob',69);
  /* jellies over the widest gap; for Pip, coins far out */
  B.enemy('citadelJelly',75,4,{ry:1}).enemy('citadelJelly',82,5,{ry:1,phase:1.4}).coins(73,12,12);
  B.checkpoint(92);
  B.row(96,5,'?M?').enemy('drone',99,6);
  /* a tractor beam up to a high rock with the second drop */
  B.wind(103,2,104,12,0,70).coinCol(103,5,5); w40Rock(B,106,111,13); B.drop(110,14).coins(106,13,3);
  B.warp(113,2,'v');
  /* for Blorp: a lone pillar hung over the lane, to walk under */
  B.fill(117,5,117,14,HARD).coinCol(117,15,2);
  /* a pod over the last gap */
  B.pod(120,2,40,19).enemy('blob',136);
  B.warp(139,3,'w',true);
  B.sign(143,'Jump his beams, dodge his meteors. Stomp him when his pod overheats!');
  /* the observatory: a gate at floor level, walls to the sky */
  B.fill(148,5,148,17,HARD).fill(180,2,185,17,HARD);
  B.boss(170,150,178,15,'pulsar');
  /* the vault: jellies up to a shelf */
  w40Vault(B,190,219);
  B.warp(192,2,'v',true).coinBox(196,3,198,4).enemy('citadelJelly',202,4,{ry:0.4}).row(205,10,'====').drop(207,11).coins(205,11,2).row(211,5,'?L?').warp(215,2,'w');
  return B.L;
}

/* ---------- the island on the map ---------- */
/* the citadel's crystal spire: a stone foot, a stack of glowing prisms, and a ring of masts */
function w40dSpireBase(){ return [[-9,0,-9,18,3,18,W40_DEEP],[-7,3,-7,14,2,14,W40_STONE],[-4,5,-4,8,2,8,'#8fa0e6'],[-10,0,-1,2,6,2,'#8fa0e6'],[8,0,-1,2,6,2,'#8fa0e6']]; }
function w40dSpireGlow(){ const b=[]; let w=7, y=7; for(let k=0;k<6;k++){ b.push([-w/2,y,-w/2,w,5,w,k%2?'#b58cff':'#3ff0ff']); y+=5; w*=0.78; } b.push([-0.8,y,-0.8,1.6,4,1.6,'#ffffff'],[-9.6,6,-0.6,1.2,1.2,1.2,'#ff4f7b'],[8.4,6,-0.6,1.2,1.2,1.2,'#ff4f7b']); return b; }
function w40dMapPlanet(){ return [[-5,-5,-5,10,10,10,'#3fc9b8'],[-6,-3,-3,12,6,6,'#3fc9b8'],[-3,-6,-3,6,12,6,'#4fdac8'],[-3,-3,-6,6,6,12,'#2fa898']]; }
function w40dMapRing(){ return [[-11,-0.3,-11,22,0.6,3,'#ff8fc7'],[-11,-0.3,8,22,0.6,3,'#ff8fc7'],[-11,-0.3,-8,3,0.6,16,'#ff8fc7'],[8,-0.3,-8,3,0.6,16,'#ff8fc7']]; }
defWorld({n:40,name:'Comet Citadel',theme:'citadel',levels:[w40l1,w40l2,w40l3,w40l4,w40l5],
  map:{
    /* blue stone paving, frosted in patches, with darker crust between */
    ground:(h,p)=>[p<0.3?['#8090c8','#7888c0']:p<0.75?['#6f7fb8','#6878b0']:['#dfe8ff','#d0dcf6'],['#434f85','#3a4578']],
    under:['#3a4578','#2c3566','#1a1440'],
    pond:['#e07aff','#7a1fd6','#3a0a80'],
    scatter(M,c){ const r=c.r;
      if(r<0.08&&c.clear(1.4)) M.put(M.glow,w40dCrystals(c.R,pick(c.R,W40_GLOWS)),c.x,c.y,c.z,0.8);
      else if(r<0.13&&c.clear(1.6)){ M.put(M.land,dLamp(),c.x,c.y,c.z,0.8); M.put(M.glow,w40dLampGlow(pick(c.R,W40_GLOWS)),c.x,c.y,c.z,0.8); }
      else if(r<0.18) M.put(M.land,dDish(),c.x,c.y,c.z,0.8);
      else if(r<0.22) M.put(M.land,w40dBuggy(),c.x,c.y,c.z,0.4);
      else if(r<0.28) M.put(M.land,w40dRock(c.R),c.x,c.y,c.z,0.6);
      else if(r<0.31) M.put(M.land,w40dFlag(pick(c.R,['#ff4f7b','#3ff0ff','#ffe14d'])),c.x,c.y,c.z,0.8);
      if(r>0.88) M.mote({kind:1,x:c.x,y:c.y+0.5+c.r2*0.7,z:c.z,col:pick(c.R,['#3ff0ff','#ffffff','#ff7ad9']),size:0.05,span:0.9,rate:0.3+c.r2*0.2}); },
    /* the crystal spire, with a ringed planet turning slowly behind it */
    landmark(M,x,y,z){ const k=0.95;
      M.put(M.land,w40dSpireBase(),x,y,z,k); M.put(M.glow,w40dSpireGlow(),x,y,z,k);
      const py=y+3.4, pz=z-1.1, pl=M.part(w40dMapPlanet(),x+0.6,py,pz,1.1); M.spin(pl,'y',0.3);
      const rg=M.part(w40dMapRing(),x+0.6,py,pz,1.1,MAT.glow); rg.rotation.x=0.35; M.spin(rg,'y',-0.2);
      M.lamp(x,y+2.4,z+0.6,0x7df9ff,1.6,7); M.lamp(x+0.6,py,pz+1.2,0xff8fc7,0.8,4); }
  }});
