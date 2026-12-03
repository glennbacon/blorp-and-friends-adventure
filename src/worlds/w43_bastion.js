/* ================= World 43: Blackout Bastion ================= */
/* Baron Blackout's fortress, afloat in the sky under an eclipse he made himself. Black stone and brass, and every light
   in the place put out: street lamps gone dark, candles under snuffers, chandeliers hanging unlit. The only gold left is
   in the jars of stolen sun sparks, caged, far off, and in the Glims, little sparks he has not caught yet, which hang
   in the dark halls and will bear a hero's weight. Thunderheads roll underneath. Snuffers hop about the place putting
   out whatever shines; lasers, stampers and blocks that change on the clock keep the halls; and on the roof, the Baron. */

/* ---------- the tune ---------- */
/* @song */
/* C minor, a dark march: a reedy lead that climbs by steps and falls by leaps, low brass that swells open on every
   chord, an organ holding the chords stacked, a wood block and a rim ticking like a clock, and timpani at the ends of
   the phrases. The middle eight lifts to E flat like a door opening on a lit room, and G7 shuts it again. */
SONGS.bastion=(()=>{
  const h='C5 . D5 . Eb5 - F5 G5  G5 - - C5 Eb5 - . .  Ab4 . Bb4 . C5 - D5 Eb5  D5 - - G4 B4 - . . ';
  const a=h+'F4 . G4 . Ab4 - Bb4 C5  C5 - - F4 Ab4 - . .  G4 . A4 . B4 . C5 D5  F5 - - D5 B4 - G4 - ';
  const a2=h+'F5 . G5 . Ab5 - G5 F5  G5 - - D5 B4 - D5 .  Eb5 . D5 . C5 - - G4  C5 - - - . . . . ';
  const b='Eb5 - - G5 Bb5 - - .  Bb5 . Ab5 . G5 - Eb5 .  D5 - - F5 Bb5 - - .  Bb5 . Ab5 . F5 - D5 .  C5 - - Eb5 Ab5 - - .  Ab5 . G5 . Eb5 - C5 .  B4 . D5 . G5 . B5 .  D6 - B5 - G5 F5 D5 B4 ';
  const ch='Cm Cm Ab G Fm Fm G G7  Cm Cm Ab G Fm G Cm Cm  Eb Eb Bb Bb Ab Ab G G7  Cm Cm Ab G Fm G Cm Cm';
  const d='kw . n . sw . n h ', d4='kw . n . sw . l l ', d8='kw . n . l l m l ', p=d+d+d+d4+d+d+d+d8;
  return song({key:'C minor',bpm:132,ec:0.5,fb:0.28},
    [{w:'square',v:0.048,det:7,vib:8,s:0.55,g:0.85,e:1,r:0.3},a+a2+b+a2],
    [{w:'sawtooth',v:0.05,g:0.92,s:0.7,lp:[1.2,6],q:1.4,pan:-0.3,r:0.25},musArp(ch,8,'1 - - - 5 - - 1','C3')],
    [{w:'triangle',v:0.03,h:2,g:0.95,s:0.9,a:0.02,r:0.6,pan:0.3},musChord(ch,8,'X - - - - - X -','G3')],
    [{w:'triangle',v:0.22,g:0.6},musArp(ch,8,'1 . 5 . 1 . 5 .','C2')],
    [{dr:1,v:0.9},p+p+'kwx . n . sw . n h '+d+d+d4+d+d+d+d8+p]);
})();
/* The Baron's fight: D minor, grand and a little mad. An organ of stacked chords, a tune in long strides, a driving
   saw bass and timpani rolls at the turns. */
SONGS.bastionBaron=(()=>{
  const h='D5 - F5 - A5 - - G5  F5 - E5 - D5 - - .  Bb4 - D5 - F5 - - E5  D5 - C#5 - A4 - - . ';
  const a=h+'G4 - Bb4 - D5 - - C5  Bb4 - A4 - G4 - Bb4 -  A4 . C#5 . E5 . G5 .  A5 - - - E5 - C#5 - ';
  const a2=h+'G5 - Bb5 - D6 - - C6  Bb5 - A5 - G5 - E5 -  F5 . A5 . D6 . F6 .  D6 - - - . . A5 . ';
  const b='F5 - - A5 C6 - - .  E6 - F6 - C6 - A5 .  E5 - - G5 C6 - - .  D6 - E6 - C6 - G5 .  D5 - - F5 Bb5 - - .  A5 - Bb5 - F5 - D5 .  A5 . C#6 . E6 . A6 .  G6 - E6 - C#6 A5 G5 E5 ';
  const ch='Dm Dm Bb A Gm Gm A A7  Dm Dm Bb A Gm C7 Dm Dm  F F C C Bb Bb A A7  Dm Dm Bb A Gm C7 Dm Dm';
  return song({key:'D minor',bpm:156,ec:0.5,fb:0.3},
    [{w:'square',v:0.05,det:10,vib:10,s:0.6,g:0.9,e:1,r:0.3},a+a2+b+a2],
    [{w:'sawtooth',v:0.014,g:0.9,s:0.8,lp:[3,3],r:0.6},musChord(ch,8,'X - - - X - X -','A3')],
    [{w:'sawtooth',v:0.06,g:0.6,lp:[8,2]},musArp(ch,8,'1 1 8 1 1 1 8 1','D2')],
    [{w:'triangle',v:0.22,g:0.8},musArp(ch,8,'1 - . 1 5 - 1 .','D2')],
    [{dr:1,v:1},'kx h s h k k s h '+'k h s h k k s h '.repeat(6)+'l l m m l m s s '+'kx h s h k k s h '+'k h s h k k s h '.repeat(6)+'k k s s l l m m ']);
})();
/* @endsong */

/* ---------- models ---------- */
const w43C={k:'#1d1830',s:'#3a3456',s2:'#4c4670',s3:'#5e5886',br:'#b08a3c',brL:'#e0bd6a',brD:'#6a4e1c',v:'#6a4fa8',vD:'#3a2a6b',em:'#ff7a3d',glass:'#56608a',wax:'#e8e0c8'};
/* a street lamp gone dark: a post, an arm, and a glass with nothing in it */
function w43Lamp(){ const c=w43C; return [[-1.4,0,-1.4,2.8,1,2.8,c.brD],[-0.5,1,-0.5,1,14,1,c.k],[-0.9,6,-0.9,1.8,0.6,1.8,c.br],[-0.5,15,-0.5,4.2,0.8,1,c.k],[2.2,11.4,-1.2,2.6,3.2,2.4,c.glass],[1.9,14.6,-1.5,3.2,0.6,3,c.br],[2.9,15.2,-0.5,1.2,0.8,1,c.br],[1.9,10.8,-1.5,3.2,0.6,3,c.br]]; }
/* a candle under its snuffer */
function w43Candle(){ const c=w43C; return [[-1,0,-1,2,0.5,2,c.brD],[-0.6,0.5,-0.6,1.2,2.2,1.2,c.wax],[-1.1,2.4,-1.1,2.2,1.2,2.2,c.br],[-0.7,3.6,-0.7,1.4,1,1.4,c.br],[-0.3,4.6,-0.3,0.6,0.8,0.6,c.brL],[0.3,5,-0.2,1.6,0.4,0.4,c.brD]]; }
/* a brass cage on a post. The jar of sun sparks inside it is drawn apart, as a light. */
function w43Cage(){ const c=w43C; return [[-0.5,0,-0.5,1,6,1,c.k],[-1.2,0,-1.2,2.4,0.8,2.4,c.brD],[-2.2,6,-2.2,4.4,0.6,4.4,c.br],[-2.2,11.4,-2.2,4.4,0.6,4.4,c.br],
  [-2.2,6.6,-2.2,0.5,4.8,0.5,c.br],[1.7,6.6,-2.2,0.5,4.8,0.5,c.br],[-2.2,6.6,1.7,0.5,4.8,0.5,c.br],[1.7,6.6,1.7,0.5,4.8,0.5,c.br],[-1,12,-1,2,0.8,2,c.brD],[-0.4,12.8,-0.4,0.8,0.8,0.8,c.brL]]; }
/* the same cage hung on a chain, for where there is no ground behind the lane to stand it on */
function w43Hang(){ const c=w43C, b=[[-2.2,0,-2.2,4.4,0.6,4.4,c.br],[-2.2,5.4,-2.2,4.4,0.6,4.4,c.br],[-2.2,0.6,-2.2,0.5,4.8,0.5,c.br],[1.7,0.6,-2.2,0.5,4.8,0.5,c.br],[-2.2,0.6,1.7,0.5,4.8,0.5,c.br],[1.7,0.6,1.7,0.5,4.8,0.5,c.br],[-1,6,-1,2,0.8,2,c.brD]];
  for(let i=0;i<14;i++) b.push([i%2?-0.5:-0.2,6.8+i*2.6,i%2?-0.2:-0.5,i%2?1:0.4,2.8,i%2?0.4:1,c.k]); return b; }
function w43Jar(y){ y=y===undefined?6.8:y; return [[-1.2,y,-1.2,2.4,3,2.4,'#ffd23e'],[-0.8,y+3,-0.8,1.6,0.6,1.6,'#fff3a0'],[-0.6,y+0.8,1.2,1.2,1.2,0.1,'#fffbe0']]; }
/* the Baron's banner: an eclipse on violet */
function w43Banner(){ const c=w43C; return [[-0.4,0,-0.4,0.8,20,0.8,c.k],[-1,0,-1,2,0.8,2,c.brD],[-0.6,20,-0.6,1.2,1,1.2,c.br],[0.4,9,-0.15,5,10,0.3,c.v],[0.4,8,-0.15,1.6,1,0.3,c.v],[3.8,8,-0.15,1.6,1,0.3,c.v],
  [1.6,13,0.15,2.6,2.6,0.1,c.k],[2.3,13.7,0.2,1.2,1.2,0.1,c.em],[0.4,18.4,-0.2,5,0.6,0.4,c.br]]; }
