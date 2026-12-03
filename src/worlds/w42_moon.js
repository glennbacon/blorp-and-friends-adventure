/* ================= World 42: Lunar Palace ================= */
/* What is left of the moon, in space. Queen Grizzle smashed it long ago and built her palace on the biggest piece;
   the rest drifts round it as shards. Gravity is weak here (0.7), so every jump goes higher and floats further, a
   bumper throws the hero clean across the sky, and the pits open onto nothing at all. Craters and moon-rock, crystal
   spires, flags and aerials on the dust; silver halls with coloured glass, lasers and Zapbots inside; the Earth
   hanging in the sky the whole way. The looks travel: the bright rim under the Earth in 42-1, a nebula over the
   drifting shards in 42-2, the silver halls in 42-3, the palace's outer wall under the aurora in 42-4, and the
   crimson throne room in 42-5. Its own creatures are the Moon Boing (with an aerial), the Mochi, a rabbit of the
   Queen's guard who pounds the floor with his mallet, and the Lumoth, a glowing moon-moth that means no harm and is
   good to bounce off over the void. */

/* ---------- the tune ---------- */
/* @song */
/* E minor, slow and huge. The lead leaps fifths and octaves and hangs there; twinkling ninths, a long echo and a
   sparse beat leave room for the low gravity, and a music box rings high above. The middle rises to G and D before
   falling back through B7; toms roll in under it. */
SONGS.moon=(()=>{
  const h='E5 - - - B5 - - -  G5 - - F#5 E5 - - .  E5 - - - C6 - - -  B5 - - G5 E5 - - . ';
  const a=h+'A5 - - - E6 - - -  C6 - - B5 A5 - - .  B5 - - - F#6 - - -  D#6 - - B5 A5 - F#5 - ';
  const a2=h+'A5 - - - E6 - C6 -  B5 - A5 - F#5 - D#5 -  E5 - - - - - G5 B5  E6 - - - - - . . ';
  const b='D6 - - - B5 - G5 -  D6 - - - - - B5 D6  F#6 - - - D6 - A5 -  F#6 - - - - - E6 D6  E6 - - - B5 - G5 -  E6 - - D6 C6 - B5 -  B5 - - - D#6 - - -  F#6 - - - - - B5 - ';
  const ch='Em Em CM7 CM7 Am Am B7 B7  Em Em CM7 CM7 Am B7 Em Em  G G D D CM7 CM7 B7 B7  Em Em CM7 CM7 Am B7 Em Em';
  const d='k . h . . . h . ', f='k . h . s . h h ', fill='k . m . l . s s ', bb='k . t . p . t t ';
  const A=(d+f).repeat(3)+d+fill;
  return song({key:'E minor',bpm:104,ec:1.5,fb:0.45},
    [{w:'square',v:0.04,det:6,vib:12,s:0.7,a:0.03,e:1,r:0.3,pan:-0.1},a+a2+b+a2],
    [{w:'sine',v:0.055,g:0.5,e:1,pan:0.3},musArp(ch,8,'1 5 8 9 3^ 9 8 5','G3')],
    [{w:'sine',v:0.035,s:0.9,a:0.2,g:1,r:0.5,pan:-0.35},musArp(ch,8,'5 - - - - - - -','E3')],
    [{w:'sine',v:0.022,h:4,g:0.3,e:1,r:0.4,pan:0.45},musArp(ch,8,'. . 8 . . 3^ . 5^','E5')],
    [{w:'triangle',v:0.2,s:0.6,g:0.95},musArp(ch,8,'1 - - - - - 5 -','E2')],
    [{dr:1,v:0.7},A+A+bb.repeat(7)+fill+(d+f).repeat(3)+d+'x . h . s s s s ']);
})();
/* @endsong */

const w42Cr=['#5ff0ff','#ff7ad9','#ffd24d'];

/* ---------- models (eighths of a tile unless they say otherwise) ---------- */
/* a crystal spire growing out of the dust, and its glowing tip */
function w42Spire(c,h){ const d=shade(c,0.6), m=shade(c,0.82); return [[-1.2,0,-1.2,2.4,h,2.4,m],[1.1,0,-0.5,1.6,h*0.55,1.6,d],[-2.6,0,0.1,1.5,h*0.38,1.5,d],[-1.7,0,-1.7,3.4,0.6,3.4,'#8a83a8']]; }
function w42SpireGlow(c,h){ const l=mixc(c,WHITE,0.45); return [[-0.8,h,-0.8,1.6,h*0.22,1.6,c],[-0.35,h*1.22,-0.35,0.7,h*0.12,0.7,l],[-0.5,h*0.12,1.2,1,h*0.76,0.12,l],[1.4,h*0.55,-0.2,1,h*0.13,1,c],[-2.3,h*0.38,0.4,0.9,h*0.1,0.9,c]]; }
/* a flag planted in the dust, footprints, a crater, an aerial, a moon-bell flower */
function w42Flag(c){ return [[-0.25,0,-0.25,0.5,8,0.5,'#f4f2ff'],[-0.7,0,-0.7,1.4,0.5,1.4,'#8a83a8'],[0.25,5.2,-0.1,3.6,2.6,0.2,c],[0.25,6.1,0,3.6,0.7,0.25,WHITE],[-0.4,8,-0.4,0.8,0.6,0.8,'#ffd24d']]; }
function w42Steps(){ const d='#a9a4c6'; return [[-3,0,-0.6,1,0.1,1.6,d],[-1.2,0,0.7,1,0.1,1.6,d],[0.8,0,-0.5,1,0.1,1.6,d],[2.6,0,0.8,1,0.1,1.6,d]]; }
function w42Crater(r){ return [[-r,0,-r,2*r,0.35,2*r,'#efedfb'],[-r+0.8,0.35,-r+0.8,2*r-1.6,0.05,2*r-1.6,'#9892b8'],[-r+1.5,0.4,-r+1.2,r*0.9,0.04,r*0.7,'#847da6']]; }
function w42Antenna(){ const m='#b9b4d2',d='#77719a'; return [[-0.4,0,-0.4,0.8,15,0.8,m],[-1.6,0,-1.6,3.2,0.8,3.2,d],[-2.6,10,-0.3,5.2,0.5,0.6,m],[-1.8,12.4,-0.3,3.6,0.5,0.6,m],[-2.6,10.5,-0.3,0.5,1.4,0.6,d],[2.1,10.5,-0.3,0.5,1.4,0.6,d]]; }
function w42Stem(){ const s='#6a8fd0'; return [[-0.3,0,-0.3,0.6,4,0.6,s],[0.3,1.4,-0.3,1.5,0.5,0.8,s],[-1.7,2.2,-0.3,1.4,0.5,0.8,s]]; }
function w42Bell(c){ return [[-1.3,4,-1.3,2.6,1.6,2.6,c],[-0.7,5.6,-0.7,1.4,0.9,1.4,mixc(c,WHITE,0.5)],[-1.7,4,-0.4,0.4,0.8,0.8,c],[1.3,4,-0.4,0.4,0.8,0.8,c]]; }
/* a column of moon-marble, whole or broken off */
function w42Column(h,broken){ const a='#e6e2f5',b='#c9c3e2', q=[[-2.4,0,-2.4,4.8,1,4.8,b],[-2,1,-2,4,0.8,4,a]];
  for(let y=1.8,i=0;y<h;y+=3,i++) q.push([-1.5,y,-1.5,3,Math.min(3,h-y),3,i%2?a:b]);
  if(broken) q.push([-1.5,h,-1.5,1.6,1.2,2,a],[0.1,h,-0.3,1.4,0.5,1.4,b]); else q.push([-2,h,-2,4,0.8,4,a],[-2.6,h+0.8,-2.6,5.2,1,5.2,b]);
  return q; }
/* a banner with the Queen's crown on it */
function w42Banner(c){ const g='#ffd24d'; return [[-0.3,0,-0.3,0.6,17,0.6,'#77719a'],[-1,0,-1,2,0.6,2,'#5a5378'],[-0.3,16.2,-0.3,5,0.5,0.6,g],[0.6,7,0,3.8,9.2,0.25,c],[0.6,6,0,1.2,1,0.25,c],[3.2,6,0,1.2,1,0.25,c],
  [1.3,11.4,0.25,2.4,0.9,0.12,g],[1.3,12.3,0.25,0.6,0.9,0.12,g],[2.2,12.3,0.25,0.6,1.3,0.12,g],[3.1,12.3,0.25,0.6,0.9,0.12,g]]; }
function w42Brazier(){ const m='#77719a',d='#4a4470'; return [[-0.5,0,-0.5,1,6,1,m],[-1.6,0,-1.6,3.2,0.8,3.2,d],[-2.4,6,-2.4,4.8,1.2,4.8,d],[-2.8,7.2,-2.8,5.6,0.6,5.6,'#ffd24d']]; }
function w42Flame(c){ const l=mixc(c,WHITE,0.55); return [[-1.8,7.8,-1.8,3.6,1.6,3.6,c],[-1.2,9.4,-1.2,2.4,1.6,2.4,c],[-0.6,11,-0.6,1.2,1.4,1.2,l],[-0.8,8.2,-0.8,1.6,1.6,1.9,l]]; }
function w42Urn(c){ const g='#ffd24d'; return [[-1.2,0,-1.2,2.4,0.6,2.4,g],[-1.8,0.6,-1.8,3.6,3.4,3.6,c],[-1.2,4,-1.2,2.4,1.2,2.4,c],[-1.6,5.2,-1.6,3.2,0.6,3.2,g]]; }
function w42Candles(){ const g='#ffd24d',w='#f4ead0'; return [[-0.4,0,-0.4,0.8,9,0.8,g],[-1.4,0,-1.4,2.8,0.7,2.8,'#c99a2e'],[-2.6,9,-0.4,5.2,0.6,0.8,g],[-2.6,9.6,-0.4,0.8,1.6,0.8,w],[1.8,9.6,-0.4,0.8,1.6,0.8,w],[-0.4,9.6,-0.4,0.8,2.2,0.8,w]]; }
function w42CandleGlow(){ const f='#ffd98a'; return [[-2.5,11.2,-0.3,0.6,0.9,0.6,f],[1.9,11.2,-0.3,0.6,0.9,0.6,f],[-0.3,11.8,-0.3,0.6,0.9,0.6,f]]; }
/* a mirror in a silver frame, for the halls: the glass is a sheen of the hall's own colours */
function w42Mirror(){ const s='#d9d5ec',d='#9a92bd'; return [[-3,0,-0.8,6,1,1.6,d],[-2.6,1,-0.5,5.2,11,1,s],[-3,11.6,-0.6,6,1,1.2,s],[-1.2,12.6,-0.5,2.4,1.2,1,'#ffd24d'],[-0.4,13.8,-0.4,0.8,0.8,0.8,'#7df9ff']]; }
function w42MirrorGlass(){ return [[-2,1.6,0.55,4,9.4,0.1,'#b8c8ff'],[-1.6,7,0.62,1.2,3.4,0.06,'#eef2ff'],[0.4,2.4,0.62,0.6,2.2,0.06,'#eef2ff']]; }
/* a crescent moon of little blocks, r across, its horns pointing right */
function w42Crescent(r,c,d){ const b=[]; for(let y=-r;y<r;y++) for(let x=-r;x<r;x++){ const cx=x+0.5, cy=y+0.5;
    if(cx*cx+cy*cy<=r*r&&((cx-r*0.45)*(cx-r*0.45)+cy*cy>r*r*0.62)) b.push([x,y,0,1,1,d||1,c]); } return b; }

/* Queen Grizzle: King Grump's big sister, in pink and plum, with his crown and a cape, and a crystal on top */
function w42bQueen(){ const c='#e0409a',d='#8a1458',g='#ffc928'; return [
  [-4,1,-3.5,8,6,7,c],[-3,7,-2.6,6,1.2,5.2,c],[-3,1.2,3.5,6,0.9,0.3,'#ffc2e0'],
  ...eye(-3.2,4.6,3.5,2.3,2,1.1,1.1,1.0,0.3),...eye(0.9,4.6,3.5,2.3,2,1.1,1.1,0.2,0.3),...eye(-0.9,6.5,3.5,1.8,1.5,0.8,0.8,0.5,0.3),
  [-3.4,6.7,3.5,2.4,0.7,0.7,d],[1.0,6.7,3.5,2.4,0.7,0.7,d],
  [-2.6,2.3,3.5,5.2,1.1,0.35,d],[-2.2,2.9,3.85,0.9,1.2,0.25,WHITE],[1.3,2.9,3.85,0.9,1.2,0.25,WHITE],[-0.5,2.3,3.85,1,0.7,0.2,WHITE],
  [-5.2,5,-0.8,1.2,1.4,1.6,'#fff2c2'],[-6,6,-0.6,0.9,1.8,1.2,'#fff2c2'],[4,5,-0.8,1.2,1.4,1.6,'#fff2c2'],[5.1,6,-0.6,0.9,1.8,1.2,'#fff2c2'],
  [-2.6,8.2,-2,5.2,1,4,g],[-2.6,9.2,-2,1,1.2,1,g],[-0.5,9.2,-2,1,1.2,1,g],[1.6,9.2,-2,1,1.2,1,g],[-2.6,9.2,1,1,1.2,1,g],[-0.5,9.2,1,1,1.7,1,g],[1.6,9.2,1,1,1.2,1,g],[-0.4,8.5,2,0.8,0.5,0.15,'#ff4f7b'],
  [-3.8,0,-2,3,1.2,4.5,'#ffb347'],[0.8,0,-2,3,1.2,4.5,'#ffb347'],
  [-5,2.5,-0.6,1,2.5,1.4,d],[4,2.5,-0.6,1,2.5,1.4,d],
  [-1.6,1.9,3.9,3.2,0.5,0.2,'#ff2a6d'],[-3.7,6.9,3.9,0.5,1,0.2,INK],[3.2,6.9,3.9,0.5,1,0.2,INK],[-0.7,10.9,0.7,1.4,1.4,1.4,'#7df9ff'],
  [-4.4,1,-4.3,8.8,6.6,0.8,'#5a1f8a'],[-4.8,6.6,-4.3,9.6,1.2,1.4,'#ffffff'],[-4.6,1,-4.1,0.4,5.6,0.6,'#ffd24d'],[4.2,1,-4.1,0.4,5.6,0.6,'#ffd24d']]; }
/* the Queen in marble, on a plinth, her crown left gold */
function w42Statue(){ const a='#dcd8ee',b='#b9b3d6', q=[[-4,0,-3.5,8,2.4,7,b],[-3.4,2.4,-3,6.8,0.8,6,a]];
  for(const o of w42bQueen()) q.push([o[0]*0.9,o[1]*0.9+3.2,o[2]*0.75,o[3]*0.9,o[4]*0.9,o[5]*0.75,o[6]==='#ffc928'?'#ffd24d':(o[6]===WHITE||o[6]===INK)?'#8f88b0':o[6]==='#e0409a'?a:b]);
  return q; }

/* the palace in eighths, for the map: a curtain wall with a gate, a domed keep, towers with plum roofs, and on the
   tallest a crescent. The lit windows are a model of their own. */
function w42mPalace(){ const m='#e6e2f5',m2='#c2bbdf',rf='#7d3fd1',rf2='#a468f0',g='#ffd24d', b=[[-18,0,-9,36,5,18,m2]];
  for(let x=-17;x<=17;x+=2) b.push([x,5,8.2,1,0.9,0.8,m],[x,5,-9,1,0.9,0.8,m]);
  b.push([-7.5,5,-5,15,8,10,m],[-5.5,13,-4,11,4.5,8,m2],[-5,17.5,-3.6,10,1.3,7.2,rf],[-4,18.8,-3,8,1.3,6,rf2],[-2.7,20.1,-2.2,5.4,1.3,4.4,rf],[-1.3,21.4,-1.2,2.6,1.2,2.4,rf2],[-0.35,22.6,-0.35,0.7,3.6,0.7,g],[-2.4,0,8.9,4.8,4.2,0.3,'#3a2a6a']);
  for(const q of [[-10,17,4,-6],[10,17,4,-6],[-16,11,3.4,6],[16,11,3.4,6],[5.6,30,3,-2]]){ const x=q[0],h=q[1],w=q[2],z=q[3];
    b.push([x-w/2,0,z-w/2,w,h,w,m],[x-w/2-0.5,h,z-w/2-0.5,w+1,0.8,w+1,m2],[x-w/2-0.3,h+0.8,z-w/2-0.3,w+0.6,1.5,w+0.6,rf],[x-w/2+0.4,h+2.3,z-w/2+0.4,w-0.8,1.5,w-0.8,rf2],[x-0.6,h+3.8,z-0.6,1.2,1.6,1.2,rf],[x-0.2,h+5.4,z-0.2,0.4,2,0.4,g]); }
  for(const o of w42Crescent(3.2,'#ffe48a',0.8)) b.push([o[0]+5.6,o[1]+41.5,o[2]-2.4,o[3],o[4],o[5],o[6]]);
  return b; }
function w42mPalaceGlow(){ const w='#ffe09a',c='#7df9ff', b=[[-1.6,0.2,9.2,3.2,3.4,0.1,w]];
  for(const x of [-5,-2.5,0,2.5,5]) b.push([x-0.5,8,5.05,1,2.2,0.1,w]);
  for(const x of [-3,0,3]) b.push([x-0.45,14,4.05,0.9,1.6,0.1,c]);
  for(const q of [[-10,17,4,-6],[10,17,4,-6],[-16,11,3.4,6],[16,11,3.4,6],[5.6,30,3,-2]]) for(let y=q[1]-2.6;y>5.5;y-=4) b.push([q[0]-0.45,y,q[3]+q[2]/2+0.05,0.9,1.6,0.1,w]);
  return b; }

/* ---------- the moon Boing ---------- */
/* A Boing with an aerial on its head. With so little to hold it down it leaps five tiles and takes its time about
   landing, so there is room to walk underneath it. It can be stomped. */
function w42mBoing(){ const swap={'#7bd85f':'#8fd0ff','#3f9a2e':'#3f7fd0','#e9ffc2':'#eaf6ff'}, b=mBoing().map(q=>{ const r=q.slice(); r[6]=swap[q[6]]||q[6]; return r; });
  b.push([-3.7,6.7,-0.4,7.4,0.5,2.9,'#d5dcea'],[-0.3,6.9,0.8,0.6,2.2,0.6,'#d5dcea'],[-0.7,9.1,0.4,1.4,1.4,1.4,'#ff7ad9']); return b; }
defEnemy('moonBoing',{stomp:true,solo:true,
  init(e){ e.wait=1; },
  mesh:()=>G1('w42Boing',w42mBoing),
  tick(e,dt){ const p=player;
    if(e.onGround){ e.vx=0; e.wait-=dt; if(e.wait<=0){ e.vy=13.5; e.vx=(p.x<e.x?-1:1)*2.2; e.wait=1.1+Math.random()*0.6; e.onGround=false; } }
    e.vy-=19*dt; if(e.vy<-9) e.vy=-9;
    if(e.vx&&moveX(e,e.vx*dt)) e.vx=0;
    const r=moveY(e,e.vy*dt); if(r===1){ e.vy=0; e.onGround=true; } else { if(r===2) e.vy=0; e.onGround=false; } },
  anim(e,m){ const s=e.onGround?1-Math.max(0,0.45-e.wait)*0.6:1+clamp(e.vy,-6,8)*0.02, q=1/Math.sqrt(s); m.scale.set(q,s,q); m.rotation.y=(player.x>e.x?1:-1)*0.7; }});

/* ---------- the Mochi ---------- */
/* A white rabbit of the Queen's guard in a plum tabard, with a wooden mallet. He plods his beat and turns at walls
   and edges; when the hero comes within six tiles on his level he stops, swings the mallet up over his head (the
   tell), and brings it down: a ripple runs along the floor both ways, to be jumped. Then he rests a moment. He can be
   stomped, mallet and all. */
function w42mMochi(){ const w='#f4f2ff',s='#d9d5ec',p='#7d3fd1',k=INK;
  return [[-2.4,0,-1.6,1.8,1.2,2.6,s],[0.6,0,-1.6,1.8,1.2,2.6,s],[-2.8,1,-2.4,5.6,4.4,4.8,w],[-2.9,1.6,-2.5,5.8,2.6,4.9,p],[-1.2,2,2.42,2.4,1.6,0.1,'#ffd24d'],
    [-2.4,5.2,-2.2,4.8,3.6,4.4,w],[-2,8.8,-0.8,1.4,4.4,1.4,w],[0.6,8.8,-0.8,1.4,4.4,1.4,w],[-1.7,9.4,0.62,0.8,3.4,0.2,'#ffb3d0'],[0.9,9.4,0.62,0.8,3.4,0.2,'#ffb3d0'],
    [-1.6,6.6,2.2,0.9,1.1,0.2,k],[0.7,6.6,2.2,0.9,1.1,0.2,k],[-0.4,5.9,2.25,0.8,0.5,0.2,'#ff8fb0'],[-2.2,5.7,2.2,0.8,0.5,0.15,'#ffc2e0'],[1.4,5.7,2.2,0.8,0.5,0.15,'#ffc2e0'],
    [-2.2,0.4,-3,1.6,1.6,1,w]]; }