function w43Merlon(){ const c=w43C; return [[-3.6,0,-1.6,7.2,4.4,3.2,c.s],[-4,4.4,-2,8,0.8,4,c.s2]]; }
function w43Post(){ const c=w43C; return [[-0.6,0,-0.6,1.2,3.4,1.2,c.k],[-0.9,3.4,-0.9,1.8,0.8,1.8,c.br]]; }
function w43Stud(){ const c=w43C; return [[-0.7,0,-0.7,1.4,0.5,1.4,c.brD],[-0.4,0.5,-0.4,0.8,0.4,0.8,c.brL]]; }
/* a cog, face on, to be turned about its middle; `flat` lays it on the ground */
function w43Cog(c,r,flat){ const d=shade(c,0.7), t=r*0.34, b=[[-r*0.78,-r*0.78,-0.6,r*1.56,r*1.56,1.2,c],[-r*1.08,-t,-0.6,r*2.16,t*2,1.2,c],[-t,-r*1.08,-0.6,t*2,r*2.16,1.2,c],[-r*0.3,-r*0.3,-0.8,r*0.6,r*0.6,1.6,d]];
  return flat?b.map(q=>[q[0],q[2]+0.8,q[1],q[3],q[5],q[4],q[6]]):b; }
/* skins. A Wisp here is a captive light: a spark with a long face, in a little cage of its own. */
function w43Wisp(){ const d='#6a4e1c'; return [[-2,0.8,-2,4,3.6,4,'#ffd23e'],[-1.4,0.3,-1.4,2.8,4.6,2.8,'#fff3a0'],[-0.8,4.9,-0.8,1.6,1.1,1.6,'#ffd23e'],[-0.4,6,-0.4,0.8,0.8,0.8,'#fff3a0'],
  [-1.2,2.5,2,0.8,1.1,0.15,INK],[0.4,2.5,2,0.8,1.1,0.15,INK],[-0.6,1.5,2,1.2,0.35,0.15,INK],
  [-2.7,0,-2.7,5.4,0.4,5.4,d],[-2.7,0.4,-2.7,0.45,5.4,0.45,d],[2.25,0.4,-2.7,0.45,5.4,0.45,d],[-2.7,0.4,2.25,0.45,5.4,0.45,d],[2.25,0.4,2.25,0.45,5.4,0.45,d],[-2.7,5.8,-2.7,5.4,0.4,0.45,d],[-2.7,5.8,2.25,5.4,0.4,0.45,d]]; }
/* a saw here is a brass cog off its axle */
function w43Gear(){ const c=w43C, b=[[-3,-3,-0.5,6,6,1,c.br],[-2.2,-3.6,-0.5,4.4,7.2,1,c.br],[-3.6,-2.2,-0.5,7.2,4.4,1,c.br],[-1.4,-1.4,-0.8,2.8,2.8,1.6,c.brD],[-0.5,-0.5,-0.9,1,1,1.8,c.brL]];
  for(let i=0;i<8;i++){ const a=i/8*6.283, x=Math.cos(a)*4.1, y=Math.sin(a)*4.1; b.push([x-0.9,y-0.9,-0.5,1.8,1.8,1,i%2?c.brD:c.brL]); } return b; }
/* Rattles in the Baron's livery: a brass helmet with an ember plume */
function w43Guard(){ const c=w43C; return mBones().concat([[-2.9,7.1,-2.7,5.8,1.5,5.4,c.br],[-3.2,6.7,-3,6.4,0.6,6,c.brD],[-0.4,8.6,-1.6,0.8,1.6,3.2,c.em]]); }
function w43Ball(){ return mRoller('#7a7896','#3e3a58'); }
function w43Drone(){ return mDrone('#8a6ad0','#4a3a8a','#d8c8ff'); }
/* the Snuffer: a candle snuffer with feet and a temper. The handle on its head is where to land. */
function w43SnuffM(){ const c=w43C; return [[-3.4,0.8,-3.4,6.8,0.7,6.8,c.brD],[-3,1.5,-3,6,2.2,6,c.br],[-2.4,3.7,-2.4,4.8,1.8,4.8,c.br],[-1.6,5.5,-1.6,3.2,1.3,3.2,c.brL],[-0.5,6.8,-0.5,1,0.9,1,c.brD],[-1.3,7.7,-0.4,2.6,0.6,0.8,c.brD],
  ...eye(-2.3,2.1,3,1.9,1.7,0.9,0.9,0.8,0.3),...eye(0.4,2.1,3,1.9,1.7,0.9,0.9,0.2,0.3),[-2.5,3.9,3,2.2,0.5,0.4,c.brD],[0.3,3.9,3,2.2,0.5,0.4,c.brD],[-0.9,1.6,3,1.8,0.4,0.2,INK],
  [-2.6,0,-1.2,2,0.8,3.2,c.vD],[0.6,0,-1.2,2,0.8,3.2,c.vD]]; }
/* The Snuffer hops to and fro across its beat, 1.7 tiles a hop, turning once it is `span` tiles from where it was put
   (so a span of 1.5 is one hop either way, 2 is two), and never steps off an edge. It can be stomped; its hop is high
   enough to run under. */
defEnemy('bastionSnuff',{w:0.8,h:0.95,stomp:true,solo:true,
  init(e,d){ e.ox=d.x; e.span=d.span===undefined?2:d.span; e.dir=d.dir||-1; e.wait=0.5+(d.phase||0); },
  mesh:()=>G1('bastionSnuff',w43SnuffM),
  tick(e,dt){
    if(e.onGround){ e.vx=0; e.wait-=dt;
      if(e.wait<=0){
        const ok=s=>{ const tx=Math.floor(e.x+s*1.7), ty=Math.floor(e.y-0.5); return (solidAt(tx,ty)||semiAt(tx,ty))&&!solidAt(tx,ty+1); };
        if((e.x-e.ox)*e.dir>=e.span-0.3) e.dir=-e.dir;
        if(!ok(e.dir)) e.dir=-e.dir;
        e.vy=16; e.vx=ok(e.dir)?e.dir*2.9:0; e.wait=0.8; e.onGround=false; } }
    const vx=e.vx; walk(e,dt); if(!e.onGround&&vx&&e.vx===-vx){ e.vx=0; e.dir=-e.dir; } },
  anim(e,m){ const s=e.onGround?1-Math.max(0,0.3-e.wait)*0.9:1+clamp(e.vy,-6,8)*0.02, q=1/Math.sqrt(s); m.scale.set(q,s,q); m.rotation.y=(player.x>e.x?1:-1)*0.6; m.rotation.z=e.onGround?0:-e.dir*0.12; }});

/* one-way ledges are iron gratings edged in brass; bouncy blocks are the Baron's velvet footstools */
SEMI_LOOKS.bastion=function(g,part){ const k='#2a2444', s='#4c4670', l='#6a6494', b='#c79a3e';
  PX(g,s,0,0,16,16); PX(g,l,0,0,16,1); PX(g,k,0,7,16,1);
  if(part===0){ for(let x=1;x<16;x+=4) PX(g,k,x,3,2,10); PX(g,b,0,0,16,1); PX(g,b,0,15,16,1); return; }
  PX(g,b,0,1,16,1); for(let x=0;x<16;x+=4) PX(g,k,x,3,1,4); for(let x=2;x<16;x+=4) PX(g,b,x,4);
  if(part===2){ PX(g,INK,6,3,1,2); PX(g,INK,9,3,1,2); } };
SEMI_UNDER.bastion='#2a2444';
BOUNCE_LOOKS.bastion=function(g,part,c){ const b='#e0bd6a';
  PX(g,c[0],0,0,16,16); PX(g,c[1],0,0,16,2); PX(g,c[2],0,14,16,2); PX(g,c[2],0,0,1,16); PX(g,c[2],15,0,1,16);
  for(const q of [[4,4],[11,4],[4,11],[11,11],[7,7]]) PX(g,b,q[0],q[1]);
  if(part===1){ PX(g,b,0,13,16,1); for(let x=1;x<16;x+=3) PX(g,b,x,14,1,2); PX(g,INK,5,5,2,3); PX(g,INK,9,5,2,3); PX(g,INK,6,10,4,1); } };

/* ---------- the far view, in pieces ---------- */
/* a tower of the keep: a shaft, a crown of merlons, and now and then a pointed roof */
function w43Tower(far,x,z,w,top,col,roof){ const l=shade(col,1.25), m=w/5;
  far.push([x-w/2,-40,z-w/2,w,top+40,w,col],[x-w/2-0.5,top-1.6,z-w/2-0.5,w+1,1.6,w+1,l]);
  for(let i=0;i<3;i++) far.push([x-w/2-0.5+i*(w+1-m*1.2)/2,top,z+w/2-0.4,m*1.2,m,0.9,l]);
  if(roof) for(let k=0;k<4;k++){ const ww=(w-1)*(1-k/4); far.push([x-ww/2,top+m+k*w*0.22,z-ww/2,ww,w*0.22,ww,k%2?roof:shade(roof,1.15)]); } }
/* a great street lamp, gone dark */
function w43FarLamp(S,x,y,z,s){ const c=w43C, f=S.far;
  f.push([x-0.3*s,y,z-0.3*s,0.6*s,8*s,0.6*s,c.k],[x-0.7*s,y,z-0.7*s,1.4*s,0.5*s,1.4*s,c.brD],[x-0.3*s,y+8*s,z-0.3*s,2.4*s,0.5*s,0.6*s,c.k],[x+1.2*s,y+6*s,z-0.6*s,1.4*s,1.8*s,1.2*s,c.glass],[x+1*s,y+7.8*s,z-0.8*s,1.8*s,0.35*s,1.6*s,c.br],[x+1*s,y+5.7*s,z-0.8*s,1.8*s,0.3*s,1.6*s,c.br]); }
/* a cage on a chain, and the jar of sun sparks in it: the only gold in the place */
function w43FarCage(S,x,y,z,s,len){ const c=w43C, f=S.far;
  f.push([x-0.08*s,y+2*s,z-0.08*s,0.16*s,len,0.16*s,c.k],[x-0.8*s,y,z-0.8*s,1.6*s,0.2*s,1.6*s,c.br],[x-0.8*s,y+1.8*s,z-0.8*s,1.6*s,0.2*s,1.6*s,c.br]);
  for(const q of [[-0.8,-0.8],[0.62,-0.8],[-0.8,0.62],[0.62,0.62]]) f.push([x+q[0]*s,y+0.2*s,z+q[1]*s,0.18*s,1.6*s,0.18*s,c.br]);
  S.glowFar.push([x-0.42*s,y+0.3*s,z-0.42*s,0.84*s,1.1*s,0.84*s,'#ffd23e'],[x-0.26*s,y+1.4*s,z-0.26*s,0.52*s,0.24*s,0.52*s,'#fff3a0']);
  S.jars.push([x,y,z]); }
/* a chandelier with its candles out */
function w43FarChand(far,x,y,z,s,len){ const c=w43C;
  far.push([x-0.1*s,y+0.6*s,z-0.1*s,0.2*s,len,0.2*s,c.k],[x-1.6*s,y,z-0.3*s,3.2*s,0.3*s,0.6*s,c.br],[x-0.3*s,y,z-1.6*s,0.6*s,0.3*s,3.2*s,c.br],[x-0.4*s,y-0.3*s,z-0.4*s,0.8*s,0.9*s,0.8*s,c.brD]);
  for(const q of [[-1.5,-0.15],[1.2,-0.15],[-0.15,-1.5],[-0.15,1.2]]) far.push([x+q[0]*s,y+0.3*s,z+q[1]*s,0.3*s,0.7*s,0.3*s,c.wax]); }
/* a thunderhead, to lie under the fortress */
function w43Storm(list,x,y,z,s,R){ const a='#2c2350', b='#3b3068', d='#1c1638';
  list.push([x-9*s,y,z-3*s,18*s,3*s,6*s,a],[x-6*s,y+3*s,z-2.5*s,12*s,2.6*s,5*s,b],[x-3*s+R()*2*s,y+5.6*s,z-2*s,6.5*s,2*s,4*s,b],[x-11*s,y+0.6*s,z-2*s,3*s,1.6*s,4*s,d],[x+8.5*s,y+0.8*s,z-2*s,3*s,1.4*s,4*s,d],[x-7*s,y-0.8*s,z-2.4*s,14*s,0.8*s,4.8*s,d]); }
/* what shows when one of them lights up from inside: in tiles */
function w43Flash(){ return [[-5,0.6,-1.6,10,2,3.2,'#8a78e0'],[-3,2.8,-1.2,6,1.6,2.4,'#b8a8ff'],[-0.4,-2.4,0,1.2,2.6,0.6,'#fff3d0'],[-1.2,-4.6,0,1.2,2.6,0.6,'#e8e0ff'],[-0.3,-7,0,1,2.8,0.6,'#fff3d0']]; }
/* the Baron's own tower, with the sun he stole caged at its top */
function w43Keep(S,x,z,s){ const f=S.far, col='#1e1638', l='#2a2050', b='#8a6a2a', t=5*s;
  f.push([x-7*s,-40,z-7*s,14*s,40+t,14*s,col],[x-8*s,t-1.5*s,z-8*s,16*s,1.5*s,16*s,l],[x-7.3*s,t-6*s,z-7.3*s,14.6*s,0.7*s,14.6*s,'#4a3a22']);
  for(let i=0;i<4;i++) f.push([x-8*s+i*4.4*s,t,z+6.6*s,2.8*s,1.6*s,1.4*s,l]);
  f.push([x-5.2*s,t-13*s,z+7.02*s,2.2*s,6*s,0.2,w43C.v],[x+3*s,t-13*s,z+7.02*s,2.2*s,6*s,0.2,w43C.v]);
  for(const q of [[-4.6,-4.6],[3.6,-4.6],[-4.6,3.6],[3.6,3.6],[-0.5,3.6]]) f.push([x+q[0]*s,t,z+q[1]*s,1*s,8*s,1*s,b]);
  f.push([x-5.4*s,t+8*s,z-5.4*s,10.8*s,1.1*s,10.8*s,b],[x-3*s,t+9.1*s,z-3*s,6*s,1.3*s,6*s,'#6a4e1c'],[x-0.5*s,t+10.4*s,z-0.5*s,1*s,2.6*s,1*s,b]);
  S.glowFar.push([x-2.8*s,t+1.2*s,z-2.8*s,5.6*s,5.6*s,5.6*s,'#ffd23e'],[x-2.1*s,t+0.6*s,z-2.1*s,4.2*s,6.8*s,4.2*s,'#ffe680'],[x-3.5*s,t+2.1*s,z-2.1*s,7*s,3.8*s,4.2*s,'#ffd23e']); }
/* In the dark, and on the roof where the Baron brings his own, jars of sun sparks stand along the lane to see by:
   one every few tiles wherever there is ground, and one hung on a chain at each place the level asks for with
   set('lampsAt',[[x,y],...]). */
function w43Lights(S,R){
  const Lv=S.L, dk=Lv.dark===undefined?(TH.dark||0):Lv.dark; if(!(dk>0)&&!Lv.boss) return;
  const cp=Lv.checkpoint?Lv.checkpoint.x:-99, gx=Lv.goal?Lv.goal.x:-99;
  for(let x=4;x<S.W-2;x+=7+((R()*4)|0)){
    if(Math.abs(x+0.5-cp)<3||(x>gx+1&&x<gx+14)||Lv.signs.some(s=>Math.abs(s.x-x-0.5)<1.5)) continue;
    for(let ty=2;ty<S.H-3;ty++){ if(tileAt(x,ty-1)!==GROUND||tileAt(x,ty)!==AIR||tileAt(x,ty+1)!==AIR||tileAt(x,ty+2)!==AIR) continue;
      put(S.near,w43Cage(),x*8+4,ty*8,-15); put(S.glow,w43Jar(),x*8+4,ty*8,-15); lamps.push({x:x+0.5,y:ty+1.1,z:-1.4,col:0xffd27a,power:1.4,reach:8}); break; } }
  for(const q of Lv.lampsAt||[]){ put(S.near,w43Hang(),q[0]*8+4,q[1]*8,-15); put(S.glow,w43Jar(0.8),q[0]*8+4,q[1]*8,-15); lamps.push({x:q[0]+0.5,y:q[1]+0.4,z:-1.4,col:0xffd27a,power:1.4,reach:8}); }
}