/* the mallet, its handle along +y from the paw it is held by */
function w42mMallet(){ return [[-0.35,0,-0.35,0.7,6.4,0.7,'#a8784a'],[-2,6,-1.3,4,2.6,2.6,'#c99a62'],[-2.05,6.5,-1.35,0.4,1.6,2.7,'#8a5a32'],[1.65,6.5,-1.35,0.4,1.6,2.7,'#8a5a32'],[-0.8,-0.4,-0.8,1.6,1.4,1.6,WHITE]]; }
defEnemy('moonMochi',{w:0.8,h:1.1,stomp:true,
  init(e){ e.vx=-1; e.st='walk'; e.stT=0; e.dir=-1; },
  mesh(){ const g=new T.Group(), u=g.userData; u.body=vmesh('w42Mochi',w42mMochi); u.arm=new T.Group(); u.arm.position.set(0.32,0.42,0.12); u.mal=vmesh('w42Mallet',w42mMallet); u.arm.add(u.mal); g.add(u.body,u.arm); return g; },
  tick(e,dt){ const p=player; e.stT-=dt;
    if(e.st==='walk'){ if(e.vx) e.dir=e.vx<0?-1:1; if(ledgeAhead(e)) e.vx=-e.vx;
      if(e.onGround&&!p.dead&&Math.abs(p.x-e.x)<6&&Math.abs(p.y-e.y)<1.5&&e.stT<=0){ e.st='lift'; e.stT=0.7; e.dir=p.x<e.x?-1:1; e.vx=0; if(onScreen(e)){ soundAt(e.x); sfx.grab(); } } }
    else if(e.st==='lift'){ e.vx=0; if(e.stT<=0){ e.st='rest'; e.stT=1.5; shockwave(e.x+e.dir*0.7,e.y); if(onScreen(e)){ soundAt(e.x); sfx.thud(); shake(0.08); } dust(e.x+e.dir*0.9,e.y,3,e.dir); } }
    else if(e.st==='rest'){ e.vx=0; if(e.stT<=0){ e.st='walk'; e.stT=0.9; e.vx=e.dir*1; } }
    if(walk(e,dt)&&e.st==='walk') e.vx=-e.vx; },
  anim(e,m,dt,time){ const u=m.userData; m.rotation.y=e.dir*0.55;
    /* the mallet, as if facing right: held forward, raised over the head, and brought down flat on the floor */
    const want=e.st==='lift'?0.6:e.st==='rest'&&e.stT>1.05?-1.75:-0.55+Math.sin(time*5+e.x)*0.1;
    u.arm.rotation.z+=(want*e.dir-u.arm.rotation.z)*Math.min(1,dt*(e.st==='rest'?30:8));
    u.body.position.y=e.st==='walk'?Math.abs(Math.sin(time*6+e.x))*0.05:0; }});

/* ---------- the Lumoth ---------- */
/* A pale moon-moth that glows. It flutters round its spot, `rx` and `ry` tiles either way (defaults 1.5 and 0.6) at
   `sp` (default 1), and means no harm: brushing past it does nothing, and landing on it bounces the hero up, which
   over the void is the whole point. It lights the dark. */
function w42mMoth(){ const b='#f4efff',f='#d9cfff',k=INK; return [[-1.2,-1.4,-1,2.4,3,2,b],[-1,1.6,-0.8,2,1.6,1.6,f],[-0.8,2.2,0.8,0.5,0.6,0.2,k],[0.3,2.2,0.8,0.5,0.6,0.2,k],
  [-0.6,3.2,-0.2,0.3,1.8,0.3,'#bfb2ff'],[0.3,3.2,-0.2,0.3,1.8,0.3,'#bfb2ff'],[-1.1,4.8,-0.3,0.8,0.5,0.6,'#ffe48a'],[0.3,4.8,-0.3,0.8,0.5,0.6,'#ffe48a'],[-0.7,-2.2,-0.7,1.4,0.8,1.4,f]]; }
function w42mMothWing(sx){ const c='#c8f4ff',d='#8fd8ff',e='#ff9ad9';
  const b=[[0,-1.6,-0.15,5.4,4.6,0.3,c],[0.4,2.8,-0.15,4,1.4,0.3,c],[0,-3.4,-0.15,3.6,1.8,0.3,d],[2.2,0,0.15,1.6,1.6,0.1,e],[3.9,2.4,0.15,0.8,0.8,0.1,'#fff6a0']];
  return sx>0?b:b.map(q=>[-q[0]-q[3],q[1],q[2],q[3],q[4],q[5],q[6]]); }
defEnemy('moonMoth',{w:1.1,h:0.7,fly:true,heavy:true,fireproof:true,bouncy:true,harmless:true,glowing:true,
  init(e,d){ e.ox=d.x; e.oy=d.y; e.rx=d.rx===undefined?1.5:d.rx; e.ry=d.ry===undefined?0.6:d.ry; e.sp=d.sp||1; e.ph=d.phase||0; e.kick=0; },
  mesh(){ const g=new T.Group(), u=g.userData; u.body=vmesh('w42Moth',w42mMoth,MAT.glow); u.wl=vmesh('w42MothL',()=>w42mMothWing(-1),MAT.soft); u.wr=vmesh('w42MothR',()=>w42mMothWing(1),MAT.soft);
    for(const q of [u.body,u.wl,u.wr]){ q.castShadow=false; q.position.y=0.35; } g.add(u.body,u.wl,u.wr); return g; },
  bounced(e){ e.kick=0.5; soundAt(e.x); sfx.bumper(); burst(e.x,e.y+0.4,'#c8f4ff',6,3,0.1,0.4,true); },
  tick(e,dt){ const a=e.t*e.sp+e.ph; e.x=e.ox+Math.sin(a*0.9)*e.rx; e.y=e.oy+Math.sin(a*1.8)*e.ry-e.kick*0.6; e.kick=Math.max(0,e.kick-dt); },
  anim(e,m,dt,time){ const u=m.userData, f=Math.sin(time*(e.kick>0?30:11)+e.ox)*0.7; u.wl.rotation.y=f; u.wr.rotation.y=-f; m.rotation.y=Math.cos((e.t*e.sp+e.ph)*0.9)*0.3;
    if(onScreen(e)) glowAt(e.x,e.y+0.5,0.6,0x9fe8ff,0.9,5); }});

/* ---------- Queen Grizzle, the world's boss ---------- */
/* She fights as she did when the moon was whole, held to fair rules. She stamps after the hero and, raising her
   arms with a glitter in her hands first, lobs a bomb (three at once when she is cornered). She crouches, and leaps
   high and slow toward him; once she is hurt her landings send ripples both ways along the floor. Then she paws the
   floor and roars, and charges the length of the hall, head down: jump her. She hits the far wall and sits there
   seeing stars for two seconds: that is the moment to stomp her. Anywhere else, her crown and her temper make her
   no safer to land on than a Spikit. Five stomps. */
defBoss('grizzle','Queen Grizzle','Queen Grizzle sits down hard on her own throne, which cracks, and declares that she never liked the moon anyway. The crystal in her crown rolls off and lights the way on, through the dark, toward a bastion where no lamp burns.',{
  init(e,d){ bossInit(e,d); e.w=2.2; e.h=2.4; e.st='walk'; e.stT=2.2; e.spiky=true; e.dir=-1; e.thrown=false; e.n=0; e.face=-1; },
  mesh(){ const g=new T.Group(), m=vmesh('w42Queen',w42bQueen); m.scale.setScalar(2.2); g.add(m); return g; },
  tick(e,dt){ const p=player, rage=(e.hp0-e.hp)/e.hp0, mood=rage<0.34?0:rage<0.67?1:2; e.inv=Math.max(0,e.inv-dt); e.stT-=dt;
    e.spiky=e.st!=='dizzy';
    if(e.st==='walk'){
      if(e.onGround){ e.face=p.x<e.x?-1:1; e.vx+=(e.face*(1.4+rage*1.2)-e.vx)*Math.min(1,dt*3); }
      if(!e.thrown&&e.stT<1.3&&e.onGround&&!p.dead){ e.st='lift'; e.stT=0.55; e.vx=0; soundAt(e.x); sfx.grab(); }
      else if(e.stT<=0&&e.onGround){ e.vx=0; if(e.n%2===0){ e.st='crouch'; e.stT=0.55; } else { e.st='wind'; e.stT=0.95; e.dir=p.x<e.x?-1:1; soundAt(e.x); sfx.bossRoar(); } } }
    else if(e.st==='lift'){ e.vx=0; if(Math.random()<dt*30) spawnPart(e.x+(Math.random()-0.5)*2.6,e.y+e.h+0.6,0.6,'#ffd24d',0,1.5,0,0.3,0.1,0,true);
      if(e.stT<=0){ e.thrown=true; e.st='walk'; e.stT=Math.max(e.stT,0.9);
        for(const k of (mood===2?[-2.6,0,2.6]:[0])) throwAt(e.x,e.y+e.h,clamp((p.x-e.x)/1.5+k,-8,8),11,mBomb,'bomb',{scale:1.15,g:18.2});
        soundAt(e.x); sfx.fire(); } }
    else if(e.st==='crouch'){ e.vx=0; if(e.stT<=0){ e.st='hop'; e.vy=12+rage*2; e.vx=clamp((p.x-e.x)/2.2,-6,6); e.onGround=false; } }
    else if(e.st==='wind'){ e.vx=0; if(Math.random()<dt*20) dust(e.x-e.dir*1.1,e.y,1,-e.dir); if(e.stT<=0){ e.st='charge'; e.vx=e.dir*(9+rage*2); } }
    else if(e.st==='charge'){ e.vx=e.dir*(9+rage*2); if(Math.random()<dt*24) dust(e.x-e.dir,e.y,1,-e.dir); }
    else if(e.st==='dizzy'||e.st==='hurt'){ e.vx=0; if(e.stT<=0){ e.st='walk'; e.stT=2.4-rage*0.5; e.thrown=false; e.n=0; } }
    const thud=bossMove(e,dt);
    if(e.st==='hop'&&e.onGround&&e.vy<=0){ e.st='walk'; e.stT=2.1-rage*0.4; e.thrown=false; e.n=1; e.vx=0; if(thud&&mood>0) shockwave(e.x,e.y); }
    else if(e.st==='charge'&&e.wall){ e.st='dizzy'; e.stT=2.2-rage*0.3; e.vx=0; shake(0.35); soundAt(e.x); sfx.thud(); burst(e.x+e.dir*1.2,e.y+1.6,'#e6e2f5',8,4,0.14,0.5); } },
  hurt(e){ e.st='hurt'; e.stT=0.8; e.vx=0; },
  anim(e,m,dt,time){ const q=m.children[0], f=e.st==='charge'||e.st==='wind'||e.st==='dizzy'?e.dir:e.face;
    m.rotation.y=f*0.75; m.rotation.z=e.st==='dizzy'?Math.sin(time*7)*0.2:e.st==='wind'?Math.sin(time*30)*0.04:e.onGround?Math.sin(time*8)*0.04:0;
    m.rotation.x=e.st==='wind'||e.st==='charge'?0.3:e.st==='lift'?-0.18:0;
    const k=e.st==='crouch'?0.8:e.st==='hop'&&e.vy>0?1.1:1; q.scale.set(2.2/Math.sqrt(k),2.2*k,2.2/Math.sqrt(k));
    if(e.st==='dizzy') bossStars(e,time); bossBlink(e,m,time); }});