THEMES.bastion={ music:'bastion', air:'wind', kind:'walls',
  sky:['#0b0720','#2a1650','#7a3a52'], skyMid:0.55, glowCol:0xffb070, sunGlow:0.5, eclipse:1, stars:0.9, neb:['#5a2fa8','#b8481e'], nebI:0.45,
  cloud:0.55, cloudCol:'#3a2f60', cloudShade:'#1a1232', cloudY:0.2, discX:0.75, discY:9.5,
  fog:0x2e2050, fogNear:20, fogFar:170,
  hemiSky:0xa89ae0, hemiGround:0x3a2a58, hemiI:0.74, sunI:0.55, sunCol:0xffc890, sunDir:[-0.4,0.7,0.55],
  top:'#4c4670', topS:['#565080','#443e66','#4f4974','#5c5688'], dirt:'#322c4e', dirtS:['#2a2444','#3e3860','#262040'], cap:'#b08a3c', capL:'#e0bd6a', capD:'#1d1830', stone:true,
  brick:['#6a4fa8','#3a2a6b','#9a82d8'], hard:['#6e6a8c','#9a96b8','#3e3a58'], pipe:['#b08a3c','#e8c878','#6a4e1c','#1d1830'],
  semi:'bastion', plat:['#c79a3e','#6a4e1c'], dust:'#b8b0d8', back:-6,
  liquid:{kind:'void',a:'#0b0720',b:'#b58cff'},
  bounce:{kind:'bastion',cols:['#7a3fd1','#b58cff','#3a2a6b']}, bounceCol:'#b58cff', sticky:['#2a1f4a','#6a55b8','#120c26'], stickyCol:'#6a55b8',
  laser:'#ff4f7b', wispCol:0xffd66a, rollerCol:'#7a7896',
  rope:['#3a3456','#1d1830','#e0bd6a'], crack:['#5e5886','#7a74a4','#2e2846'], bumper:['#6a4fa8','#e0bd6a','#ffd23e'], door:['#6a4e1c','#3a2a6b','#e0bd6a'],
  cart:['#3a3456','#c79a3e','#1d1830'], rail:['#6a4e1c','#2a2444'],
  bloom:1, hi:0.12, rays:0.3, vig:0.5, sat:1.08, con:1.05, grade:{shadow:[0.9,0.9,1.14],high:[1.08,1.0,0.92]},
  skins:{wisp:w43Wisp,saw:w43Gear,bones:w43Guard,roller:w43Ball,drone:w43Drone},
  looks:[null,
    /* the lamp works: indoors, brass and soot, a little warm light */
    {kind:'works',air:'hum',dark:0.5,darkAmb:0x3a2c2a,eclipse:0,stars:0,neb:null,cloud:0,rays:0,sky:['#0e0a0c','#221614','#3a2218'],fog:0x2a1a16,fogNear:14,fogFar:90,
      hemiSky:0xffd9a8,hemiGround:0x4a3020,hemiI:0.72,sunI:0.45,sunCol:0xffb060,
      top:'#6a5a48',topS:['#75654f','#5f5040','#6e5e4b','#7c6c56'],dirt:'#4a3c30',dirtS:['#40342a','#57483a','#3a2e26'],cap:'#c79a3e',capL:'#ffd97a',capD:'#241a14',
      brick:['#a8683a','#6a3a1c','#d89a62'],hard:['#8a7a62','#b8a888','#52463a'],grade:{shadow:[1.0,0.92,0.9],high:[1.1,1.0,0.86]}},
    /* the dungeons: cold stone, and darker */
    {kind:'dungeon',air:'drips',dark:0.72,eclipse:0,stars:0,neb:null,cloud:0,rays:0,sky:['#06060e','#10101f','#1c1a30'],fog:0x14142a,fogNear:12,fogFar:80,
      hemiSky:0xa8b8e8,hemiGround:0x2a2a48,hemiI:0.76,sunI:0.35,sunCol:0xb8c8ff,
      top:'#56607c',topS:['#606a88','#4c5670','#5a6480','#687290'],dirt:'#3a4258',dirtS:['#323a4e','#465066','#2c3446'],cap:'#7a86a8',capL:'#a8b4d0',capD:'#1a1e2e',
      brick:['#5a6690','#343c5c','#8a96c0'],grade:{shadow:[0.88,0.94,1.16],high:[1.0,1.02,1.04]}},
    /* the ink well: a shaft of black stone, and ink that climbs it */
    {kind:'well',air:'bubbles',dark:0.6,eclipse:0,stars:0,neb:null,cloud:0,rays:0,sky:['#05030a','#0e081c','#1a0e30'],fog:0x120a24,fogNear:12,fogFar:70,
      hemiSky:0xb8a0f0,hemiGround:0x2a1a50,hemiI:0.74,sunI:0.35,sunCol:0xc8a8ff,
      top:'#4e4478',topS:['#584e84','#463c6c','#52487c','#5e548c'],dirt:'#342a54',dirtS:['#2c244a','#40366a','#281f44'],cap:'#8a6ad0',capL:'#b58cff',capD:'#16102a',
      liquid:{kind:'ink',a:'#170d32',b:'#9a6cf8',op:1,mask:0.6,glint:'#b58cff',flow:0.5,far:8},grade:{shadow:[0.92,0.88,1.16],high:[1.04,0.98,1.06]}},
    /* the roof, for the Baron: the eclipse low and close, the sky on fire at the edges */
    {kind:'roof',sky:['#08051a','#3a1458','#b0482a'],skyMid:0.5,stars:1,shoot:1,nebI:0.6,sunGlow:0.6,discX:0.5,discY:10.5,cloud:0.7,cloudY:0.16,hemiI:0.8,rays:0.38,fog:0x3a2052}],
  /* Out of doors: the keep on the skyline with the caged sun on the Baron's tower, nearer walls with his banners, great
     lamps gone dark, jars of sun sparks hung in cages, a second wall-walk across the gap, and under it all thunderheads
     with lightning in them. Indoors: a wall with whatever the place is made of, and the same jars. */
  scenery(S,R){
    const W=S.W, H=S.H, far=S.far, c=w43C, k=TH.kind||'walls', Lv=S.L;
    S.jars=[];
    if(k==='walls'||k==='roof'){
      /* nothing is drawn where the sun should be; this unseen mark only tells the sky where to put the eclipse */
      sunMesh=new T.Mesh(tmpGeo(new T.PlaneGeometry(0.01,0.01)),MAT.soft); sunMesh.visible=false; sunMesh.position.set(0,TH.discY||9.5,-62); world.add(sunMesh);
      /* the keep, a long way back */
      for(let x=-70;x<W+70;x+=20+R()*22){ const z=-78-R()*14, w=8+R()*8, top=2+R()*13;
        w43Tower(far,x,z,w,top,pick(R,['#1c1536','#211a3e','#191232']),R()<0.6?'#2a1f4c':null);
        if(R()<0.55) far.push([x+w/2,-40,z-1.5,18+R()*10,40+top*0.4,3,'#1a1334']); }
      if(Lv.boss) w43Keep(S,(Lv.boss.x0+Lv.boss.x1)/2+5,-52,1.25); else w43Keep(S,W*(0.3+R()*0.4),-66,1);
      /* nearer towers, each with a banner, and curtain walls between */
      for(let x=-40;x<W+40;x+=24+R()*18){ const z=-34-R()*14, w=5+R()*3, top=1+R()*7, wl=10+R()*12, wt=top-3-R()*2;
        w43Tower(far,x,z,w,top,pick(R,['#251d44','#2a214c']),null);
        far.push([x-0.9,top-5.6,z+w/2+0.05,1.8,4.6,0.15,c.v],[x-0.45,top-3.4,z+w/2+0.2,0.9,0.9,0.1,c.k],[x+w/2,-40,z-1,wl,40+wt,2,'#221a40']);
        for(let i=0;i<wl-1;i+=2) far.push([x+w/2+i,wt,z-1,1,0.8,2,'#2a214c']); }
      /* great lamps, dark; and gantries with the jars hung from them */
      for(let x=-30;x<W+30;x+=28+R()*24) w43FarLamp(S,x,-7-R()*3,-22-R()*12,1.5+R()*0.6);
      for(let x=-20;x<W+20;x+=16+R()*16){ const z=-17-R()*14, top=7+R()*4, cy=top-4.6-R()*2;
        far.push([x-0.5,-40,z-0.5,1,40+top,1,c.k],[x-0.5,top,z-0.3,6,0.5,0.6,c.k],[x-0.9,top+0.5,z-0.9,1.8,0.5,1.8,c.br]);
        w43FarCage(S,x+4.6,cy,z,1.3,top-cy-2.6); }
      /* the wall-walk on the far side of the gap */
      far.push([-40,-30,-12.5,W+80,30.6,3.5,'#2b2450']);
      for(let x=-40;x<W+40;x+=2) far.push([x,0.6,-9.9,1,0.9,0.9,'#352d5e']);
      for(let x=-12;x<W+12;x+=11+R()*10){ const r=R();
        if(r<0.5) put(S.near,scaled(w43Lamp(),1.5),x*8,4.8,-88);
        else if(r<0.75){ put(S.near,scaled(w43Cage(),1.4),x*8,4.8,-88); put(S.glow,scaled(w43Jar(),1.4),x*8,4.8,-88); S.jars.push([x,1.6,-11]); }
        else put(S.flora,scaled(w43Banner(),1.4),x*8,4.8,-88,0.2); }
      /* the storm underneath */
      for(let i=0;i<W/5+16;i++){ const z=-14-R()*66; w43Storm(S.soft,-50+R()*(W+100),-5+(z+14)*0.12-R()*4,z,0.8+R()*1.1,R); }
      for(let i=0;i<Math.ceil(W/40)+2;i++){ const x=R()*W, z=-20-R()*38, y=-8-R()*4, s=1+R()*0.8, rate=0.08+R()*0.07, ph=R();
        w43Storm(S.soft,x,y,z,s,R);
        const m=new T.Mesh(geo('w43Flash',w43Flash,1),MAT.glow); m.scale.setScalar(s); m.position.set(x,y,z+3*s+0.06); m.visible=false; world.add(m);
        critters.push({tick(dt,time){ const u=(time*rate+ph)%1, on=u<0.012||(u>0.022&&u<0.04); m.visible=on;
          if(on&&Math.abs(x-camX)<34){ skyU.uBolt.value=Math.max(skyU.uBolt.value,0.14); if(G.state==='play'&&Math.random()<dt*0.6) sfx.thunder(); } }}); }
      for(let x=-50;x<W+50;x+=18+R()*16) S.addCloud(x,2+R()*10,-30-R()*40,R,'#3a2f62');
      for(let x=12;x<W;x+=22+R()*20) S.addShaft(x,4+R()*3,-4-R()*2,2.5+R()*2,10,'#b89aff',-0.5);
      S.addWeather('ember',{n:60,size:[0.07,0.07],vel:[0.5,0.6,0],cols:['#b58cff','#8a5cf0','#ff9a5c','#ffd27a']});
      S.addWeather('dust',{n:12,z:6,size:[0.22,0.22],cols:['#1c1438','#2a1f4a'],op:0.6,box:[46,18,4],vel:[0.6,-0.1,0]});
    } else {
      /* indoors: a wall behind everything, in courses, with a pilaster every few tiles */
      const wc=k==='works'?['#2a1e18','#34261e','#40302a']:k==='dungeon'?['#191d2e','#22273c','#2e3450']:['#150f2a','#1d1638','#2a2050'], top=H+14;
      far.push([-30,-14,-11,W+60,top+14,2.5,wc[0]]);
      for(let x=-24;x<W+24;x+=12) far.push([x-1,-14,-8.6,2,top+14,0.9,wc[2]]);
      for(let y=5.5;y<top;y+=8) far.push([-30,y,-8.55,W+60,0.6,0.5,wc[1]]);
      const cog=(x,y,s,rate)=>{ const m=new T.Mesh(geo('w43CogW',()=>w43Cog(c.br,8)),MAT.vox); m.scale.setScalar(s); m.position.set(x,y,-7.9); world.add(m); critters.push({tick(dt,time){ m.rotation.z=time*rate; }}); };
      if(k==='works'){
        /* pipes, boilers, furnace doors, cogs that still turn, and rows of bulbs with nothing in them */
        far.push([-30,6.8,-8.4,W+60,0.5,0.5,'#8a6a2a'],[-30,10.4,-8.4,W+60,0.35,0.4,'#6a4e1c']);
        for(let x=-10;x<W+10;x+=7+R()*8) far.push([x,R()<0.5?7.3:-14,-8.35,0.45,R()<0.5?3.1:20.8,0.45,'#8a6a2a']);
        for(let x=6;x<W;x+=34+R()*22){ far.push([x,0.2,-8.5,5,5.4,1.3,'#6a4e1c'],[x-0.2,1.4,-8.55,5.4,0.4,1.4,c.br],[x-0.2,4,-8.55,5.4,0.4,1.4,c.br],[x+1.9,5.6,-8.3,1.2,1.2,0.9,'#8a6a2a']); S.glowFar.push([x+2,2.3,-7.18,1,1,0.06,'#ffb040']); }
        for(let x=22;x<W;x+=40+R()*24){ far.push([x-0.3,0.2,-8.45,3.6,2.9,0.5,'#1a1210']); S.glowFar.push([x+0.3,0.7,-7.93,2.4,1.6,0.06,'#ff7a2a']); for(let i=0;i<3;i++) far.push([x+0.7+i*0.8,0.7,-7.9,0.18,1.6,0.1,'#1a1210']); }
        for(let x=2;x<W;x+=6){ far.push([x,8.9,-7.8,0.08,1.5,0.08,c.k],[x-0.35,8.2,-8.15,0.7,0.8,0.7,c.glass]); }
        for(let x=14;x<W;x+=26+R()*20){ const s=2+R()*1.6; cog(x,4+R()*4,s,(R()<0.5?-1:1)*(0.5+R()*0.5)); cog(x+s*1.9,5.5+R()*2,s*0.6,0.9+R()*0.6); }
        for(let x=10;x<W;x+=30+R()*20) w43FarCage(S,x,5+R()*2.5,-7.2,0.9,top);
        S.addWeather('ember',{n:26,size:[0.06,0.06],vel:[0.2,0.9,0],cols:['#ff9a3d','#ffd27a']});
        S.addWeather('dust',{n:40,cols:['#c9b8a0','#8a7a62'],op:0.5});
      } else if(k==='dungeon'){
        /* arches, barred windows with a little of the eclipse coming through, chains, cages, chandeliers */
        let i=0;
        for(let x=-24;x<W+24;x+=12,i++){ far.push([x+2.2,-2,-8.52,7.6,8.5,0.2,'#0b0d16'],[x+3.2,6.5,-8.52,5.6,1.2,0.2,'#0b0d16']);
          if(i%2===0){ S.glowFar.push([x+5,9.4,-8.5,2,2.8,0.1,'#4a3a9a']); for(let b=0;b<3;b++) far.push([x+5.3+b*0.6,9.4,-8.38,0.16,2.8,0.1,c.k]); S.addShaft(x+6.6,1.5,-6.6,2.6,9,'#6a58c8',-0.5); }
          if(i%3===1) w43FarCage(S,x+6,3.5+R()*3,-7.3,0.9,top);
          else if(i%4===2) w43FarChand(far,x+6,8+R()*2,-7.2,1.1,top);
          if(R()<0.6) far.push([x+1.5+R()*9,2+R()*6,-7.6,0.12,top,0.12,c.k]); }
        S.addWeather('dust',{n:50,cols:['#8a96c0','#56607c'],op:0.5});
      } else {
        /* the well: chains, jars and slow cogs all the way up, and ink dripping */
        for(let y=5;y<H+6;y+=6+R()*5){ const x=3+R()*25; if(R()<0.6) w43FarCage(S,x,y,-7.3,0.9,5+R()*6); else w43FarChand(far,x,y,-7.2,1,5+R()*6); }
        for(let x=36;x<W;x+=14+R()*10) w43FarCage(S,x,H-11+R()*3,-7.3,0.9,14);
        for(let y=8;y<H;y+=16+R()*8) cog(4+R()*22,y,2+R()*1.5,(R()<0.5?-1:1)*(0.3+R()*0.3));
        for(let x=2;x<W;x+=4+R()*6) far.push([x,-14,-8.48,0.5+R()*0.8,top*(0.3+R()*0.7),0.1,'#0c0820']);
        S.addWeather('rain',{n:60,size:[0.05,0.4],vel:[0,-9,0],tilt:0,cols:['#3a2a6b','#5a3fa0'],op:0.8});
        S.addWeather('spore',{n:30,cols:['#8a5cf0','#b58cff']});
      }
    }
    w43Lights(S,R);
  },
  /* on the stone: a battlement along the back of every wall-walk, lamps with nothing in them, the Baron's banners,
     now and then a caged jar, candles under their snuffers, rubble, chain posts, and brass studs along the lip */
  decor(S,D,R){
    const r=R(), y=D.ty*8, c=w43C, k=TH.kind||'walls', out=k==='walls'||k==='roof';
    if(out&&D.x%2===0) put(S.near,w43Merlon(),D.x*8+4,y,(D.back+0.42)*8);
    if(r<0.045&&D.free(4)&&D.open) put(S.near,w43Lamp(),D.jx(),y,D.zb(2.4,4.6));
    else if(r<0.08&&D.free(4)&&D.open&&k!=='well') put(S.flora,w43Banner(),D.jx(),y,D.zb(2.6,4.8),0.3);
    else if(r<0.1&&D.free(3)&&D.open&&out){ const x=D.jx(), z=D.zb(2.4,4.6); put(S.near,w43Cage(),x,y,z); put(S.glow,w43Jar(),x,y,z); }
    else if(r<0.19) put(S.near,w43Candle(),D.jx(),y,D.zb(1.3,5));
    else if(r<0.27) put(S.near,dRock(pick(R,[c.s3,c.s2])),D.jx(),y,D.zb(1.2,5));
    else if(r<0.31) put(S.near,w43Post(),D.jx(),y,D.zb(1.4,5));
    else if(r<0.34&&(k==='works'||k==='well')) put(S.near,w43Cog(c.br,2.4,true),D.jx(),y,D.zb(1.5,4.8));
    else if(r<0.36&&k==='dungeon') put(S.near,dBones(),D.jx(),y,D.zb(1.3,5));
    const f=R();
    if(f<0.1) put(S.near,w43Stud(),D.jx(),y,D.zf());
    else if(f<0.14) put(S.near,[[-0.5,0,-0.5,1,1.3,1,c.wax],[-0.15,1.3,-0.15,0.3,0.4,0.3,c.k]],D.jx(),y,D.zf());
  }
};

/* ---------- the Glim ---------- */
/* A Glim: a sun spark the Baron has not caught, in a little brass lantern of its own making. It hangs where it is put,
   bobbing, and lights the dark round it; land on it and it bounces you up like a footstool. A Snuffer that hops within
   reach claps its cap over it, and the Glim goes dark for a few seconds (it still bears a bounce, if you can find it). */
function w43GlimCase(){ const d='#6a4e1c', b='#c79a3e'; return [[-2.6,-0.4,-2.6,5.2,0.6,5.2,b],[-2.6,4.6,-2.6,5.2,0.6,5.2,b],[-1.4,5.2,-1.4,2.8,0.8,2.8,d],[-0.5,6,-0.5,1,1,1,b],
  [-2.6,0.2,-2.6,0.6,4.4,0.6,d],[2,0.2,-2.6,0.6,4.4,0.6,d],[-2.6,0.2,2,0.6,4.4,0.6,d],[2,0.2,2,0.6,4.4,0.6,d]]; }
function w43GlimLit(){ return [[-1.8,0.4,-1.8,3.6,3.8,3.6,'#ffd23e'],[-1.2,0.8,-1.2,2.4,3,2.4,'#fff3a0'],[-1.1,2.4,1.85,0.7,0.9,0.12,'#6a3a00'],[0.4,2.4,1.85,0.7,0.9,0.12,'#6a3a00'],[-0.5,1.4,1.85,1,0.3,0.12,'#6a3a00']]; }
function w43GlimOut(){ return [[-1.8,0.4,-1.8,3.6,3.8,3.6,'#3a2f56'],[-1.1,2.4,1.85,0.7,0.5,0.12,'#8a7ab8'],[0.4,2.4,1.85,0.7,0.5,0.12,'#8a7ab8']]; }
defEnemy('bastionGlim',{w:1,h:0.8,fly:true,bouncy:true,harmless:true,noFreeze:true,solo:true,
  init(e,d){ e.oy=d.y; e.out=0; e.bump=0; },
  mesh(){ const g=new T.Group(), a=vmesh('w43GlimCase',w43GlimCase), l=vmesh('w43GlimLit',w43GlimLit,MAT.glow), o=vmesh('w43GlimOut',w43GlimOut); o.visible=false; g.add(a,l,o); g.userData.lit=l; g.userData.dark=o; return g; },
  tick(e,dt){ e.y=e.oy+Math.sin(e.t*2.2+e.x)*0.12; e.bump=Math.max(0,e.bump-dt);
    if(e.out>0) e.out-=dt;
    else for(const o of enemies) if(o.type==='bastionSnuff'&&!o.dead&&o.active&&Math.abs(o.x-e.x)<1.6&&Math.abs(o.y+0.9-e.y)<1.6){ e.out=4; if(onScreen(e)){ soundAt(e.x); sfx.dark(); puff(e.x,e.y+0.5,'#33265c',6,0.2,0.6); } break; } },
  bounced(e){ e.bump=0.25; sfx.bump(); if(e.out<=0) burst(e.x,e.y+0.4,'#ffe14d',5,3,0.1,0.3,true); },
  anim(e,m,dt,time){ const u=m.userData, lit=e.out<=0||(e.out<0.6&&((time*12|0)%2)); u.lit.visible=lit; u.dark.visible=!lit;
    const k=1+e.bump*0.8; m.scale.set(k,1/k,k); m.rotation.y=Math.sin(time*1.4+e.x)*0.4;
    if(lit) glowAt(e.x,e.y+0.4,0.6,0xffd66a,1.3,7); }});

/* ---------- Baron Blackout, the world's boss ---------- */
/* Baron Blackout: a tall hat, a cloak like a closed umbrella, two lamp-yellow eyes, and the snuffer he puts lights out
   with, riding a thundercloud of his own */
function w43bBaron(){ const k='#1c1233',c='#3a2a6b',cl='#5a3fa0',g='#ffc928',e='#ffe14d'; return [
  [-3.4,1,-2.8,6.8,6.4,5.6,c],[-4,1,-3.2,8,2.4,6.4,c],[-4.4,0.4,-3.4,8.8,1.2,6.8,cl],[-2.6,7.4,-2.2,5.2,1,4.4,c],
  [-2.6,5.2,2.8,5.2,2.6,0.3,k],[-2,5.8,3.1,1.5,1.4,0.15,e],[0.5,5.8,3.1,1.5,1.4,0.15,e],[-1.5,6.2,3.25,0.5,0.6,0.1,WHITE],[1,6.2,3.25,0.5,0.6,0.1,WHITE],[0.3,5.6,3.3,1.9,1.8,0.08,g],
  [-1.6,3.2,2.8,3.2,1.2,0.3,k],[-1.2,3.5,3.1,0.6,0.6,0.15,WHITE],[-0.3,3.5,3.1,0.6,0.6,0.15,WHITE],[0.6,3.5,3.1,0.6,0.6,0.15,WHITE],
  [-0.4,1.4,2.8,0.8,1.4,0.2,g],[-3.4,7.6,-3,6.8,0.8,1.2,'#e8384f'],
  [-3.8,8.4,-3.2,7.6,0.7,6.4,k],[-2.6,9.1,-2.2,5.2,4.6,4.4,k],[-2.7,9.6,-2.3,5.4,0.9,4.6,g],[-2.2,13.7,-1.8,4.4,0.5,3.6,'#2c2447'],
  [-5.2,3,-0.8,1.8,3.4,1.6,c],[3.4,3,-0.8,1.8,3.4,1.6,c],[-5.4,2,-0.9,2.2,1.2,1.8,WHITE],[3.2,2,-0.9,2.2,1.2,1.8,WHITE]]; }