/* ---------- the far view ---------- */
/* a shard of moon adrift, in tiles: a dusty top, rock tapering away beneath, and now and then crystal growing out of it */
function w42Chunk(S,cx,cy,z,w,R,vein){
  const d=Math.max(2.4,w*0.42), t=0.4+w*0.025; let ww=w*(0.72+R()*0.2), y=cy, off=(R()-0.5)*w*0.1;
  S.far.push([cx-w/2,cy,z-d/2,w,t,d,'#d2cee8'],[cx-w*0.36,cy+t,z-d*0.3,w*0.3,0.1,d*0.4,'#b4aed2']);
  for(let k=0,n=3+((R()*3)|0);k<n;k++){ const hh=(0.5+R()*0.7)*(0.5+w*0.1); S.far.push([cx-ww/2+off,y-hh,z-d*0.44,ww,hh,d*0.88,k%2?'#8780aa':'#756e98']); y-=hh; off+=(R()-0.5)*ww*0.24; ww*=0.48+R()*0.3; }
  if(vein){ const c=pick(R,w42Cr), l=mixc(c,WHITE,0.4);
    for(let k=0,n=2+((R()*2)|0);k<n;k++){ const vx=cx-w*0.34+R()*w*0.6, h=(0.8+R()*1.4)*(0.5+w*0.07), s=0.25+w*0.02; S.glowFar.push([vx,cy+t,z-s/2,s,h,s,c],[vx+s*0.2,cy+t+h,z-s*0.3,s*0.6,h*0.3,s*0.6,l]); }
    S.glowFar.push([cx-w*0.22,cy-0.3,z+d*0.44+0.03,w*0.3,0.12,0.05,c],[cx-w*0.02,cy-0.42,z+d*0.44+0.03,0.12,0.24,0.05,c]); }
}
/* the palace, in tiles: a curtain wall, a domed keep, six towers, every window lit, and a crescent on the tallest */
function w42Palace(S,cx,by,z,s){
  const m='#d2cbee',m2='#b0a8d6',rf='#7d3fd1',rf2='#a468f0',g='#ffd24d',win='#ffe09a',cy='#7df9ff';
  const b=(x,y,w,h,c,zo)=>S.far.push([cx+(x-w/2)*s,by+y*s,z+(zo||0)*s,w*s,h*s,3*s,c]);
  const gl=(x,y,w,h,c,zo)=>S.glowFar.push([cx+(x-w/2)*s,by+y*s,z+((zo||0)+3)*s+0.06,w*s,h*s,0.1,c]);
  b(0,0,36,5,m2,0); for(let i=-17;i<=17;i+=2) b(i,5,1,0.9,m,0);
  b(0,0,5,4.4,'#3a2a6a',0.2); gl(0,0,3.2,3.4,win,0.2);
  b(0,5,15,8,m,-0.6); b(0,13,11,4.5,m2,-0.6); b(0,17.5,10,1.3,rf,-0.6); b(0,18.8,8,1.3,rf2,-0.6); b(0,20.1,5.4,1.3,rf,-0.6); b(0,21.4,2.6,1.2,rf2,-0.6); b(0,22.6,0.7,3.6,g,-0.6);
  S.glowFar.push([cx-0.7*s,by+26.2*s,z+0.4*s,1.4*s,1.4*s,1.4*s,cy]);
  for(const q of [[-10,17,4],[10,17,4],[-16,11,3.4],[16,11,3.4],[-5.6,21,2.6],[5.6,27,2.6]]){ const x=q[0],h=q[1],w=q[2];
    b(x,0,w,h,m,0.5); b(x,h,w+1,0.8,m2,0.5); b(x,h+0.8,w+0.6,1.5,rf,0.5); b(x,h+2.3,w-0.8,1.5,rf2,0.5); b(x,h+3.8,Math.max(0.8,w-2.2),1.6,rf,0.5); b(x,h+5.4,0.4,1.6,g,0.5);
    S.glowFar.push([cx+(x-0.35)*s,by+(h+7)*s,z+1.6*s,0.7*s,0.7*s,0.7*s,cy]);
    for(let y=h-2.6;y>5.5;y-=4) gl(x,y,0.9,1.6,win,0.5); }
  for(const o of w42Crescent(4,'#ffe48a')) S.glowFar.push([cx+(5.6+o[0]*0.5)*s,by+(36+o[1]*0.5)*s,z+2*s,0.5*s,0.5*s,0.3*s,o[6]]);
  for(const x of [-5,-2.5,0,2.5,5]) gl(x,8.4,1,2.2,win,-0.6);
  for(const x of [-3,0,3]) gl(x,14.4,0.9,1.6,cy,-0.6);
  b(-13,5.9,1.3,3.4,'#e0409a',0.1); b(13,5.9,1.3,3.4,'#e0409a',0.1);
}
/* a shooting star now and then, far off */
function w42Shooter(R){
  const m=new T.Mesh(tmpGeo(voxGeo([[0,0,0,0.5,0.5,0.3,WHITE],[0.5,0.1,0,1.6,0.3,0.2,'#cfe9ff'],[2.1,0.17,0,2.4,0.16,0.1,'#8fb8ff']],1)),MAT.glow); m.rotation.z=0.45; m.visible=false; world.add(m);
  let t=1+R()*5, life=0; const z=-38-R()*22;
  critters.push({tick(dt){ if(life>0){ life-=dt; m.position.x-=26*dt; m.position.y-=12.5*dt; if(life<=0) m.visible=false; }
    else { t-=dt; if(t<=0){ t=2.5+Math.random()*5; life=1.2; m.visible=true; m.position.set(camX-12+Math.random()*52,camY+9+Math.random()*13,z); } } }});
}
/* a lump of moon-rock tumbling slowly past behind the lane */
function w42Tumbler(R,W,H){
  const s=0.5+R()*0.9, bx=[[-1.4*s,-0.7*s,-1*s,2.8*s,1.4*s,2*s,'#9a94ba'],[-0.9*s,0.7*s,-0.7*s,1.6*s,0.6*s,1.4*s,'#d2cee8'],[-0.6*s,-1.3*s,-0.6*s,1.5*s,0.6*s,1.2*s,'#7d7699'],[1.4*s,-0.3*s,-0.5*s,0.6*s,0.8*s,1*s,'#857ea6']];
  const m=new T.Mesh(tmpGeo(voxGeo(bx,1)),MAT.vox), y0=3+R()*(H-6), z=-9-R()*16, v=(R()<0.5?-1:1)*(0.15+R()*0.3), w=(R()-0.5)*0.5, ph=R()*9; m.position.set(R()*W,y0,z); world.add(m);
  critters.push({tick(dt,time){ m.position.x+=v*dt; if(m.position.x>W+30) m.position.x=-30; else if(m.position.x<-30) m.position.x=W+30; m.position.y=y0+Math.sin(time*0.3+ph)*0.6; m.rotation.z+=w*dt; m.rotation.x+=w*0.6*dt; }});
}
/* Outdoors: the Earth, blue and green, its air glowing round the rim; shards of moon at three depths (all the way up
   in a tall level); the palace on the biggest piece, nearer level by level; ribbons of stardust; tumbling rocks. On
   the climb the palace's own outer wall stands close behind the lane, with windows, banners and crescents. */