function w43bSnuffer(){ const g='#ffc928',d='#c98a00'; return [[-0.4,0,-0.4,0.8,9,0.8,'#8a5a2b'],[-0.4,9,-0.4,3.2,0.8,0.8,g],[2,6.6,-1,2.4,2.6,2,g],[1.6,6,-1.4,3.2,0.8,2.8,d],[2.6,9,-0.4,1.2,0.8,0.8,g]]; }
function w43bCloud(){ const c='#2c2447',l='#4a3f6b'; return [[-6,0,-3.4,12,2.6,6.8,c],[-4.4,2.6,-2.6,8.8,1.4,5.2,c],[-7.2,0.6,-2.4,1.6,1.6,4.8,l],[5.6,0.6,-2.4,1.6,1.6,4.8,l],[-5,-0.8,-2.6,10,0.8,5.2,l]]; }
/* He hangs on his cloud out of reach, drifting after the hero and dropping balls of dark. Between times he does one of
   his tricks, by turns: a downpour of dark; later the snuffer, which puts out every light in the place for a few
   seconds; last of all, bolts called down in a row where the sparks on the floor show. And every other turn he cannot
   resist a swoop to gloat: he shivers up there (the tell), then dives and skims the floor the length of the arena,
   to be jumped, and lands beyond the hero winded and low, seeing stars: stomp him then. A stomp sends him back up. */
defBoss('baron','Baron Blackout','Baron Blackout tumbles off his cloud and into the storm, his snuffer after him. One rogue fewer, and the Bastion\'s lights are lit again.',{
  tune:'bastionBaron',
  init(e,d){ bossInit(e,d); e.w=2.3; e.h=2.7; e.st='drift'; e.stT=1.6; e.y=8.4; e.orb=1.2; e.dir=-1; e.dark=0; e.c0=0; e.sx=0; e.ex=0; e.sy=0; e.spiky=false; },
  mesh(){ const g=new T.Group(), m=vmesh('w43Baron',w43bBaron), c=vmesh('w43BaronCloud',w43bCloud), s=vmesh('w43BaronSnuffer',w43bSnuffer); m.scale.setScalar(2.1); c.scale.setScalar(2.1); s.scale.setScalar(2.1); m.position.y=0.5; s.position.set(1.5,0.9,0.4); g.add(c,m,s); Object.assign(g.userData,{man:m,cloud:c,snuf:s}); return g; },
  box:e=>[e.y+0.4,e.h],
  tick(e,dt){ const p=player, rage=(e.hp0-e.hp)/e.hp0, mood=rage<0.3?0:rage<0.6?1:2; e.inv=Math.max(0,e.inv-dt); e.stT-=dt; e.dark=Math.max(0,e.dark-dt);
    const orb=(x,vx)=>{ throwAt(x,e.y+0.2,vx,-1,mDarkOrb,'dorb',{g:15,r:0.36,glow:true,col:'#8a5cf0'}); soundAt(e.x); sfx.spit(); };
    if(e.st==='walk') e.st='drift';
    if(e.st==='drift'){ e.dir=p.x<e.x?-1:1; e.x+=clamp(p.x-e.x,-1,1)*(2.6+rage*2)*dt; e.x=clamp(e.x,e.x0+1,e.x1-1); e.y+=(8.4-e.y)*Math.min(1,dt*3);
      e.orb-=dt; if(e.orb<=0&&!p.dead){ e.orb=1.3-rage*0.45; orb(e.x,clamp((p.x-e.x)*0.5,-3,3)); }
      if(e.stT<=0){ const turn=e.n++, k=(turn>>1)%(mood+1);
        if(turn&1){ e.st='aim'; e.stT=0.8; soundAt(e.x); sfx.ghost(); }
        else if(k===0){ e.st='pour'; e.stT=1.6; e.orb=0; }
        else if(k===1){ e.st='snuff'; e.stT=0.9; sfx.dark(); }
        else { e.st='call'; e.stT=1; e.c0=p.x; sfx.bleep(); } } }
    else if(e.st==='pour'){ e.x+=clamp(p.x-e.x,-1,1)*(3.2+rage*2)*dt; e.x=clamp(e.x,e.x0+1,e.x1-1); e.orb-=dt;
      if(e.orb<=0&&!p.dead){ e.orb=0.32; orb(e.x+(Math.random()-0.5)*1.6,(Math.random()-0.5)*4); }
      if(e.stT<=0){ e.st='drift'; e.stT=1.2; } }
    else if(e.st==='snuff'){ if(e.stT<=0){ e.dark=6; e.st='drift'; e.stT=1.6; } }
    else if(e.st==='call'){ for(let i=-2;i<=2;i++){ const c=e.c0+i*3.2; if(c>e.x0&&c<e.x1&&Math.random()<dt*30) spawnPart(c+(Math.random()-0.5)*0.5,2.1,0.2,'#b58cff',0,2+Math.random()*2,0,0.3,0.1,0,true); }
      if(e.stT<=0){ for(let i=-2;i<=2;i++){ const c=e.c0+i*3.2; if(c>e.x0&&c<e.x1) throwAt(c,11.5,0,-16,mDarkOrb,'dorb',{g:0,r:0.36,glow:true,col:'#8a5cf0',scale:1.4}); } sfx.zap(); flash(0.2); e.st='drift'; e.stT=1.5; } }
    else if(e.st==='aim'){ if(e.stT<=0){ e.st='swoop'; e.stT=0; e.sx=e.x; e.ex=clamp(p.x+(p.x-e.x>0?1:-1)*5,e.x0+1,e.x1-1); e.sy=e.y; soundAt(e.x); sfx.dark(); } }
    else if(e.st==='swoop'){ const u=Math.min(1,-e.stT/(1.5-rage*0.3)), k=2*u-1; e.x=lerp(e.sx,e.ex,u); e.y=1.7+(e.sy-1.7)*k*k*(u<0.5?1:0.2); if(u>=1){ e.st='tired'; e.stT=2.4-rage*0.6; } }
    else if(e.st==='tired'){ e.y+=(1.6-e.y)*Math.min(1,dt*6); if(e.stT<=0){ e.st='drift'; e.stT=1.6-rage*0.5; } }
    bossDark=e.dark>0?Math.min(1,e.dark,(6-e.dark)*2):0; },
  hurt(e){ e.st='drift'; e.stT=1.6; e.dark=Math.min(e.dark,0.5); },
  down(e){ e.dark=0; bossDark=0; },
  anim(e,m,dt,time){ const u=m.userData; m.position.y=e.y+(e.st==='tired'?0:Math.sin(time*3)*0.14); u.man.rotation.y=(player.x>e.x?1:-1)*0.5; u.man.rotation.z=e.st==='tired'?Math.sin(time*8)*0.14:e.st==='aim'?Math.sin(time*40)*0.06:0;
    u.snuf.rotation.z=e.st==='snuff'?-1.2+Math.sin(time*20)*0.1:e.st==='call'?0.9:-0.2; u.cloud.rotation.y=Math.sin(time*1.3)*0.1;
    if(e.st==='tired') bossStars(e,time); else if(Math.random()<dt*8) spawnPart(e.x+(Math.random()-0.5)*2.4,e.y+0.3,0.2,'#4a3f6b',0,-0.8,0,0.5,0.14,-0.5);
    bossBlink(e,m,time); }});

/* ---------- the levels ---------- */
/* 43-1: The Eclipse Walls. Out along the battlements under the black sun, to meet what lives here: Glims, the sparks
   the Baron has not caught, hung over the gaps in the walls to bounce across, and Snuffers that hop over and put them
   out. Beams on the clock along the wall-walk, stampers, a cannon, and a chain to swing on over the storm. */
function w43l1(){
  const B=LevelBuilder(272,'bastion');
  B.room(0,241).room(246,271,0,15,true);
  B.ground(0,30).ground(36,60).ground(73,99).ground(112,175).ground(188,245);
  B.sign(4,'The Baron\'s walls. Not a lamp lit for miles: only his jars of stolen sun, and the Glims he has not caught.');
  B.coins(8,3,3).row(12,5,'?M?').enemy('bones',19);
  B.sign(23,'A Glim! Land on it and it bounces you on. Snuffers hop over and put Glims out: they still bounce.');
  B.enemy('bastionSnuff',27,2,{span:1.5}).enemy('bastionGlim',33,3).coins(32,6,3);
  /* beams on the clock along the wall-walk */
  B.laser(43,9,'d',7,3,0,{duty:0.42}).laser(48,9,'d',7,3,1.5,{duty:0.42}).coins(44,3,4);
  B.row(52,5,'B?B').enemy('bastionSnuff',57,2,{span:1.5});
  /* the first wide gap: three Glims, the first drop over the middle one, and for Pip coins high over it all */
  B.enemy('bastionGlim',63,3).enemy('bastionGlim',66.5,4).enemy('bastionGlim',70,3).drop(66.5,8).coins(61,12,11);
  B.row(77,5,'?B?').enemy('bones',82);
  /* for Blorp: a wall hung over the lane, too tall to jump, coins on top */
  B.fill(86,6,86,13,HARD).coinCol(86,14,2);
  B.fill(92,2,92,2,HARD).cannon(92,3,3.4).enemy('bastionSnuff',96,2,{span:1.5});
  /* a chain over the storm */
  B.sign(97,'Grab the chain\'s ring in the air, and jump to let go.').vine(105,10,6).coins(102,8,2).coins(108,8,2);
  B.checkpoint(116).row(120,5,'?M?').coins(124,3,3);
  /* stampers on the wall-walk, a Snuffer between them */
  B.enemy('clonk',130,8).enemy('bastionSnuff',134,2,{span:1.5}).enemy('clonk',138,8).coins(131,3,2).coins(137,3,2);
  /* the second drop: a Glim by a step of the tower wall and a grating high over it, and a Snuffer that will not leave it be */
  B.fill(146,2,147,5,HARD).row(148,9,'==').enemy('bastionGlim',143,5).enemy('bastionSnuff',141,2,{span:1.5}).drop(148.5,10);
  /* for Pogo: a grating too high to jump to */
  B.row(154,9,'===').coins(154,10,3);
  B.row(157,5,'BLB').enemy('bones',162);
  /* for Tumble: a cracked wall into a little store */
  B.fill(165,2,169,4,HARD).clear(166,2,168,3).cracked(165,2,165,3).coinBox(166,2,168,3);
  B.laser(171,9,'d',7,3,0.8,{duty:0.42}).coins(170,6,3);
  /* two lamps that swing, over the gap */
  B.plat(178,3,3,'s',5,1.3).plat(183,3,3,'s',5,1.3,1.6).coins(179,6,2).coins(184,6,2);
  B.row(192,5,'?B?').enemy('bastionSnuff',196,2,{span:1.5});
  B.warp(200,2,'in').enemy('bones',205).enemy('bastionGlim',209,5).warp(213,3,'out',true);
  B.stairs(216,4).fill(220,2,220,5,HARD);
  B.goal(222);
  /* the lamp store: a cage of Glims to climb by, and the third drop at the top */
  B.fill(242,2,245,15,GROUND).ground(246,271).fill(246,2,246,15,HARD).fill(271,2,271,15,HARD);
  B.warp(248,2,'in',true).warp(267,2,'out').coinBox(252,3,255,4);
  B.enemy('bastionGlim',258,4).row(260,7,'==').enemy('bastionGlim',263,9).row(260,12,'===').drop(261,13).coins(264,4,2);
  return B.L;
}
/* 43-2: The Lamp Works. Down among the furnaces, where the Baron's men blew every bulb. The red and blue blocks turn
   over on the works' clock, and they show only where a light falls on them: stepping stones over the pit, a stair to
   the high store, and a gallery of beams that take turns with them. Belts that run against you, with stampers over
   them. The sun form shines further than anyone, and there is a sunbloom in the first block. */
function w43l2(){
  const B=LevelBuilder(272,'bastion');
  B.room(0,241).room(246,271,0,15,true).set('dark',0.62).set('lightR',4.4).beat(2.4);
  B.ground(0,38).ground(60,112).ground(122,245);
  B.sign(4,'The lamp works, every bulb blown. A sunbloom shines further in the dark than anyone.');
  B.row(9,5,'?O?').coins(14,3,3).enemy('bastionSnuff',20,2,{span:1.5});
  /* a belt toward the pit, under two stampers */
  B.sign(23,'Stampers drop as you pass under. Their tops are safe to ride.');
  B.conveyor(25,34,1,1).enemy('clonk',28,8).enemy('clonk',32,8).coins(27,3,2);
  /* stepping stones on the clock, a hard perch between, and the first drop over the perch */
  B.sign(36,'Red and blue turn over on the clock: three ticks, then go. Your own light shows them.');
  B.row(40,3,'RR').row(44,4,'UU').fill(48,5,49,5,HARD).row(52,4,'UU').row(56,3,'RR').drop(48.5,9).coins(48,7,2);
  /* for Pogo: a grating seven up, with coins */
  B.row(64,7,'===').coins(64,8,3);
  B.enemy('bones',67).row(70,5,'B?B');
  /* the gallery: red beams and blue beams by turns, four tiles apart. Stand between, and go as the next one goes out */
  B.sign(72,'Beams that keep the clock: red, then blue. Wait between them.');
  B.fill(75,11,96,15,HARD);
  B.laser(78,10,'d',8,0,0,{sw:'red'}).laser(82,10,'d',8,0,0,{sw:'blue'}).laser(86,10,'d',8,0,0,{sw:'red'}).laser(90,10,'d',8,0,0,{sw:'blue'}).laser(94,10,'d',8,0,0,{sw:'red'});
  B.coins(79,3,2).coins(87,3,2).coins(91,3,2);
  B.checkpoint(101).row(105,5,'?O?').coins(108,3,3);
  /* a gap with a Glim to bounce over it; for Pip, coins high over it */
  B.enemy('bastionGlim',117,3.5).coins(113,10,8);
  /* for Rocko: coins on a bed of spikes, short enough to jump */
  B.spikes(126,128).coins(126,3,3).enemy('bastionSnuff',131,2,{span:1.5});
  /* the belt hall: a long belt running back at you, with stampers over it */
  B.conveyor(136,160,1,-1).enemy('clonk',141,9).enemy('clonk',147,9).enemy('clonk',153,9).coins(143,3,3).coins(155,3,2);
  /* the high store: a stair of red and blue up to the second drop, one step a turn */
  B.row(164,3,'RR').row(167,5,'UU').row(170,7,'RR').row(173,9,'UU').row(176,11,'RR').drop(177,14).coins(173,11,2);
  /* for Blorp: a wall hung over the lane, too tall to jump, coins on top */
  B.fill(182,6,182,12,HARD).coinCol(182,13,2);
  B.row(186,5,'?L?').enemy('bastionSnuff',190,2,{span:1.5});
  /* for Tumble: a cracked wall into a little store */
  B.fill(194,2,198,4,HARD).clear(195,2,197,3).cracked(194,2,194,3).coinBox(195,2,197,3);
  B.warp(203,2,'in').enemy('bones',208).warp(213,3,'out',true).coins(209,5,3);
  B.goal(222);
  /* the fuse room: the third drop at the end of a belt, under a stamper */
  B.fill(242,2,245,15,GROUND).fill(246,2,246,15,HARD).fill(271,2,271,15,HARD);
  B.warp(248,2,'in',true).warp(267,2,'out').conveyor(252,263,1,-1).enemy('clonk',257,9).drop(262,3).coins(253,3,3).row(258,6,'?i?');
  return B.L;
}
/* 43-3: The Dungeons. Darker than anywhere yet, and the darkness is the puzzle: a block of cells where only some doors
   lead on, Glims hung over the pits to see by and to bounce on, and Snuffers that hop up and put them out. Firebars
   light their own way round; the key to the dungeon gate hangs over a grating, and the last drop is in a cellar under
   a cracked lid. */
function w43l3(){
  const B=LevelBuilder(250,'bastion');
  B.set('dark',0.76).set('lightR',4.2);
  B.ground(0,58).ground(71,157).ground(172,249);
  B.sign(4,'The dungeons. Glims light the dark, until a Snuffer gets to them.');
  B.row(10,5,'?O?').coins(15,3,3).enemy('bastionSnuff',20,2,{span:1.5});
  /* the cells: a wall to the sky, two floors, and doors. Not every door goes on */
  B.sign(24,'The cells. Press {down} at a door. Not every door goes on.');
  B.fill(30,2,30,15,HARD).fill(50,2,50,15,HARD).fill(31,7,49,7,HARD);
  B.door(27,2,'w43a').door(32,2,'w43a');
  B.enemy('bones',41).coins(35,2,2).door(38,2,'w43b').door(46,2,'w43c').door(22,2,'w43c',true);
  B.door(34,8,'w43b').coins(37,8,3).drop(42,9).enemy('bastionSnuff',44,8,{span:1.5}).door(47,8,'w43d').door(53,2,'w43d');
  /* a pit, Glims either side of a pillar, and a Snuffer on the pillar that will not leave them be; for Pip, coins high */
  B.fill(64,0,65,2,HARD).enemy('bastionSnuff',64.5,3,{span:0.3}).enemy('bastionGlim',61.5,4).enemy('bastionGlim',68,4).coins(59,11,11);
  /* firebars, which at least bring their own light */
  B.firebar(80,6,4,1.6).enemy('bones',86).firebar(92,6,4,-1.6,1.5).coins(85,3,3);
  B.checkpoint(100).row(104,5,'?M?');
  /* the key over the grating: bounce up from the Glim, if the Snuffer has not put it out (it bounces you all the same) */
  B.enemy('bastionSnuff',112,2,{span:1.5}).enemy('bastionGlim',114.5,4.5).row(117,8,'====').key(119,9).coins(117,10,2);
  /* beams on the clock, and the gate */
  B.laser(126,9,'d',7,3,0,{duty:0.45}).laser(132,9,'d',7,3,1.5,{duty:0.45}).coins(128,3,3);
  B.sign(137,'The dungeon gate is locked. The key is back over the grating.');
  B.locks(140,2,140,4).fill(140,5,140,15,HARD);
  /* for Rocko: coins on a short bed of spikes; for Pogo, a grating seven up */
  B.spikes(144,146).coins(144,3,3).row(149,7,'===').coins(149,8,3).row(152,6,'I');
  /* the long pit, three Glims across, and the second drop high over the middle one */
  B.enemy('bastionGlim',161,3.5).enemy('bastionGlim',165,4.5).enemy('bastionGlim',169,3.5).drop(165,9).coins(160,12,12);
  /* for Blorp: a wall hung over the lane, too tall to jump, coins on top */
  B.fill(178,6,178,13,HARD).coinCol(178,14,2);
  /* the cellar: pound through the cracked lid for the third drop, and out by the pipe */
  B.stairs(183,4).fill(187,2,206,6,HARD).clear(188,2,205,5).cracked(192,6,193,6);
  B.sign(190,'A cracked lid! Press {down} in the air to pound through it.',7);
  B.drop(203,2).coins(195,2,4).warp(199,2,'w43e').warp(212,2,'w43e',true).enemy('bastionSnuff',196,7,{span:1.5});
  B.row(216,5,'?B?').enemy('bones',220);
  B.goal(226);
  return B.L;
}
/* 43-4: The Ink Well. A shaft up through the bastion, floor over floor, and the ink climbing it behind you from the
   start. Each floor has a hole at one end to climb through: by gratings, by a Glim, by kicking up a chimney. Beams
   through the boards, stampers, a Snuffer in every corner, a cracked cupboard in the wall for the sun form's dash,
   and a pipe to a dry store. The flag is on the top floor, under the roof. */