function w42Outdoors(S,R){
  const W=S.W,H=S.H,LV=S.L,gf=S.glowFar,tall=H>26;
  { const sc=2.3, y0=tall?12:11.5; skyDisc(TH.disc,null,y0,sc);
    const g='#46d08a',g2='#34b876',w='#eaf8ff', ex=[[-3.4,-4.4,-0.4,6.8,8.8,0.3,'#8fd8ff'],[-4.4,-3.4,-0.4,8.8,6.8,0.3,'#8fd8ff'],
      [-3,2,1,2.2,1.4,0.12,g],[-3.6,1,1,1,1.2,0.12,g2],[0.2,3,1,2,0.8,0.12,g],[2.7,-0.9,1,1.2,2.2,0.12,g],[2.2,0.6,1,0.6,1,0.12,g2],[-3.6,-2.8,1,1.6,1.2,0.12,g],[-0.8,-3.9,1,2.6,0.7,0.12,g2],
      [-1.4,2.5,1.1,2.4,0.3,0.1,w],[1.4,-2.6,1.1,1.8,0.3,0.1,w],[-3.2,-0.6,1.1,1.2,0.3,0.1,w]];
    const pm=new T.MeshBasicMaterial({vertexColors:true,fog:false,opacity:0.72}); pm.userData.tmp=true; sunMesh.add(new T.Mesh(tmpGeo(voxGeo(ex,sc)),pm));
    if(tall) critters.push({tick(){ if(sunMesh) sunMesh.position.y=y0+(camY-camBaseY)*0.9; }}); }
  for(let yb=0;yb<H;yb+=18){
    for(let x=-70;x<W+70;x+=20+R()*22) w42Chunk(S,x,yb-10+R()*24,-50-R()*28,12+R()*16,R,R()<0.4+(TH.w42veins||0));
    for(let x=-40;x<W+40;x+=14+R()*14) w42Chunk(S,x,yb-4+R()*18,-22-R()*14,4+R()*6,R,R()<0.3+(TH.w42veins||0));
    if(!LV.w42wall) for(let x=-20;x<W+20;x+=10+R()*11) w42Chunk(S,x,yb-4+R()*(tall?18:6.5),-8.6-R()*5,1.8+R()*3,R,R()<0.25); }
  { const P=LV.w42pal||[W*0.68,5,-78,1]; w42Chunk(S,P[0],P[1]-0.4-1.2*P[3],P[2]+1.5*P[3],46*P[3],R,true); w42Palace(S,P[0],P[1],P[2],P[3]); }
  if(LV.w42wall){ const z=-8, far=S.far;
    far.push([-30,-4,z-1.2,W+60,H+10,1.2,'#c9c3e2']);
    for(let y=0;y<H+6;y+=2) for(let x=-30+(y%4?1.5:0);x<W+30;x+=3) far.push([x,y,z,2.9,1.9,0.2,(((x*7+y*3)|0)%5)?'#d9d4ee':'#cfc9e6']);
    for(let x=-20+R()*6;x<W+20;x+=9+R()*5) for(let y=6+R()*4;y<H-2;y+=9+R()*6){ const k=R();
      if(k<0.5){ far.push([x-0.3,y-0.3,z+0.2,2.6,4.6,0.3,'#9a92bd']); gf.push([x,y,z+0.5,2,4,0.08,pick(R,['#7df9ff','#b58cff','#ffe09a'])],[x+0.9,y,z+0.55,0.2,4,0.06,'#9a92bd']); }
      else if(k<0.8){ far.push([x,y+3.2,z+0.2,3,0.3,0.5,'#ffd24d'],[x+0.3,y-1,z+0.3,2.4,4.2,0.2,pick(R,['#6a3fc0','#e0409a'])]); gf.push([x+0.9,y+1.2,z+0.52,1.1,1.1,0.05,'#ffd24d']); }
      else for(const o of w42Crescent(3,'#ffe48a')) gf.push([x+1.5+o[0]*0.35,y+1.5+o[1]*0.35,z+0.4,0.35,0.35,0.1,o[6]]); }
    for(let y=8;y<H;y+=14) far.push([-30,y,z+0.2,W+60,0.6,0.8,'#b0a8d6']); }
  for(let k=0;k<2;k++){ const z=-42-k*16, y0=(k?3:10)+(tall?H*0.4:0), ph=R()*6, cols=TH.w42dust||['#7f98f0','#a47cf0','#5fd0e0'];
    for(let x=-60;x<W+60;x+=0.9){ const y=y0+Math.sin(x*0.045+ph)*3.2+Math.sin(x*0.13+ph)*0.8; S.soft.push([x,y,z,0.8,0.14+R()*0.22,0.3,pick(R,cols)]); if(R()<0.16) gf.push([x+R(),y-0.7+R()*1.6,z+0.2,0.22,0.22,0.1,WHITE]); } }
  for(let i=0;i<3;i++) w42Shooter(R);
  for(let i=0;i<Math.ceil(W*H/900)+2;i++) w42Tumbler(R,W,H);
  S.addMotes(0xcfe0ff,50,0.07,0,true);
}
/* The palace indoors: a wall with pilasters, and between them by turns a window of coloured glass, a banner with the
   Queen's crown, a lamp, and a great mirror. The throne room is the same hall in crimson and gold, with the throne,
   statues of the Queen and blue braziers behind the arena. */
function w42Hall(S,R,throne){
  const W=S.W,H=S.H,far=S.far,gf=S.glowFar,zw=-6.2,g='#ffd24d';
  const wall=throne?'#6a1430':'#a79fc9', wall2=throne?'#551028':'#958dbb', trim=throne?g:'#e9e5f8', pil=throne?'#e0b23a':'#ddd8f0', pil2=throne?'#b98a22':'#c2bbdf', cloth=throne?'#c2183a':'#6a3fc0', beam=throne?'#551028':'#6a5f96';
  far.push([-16,-8,zw-2,W+32,H+18,2,wall],[-16,-8,zw,W+32,12.6,0.2,wall2],[-16,4.6,zw,W+32,0.35,0.3,trim],[-16,H-2.6,zw,W+32,0.5,0.4,trim],[-16,H-0.2,zw,W+32,4,8,throne?'#3a0a1c':'#4a416e']);
  for(let x=-12,i=0;x<W+12;x+=8,i++){
    far.push([x-0.7,-8,zw,1.4,H+8,0.8,pil],[x-1,4.6,zw,2,0.6,1,pil2],[x-1,H-3.4,zw,2,0.8,1,pil2],[x-0.6,H-1.2,zw,1.2,1,7.6,beam]);
    const cx=x+4, k=i%4;
    if(k===0){
      far.push([cx-1.5,5.6,zw,3,7.2,0.25,throne?'#3a0a1c':'#5a5088']);
      for(let j=0;j<3;j++) for(let q=0;q<2;q++) gf.push([cx-1.2+q*1.25,6+j*2,zw+0.26,1.1,1.8,0.06,pick(R,throne?['#ff5f7a','#ffb347','#ffd24d','#ff8fb0']:['#7df9ff','#b58cff','#5f8cff','#ff9be0'])]);
      gf.push([cx-0.8,12,zw+0.26,1.6,0.5,0.06,throne?'#ffd24d':'#b58cff']);
      lamps.push({x:cx,y:8,z:-4,col:throne?0xff8f6a:0x9fb8ff,power:0.9,reach:10});
    } else if(k===1){
      far.push([cx-1.6,11.4,zw,3.2,0.3,0.5,trim],[cx-1.3,5.4,zw+0.1,2.6,6,0.2,cloth],[cx-1.3,4.6,zw+0.1,0.8,0.8,0.2,cloth],[cx+0.5,4.6,zw+0.1,0.8,0.8,0.2,cloth],
        [cx-0.8,8,zw+0.3,1.6,0.6,0.08,g],[cx-0.8,8.6,zw+0.3,0.4,0.6,0.08,g],[cx-0.2,8.6,zw+0.3,0.4,0.9,0.08,g],[cx+0.4,8.6,zw+0.3,0.4,0.6,0.08,g]);
    } else if(k===2&&!throne){
      /* a great mirror, the moonlight in it */
      far.push([cx-1.8,4.8,zw,3.6,8,0.4,'#e9e5f8'],[cx-0.5,12.8,zw,1,0.8,0.4,g]);
      gf.push([cx-1.5,5.1,zw+0.42,3,7.4,0.05,'#aebcf0'],[cx-1.1,8.6,zw+0.48,0.6,3.2,0.04,'#eef2ff'],[cx+0.6,5.6,zw+0.48,0.3,1.8,0.04,'#eef2ff']);
    } else {
      far.push([cx-0.3,6.4,zw,0.6,0.3,0.9,g],[cx-0.5,6.7,zw+0.5,1,0.3,0.6,g]); gf.push([cx-0.3,7,zw+0.6,0.6,0.9,0.4,'#ffcf8a'],[cx-0.15,7.9,zw+0.7,0.3,0.4,0.2,'#fff3c9']);
      lamps.push({x:cx,y:7.4,z:-4.5,col:0xffb86b,power:1.2,reach:11});
      far.push([cx-0.06,12.4,-3.4,0.12,H-12.4,0.12,g]); gf.push([cx-0.35,11.6,-3.75,0.7,0.8,0.7,'#ffcf8a']);
    }
  }
  if(throne&&S.L.boss){ const bx=(S.L.boss.x0+S.L.boss.x1)/2, cr='#c2183a', gd='#e0b23a', cy='#7df9ff';
    far.push([bx-5,2,-6,10,0.5,3.4,gd],[bx-4,2.5,-6,8,0.5,2.9,cr],[bx-3,3,-6,6,0.5,2.4,gd],[bx-1.6,3.5,-5.8,3.2,1.4,2,cr],[bx-1.9,3.5,-6,3.8,6.6,0.6,gd],[bx-1.4,4.9,-5.4,2.8,4.8,0.1,cr],
      [bx-2.2,3.5,-5.8,0.6,2.4,2,gd],[bx+1.6,3.5,-5.8,0.6,2.4,2,gd],[bx-1.9,10.1,-6,0.7,0.9,0.6,gd],[bx-0.35,10.1,-6,0.7,1.5,0.6,gd],[bx+1.2,10.1,-6,0.7,0.9,0.6,gd]);
    gf.push([bx-0.3,8.6,-5.28,0.6,0.6,0.1,cy],[bx-0.2,11.6,-5.9,0.4,0.4,0.4,cy]);
    for(const o of w42Crescent(3,'#ffe48a')) gf.push([bx+o[0]*0.4,13+o[1]*0.4,-6.4,0.4,0.4,0.1,o[6]]);
    for(const d of [-8.5,8.5]){ put(S.near,w42Statue(),(bx+d)*8,16,-38); put(S.near,w42Brazier(),(bx+d*0.5)*8,16,-36); put(S.glow,w42Flame('#5fb8ff'),(bx+d*0.5)*8,16,-36); lamps.push({x:bx+d*0.5,y:3.4,z:-4,col:0x5fb8ff,power:1.3,reach:10}); }
  }
  S.addMotes(throne?0xffd9a0:0xfff0d0,34,0.06,0,true);
}

/* ---------- the theme ---------- */
THEMES.moon={ music:'moon', air:'hum', grav:0.7, w42:'out',
  sky:['#06041a','#17124a','#2b3d94'], skyMid:0.52, stars:1, shoot:1, band:'#1f8f7c', glowCol:0x4fb0ff, sunGlow:0.8,
  fog:0x1a1848, fogNear:24, fogFar:170,
  hemiSky:0xe6ecff, hemiGround:0x7a70a8, hemiI:0.6, sunI:0.72, sunCol:0xd6ecff, sunDir:[0.45,0.74,0.5],
  top:'#d9d6ee', topS:['#e9e7f7','#c9c5e2','#dedbf0','#bdb8da'], dirt:'#7d7699', dirtS:['#6e6789','#8c85a8','#615a7c'], cap:'#d9d6ee', capL:'#f4f2ff', capD:'#5a5378',
  brick:['#9a7fe6','#5a3fb0','#c9b8ff'], hard:['#b8b4d6','#e9e6f9','#77719a'], pipe:['#f2b632','#ffe9a0','#b9801a','#4a3008'],
  semi:'beam', plat:['#ff8fd6','#c0489a'], dust:'#e9e7f7', back:-6,
  liquid:{kind:'void',a:'#06041a',b:'#17124a',op:1},
  disc:['#2f86e0',null,'#1a56b0'], discX:0.72, bloom:0.9, hi:0.08, vig:0.5, sat:1.06, grade:{shadow:[0.94,0.96,1.1],high:[1.04,1.02,1.0]},
  crack:['#cfcbe6','#efedfb','#8a83a8'], bumper:['#7df9ff','#ffffff','#ffd24d'], laser:'#ff4fb8', door:['#d9d5ec','#aebcf0','#ffd24d'],
  rope:['#c9c4f0','#8a86b0','#7df9ff'], cart:['#d9d5ec','#ffd24d','#7d3fd1'], rail:['#b8b4d6','#5a5378'], wispCol:0x9fe8ff,
  stackCols:['#b8b4d6','#d9d5ec','#f4f2ff'], heapCol:'#8a83a8', bounce:{kind:'jelly',cols:['#8fd8ff','#d8f6ff','#3f7fd0']}, bounceCol:'#d8f6ff',
  looks:[null,
    /* 42-2: a nebula over the drifting shards, rose and teal, the Earth low on the left */
    {sky:['#12061e','#3a1050','#2a5a8a'],skyMid:0.5,band:0,neb:['#ff5fb8','#3fd0d0'],nebI:0.7,stars:0.9,fog:0x2a1440,fogNear:22,fogFar:160,glowCol:0xff8fd6,sunGlow:0.7,
      hemiSky:0xffe0f4,hemiGround:0x6a4a8a,sunCol:0xffd8f0,sunDir:[-0.5,0.7,0.5],discX:-0.7,w42veins:0.35,w42dust:['#ff8fd6','#c08aff','#5fe0d0'],
      top:'#e2d8ee',topS:['#efe6f7','#d2c6e2','#e6dcf0','#c8bcdc'],grade:{shadow:[1.0,0.94,1.1],high:[1.06,1.0,1.02]}},
    /* 42-3: the silver halls */
    {w42:'hall',sky:['#0a0620','#1c1450','#34307a'],band:0,stars:0.9,fog:0x2a1f4a,fogNear:14,fogFar:90,hemiSky:0xffe9cf,hemiGround:0x6a5a8a,hemiI:0.56,sunI:0.5,sunCol:0xffdcb0,sunDir:[-0.25,0.6,0.76],bloom:0.9,hi:0.06,air:'bells',
      stone:true,top:'#e6e2f5',topS:['#f2effb','#d8d3ec','#ebe7f8','#cfc9e6'],dirt:'#b3acd2',dirtS:['#a59ec6','#c2bbdf','#9a92bd'],cap:'#e6e2f5',capL:'#ffffff',capD:'#8a82ad',
      brick:['#8a5fd6','#55309a','#b99cf0'],hard:['#d9d5ec','#f6f4ff','#9a92bd'],grade:{shadow:[0.96,0.96,1.08],high:[1.06,1.02,0.96]}},
    /* 42-4: the palace's outer wall, at night, under the aurora */
    {sky:['#030210','#0b0f3e','#17307a'],skyMid:0.56,band:'#3fe0a8',fog:0x0f1440,fogNear:22,fogFar:150,hemiSky:0xbfd6ff,hemiGround:0x5a5a9a,hemiI:0.52,sunI:0.58,sunCol:0xb8f0e0,glowCol:0x3fd0c0,sunGlow:0.7,air:'wind',
      top:'#c2c6e6',dirt:'#666a96',discX:0.9,grade:{shadow:[0.92,0.98,1.1],high:[1.02,1.04,1.0]}},
    /* 42-5: the throne room */
    {w42:'throne',sky:['#14040c','#3a0a1e','#6a1430'],band:0,stars:0.5,fog:0x2a0814,fogNear:14,fogFar:90,hemiSky:0xffd9b8,hemiGround:0x7a3a4a,hemiI:0.54,sunI:0.52,sunCol:0xffd0a0,sunDir:[-0.25,0.6,0.76],bloom:0.95,hi:0.06,air:'embers',
      stone:true,top:'#5a2a4a',topS:['#663258','#4f2340','#6e3a60','#47203a'],dirt:'#3d1a30',dirtS:['#351528','#48203a','#2c1022'],cap:'#ffd24d',capL:'#fff0a8',capD:'#2a0a1c',
      brick:['#c2183a','#7a0c22','#f06080'],hard:['#e0b23a','#ffe9a0','#9a7418'],door:['#e0b23a','#c2183a','#ffe9a0'],laser:'#ffd24d',grade:{shadow:[1.04,0.94,1.0],high:[1.06,1.0,0.94]}}],
  scenery(S,R){ const k=TH.w42; if(k==='hall'||k==='throne') w42Hall(S,R,k==='throne'); else w42Outdoors(S,R); },
  /* On the dust: crystal spires, rocks, flags, footprints, craters, aerials and moon-bells, and nearer the palace
     columns, banners, braziers and statues of the Queen. In the palace a carpet down the middle, with urns, candles,
     braziers, mirrors, banners and statues beside it. */
  decor(S,D,R){
    const r=R(), y=D.ty*8, k=TH.w42||'out', tall=D.free(3)&&D.open, st=S.L.stage||0;
    if(D.wet) return;
    if(k==='hall'||k==='throne'){ const th=k==='throne', g='#ffd24d';
      S.near.push([D.x*8,y,-5.5,8,0.14,11,th?(D.x&1?'#c2183a':'#ad1232'):(D.x&1?'#6a3fc0':'#5f36b0')],[D.x*8,y,-6.4,8,0.2,0.9,g],[D.x*8,y,5.5,8,0.2,0.9,g]);
      if(r<0.05&&tall){ const x=D.jx(), z=D.zb(2.2,5); put(S.near,w42Candles(),x,y,z); put(S.glow,w42CandleGlow(),x,y,z); lamps.push({x:x/8,y:D.ty+1.5,z:z/8+0.5,col:0xffb86b,power:1.1,reach:9}); }
      else if(r<0.1) put(S.near,w42Urn(pick(R,th?['#c2183a','#7a0c22']:['#6a3fc0','#3f7fd0','#e0409a'])),D.jx(),y,D.zb(2,5.2));
      else if(r<0.13&&tall&&D.free(4)) put(S.near,w42Statue(),D.jx(),y,D.zb(3.2,5));
      else if(r<(th?0.2:0.165)&&tall){ const x=D.jx(), z=D.zb(2.2,5); put(S.near,w42Brazier(),x,y,z); put(S.glow,w42Flame('#5fb8ff'),x,y,z); lamps.push({x:x/8,y:D.ty+1.3,z:z/8+0.5,col:0x5fb8ff,power:1.2,reach:9}); }
      else if(r<(th?0.25:0.21)&&tall&&D.free(4)) put(S.flora,w42Banner(th?'#c2183a':'#6a3fc0'),D.jx(),y,D.zb(2.4,5),0.25);
      else if(!th&&r<0.24&&tall&&D.free(3)){ const x=D.jx(), z=D.zb(3,5); put(S.near,w42Mirror(),x,y,z); put(S.glow,w42MirrorGlass(),x,y,z); }
      else if(r<0.27&&D.free(2)) put(S.near,w42Column(3+R()*5,true),D.jx(),y,D.zb(3,5.2));
      return; }
    if(r<0.05&&tall){ const c=pick(R,w42Cr), h=6+R()*8, x=D.jx(), z=D.zb(1.7,5.2); put(S.near,w42Spire(c,h),x,y,z); put(S.glow,w42SpireGlow(c,h),x,y,z); if(R()<0.6) lamps.push({x:x/8,y:D.ty+h/11,z:z/8+0.7,col:new T.Color(c).getHex(),power:1.1,reach:8}); }
    else if(r<0.11) put(S.near,dRock(pick(R,['#b9b4d2','#a49ec2','#cfcbe6'])),D.jx(),y,D.zb(1.2,5.4));
    else if(r<0.135&&tall) put(S.near,w42Flag(pick(R,['#2fd6c3','#ff7ad9','#ffd24d'])),D.jx(),y,D.zb(1.6,4.8));
    else if(r<0.155&&tall){ const x=D.jx(), z=D.zb(2.4,5.2); put(S.near,w42Antenna(),x,y,z); put(S.glow,[[-0.5,15,-0.5,1,1,1,'#ff4f7b']],x,y,z); }
    else if(r<0.17&&tall) put(S.near,dDish(),D.jx(),y,D.zb(2.2,5));
    else if(r<0.27){ const x=D.jx(), z=D.zb(1.2,5.2); put(S.flora,w42Stem(),x,y,z,0.5); put(S.glow,w42Bell(pick(R,['#5ff0ff','#ff7ad9'])),x,y,z); }
    else if(r<0.33) put(S.near,w42Crater(2.2+R()*2.6),D.jx(),y,D.zb(1.8,5));
    else if(r<0.33+st*0.012&&tall&&D.free(4)) put(S.near,w42Column(6+R()*10,R()<0.7),D.jx(),y,D.zb(2.6,5));
    else if(r<0.34+st*0.02&&tall&&D.free(4)){ if(R()<0.5) put(S.flora,w42Banner('#6a3fc0'),D.jx(),y,D.zb(2.4,5),0.25); else { const x=D.jx(), z=D.zb(2.2,5); put(S.near,w42Brazier(),x,y,z); put(S.glow,w42Flame('#5fb8ff'),x,y,z); lamps.push({x:x/8,y:D.ty+1.3,z:z/8+0.5,col:0x5fb8ff,power:1.2,reach:9}); } }
    else if(r<0.35+st*0.026&&tall&&D.free(4)) put(S.near,w42Statue(),D.jx(),y,D.zb(3.2,5));
    const f=R();
    if(f<0.1) put(S.near,dRock(pick(R,['#b9b4d2','#a49ec2'])),D.jx(),y,D.zf());
    else if(f<0.16) put(S.glow,[[-0.6,0,-0.6,1.2,1.6+R()*1.6,1.2,pick(R,w42Cr)]],D.jx(),y,D.zf());
    if(R()<0.12) put(S.near,w42Steps(),D.jx(),y,D.zb(-0.5,4.5));
    if(R()<0.1) put(S.near,w42Crater(1.2+R()*1.2),D.jx(),y,D.zb(-0.5,0.9));
  }
};