function w43l4(){
  const B=LevelBuilder(68,'bastion',64);
  B.room(0,39,0,63).room(44,67,0,15,true).set('dark',0.6).set('lightR',4.6).rise(0.18,48,12);
  B.fill(0,0,1,63,GROUND).fill(34,0,67,63,GROUND).ground(2,33).clear(46,2,65,13);
  /* the floors: holes at the right end, then the left, by turns; and two gratings up through each hole */
  const up=(s,right)=>{ if(right) B.fill(2,s+7,27,s+7,GROUND).row(28,s+2,'===').row(31,s+5,'===');
    else B.fill(8,s+7,33,s+7,GROUND).row(5,s+2,'===').row(2,s+5,'==='); };
  /* the bottom, first under */
  up(2,true);
  B.sign(4,'The ink is rising! Climb, and do not stop.');
  B.row(8,5,'?M?').coins(12,2,3).enemy('bastionSnuff',17,2,{span:1.5});
  /* the first floor, leftward: beams through the boards, a short bed of spikes (coins on it for Rocko), and the pipe to the store */
  up(10,false);
  B.laser(26,16,'d',5,3,0,{duty:0.45}).laser(14,16,'d',5,3,1.5,{duty:0.45}).spikes(18,19,10).coins(18,11,2).warp(21,2,'w43f',false,10).enemy('bastionSnuff',10,10,{span:1.5});
  /* the second floor, rightward: spikes under Glims, the first drop over them */
  up(18,true);
  B.spikes(11,19,18).enemy('bastionGlim',12,20).enemy('bastionGlim',15.5,20.5).enemy('bastionGlim',19,20).drop(15.5,23).coins(4,18,3);
  /* the third floor, leftward: the halfway flag, a sunbloom, and a cracked cupboard for the sun form, whose top is the step up */
  B.fill(8,33,33,33,GROUND).row(2,31,'===');
  B.checkpoint(24,26).row(15,29,'?O?').enemy('bones',11,26);
  B.fill(2,26,7,28,HARD).clear(2,26,6,27).cracked(7,26,7,27).drop(3,26,'sun').coins(4,26,2);
  /* the fourth floor, rightward: stampers, and a chimney to kick up instead of gratings */
  B.fill(2,41,29,41,GROUND).enemy('clonk',12,39).enemy('clonk',20,39).coins(15,34,4).fill(30,35,30,41,HARD).coinCol(32,36,4);
  B.sign(24,'Kick from wall to wall to climb the chimney.',34);
  /* the fifth floor, leftward: a cannon, a Snuffer, a Glim over the hole */
  up(42,false);
  B.cannon(28,42,3.6).enemy('bastionSnuff',18,42,{span:2}).row(12,45,'?B?').enemy('bastionGlim',5,46);
  /* the top floor, under the roof: for Pogo, a grating seven up; the flag */
  B.row(26,55,'===').coins(26,56,3).coins(8,51,3);
  B.goal(14,50);
  /* the dry store: the third drop, and a life */
  B.warp(48,2,'w43f',true).row(52,5,'?L?').stairs(56,3).fill(59,2,62,4,HARD).drop(61,6).coins(56,6,2).warp(63,2,'w43g');
  B.warp(24,2,'w43g',true,10);
  return B.L;
}
/* 43-5: The Baron's Roof. Out on the leads under the eclipse, in the storm: a chain over the drop, beams and a cannon,
   Glims round a Snuffer's pillar, stampers, crumbling ledges with a Zappy over them, and a chimney with a cracked
   pot. Then in under the gate of his tower, where Baron Blackout rides his thundercloud. */
function w43l5(){
  const B=LevelBuilder(206,'bastion');
  B.ground(0,26).ground(39,70).ground(83,111).ground(125,205);
  B.sign(3,'The Baron\'s roof. He is waiting at the top of his tower.');
  B.row(9,5,'?O?').coins(14,3,3).enemy('bastionSnuff',20,2,{span:1.5});
  /* a chain over the drop, the first drop on its swing; for Pip, coins high over it */
  B.vine(32,10,6).coins(26,13,12).drop(42,4);
  /* beams and a cannon */
  B.laser(46,9,'d',7,2.8,0,{duty:0.45}).laser(51,9,'d',7,2.8,1.4,{duty:0.45}).coins(47,3,4);
  B.cannon(57,2,3.2).enemy('bones',62).row(64,5,'?B?');
  /* a Snuffer's pillar in the gap, a Glim either side */
  B.fill(76,0,77,2,HARD).enemy('bastionSnuff',76.5,3,{span:0.3}).enemy('bastionGlim',73.5,4).enemy('bastionGlim',80,4);
  B.checkpoint(88).row(92,5,'?M?');
  /* stampers, and a Snuffer between them */
  B.enemy('clonk',99,8).enemy('bastionSnuff',103,2,{span:1.5}).enemy('clonk',107,8).coins(100,3,2).coins(106,3,2);
  /* crumbling ledges over the drop, a Zappy over them, and the second drop high over the middle one */
  B.fall(113,3,2).fall(117,4,2).fall(121,3,2).enemy('zappy',117,11,{rx:4}).drop(118,9);
  /* a chimney with a cracked pot: pound in for the third drop, and out by the side */
  B.fill(130,2,136,5,HARD).clear(131,2,135,4).clear(136,2,136,3).cracked(133,5,133,5).drop(132,2).coins(133,2,2);
  /* for Pogo: a grating seven up; for Blorp, a wall hung over the lane */
  B.row(140,7,'===').coins(140,8,3).fill(146,6,146,13,HARD).coinCol(146,14,2);
  B.row(150,5,'?L?');
  B.sign(153,'Baron Blackout! Jump his swoop, and stomp him while he sees stars.');
  /* the tower top: in under the gate, stone to the sky at the far end */
  B.fill(158,5,158,15,HARD).fill(192,2,205,15,HARD);
  B.boss(184,160,190,18,'baron');
  return B.L;
}

/* ---------- the island on the map ---------- */
/* the Baron's tower: black stone banded in brass, a cage at the top with the stolen sun in it */
function w43MapTower(){ const c=w43C, b=[[-10,0,-10,20,3,20,c.s],[-8,3,-8,16,2,16,c.s2],[-6.5,5,-6.5,13,22,13,c.s],[-7,13,-7,14,1.2,14,c.br],[-7,22,-7,14,1.2,14,c.br],[-8,27,-8,16,2.4,16,c.s2],
    [-1.5,5,6.5,3,5,0.3,c.k],[-1.2,16,6.5,2.4,3.4,0.3,c.k],[-6.2,8,6.6,2.4,7,0.2,c.v],[3.8,8,6.6,2.4,7,0.2,c.v],
    [-4.6,38.4,-4.6,9.2,1.2,9.2,c.br],[-3,39.6,-3,6,1.2,6,c.brD],[-0.6,40.8,-0.6,1.2,2.4,1.2,c.brL]];
  for(const q of [[-8,-8],[4.5,-8],[-8,4.5],[4.5,4.5],[-1.75,-8],[-1.75,4.5],[-8,-1.75],[4.5,-1.75]]) b.push([q[0],29.4,q[1],3.5,2.4,3.5,c.s]);
  for(const q of [[-4.4,-4.4],[3.4,-4.4],[-4.4,3.4],[3.4,3.4],[-0.5,3.4],[-0.5,-4.4],[-4.4,-0.5],[3.4,-0.5]]) b.push([q[0],29.4,q[1],1,9,1,c.br]);
  return b; }
function w43MapSun(){ return [[-2.6,31,-2.6,5.2,5.2,5.2,'#ffd23e'],[-2,30.4,-2,4,6.4,4,'#ffe680'],[-3.2,31.8,-2,6.4,3.6,4,'#ffd23e'],[-2,31.8,-3.2,4,3.6,6.4,'#ffd23e']]; }
function w43MapCloud(){ return [[-9,0,-5,18,4,10,'#3a2f60'],[-6,4,-4,12,3,8,'#4a3f78'],[-11,1,-3,4,2.4,6,'#2e2452'],[7,1,-3,4,2.4,6,'#2e2452'],[-7,-1,-4,14,1,8,'#2e2452']]; }
function w43MapBolt(){ return [[-0.4,-3.2,4,1.6,3,1,'#fff3a0'],[-1.6,-5.8,4,1.6,3,1,'#ffe14d'],[-0.5,-8.6,4,1.4,3.2,1,'#fff3a0']]; }
defWorld({n:43,name:'Blackout Bastion',theme:'bastion',levels:[w43l1,w43l2,w43l3,w43l4,w43l5],
  map:{
    /* black and violet flagstones, afloat */
    ground:(h,p)=>[p<0.22?['#5e5886','#58527e']:['#4a4468','#443e60'],['#2e2846','#28223e']],
    pond:['#5a3fa0','#3a2a6b','#1d1830'],
    under:['#2a2444','#1c1730','#110d20'],
    scatter(M,c){ const r=c.r;
      if(r<0.07&&c.clear(1.8)) M.put(M.land,w43Lamp(),c.x,c.y,c.z,0.62);
      else if(r<0.11&&c.clear(1.6)){ M.put(M.land,w43Cage(),c.x,c.y,c.z,0.7); M.put(M.glow,w43Jar(),c.x,c.y,c.z,0.7); if(c.r2<0.6) M.lamp(c.x,c.y+0.9,c.z+0.3,0xffd27a,1.1,5); }
      else if(r<0.16&&c.clear(2)) M.put(M.flora,w43Banner(),c.x,c.y,c.z,0.6,0.3);
      else if(r<0.27) M.put(M.land,w43Merlon(),c.x,c.y,c.z,0.7);
      else if(r<0.37) M.put(M.land,w43Candle(),c.x,c.y,c.z,0.8);
      else if(r<0.45) M.put(M.land,dRock('#5e5886'),c.x,c.y,c.z,0.8);
      if(r>0.93) M.mote({kind:2,x:c.x,y:c.y+0.6+c.r2,z:c.z,col:'#b58cff',size:0.05,rate:0.4}); },
    /* the Baron's tower with the caged sun at its top, and over it a thundercloud that will not go away */
    landmark(M,x,y,z){
      M.put(M.land,w43MapTower(),x,y,z,1); M.put(M.glow,w43MapSun(),x,y,z,1); M.lamp(x,y+4.3,z+0.9,0xffd27a,1.8,9);
      M.bob(M.part(w43MapCloud(),x,y+6.7,z,1,MAT.soft),0.12,0.9,0.03);
      M.blink(M.bob(M.part(w43MapBolt(),x,y+6.7,z,1,MAT.glow),0.12,0.9),1); }
  }});