/* ---------- the levels ---------- */
function w42stub(){ const B=LevelBuilder(64,'moon'); B.ground(0,63).coins(8,3,3).drop(14,3).drop(22,3).drop(30,3).row(18,5,'?M?').goal(40); return B.L; }
/* 42-1: Moonwalk Rim. The bright edge of the moon under the Earth, to learn the weak gravity: long floaty leaps over
   the void, craters to dip through, a Mochi and his ripple, a row of bumpers that fling the hero across a chasm, the
   first Lumoths to bounce on over nothing at all, falling slabs up to a high drop, and a pipe down into a crater
   cellar. */
function w42l1(){
  const B=LevelBuilder(272,'moon');
  B.set('w42pal',[190,6,-80,1]);
  B.room(0,239).room(244,271,0,15,true);
  B.ground(0,40).ground(49,72).ground(94,130).ground(153,186).ground(201,239);
  B.sign(4,'Gravity is weak up here. Every jump floats: hold {jump} and see how far you go!');
  B.coins(8,3,3).row(12,6,'?M?').enemy('moonBoing',22);
  /* a crater to dip through */
  B.clear(26,1,31,1).coins(27,2,4);
  /* for Blorp: a lone pillar of moon-rock hanging over the path */
  B.fill(35,6,35,13,HARD).coinCol(35,14,2);
  /* the first leap over the void */
  B.arc(41,6,8);
  B.sign(51,'A Mochi pounds the floor with his mallet. Jump the ripple, then stomp him!');
  B.row(55,6,'B?B').enemy('moonMochi',63);
  /* the first drop, in plain sight on a slab above the crater */
  B.clear(66,1,70,1).row(66,8,'HHH').drop(67,10);
  /* the bumpers over the chasm */
  B.sign(71,'A bumper throws you high up here. Bounce along them over the void!');
  B.bumper(78,3).bumper(84,4).bumper(90,3).coins(77,7,3).coins(83,8,3).coins(89,7,3);
  /* for Pip: coins high over the chasm */
  B.coins(80,13,8);
  B.enemy('moonBoing',104).row(108,6,'?B?');
  /* for Pogo: a beam too high to jump to */
  B.row(113,12,'===').coins(113,13,3);
  B.checkpoint(118);
  B.row(122,6,'?M?').enemy('moonMochi',128);
  /* the Lumoths over the void */
  B.sign(126,'A Lumoth means no harm. Bounce off one to cross the void!');
  B.enemy('moonMoth',136,5,{rx:1.2,ry:0.4}).enemy('moonMoth',145,6,{rx:1.2,ry:0.4,phase:1.5}).coins(135,9,2).coins(144,10,2);
  /* falling slabs up to the second drop */
  B.enemy('moonBoing',155).fall(163,6,3).fall(168,9,3).fall(173,12,2).drop(174,15);
  B.clear(176,1,180,1).coins(176,2,5).enemy('moonMochi',183);
  /* for Tumble: a cracked door in a moon-rock hut */
  B.fill(158,2,162,4,HARD).clear(159,2,161,3).cracked(158,2,158,3).coinBox(159,2,161,3);
  /* a slab that slides over the last of the void */
  B.plat(188,2,3,'x',8,1.3).coins(190,5,6);
  B.warp(203,2,'w42in').row(206,6,'I').enemy('moonBoing',207).warp(210,3,'w42out',true);
  B.stairs(213,4).fill(217,2,217,5,HARD);
  B.goal(221);
  /* the crater cellar: a spring up to a crystal ledge with the third drop, and a life */
  B.fill(240,2,243,15,GROUND).ground(244,271).fill(244,2,244,15,HARD).fill(271,2,271,15,HARD);
  B.warp(246,2,'w42in',true).coinBox(250,3,253,4).spring(256).coinCol(256,5,3).row(259,12,'===').drop(260,13).coins(259,13,1).row(264,6,'?L?').warp(267,2,'w42out');
  return B.L;
}
/* 42-2: Shard Drift. Under the nebula, across the void on whatever floats: shards that slide and shards that lift,
   slabs that fall the moment they are stood on, strung out so that one long low-gravity leap follows another, a
   launch pod to fire the hero across the widest gap, shards that wheel round, Lumoths, and a Zapbot to keep him
   moving. A pipe in the last big shard goes down into a crystal hollow. */
function w42l2(){
  const B=LevelBuilder(282,'moon',20);
  B.set('w42pal',[150,8,-76,1.1]);
  B.room(0,249).room(254,281,0,19,true);
  B.ground(0,20).ground(70,84).ground(104,124).ground(214,249);
  B.sign(3,'The shards drift. Ride the ones that move, and never wait about on the ones that fall!');
  B.coins(7,3,3).row(10,6,'?M?').enemy('moonBoing',16);
  /* a sliding shard, then a big one */
  B.plat(22,2,3,'x',6,1.2).fill(33,4,40,5,GROUND).enemy('moonMochi',38,6).coins(34,6,3);
  /* a lifting shard up to a high one, and a string of falling slabs down to the next big shard */
  B.plat(43,5,3,'y',5,1.1).fill(48,10,53,11,GROUND).row(50,15,'?B?');
  B.fall(57,10,2).fall(62,9,2).fall(67,8,2).drop(62,13);
  /* for Pip: coins far out over the void */
  B.coins(55,17,9);
  B.enemy('moonBoing',78);
  /* the pod across the widest void */
  B.sign(80,'Hop in the pod. It fires you clean across the void!');
  B.pod(84,3,40,22).arc(88,10,10);
  /* for Pogo: a beam high over the far shard */
  B.row(117,13,'===').coins(117,14,3);
  B.checkpoint(108);
  B.row(112,6,'?M?').enemy('moonMochi',121);
  /* wheeling shards, then a Lumoth up to a high shard */
  B.plat(128,6,3,'c',3,0.9).plat(138,8,3,'c',3,0.9,Math.PI).coins(129,11,3).coins(139,13,3);
  B.fill(146,9,152,10,GROUND).enemy('moonBoing',150,11);
  /* for Nutmeg: a Spikit pacing a shard of coins, out of reach of anything but an acorn */
  B.fill(147,15,151,15,HARD).coins(147,16,5).enemy('spikit',149,16);
  B.enemy('moonMoth',157,9,{rx:1,ry:0.5}).fall(162,11,2).enemy('moonMoth',167,10,{rx:1,ry:0.5,phase:2});
  /* the second drop, on a shard that slides high over the rest */
  B.plat(166,15,3,'x',5,1).drop(170,18);
  B.fill(173,8,180,9,GROUND).coins(174,10,4);
  /* a Zapbot over the last of the falling slabs */
  B.enemy('drone',190,10,{ry:3}).fall(184,8,2).fall(189,7,2).fall(194,6,2).fall(199,5,2).plat(203,3,3,'x',5,1.3);
  B.warp(215,2,'w42in').row(218,6,'B?B').warp(221,3,'w42out',true).enemy('moonMochi',224);
  B.stairs(226,3).fill(229,2,229,4,HARD);
  B.goal(232);
  /* the crystal hollow: Lumoths up to the third drop, and a life */
  B.fill(250,2,253,19,GROUND).ground(254,281).fill(254,2,254,19,HARD).fill(281,2,281,19,HARD);
  B.warp(256,2,'w42in',true).coinBox(260,3,263,4).enemy('moonMoth',266,5,{rx:0.8,ry:0.3}).enemy('moonMoth',270,9,{rx:0.8,ry:0.3,phase:1}).row(272,13,'HHH').drop(273,14).row(268,6,'L').warp(277,2,'w42out');
  return B.L;
}
/* 42-3: The Silver Halls. Inside the palace, hall after hall walled off from the next, and the only ways on are the
   mirrors, which are doorways. Laser beams drop from the ceiling and run along the floor, flickering first; Zapbots
   keep level and fire; a Mochi guards the gallery. In the hall of three mirrors one leads back, one up to a gallery
   with a drop, and the one with coins over it goes on. Bumpers carry the hero over a pit between beams, a walk of
   ledges over spikes runs under more lasers, and one plain mirror in the last hall opens on the Queen's treasury. */
function w42l3(){
  const B=LevelBuilder(272,'moon',18);
  B.room(0,243).room(248,271,0,17,true);
  B.ground(0,243).fill(0,15,243,17,GROUND);
  /* hall 1: the first lasers */
  B.coins(5,3,3).row(8,6,'?M?');
  /* for Tumble: a cracked cabinet */
  B.fill(12,2,16,4,HARD).clear(13,2,15,3).cracked(16,2,16,3).coinBox(13,2,15,3);
  B.sign(18,'A laser flickers before it fires. Slip through while it rests!');
  B.laser(21,14,'d',12,2.8,0).laser(27,14,'d',12,2.8,0.93).laser(33,14,'d',12,2.8,1.87).drop(24,9);
  /* for Pogo: a cornice too high to jump to */
  B.row(4,11,'===').coins(4,12,3);
  B.sign(35,'The mirrors are doorways. Stand before one and press {down}.');
  B.door(39,2,'w42a').fill(42,2,43,17,HARD);
  /* hall 2: a sliding slab over a pit, a beam along the floor, and three mirrors */
  B.door(46,2,'w42a',true).row(48,6,'B?B');
  B.clear(53,0,60,1).plat(52,2,3,'x',6,1.2).coins(54,5,6);
  B.enemy('moonMochi',66).laser(70,2,'r',8,2.4,0.6).coins(72,4,5);
  B.door(80,2,'w42b').door(85,2,'w42c').door(90,2,'w42d').coinCol(90,5,3);
  B.door(49,2,'w42b',true);
  /* the gallery, with the second drop */
  B.row(60,11,'HHHHHHHH').door(62,12,'w42c',true).drop(66,13).coins(64,12,2);
  B.fill(96,2,97,17,HARD);
  /* hall 3: Zapbots, and bumpers over a pit under a beam */
  B.door(100,2,'w42d',true).checkpoint(103).row(107,6,'?M?').enemy('drone',113,7,{ry:3});
  B.clear(119,0,133,1).bumper(122,3).bumper(129,3).laser(125,14,'d',14,2.6,0.4).coins(121,8,2).coins(128,8,2);
  /* for Pip: coins over the pit, high under the ceiling */
  B.coins(119,13,14);
  B.enemy('moonMochi',139).enemy('drone',142,9,{ry:3}).row(136,6,'?I?');
  B.door(147,2,'w42e').fill(150,2,151,17,HARD);
  /* hall 4: a walk of ledges over spikes, under the lasers */
  B.door(154,2,'w42e',true).row(157,6,'B?B');
  B.spikes(161,181).row(160,5,'======================').laser(165,14,'d',12,2.6,0).laser(171,14,'d',12,2.6,0.9).laser(177,14,'d',12,2.6,1.8);
  /* for Rocko: coins on the spikes */
  B.coins(163,3,6);
  B.enemy('drone',188,6,{ry:3}).enemy('moonBoing',193);
  /* a plain mirror into the treasury, and the way on, with coins over it */
  B.door(185,2,'w42t').door(198,2,'w42u',true).door(202,2,'w42f').coinCol(202,5,3).fill(206,2,207,17,HARD);
  /* hall 5: home stretch */
  B.door(210,2,'w42f',true).enemy('moonMochi',215);
  B.goal(220);
  /* the treasury: heaps of coins, a life, and the third drop on a stack of gold */
  B.fill(244,2,247,17,GROUND).ground(248,271).fill(248,2,248,17,HARD).fill(271,2,271,17,HARD).fill(248,15,271,17,GROUND);
  B.door(251,2,'w42t',true).coinBox(254,2,258,4).stairs(260,4).drop(263,8).row(266,6,'?L?').door(268,2,'w42u');
  return B.L;
}
/* 42-4: The Palace Spire. Up the outer wall of the palace under the aurora, from the dust to the gate at the top:
   falling slabs, a shaft to kick up between two buttresses (and a ledge hidden over the far one), a rising draught
   off the gallery, a Zapbot on watch, a launch pod up to the gate, and a pipe from the last ledge into a turret room. */
function w42l4(){
  const B=LevelBuilder(100,'moon',58);
  B.set('w42wall',1).set('w42pal',[48,30,-84,1.2]);
  B.room(0,69,0,57).room(74,99,0,15,true);
  B.ground(0,20);
  B.sign(3,'Up the palace wall to the gate at the very top!');
  B.coins(5,3,3).row(7,6,'?M?').enemy('moonMochi',17);
  /* for Blorp: a lone flagpole, hung high enough to walk under */
  B.fill(12,6,12,14,HARD).coinCol(12,15,2);
  /* a ledge, then falling slabs up to the gallery */
  B.fill(24,5,31,5,HARD).coins(25,6,4);
  B.fall(34,8,2).fall(38,11,2).fill(42,13,53,13,HARD).drop(46,17).enemy('moonBoing',44,14);
  /* for Pip: coins far out over the void */
  B.coins(58,20,8);
  /* the shaft between two buttresses: kick up it. Over the right one is a ledge with the second drop. */
  B.sign(48,'Kick off one wall and the other, up and up!',14);
  B.fill(50,19,50,32,HARD).fill(54,14,54,35,HARD);
  B.fill(55,30,61,30,HARD).drop(59,32).coins(56,31,3);
  B.enemy('drone',44,24,{ry:3});
  /* the gallery at the top of the shaft */
  B.fill(36,32,49,32,HARD).checkpoint(42,33).row(38,37,'?M?');
  /* for Pogo: a cornice high over the gallery */
  B.row(44,42,'===').coins(44,43,3);
  /* a draught rising off the end of the gallery */
  B.sign(37,'A draught rises off the edge. Step off and ride it up!',33);
  B.wind(30,33,34,47,0,110).coinCol(32,36,8);
  B.fill(18,44,29,44,HARD).enemy('moonBoing',22,45).enemy('drone',24,50,{ry:2});
  B.warp(27,2,'w42in',false,45);
  /* the pod up to the gate */
  B.pod(19,46,32,22).sign(21,'The pod fires you up to the gate.',45);
  B.fill(34,50,69,51,GROUND).warp(36,2,'w42out',true,52).enemy('moonMochi',41,52);
  B.goal(46,52);
  /* the turret room: Lumoths up to the third drop, and a life */
  B.fill(70,0,73,15,GROUND).ground(74,99).fill(74,2,74,15,HARD).fill(99,2,99,15,HARD);
  B.warp(76,2,'w42in',true).coinBox(80,3,83,4).enemy('moonMoth',87,5,{rx:0.6,ry:0.3}).row(90,10,'HHH').drop(91,12).row(93,6,'?L?').warp(95,2,'w42out');
  return B.L;
}
/* 42-5: The Throne of the Moon. Up the crimson hall to the throne, through everything the palace has: a sliding slab
   under a beam, Mochis and Zapbots, a wall of mirrors where only one goes on, bumpers over the void between lasers,
   a dais with a cracked lid and a drop sealed inside, falling slabs, a pod across the last gap, and the pipe down
   into the throne room, where Queen Grizzle waits. */
function w42l5(){
  const B=LevelBuilder(232,'moon',18);
  B.room(0,181).room(186,231,0,17);
  B.ground(0,30).ground(46,73).ground(93,118).ground(137,150).ground(166,181).fill(0,15,181,17,GROUND);
  B.sign(3,'The throne room is at the end of the hall. Everything the palace has stands in the way!');
  B.coins(6,3,3).row(9,6,'?M?').enemy('moonMochi',22);
  /* a sliding slab under a beam */
  B.plat(31,2,3,'x',10,1.4).laser(38,14,'d',13,2.4,0).coins(33,5,3).coins(40,5,3);
  B.enemy('drone',53,7,{ry:3}).row(50,6,'B?B');
  /* the wall of mirrors: the left one leads back, the one with coins over it goes on */
  B.door(58,2,'w42m1').door(64,2,'w42m2').coinCol(64,5,3).fill(67,2,68,17,HARD).door(48,2,'w42m1',true).door(71,2,'w42m2',true);
  /* bumpers over the void between the lasers; the first drop above the middle one */
  B.bumper(77,3).bumper(83,4).bumper(89,3).laser(80,14,'d',13,2.6,0).laser(86,14,'d',13,2.6,1.3).drop(83,9);
  B.checkpoint(97).row(101,6,'?M?').enemy('moonBoing',108).laser(111,2,'r',6,2.4,0.5);
  /* the dais with the cracked lid: pound through it for the second drop */
  B.fill(113,2,118,5,HARD).clear(114,2,117,4).cracked(115,5,116,5).drop(116,2).coins(114,2,2);
  /* falling slabs and a Zapbot */
  B.fall(121,4,2).fall(126,6,2).fall(131,4,2).enemy('drone',128,10,{ry:2});
  /* for Pip: coins high over the slabs */
  B.coins(120,13,15);
  /* for Rocko: coins on spikes */
  B.spikes(139,141).coins(139,3,3).enemy('moonMochi',146);
  /* the pod across the last gap: it fires high in this gravity */
  B.pod(149,3,45,24).coins(153,7,4);
  /* the third drop at the top of the pod's flight, for a hero who holds {jump} all the way */
  B.drop(162,10);
  B.sign(170,'Queen Grizzle! Jump her bombs and her charge. When she hits the wall and sees stars, stomp her!');
  B.warp(176,2,'w42throne');
  /* the throne room */
  B.fill(182,2,185,17,GROUND).ground(186,231).fill(186,2,187,17,HARD).fill(228,2,231,17,HARD).fill(186,15,231,17,GROUND);
  B.warp(189,2,'w42throne',true);
  B.boss(215,193,225,15,'grizzle');
  return B.L;
}

/* ---------- the island on the map ---------- */
defWorld({n:42,name:'Lunar Palace',theme:'moon',levels:[w42l1,w42l2,w42l3,w42l4,w42l5],
  map:{
    /* moon dust, pale and pitted, over grey-violet rock */
    ground:(h,p)=>[p<0.25?['#c9c5e2','#bfbadb']:p>0.8?['#efedfb','#e6e3f6']:['#d9d6ee','#d2cee8'],['#7d7699','#6e6789']],
    pond:['#5ff0ff','#2a6ad0','#17124a'],
    under:['#8780aa','#6e6789','#4d4577'],
    scatter(M,c){ const r=c.r;
      if(r<0.08&&c.clear(1.6)){ const col=pick(c.R,w42Cr), h=8+c.r2*8; M.put(M.land,w42Spire(col,h),c.x,c.y,c.z,0.7); M.put(M.glow,w42SpireGlow(col,h),c.x,c.y,c.z,0.7); }
      else if(r<0.2) M.put(M.land,w42Crater(2+c.r2*2.5),c.x,c.y,c.z,0.9);
      else if(r<0.26) M.put(M.land,w42Flag(pick(c.R,['#2fd6c3','#ff7ad9','#ffd24d'])),c.x,c.y,c.z,0.8);
      else if(r<0.36){ M.put(M.flora,w42Stem(),c.x,c.y,c.z,0.9,0.5); M.put(M.glow,w42Bell(pick(c.R,['#5ff0ff','#ff7ad9'])),c.x,c.y,c.z,0.9); }
      else if(r<0.42) M.put(M.land,dRock(pick(c.R,['#b9b4d2','#a49ec2'])),c.x,c.y,c.z,0.8);
      else if(r<0.45&&c.clear(1.8)) M.put(M.land,w42Antenna(),c.x,c.y,c.z,0.7);
      if(r>0.9) M.mote({kind:1,x:c.x,y:c.y+0.5+c.r2*0.6,z:c.z,col:pick(c.R,['#cfe0ff','#5ff0ff','#ff9ad9']),size:0.05,span:0.9,rate:0.25+c.r2*0.2}); },
    /* the Queen's palace, a crescent on its tallest tower, with crystal spires about its feet */
    landmark(M,x,y,z){ const k=0.95;
      M.put(M.land,w42mPalace(),x,y,z,k); M.put(M.glow,w42mPalaceGlow(),x,y,z,k);
      M.put(M.land,w42Spire('#5ff0ff',12),x-1.35,y,z+1.1,0.7); M.put(M.glow,w42SpireGlow('#5ff0ff',12),x-1.35,y,z+1.1,0.7);
      M.put(M.land,w42Spire('#ff7ad9',9),x+1.4,y,z+1.2,0.7); M.put(M.glow,w42SpireGlow('#ff7ad9',9),x+1.4,y,z+1.2,0.7);
      M.lamp(x+0.6,y+4.4,z-0.2,0xffe48a,1.2,6); M.lamp(x,y+1,z+1.2,0xffe09a,1.1,6); }
  }});
