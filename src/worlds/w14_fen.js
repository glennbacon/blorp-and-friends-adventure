/* ================= World 14: Firefly Fen ================= */
/* A swamp, from dusk into night. Cypresses stand on stilts of root with moss hanging from them, mist lies on water
   that is dark, still and a strong mirror, and a huge moon sits low in it twice. The ground is low and wet: lily pads
   that sink, lily scales that tip, boardwalks, rotten logs, mud that holds on to your feet, mangrove roots to swing
   from, swamp gas that lifts you to the high walks, and punts poled along on hidden rails through the mist. The water
   itself is safe to fall in. It gets darker level by level: by the third, lanterns, glowing caps, Wisps and the hero
   himself are what there is to see by. King Croak keeps court on the pond at the end of it. */

/* ---------- the tune ---------- */
/* @song */
/* A minor, a slow shuffle with a heavy swing. A jaw harp (a square wave through a filter that snaps shut) twangs a
   tune that keeps coming back to its first note; a banjo chanks on the off-beats; an upright bass rocks between the
   root and the fifth below; a pad hangs far back in the room; wood block and two congas keep time. The middle eight
   lifts to C and G in longer notes, and E7 drags it home. */
SONGS.fen=(()=>{
  const h='A4 . C5 A4 E5 - D5 C5  A4 - G4 A4 . . E4 G4  A4 . D5 A4 F5 - E5 D5  D5 - C5 D5 . . A4 C5 ';
  const a=h+'E5 . E5 D5 C5 - A4 .  C5 . D5 Eb5 E5 - . .  E5 . D5 B4 G#4 - B4 .  E4 - G#4 B4 D5 - E5 . ';
  const a2=h+'F5 . F5 E5 C5 - A4 .  B4 . D5 B4 G#4 - E4 .  A4 . C5 E5 A5 - E5 C5  A4 - - - . . E4 G4 ';
  const b='G5 - - E5 C5 - E5 .  G5 - E5 - C5 - - .  G5 - - D5 B4 - D5 .  G5 - D5 - B4 - - .  F5 - - D5 A4 - D5 .  F5 . E5 D5 A4 - F4 .  E4 . G#4 . B4 . E5 .  D5 - B4 - G#4 E4 G#4 B4 ';
  const ch='Am Am Dm Dm Am Am E7 E7  Am Am Dm Dm F E7 Am Am  C C G G Dm Dm E E7  Am Am Dm Dm F E7 Am Am';
  const d='k . w r b . w c ', d2='k r w c b b w r ';
  return song({key:'A minor',bpm:104,sw:0.22,ec:0.5,fb:0.26},
    [{w:'square',v:0.05,lp:[11,1.3],q:7,g:0.8,e:1,r:0.2,pan:-0.1},a+a2+b+a2],
    [{w:'triangle',v:0.06,h:2,g:0.35,lp:[6,1.5],pan:0.35},musChord(ch,8,'. x . . x . . x','A3')],
    [{w:'sawtooth',v:0.012,s:0.9,a:0.25,g:1,lp:[2,3.5],r:0.9,pan:-0.3},musChord(ch,8,'x - - - - - - -','E3')],
    [{w:'triangle',v:0.24,g:0.85,lp:[5,1.6]},musArp(ch,8,'1 - . 5_ 1 . 5 5','E2')],
    [{dr:1,v:0.8},(d+d2).repeat(3)+d+'k c w c b b c c '+(d+d2).repeat(3)+d+'k . c c b c bw bw ']);
})();
/* @endsong */

/* ---------- models ---------- */
/* a cypress on stilts of root, flat-topped, with moss hanging from it. c: [bark, dark bark, three greens, moss] */
function w14Cypress(R,c){ const t=c[0], d=c[1], b=[], h=14+((R()*8)|0), flip=R()<0.5?-1:1;
  for(const q of [[-3.4,-0.6],[3,-1],[-1.6,2.4],[1.8,2.2],[0.4,-3]]) b.push([q[0]-0.6,0,q[1]-0.6,1.2,3.2,1.2,d],[q[0]*0.55-0.65,3,q[1]*0.55-0.65,1.3,2.2,1.3,t]);
  b.push([-1.6,4.6,-1.6,3.2,2,3.2,d],[-1.2,6.6,-1.2,2.4,h-6.6,2.4,t],[flip>0?1:-5,h-5,-0.5,4,1,1,d]);
  b.push([-7,h,-6,14,2.4,12,c[2]],[-9,h+2.4,-7,18,2.6,14,c[3]],[-6,h+5,-5,12,2.2,10,c[4]],[-3,h+7.2,-3,7,1.4,6,c[2]]);
  for(let i=0;i<7;i++){ const x=-8+R()*15, z=-5+R()*11, l=2+R()*4.5; b.push([x,h+2.4-l,z,0.7,l,0.7,c[5]]); }
  return b; }
/* a mangrove: arching roots and a low round crown */
function w14Mangrove(R,c){ const t=c[0], d=c[1], b=[];
  for(const q of [[-4,0],[3.4,0.6],[-1.4,3],[1.6,-2.6],[-3,-2.4]]) b.push([q[0]-0.5,0,q[1]-0.5,1,4,1,d],[Math.min(q[0],q[0]*0.4)-0.5,3.6,q[1]*0.5-0.5,1+Math.abs(q[0])*0.6,1,1,t]);
  b.push([-1,4.4,-1,2,3,2,t],[-5,7,-4,10,3.4,8,c[2]],[-4,10.4,-3,8,2,6,c[3]],[2.6,6.2,-2,3,1.6,4,c[4]],[-6,6,-1,2.4,1.6,3,c[4]]);
  for(let i=0;i<3;i++){ const x=-4.5+R()*9, l=1.5+R()*2; b.push([x,7-l,3.6,0.6,l,0.6,c[5]]); }
  return b; }
function w14Cattail(R){ const g='#5f9a4a',l='#86bf5a',h='#6b4426', b=[], n=3+((R()*3)|0);
  for(let i=0;i<n;i++){ const x=(i-n/2)*1.5+R(), z=R()*1.6-0.8, s=9+R()*7; b.push([x,0,z,0.5,s,0.5,g],[x-0.35,s-3.4,z-0.35,1.2,3,1.2,h],[x+0.05,s-0.4,z+0.05,0.4,1.4,0.4,'#c9b98a'],[x+0.8,0,z,0.5,s*0.6,0.4,l],[x-1,0,z+0.3,0.5,s*0.45,0.4,l]); }
  return b; }
function w14Reeds(R,c){ const b=[]; for(let i=0;i<5;i++){ const x=-2.4+i*1.1+R()*0.5, s=3+R()*5; b.push([x,0,R()*1.4-0.7,0.5,s,0.5,i%2?c:shade(c,0.82)]); } return b; }
function w14Fern(){ const g='#3f8a4a',l='#5fae5a'; return [[-0.4,0,-0.4,0.8,2.4,0.8,g],[-3,1.6,-0.6,2.8,0.8,1.2,l],[0.4,2,-0.6,3,0.8,1.2,l],[-0.6,1.8,0.4,1.2,0.8,2.6,g],[-0.6,2.6,-2.8,1.2,0.8,2.6,l],[-1.2,3,-1.2,2.4,1,2.4,l]]; }
function w14Stump(){ const t='#6b4a30',d='#4a3220',m='#6fae4a'; return [[-2.6,0,-2.2,5.2,3.4,4.4,t],[-3.4,0,-0.6,1.2,1.4,1.4,d],[2.4,0,0.2,1.2,1.2,1.4,d],[-0.8,0,2,1.4,1,1.2,d],[-2.6,3.4,-2.2,5.2,0.5,4.4,'#b89a6a'],[-1.4,3.9,-1.2,2.6,0.1,2.4,'#8a6a44'],[-2.8,2.4,-2.4,2.6,1.2,2,m],[0.6,3.4,-2.3,2.2,0.8,1.6,m]]; }
function w14Log(){ const t='#6b4a30',d='#3a2618',m='#6fae4a'; return [[-6,0,-1.8,12,3.2,3.6,t],[-6.2,0.4,-1.4,0.3,2.4,2.8,d],[6,0.4,-1.4,0.3,2.4,2.8,'#b89a6a'],[-3,3.2,-1.6,4,0.6,2.4,m],[2,3.2,-0.6,2.4,0.5,2,m],[4,2,1.8,1,1,0.2,d]]; }
function w14Knees(R){ const d='#5a4030', b=[]; for(let i=0;i<4;i++){ const s=1.4+R()*2.6, x=-3+i*1.8+R(), z=R()*2-1; b.push([x,0,z,1,s,1,d],[x+0.2,s,z+0.2,0.6,0.6,0.6,'#7a5a3a']); } return b; }
/* a glowing mushroom in two parts: stalks for the lit list, caps for the list that shines */
function w14ShroomStalk(){ const s='#d9e8d0'; return [[-0.5,0,-0.5,1,2.6,1,s],[1.6,0,0.4,0.7,1.6,0.7,s],[-2.2,0,0.6,0.6,1.1,0.6,s]]; }
function w14ShroomCap(c){ const l=shade(c,1.25); return [[-1.8,2.6,-1.8,3.6,1,3.6,c],[-1.1,3.6,-1.1,2.2,0.7,2.2,l],[1,1.6,-0.2,1.9,0.7,1.9,c],[-2.7,1.1,0.1,1.6,0.6,1.6,l]]; }
/* a lantern hung from a crooked post, and the flame in it */
function w14Post(){ const k='#3a2a22',w='#5a4030'; return [[-0.6,0,-0.6,1.2,22,1.2,w],[-1.2,0,-1.2,2.4,1,2.4,k],[-0.6,22,-0.6,5.2,1,1.2,w],[3.2,20.4,-0.2,0.5,1.6,0.5,k],[2.2,15.6,-1.3,2.6,0.6,2.6,k],[2.2,19.8,-1.3,2.6,0.6,2.6,k],
  [2.2,16.2,-1.3,0.4,3.6,0.4,k],[4.4,16.2,-1.3,0.4,3.6,0.4,k],[2.2,16.2,0.9,0.4,3.6,0.4,k],[4.4,16.2,0.9,0.4,3.6,0.4,k]]; }
function w14Flame(c){ return [[2.6,16.2,-0.9,1.8,3.6,1.8,c],[3,17,-1.05,1,1.8,2.1,'#fffbe0']]; }
function w14Pad(c,f){ const b=[[-2.6,0,-2,5.2,0.5,4,c],[-1.6,0,-2.8,3.2,0.5,5.6,c],[-0.3,0.5,-0.2,2.4,0.12,0.5,shade(c,0.72)]]; if(f) b.push([-1,0.5,-1,2,0.8,2,f],[-0.5,1.3,-0.5,1,0.6,1,'#fff3a0']); return b; }
/* a shack on legs, with a jetty and two lit windows */
function w14Shack(){ const w='#5a4030',d='#3a2a22',r='#4a5a3a'; return [[-7,0,-5,1.2,9,1.2,d],[5.8,0,-5,1.2,9,1.2,d],[-7,0,3.8,1.2,8,1.2,d],[5.8,0,3.8,1.2,8,1.2,d],[-9,8,-6,18,1.2,12,w],[-7,9.2,-5,14,8,10,'#6b4a30'],
  [-9,17.2,-6.6,18,1.4,13.2,r],[-7,18.6,-5,14,1.4,10,shade(r,0.85)],[-4.5,20,-3,9,1.2,6,r],[9,8,-1,5,0.8,3,w],[13,0,0,1,8,1,d]]; }
function w14ShackGlow(){ return [[-4.6,11.4,5.05,3.2,3.6,0.15,'#ffd27a'],[1.6,11.4,5.05,3.2,3.6,0.15,'#ffd27a']]; }
/* a dragonfly, its wings, and a pair of eyes for the dark */
function w14Fly(c){ return [[-0.4,-0.4,-3,0.8,0.8,6,c],[-0.7,-0.6,2.4,1.4,1.2,1.4,shade(c,1.3)],[-0.25,-0.25,-5,0.5,0.5,2,shade(c,0.7)]]; }
function w14FlyWing(sx){ return sx>0?[[0,0,-0.2,4,0.15,1.3,'#e6fbff'],[0,0,-1.8,3.4,0.15,1.2,'#c9f0ff']]:[[-4,0,-0.2,4,0.15,1.3,'#e6fbff'],[-3.4,0,-1.8,3.4,0.15,1.2,'#c9f0ff']]; }
function w14Eyes(){ return [[-1.6,0,0,1.2,1.2,0.3,'#fff3a0'],[0.6,0,0,1.2,1.2,0.3,'#fff3a0'],[-1.2,0.2,0.3,0.4,0.8,0.1,'#3a2a00'],[1,0.2,0.3,0.4,0.8,0.1,'#3a2a00']]; }

/* ---------- the fen's own creatures ---------- */
/* other bodies for shared monsters: a swamp frog with orange spots, a mosquito for the bee's rules, a green Wisp */
function w14Frog(){ return mRibbit('#b6d94c','#6a8f2a','#fff6c2').concat([[-2.4,4.4,-2,1.4,0.25,1.4,'#e8843a'],[1.2,4.4,-0.6,1,0.25,1,'#e8843a'],[3.5,2,-1.6,0.2,1.2,1.2,'#e8843a']]); }
function w14Mozzie(){ const c='#7a8a9a',d='#3a4452',r='#ff5a5a'; return [[-1.6,1.6,-3,3.2,2.6,3.2,d],[-1.8,1.4,0,3.6,3.2,2.2,c],[-1.4,2,2.2,2.8,2.4,1.2,c],
  ...eye(-1.7,3,3.2,1.5,1.4,0.8,0.8,0.6,0.3),...eye(0.2,3,3.2,1.5,1.4,0.8,0.8,0.1,0.3),
  [-0.3,1.2,3.4,0.6,0.6,3,'#e8d9b0'],[-0.2,1.3,6.2,0.4,0.4,1,r],[-0.5,2.4,-4.4,1,1.2,1.6,r],
  [-2.8,0,-0.6,0.4,1.8,0.4,d],[2.4,0,-0.6,0.4,1.8,0.4,d],[-2.6,0,1.4,0.4,1.6,0.4,d],[2.2,0,1.4,0.4,1.6,0.4,d]]; }
function w14Wisp(){ return mWisp('#c8ff8a','#f4ffd9'); }
/* a Gloop of bog mud, with a lily pad stuck on its head and a flower in it */
function w14Bog(){ return mGloop('#6b5a3a','#4a3c26','#8f7a52').concat([[-2.6,6.4,-2.2,5.2,0.4,4.4,'#4f9a5a'],[-0.6,6.8,-0.6,1.2,0.6,1.2,'#ff9fd0'],[-1.6,2.2,3.1,1,1,0.2,'#8f7a52'],[1.2,3.4,2.7,0.8,0.8,0.2,'#8f7a52']]); }
/* The Gulper: the Snapper's rules in a deep-water body, dark, with a pale lure on a stalk that shines. (The shared
   Snapper does not take a skin, so the fen keeps its own.) Its light is what gives it away in the dark. */
function w14GulperBody(){ const c='#2a3a4f',d='#16202f',l='#8a9ab0'; return [[-1.9,0.4,-3,3.8,4.4,6,c],[-1.5,0.8,3,3,3.4,1.2,c],[-1.5,0,-2,3,0.6,4.6,l],
  [-0.5,1.4,-4.6,1,2.6,1.6,d],[-0.5,0.2,-5.4,1,1.6,1,d],[-0.5,3.6,-5.4,1,1.6,1,d],[-0.4,4.8,-2,0.8,1.2,3,d],
  [1.9,2.8,1,0.15,1.5,1.5,WHITE],[2,3.1,1.5,0.12,0.8,0.8,INK],[-2.05,2.8,1,0.15,1.5,1.5,WHITE],[-2.12,3.1,1.5,0.12,0.8,0.8,INK],
  [-1.2,0.9,4.2,2.4,0.9,0.15,'#0c1220'],[-1,1.4,4.3,0.5,0.6,0.15,WHITE],[0.5,1.4,4.3,0.5,0.6,0.15,WHITE],[-0.2,4.8,2.4,0.4,2,0.4,d],[-0.2,6.6,2.4,0.4,0.4,2,d]]; }
function w14GulperLure(){ return [[-0.7,5.6,4.2,1.4,1.4,1.4,'#e8ffb0'],[-0.4,5.9,4.5,0.8,0.8,1.3,WHITE]]; }
defEnemy('fenGulper',{h:0.8,stomp:true,fly:true, init(e,d){ e.base=d.y-1.6; e.y=e.base; e.rise=(d.rise||5)+1.6; e.gap=d.gap||1.6; e.wait=(d.phase||0)+0.2+Math.random()*0.3; },
  mesh(){ const g=new T.Group(); g.add(vmesh('w14Gulper',w14GulperBody),vmesh('w14GulperLure',w14GulperLure,MAT.glow)); return g; },
  box:e=>e.wait>0?null:[e.y,e.h], tick:leaper,
  anim(e,m){ m.visible=e.wait<=0; m.rotation.set(-Math.PI/2*clamp(e.vy/9,-1,1),0,0); if(m.visible&&onScreen(e,2)) glowAt(e.x,e.y+0.5,0.6,0xd9ff9a,0.9,5.5); }});
/* Dozy: a newt in a nightcap, fast asleep where it is put. It wakes with a start when somebody lands close by on its
   level, and then comes hopping, never further than `rx` from its bed; left alone, it hops home and nods off again.
   A stomp does for it, asleep or awake. The bobble on its cap is a small light. */
function w14DozyBody(awake){ const c='#e8a04a',d='#b0682a',l='#ffe2b0',n='#7a8fe0'; const b=[[-3,0,-2.6,6,3.6,5.2,c],[-2.4,3.6,-2,4.8,1,4,c],[-2.4,0.4,2.6,4.8,1.8,0.3,l],
    [-3.8,0,-1,1,1.2,2.6,d],[2.8,0,-1,1,1.2,2.6,d],[-0.5,0.6,-4.4,1,1.2,2,d],[-0.5,1.4,-5.6,1,1,1.4,c],
    [-3,4.2,-2.2,6,0.9,4.6,n],[-2.2,5.1,-1.6,4.4,1.2,3.4,n],[-1.2,6.3,-1,2.6,1,2.2,n],[0.6,7.1,-0.6,1.6,0.8,1.4,n]];
  if(awake) b.push(...eye(-2.4,2.2,2.6,2,1.9,1,1.1,0.8,0.3),...eye(0.4,2.2,2.6,2,1.9,1,1.1,0.2,0.3),[-2.6,4,2.6,2.3,0.5,0.5,d],[0.3,4,2.6,2.3,0.5,0.5,d],[-1,0.8,2.9,2,0.9,0.2,'#7a1f3d']);
  else b.push([-2.3,2.8,2.6,1.8,0.4,0.2,INK],[0.5,2.8,2.6,1.8,0.4,0.2,INK],[-2.5,3.1,2.6,0.4,0.4,0.2,INK],[2.1,3.1,2.6,0.4,0.4,0.2,INK],[-0.5,1.4,2.9,1,0.5,0.2,'#7a1f3d']);
  return b; }
function w14DozyBobble(){ return [[1.9,6.4,-0.4,1.1,1.1,1.1,'#fff3a0']]; }
defEnemy('fenDozy',{w:0.8,h:0.7,stomp:true,fly:true,solo:true,
  init(e,d){ e.ox=d.x; e.oy=d.y; e.rx=d.rx===undefined?2:d.rx; e.wake=d.wake||2.4; e.st=0; e.stT=0; e.hop=0; e.rest=0; e.dir=-1; },
  mesh(){ const g=new T.Group(), u=g.userData; u.zz=vmesh('w14DozyZ',()=>w14DozyBody(false)); u.up=vmesh('w14DozyUp',()=>w14DozyBody(true)); u.up.visible=false; g.add(u.zz,u.up,vmesh('w14DozyBob',w14DozyBobble,MAT.glow)); return g; },
  tick(e,dt){ const p=player;
    if(e.st===0){ e.x=e.ox; e.y=e.oy; if(!p.dead&&p.onGround&&Math.abs(p.x-e.x)<e.wake&&Math.abs(p.y-e.oy)<0.7){ e.st=1; e.stT=0.7; e.dir=p.x<e.x?-1:1; if(onScreen(e)){ soundAt(e.x); sfx.pop(); } } return; }
    e.stT-=dt;
    if(e.st===1){ if(e.stT<=0){ e.st=2; e.stT=3; e.hop=0; e.rest=0.1; } return; }
    if(!p.dead&&Math.abs(p.x-e.ox)<e.rx+3&&Math.abs(p.y-e.oy)<3) e.stT=Math.max(e.stT,1.2);
    if(e.hop>0){ e.hop-=dt; e.x+=e.vx*dt; e.y=e.oy+Math.sin((1-Math.max(0,e.hop)/0.42)*Math.PI)*0.7; if(e.hop<=0){ e.y=e.oy; e.vx=0; } return; }
    e.y=e.oy; const home=e.stT<=0||p.dead, tx=home?e.ox:clamp(p.x,e.ox-e.rx,e.ox+e.rx), dx=clamp(tx-e.x,-1.3,1.3);
    if(home&&Math.abs(e.x-e.ox)<0.05){ e.st=0; e.x=e.ox; return; }
    e.rest-=dt; if(e.rest<=0&&Math.abs(dx)>0.04){ e.hop=0.42; e.vx=dx/0.42; e.dir=dx<0?-1:1; e.rest=0.22; } },
  anim(e,m,dt,time){ const u=m.userData, up=e.st!==0; u.zz.visible=!up; u.up.visible=up; m.rotation.y=up?e.dir*0.8:0.4;
    const k=e.st===0?1+Math.sin(time*2.2+e.ox)*0.05:e.st===1?1+Math.sin(time*40)*0.08:e.hop>0?1.12:1; m.scale.set(1/Math.sqrt(k),k,1/Math.sqrt(k));
    if(onScreen(e,2)){ glowAt(e.x,e.y+0.8,0.5,0xfff3a0,up?0.9:0.6,up?5:4);
      if(e.st===0&&Math.random()<dt*1.1) spawnPart(e.x+0.35,e.y+0.9,0.4,'#dfe9ff',0.25,0.7,0,1.3,0.08,-0.2,true,{spin:0}); } }});

/* ---------- boardwalk planks: grey, weathered, with moss in the gaps ---------- */
SEMI_LOOKS.fenboard=function(g,part,R){
  PX(g,'#8a7460',0,0,16,16); PX(g,'#a8927a',0,0,16,1); PX(g,'#4f3f30',0,7,16,1); PX(g,'#4f3f30',5,0,1,16); PX(g,'#4f3f30',11,0,1,16);
  for(const q of [[1,3],[7,5],[13,2],[8,11],[2,13]]) PX(g,'#75624f',q[0],q[1],2,1);
  PX(g,'#6fae4a',4,0,2,2); PX(g,'#5f9a4a',10,5,2,2); PX(g,'#2c2430',2,3); PX(g,'#2c2430',8,3); PX(g,'#2c2430',14,3);
  if(part===0){ PX(g,'#4f3f30',0,15,16,1); PX(g,'#6fae4a',12,12,3,2); } };
SEMI_UNDER.fenboard='#3f3226';

/* ---------- the theme ---------- */
const w14Glows=['#7dfff0','#b6ff8a','#ffd66a'];
THEMES.fen={ music:'fen', air:'frogs',
  sky:['#1b4f52','#5f9f78','#efe09a'], skyMid:0.52, glowCol:0xf6f0b0, sunGlow:0.75, cloud:0.4, cloudCol:'#cfe0a8', cloudShade:'#6fa684', cloudY:0.7,
  fog:0x7fb394, fogNear:14, fogFar:125,
  hemiSky:0xe2f4cc, hemiGround:0x4a7a62, hemiI:0.62, sunI:0.58, sunCol:0xffe6a8, sunDir:[-0.6,0.5,0.5],
  top:'#5a9448', topS:['#68a452','#4d8540','#62a04c','#7ab25c'], dirt:'#5c4433', dirtS:['#4f3a2b','#6b5140','#463224'], cap:'#5a9448', capL:'#8cc468', capD:'#2f5a34',
  brick:['#8f6f4c','#5c4433','#b8996a'], hard:['#73857a','#98ab9e','#49594f'], pipe:['#7a5a3a','#a8845a','#4a3422','#1c120c'],
  semi:'fenboard', plat:['#6fc45a','#2f8a48'], dust:'#cfe8c0', back:-5.5, fringe:['#6fae4a','#4f8a3a','#8cc468','#5a9448'],
  liquid:{kind:'water',a:'#0f4a50',b:'#a8f0d8',op:0.84,far:60,mirror:0.78,glint:'#d8ffe0',flow:0.45}, pool:{kind:'water',a:'#1a6a68',b:'#b8f5e0',op:0.6,mirror:0.3,flow:0.5},
  bounce:{kind:'cap',cols:['#3fd6c0','#b8fff0','#1a8a80']}, bounceCol:'#b8fff0', sticky:['#6b4a30','#8f6c48','#3a2618'], stickyCol:'#6b4a30', geyser:['#b6f08a','#ecffd0'],
  disc:['#f2e4a4','#fff6d0','#8f8450'], discX:0.6, bloom:1, hi:0.16, rays:0.3, dof:0.5, grade:{shadow:[0.92,1.0,1.05],high:[1.06,1.03,0.92]}, wispCol:0xb6ff8a,
  skins:{ribbit:w14Frog,buzz:w14Mozzie,wisp:w14Wisp,gloop:w14Bog},
  /* creepers off the mangroves for ropes, punts for the carts (on rails under the water), lily pads for the pans of scales */
  rope:['#5f8a3a','#3f6a2a','#e8d27a'], cart:['#7a5a3a','#b8996a','#3a2a22'], rail:['#3a3026','#2a221c'], scale:['#4f9a5a','#2f6a44'], door:['#4a3226','#6b4a30','#ffc928'],
  fenMoon:9.5, fenCols:{far:'#2f6652',leaf:['#3a7a4a','#2f6a44','#4a8a50'],moss:'#9fb88a',mist:'#c4e4bc',bark:['#6b4a38','#4a3226'],pads:['#4f9a5a','#3f8a50','#5fae62'],deep:'#0a2e36'},
  looks:[null,
    /* 2: violet twilight */
    {sky:['#2a1c62','#7a4f9e','#f2a49c'],skyMid:0.5,fog:0x7a68a0,hemiSky:0xe0d0ff,hemiGround:0x4a4a78,hemiI:0.58,sunI:0.5,sunCol:0xffc0b0,sunDir:[-0.66,0.42,0.5],glowCol:0xffd0c0,sunGlow:0.6,stars:0.35,
      cloud:0.45,cloudCol:'#f0b0c0',cloudShade:'#7a5a9a',disc:['#f0d6cc','#ffeee6','#8f6c88'],discX:-0.55,fenMoon:8.5,
      liquid:{kind:'water',a:'#221a52',b:'#f0c0e0',op:0.84,far:60,mirror:0.8,glint:'#ffd8f0',flow:0.45},grade:{shadow:[0.96,0.92,1.1],high:[1.07,1.0,0.98]},
      fenCols:{far:'#3c3a74',leaf:['#2f6a5c','#285a54','#3a7a64'],moss:'#a8a8c8',mist:'#cbb8ea',bark:['#5a4048','#3a2a34'],pads:['#3f8a66','#347a5c','#4a9a70'],deep:'#141240'}},
    /* 3: night, the moon up */
    {sky:['#060a22','#12264a','#2f5a66'],skyMid:0.5,fog:0x16343f,fogNear:12,fogFar:105,hemiSky:0x9fc0e8,hemiGround:0x1f3a40,hemiI:0.56,sunI:0.5,sunCol:0xbfd8ff,sunDir:[-0.5,0.6,0.45],glowCol:0xcfe6ff,sunGlow:0.6,
      stars:0.8,shoot:1,cloud:0.25,cloudCol:'#2f5a70',cloudShade:'#16303f',air:'crickets',lit:true,disc:['#d6e0f2','#f0f6ff','#6a7ea6'],discX:0.7,fenMoon:10,darkAmb:0x1c2a44,rays:0.25,
      liquid:{kind:'water',a:'#082a3a',b:'#8fd8e8',op:0.86,far:60,mirror:0.8,glint:'#cfeeff',flow:0.4},grade:{shadow:[0.9,0.98,1.12],high:[1.02,1.03,1.0]},
      fenCols:{far:'#10303c',leaf:['#1f4f48','#1a443e','#27594e'],moss:'#6f9a9a',mist:'#4f7f92',bark:['#3f3038','#2a2028'],pads:['#2f7a5a','#286a50','#3a8a62'],deep:'#04121c'}},
    /* 4: deeper night: the moon behind the trees, swamp light in the sky */
    {sky:['#04061a','#0c1a3a','#1f4a4a'],skyMid:0.46,fog:0x10262f,fogNear:11,fogFar:95,hemiSky:0x8fb0d8,hemiGround:0x1a3038,hemiI:0.52,sunI:0.42,sunCol:0xb0ccff,sunDir:[-0.4,0.66,0.45],glowCol:0xb6ffd0,sunGlow:0.45,
      stars:0.9,shoot:1,cloud:0.3,cloudCol:'#28506a',cloudShade:'#122838',neb:['#1f8a6a','#5a3fa0'],nebI:0.4,air:'crickets',lit:true,disc:['#c8ecd8','#e6fff0','#5e9080'],discX:-0.75,fenMoon:6.5,darkAmb:0x18263e,rays:0.2,
      liquid:{kind:'water',a:'#06222e',b:'#7fd0c8',op:0.87,far:60,mirror:0.82,glint:'#c0f4e0',flow:0.4},grade:{shadow:[0.88,0.98,1.12],high:[1.0,1.04,1.0]},
      fenCols:{far:'#0c2630',leaf:['#1a443e','#163a36','#215046'],moss:'#5f8a8a',mist:'#3f6f80',bark:['#372a32','#241c24'],pads:['#286a50','#225c46','#327a5a'],deep:'#030e16'}},
    /* 5: the King's night: a great green-gold moon */
    {sky:['#04120e','#0f3528','#4a7a3a'],skyMid:0.5,fog:0x143a2c,fogNear:12,fogFar:100,hemiSky:0xb0e0b8,hemiGround:0x1f3a30,hemiI:0.56,sunI:0.5,sunCol:0xe0ffc0,sunDir:[-0.3,0.66,0.5],glowCol:0xe8ffb0,sunGlow:0.85,
      stars:0.6,cloud:0.3,cloudCol:'#3a6a4a',cloudShade:'#16382a',air:'crickets',lit:true,disc:['#dcec98','#f6ffd0','#74904a'],discX:0.15,fenMoon:10.5,darkAmb:0x1e3030,rays:0.35,
      liquid:{kind:'water',a:'#08301f',b:'#b8f0a8',op:0.86,far:60,mirror:0.82,glint:'#e0ffc0',flow:0.4},grade:{shadow:[0.9,1.02,1.04],high:[1.04,1.05,0.94]},
      fenCols:{far:'#0f3024',leaf:['#1f4f3a','#1a4432','#27593f'],moss:'#7fa080',mist:'#4f8a6a',bark:['#3f3028','#2a2018'],pads:['#2f7a4a','#286a40','#3a8a52'],deep:'#04140e'}}],
  /* the far view: a shore of cypress crowns against the sky; islands in the middle distance, each with its trees
     standing in their reflections; across the channel, big trees on stilts, cattails, shacks on legs and lily pads;
     mist lying on the water; the moon; fireflies; dragonflies by dusk, and eyes in the dark by night */
  scenery(S,R){
    const W=S.W, far=S.far, lv=S.L, wy=lv.liquidY, night=!!TH.lit, C=TH.fenCols, back=TH.back||-2.5;
    const tree=[C.bark[0],C.bark[1],C.leaf[0],C.leaf[1],C.leaf[2],C.moss];
    const add=(list,model,x,y,z)=>{ for(const b of model) list.push([b[0]+x,b[1]+y,b[2]+z,b[3],b[4],b[5],b[6]]); };
    far.push([-90,wy-1.2,-67,W+180,1.5,7,shade(C.far,0.8)]);
    for(let x=-80;x<W+80;x+=6+R()*8){ const z=-60-R()*5, w=7+R()*7, h=7+R()*8;
      far.push([x-0.5,wy,z,1,h*0.6,1,shade(C.far,0.7)],[x-w/2,wy+h*0.5,z-2,w,h*0.3,4,C.far],[x-w*0.36,wy+h*0.8,z-1.5,w*0.72,h*0.22,3,shade(C.far,1.12)]); }
    for(let x=-50;x<W+50;x+=15+R()*17){ const z=-20-R()*26, w=6+R()*6, n=2+((R()*2)|0);
      far.push([x-w/2,wy-0.6,z-2,w,0.9,4,shade(C.leaf[1],0.75)],[x-w*0.3,wy+0.3,z-1.2,w*0.6,0.3,2.4,C.leaf[1]]);
      for(let i=0;i<n;i++) add(far,scaled(w14Cypress(R,tree),0.24+R()*0.14),x+(i-(n-1)/2)*w*0.42+R()*1.5,wy+0.3,z-R()*1.2);
      if(R()<0.35){ const sx=x+w*0.3; add(far,scaled(w14Shack(),0.2),sx,wy,z+2.5); add(S.glowFar,scaled(w14ShackGlow(),0.2),sx,wy,z+2.5); } }
    for(let x=-18;x<W+18;x+=8+R()*9){ const z=-(8.5+R()*8), r=R();
      if(r<0.62) put(S.flora,scaled(w14Cypress(R,tree),1.5+R()*0.5),x*8,wy*8-2,z*8,0.12);
      else if(r<0.84) put(S.flora,scaled(w14Mangrove(R,tree),1.7),x*8,wy*8-2,z*8,0.1);
      else { put(S.near,scaled(w14Shack(),1.25),x*8,wy*8-2,z*8); put(S.glow,scaled(w14ShackGlow(),1.25),x*8,wy*8-2,z*8); if(night) lamps.push({x,y:wy+2,z:z+1.2,col:0xffc060,power:1.2,reach:8}); }
      put(S.flora,w14Cattail(R),(x+3+R()*3)*8,wy*8-1,(z+1+R()*2)*8,0.8); }
    for(let x=-10;x<W+10;x+=2.2+R()*3.6){ const z=-(6.4+R()*13); put(S.near,scaled(w14Pad(pick(R,C.pads),R()<0.3?pick(R,['#ff9fd0','#fff6e0','#ffd0e8']):null),1+R()*0.8),x*8,wy*8+0.3,z*8); }
    for(let x=-40;x<W+40;x+=9+R()*10){ const z=-(7+R()*40), w=8+R()*12; S.soft.push([x,wy+0.15+R()*0.5,z,w,0.22+R()*0.2,2+R()*3,C.mist],[x+w*0.2,wy+0.5+R()*0.4,z-0.6,w*0.5,0.18,1.6,C.mist]); }
    for(let x=-50;x<W+50;x+=20+R()*22) S.addCloud(x,wy+1+R()*2.2,-(12+R()*30),R,C.mist,0.12+R()*0.2);
    skyDisc(TH.disc,null,TH.fenMoon||9.5,2.3);
    S.addWeather('firefly',{n:night?120:70}); S.addWeather('firefly',{n:14,z:6,size:[0.16,0.16],box:[46,14,4]});
    if(!night) S.addWeather('dust',{n:50,cols:['#fff3c9','#e8ffd0']});
    for(let x=8;x<W;x+=15+R()*16) S.addShaft(x,4.5+R()*3,-3.5-R()*2.5,2.2+R()*2,9,night?'#9fc0ff':'#ffe9b0',-0.4);
    /* pools and flooded passages get a back wall of deep water, so they read as full */
    for(const w of lv.waters) if(!w.base) far.push([w.x0,w.y0,back+0.05,w.x1-w.x0,w.y1-w.y0-0.2,0.25,C.deep]);
    /* the level's own lights: lanterns on posts where it says, and glowing caps */
    for(const q of lv.lanterns||[]){ const x=q[0], y=q[1], z=-2;
      put(S.near,w14Post(),x*8,y*8,z*8); put(S.glow,w14Flame(night?'#ffd27a':'#ffe9a0'),x*8,y*8,z*8);
      lamps.push({x:x+0.44,y:y+2.25,z:z+0.3,col:0xffc870,power:night?1.5:0.8,reach:night?9:6}); }
    for(const q of lv.shrooms||[]){ const c=pick(R,w14Glows); put(S.near,scaled(w14ShroomStalk(),1.3),q[0]*8,q[1]*8,-12); put(S.glow,scaled(w14ShroomCap(c),1.3),q[0]*8,q[1]*8,-12); lamps.push({x:q[0],y:q[1]+0.6,z:-1.2,col:c,power:1.1,reach:6.5}); }
    if(!night) for(let i=0;i<Math.ceil(W/30);i++){ const c=pick(R,['#3fd6c0','#7fb8ff','#ffb347']), g=new T.Group(), wl=new T.Mesh(geo('w14FlyL',()=>w14FlyWing(-1)),MAT.soft), wr=new T.Mesh(geo('w14FlyR',()=>w14FlyWing(1)),MAT.soft);
      g.add(new T.Mesh(geo('w14Fly'+c,()=>w14Fly(c)),MAT.vox),wl,wr); const x0=R()*W, y0=3.2+R()*3.5, z=-1.6-R()*3, ph=R()*9, sp=0.4+R()*0.4; g.position.set(x0,y0,z); g.scale.setScalar(0.6); world.add(g);
      critters.push({tick(dt,time){ const u=time*sp+ph; g.position.x=x0+(Math.sin(u)+Math.sin(u*2.7)*0.4)*3.5; g.position.y=y0+Math.sin(u*1.9)*0.5; g.rotation.y=(Math.cos(u)+Math.cos(u*2.7)*1.08>0?1:-1)*Math.PI/2; const f=Math.sin(time*40+ph)*0.5; wl.rotation.z=f; wr.rotation.z=-f; }}); }
    else for(let i=0;i<Math.ceil(W/14);i++){ const m=new T.Mesh(geo('w14Eyes',w14Eyes),MAT.glow), ph=R()*20, every=4+R()*5; m.position.set(R()*W,wy+0.4+R()*2.6,-(7+R()*12)); m.scale.setScalar(0.7+R()*0.6); world.add(m);
      critters.push({tick(dt,time){ const u=(time+ph)%every; m.visible=u>0.16&&(u<every*0.6||u>every*0.6+2.2); }}); }
  },
  /* on the wet ground: cypresses and mangroves at the back, lanterns, cattails, glowing caps, ferns, stumps and logs */
  decor(S,D,R){
    const r=R(), y=D.ty*8, night=!!TH.lit, C=TH.fenCols, tree=[C.bark[0],C.bark[1],C.leaf[0],C.leaf[1],C.leaf[2],C.moss];
    if(D.wet){ if(r<0.5) put(S.flora,w14Reeds(R,'#2f8a6a'),D.jx(),y,D.zb(0.3,4.6),1.2); return; }
    if(r<0.05&&D.free(8)&&D.open) put(S.flora,w14Cypress(R,tree),D.jx(),y,D.zb(3,4.3),0.14);
    else if(r<0.085&&D.free(5)&&D.open) put(S.flora,w14Mangrove(R,tree),D.jx(),y,D.zb(2.8,4.3),0.12);
    else if(r<0.11&&D.free(4)&&D.open){ const x=D.jx(), z=D.zb(2.2,4.4); put(S.near,w14Post(),x,y,z); put(S.glow,w14Flame(night?'#ffd27a':'#ffe9a0'),x,y,z); lamps.push({x:x/8+0.44,y:D.ty+2.25,z:z/8+0.3,col:0xffc870,power:night?1.4:0.7,reach:night?8.5:6}); }
    else if(r<0.2&&D.free(3)&&D.open) put(S.flora,w14Cattail(R),D.jx(),y,D.zb(1.6,4.8),0.8);
    else if(r<0.29){ const x=D.jx(), z=D.zb(1.3,5), c=pick(R,w14Glows); put(S.near,w14ShroomStalk(),x,y,z); put(S.glow,w14ShroomCap(c),x,y,z); if(night&&R()<0.5) lamps.push({x:x/8,y:D.ty+0.5,z:z/8,col:c,power:0.8,reach:5}); }
    else if(r<0.37) put(S.flora,w14Fern(),D.jx(),y,D.zb(1.2,5),1);
    else if(r<0.42) put(S.near,R()<0.5?w14Stump():w14Log(),D.jx(),y,D.zb(1.9,4.6));
    else if(r<0.5) put(S.flora,w14Reeds(R,'#6fae4a'),D.jx(),y,D.zb(1.2,5.2),1.3);
    else if(r<0.55) put(S.near,w14Knees(R),D.jx(),y,D.zb(1.3,5));
    else if(r<0.6) put(S.near,dRock(pick(R,['#73857a','#5a7a5a'])),D.jx(),y,D.zb(1.2,5));
    const f=R();
    if(f<0.1){ const x=D.jx(), z=D.zf(); S.near.push([x-0.3,y,z-0.3,0.6,1.2,0.6,'#d9e8d0']); S.glow.push([x-1,y+1.2,z-1,2,0.7,2,pick(R,w14Glows)]); }
    else if(f<0.24) put(S.flora,dTuft('#6fae4a'),D.jx(),y,D.zf(),1);
  }
};

/* ---------- King Croak, the world's boss ---------- */
/* a toad the size of a shed, in a gold crown, his chin all warts */
function w14bCroak(){ const b=mRibbit('#58b25e','#2c7e44','#e3f7b0'), g='#ffc928';
  b.push([-2,6.6,-1.4,4,0.8,2.8,g],[-2,7.4,-1.4,0.8,1.1,0.8,g],[-0.4,7.4,-1.4,0.8,1.5,0.8,g],[1.2,7.4,-1.4,0.8,1.1,0.8,g],[-2,7.4,0.6,0.8,1.1,0.8,g],[1.2,7.4,0.6,0.8,1.1,0.8,g],[-0.3,6.9,1.4,0.6,0.5,0.12,'#ff4f7b'],
    [-3.6,1.6,-1,0.4,1.2,1.2,'#8fd08a'],[3.2,2.6,0.4,0.4,1,1,'#8fd08a'],[-1.6,4.4,-2.6,1.2,0.3,1.2,'#8fd08a'],[-2.2,1.2,3.1,4.4,1.3,0.25,'#7a1f3d']); return b; }
/* He sits and stares, and then does one of two things, by turns (and always the leap if the hero is right under his
   nose). The tongue: he swells up with a croak for most of a second (the tell), then lashes a tongue the length of the
   pond along the floor, which has to be jumped; after it he is out of puff for a good two seconds, seeing stars. The
   leap: he squats down low and croaks (the tell), then leaps at where the hero stands; the landing sends ripples, and
   a shockwave both ways once he is cross; then he squats where he landed, winded, for well over a second. Out of puff
   or winded, his head is safe to land on; the rest of the time his crown is not. A stomp sends him leaping away to the
   far side of the pond to start again. */
defBoss('croak','King Croak','King Croak hiccups, sulks, and sinks under the lilies. All over the fen, the fireflies come out to dance.',{
  init(e,d){ bossInit(e,d); e.w=2.5; e.h=1.9; e.st='sit'; e.stT=1.4; e.tl=0; e.reach=8; e.fled=0; e.spiky=true; },
  mesh(){ const g=new T.Group(), m=vmesh('w14Croak',w14bCroak), t=new T.Mesh(partGeo,pmatOf('#ff7aa8')); m.scale.setScalar(2.6); t.visible=false; g.add(m,t); g.userData.tongue=t; return g; },
  tick(e,dt){ const p=player, rage=(e.hp0-e.hp)/e.hp0; e.inv=Math.max(0,e.inv-dt); e.stT-=dt;
    if(e.st==='walk') e.st='sit';
    e.spiky=e.st!=='puffed'&&e.st!=='squat';
    if(e.st==='sit'){ e.vx=0; e.tl=0; e.dir=p.x<e.x?-1:1;
      if(e.stT<=0&&e.onGround){ soundAt(e.x); sfx.croak();
        if(e.n++%2===1||Math.abs(p.x-e.x)<3){ e.st='crouch'; e.stT=0.6-rage*0.1; } else { e.st='gape'; e.stT=0.85-rage*0.15; } } }
    else if(e.st==='crouch'){ e.vx=0; e.dir=p.x<e.x?-1:1; if(Math.random()<dt*10) dust(e.x-e.dir*1.1,e.y,1,-e.dir);
      if(e.stT<=0){ e.st='leap'; e.fled=0; e.vy=17+rage*2; e.vx=clamp((p.x-e.x)/1.05,-9,9); e.onGround=false; soundAt(e.x); sfx.croak(); } }
    else if(e.st==='gape'){ e.vx=0; if(e.stT<=0){ e.st='lash'; e.stT=0.6; e.reach=Math.min(11,tongueReach(e,12)-1); soundAt(e.x); sfx.tongue(); } }
    else if(e.st==='lash'){ e.tl=Math.sin((1-e.stT/0.6)*Math.PI)*e.reach; if(tongueHits(e,1.2,e.tl,0.55,1.05)) hurtPlayer(); if(e.stT<=0){ e.st='puffed'; e.stT=2.6-rage*0.5; e.tl=0; } }
    else if(e.st==='puffed'||e.st==='squat'){ e.vx=0; if(e.stT<=0){ e.st='sit'; e.stT=0.9-rage*0.3; } }
    const thud=bossMove(e,dt);
    if(e.st==='leap'&&e.onGround){ e.vx=0; if(e.fled){ e.st='sit'; e.stT=1; } else { e.st='squat'; e.stT=1.7-rage*0.3; }
      if(thud){ ripple(e.x,e.y,0.02,0.5,0.5); if(rage>0.3&&!e.fled) shockwave(e.x,e.y); } } },
  hurt(e){ e.tl=0; if(e.onGround){ e.st='leap'; e.fled=1; e.vy=15; e.vx=(e.x-(e.x0+e.x1)/2>0?-1:1)*7; e.onGround=false; } },
  anim(e,m,dt,time){ const q=m.children[0], t=m.userData.tongue; q.scale.x=2.6*(e.dir<0?-1:1); q.rotation.y=e.dir*0.25; t.visible=e.tl>0.05;
    if(t.visible){ t.position.set(e.dir*(1.2+e.tl/2),0.8,0.2); t.scale.set(e.tl,0.36,0.4); }
    const k=e.st==='gape'?1.08+Math.sin(time*30)*0.04:e.st==='crouch'?0.72:e.st==='puffed'?0.9+Math.sin(time*9)*0.04:e.st==='squat'?0.82:e.onGround?1+Math.sin(time*3)*0.03:1.1;
    q.scale.y=2.6*k; q.scale.z=2.6*(e.st==='gape'?1.15:1); if(e.st==='puffed'||e.st==='squat') bossStars(e,time); bossBlink(e,m,time); }});

/* ---------- the levels ---------- */
/* a level's own lanterns: a list of x, or [x, height of the foot] for one that stands in the water or on high ground */
function w14Lamps(B,list){ B.L.lanterns=(B.L.lanterns||[]).concat(list.map(q=>typeof q==='number'?[q,2]:q)); return B; }

/* 14-1: Lily Scales, at dusk. The fen, one thing at a time: pads that sink, a Gulper's light under the water, a pond
   crossed on a pair of lily scales (stand on one pad and the other rises: the risen one reaches a perch with a drop
   on it), a Dozy asleep on the path, a run of pads with Gulpers between them, and a pipe down a hollow stump to a
   room under the roots. */
function w14l1(){
  const B=LevelBuilder(240,'fen'); B.liquid(1.5);
  B.room(0,209).room(214,239,0,15,true);
  B.ground(0,30).ground(44,62).ground(67,90).ground(105,140).ground(150,213);
  w14Lamps(B,[14,[38,1.2],50,64,[86,2],[102,1.2],118,136,[145,1.2],160,178,196]);
  B.coins(6,3,3).row(10,5,'?M?').enemy('ribbit',18).coins(21,3,3);
  B.sign(24,'Lily pads sink a moment after you land: keep hopping. The water is safe.');
  B.fall(32,2,2).fall(36,2,2).fall(40,2,2).coins(32,4,2).coins(40,4,2).drop(36.5,5);
  B.row(48,5,'B?B').enemy('gloop',52).enemy('buzz',58,7);
  B.sign(60,'Something lurks under the water. Watch for its light.');
  B.enemy('fenGulper',64,2,{rise:3.5});
  /* mud, a frog, and blocks */
  B.sticky(71,1,76,1).coins(71,3,6).enemy('ribbit',80).row(83,5,'?B?');
  /* for Blorp: a lone post on a block */
  B.row(86,5,'BHB').fill(87,6,87,13,HARD).coinCol(87,14,2);
  /* the lily scales over the pond: the risen pad reaches a perch, and the drop on it */
  B.sign(89,'Lily scales! Stand on one pad and the other rises.');
  B.scales(93,4,99,4,3,3).row(104,9,'====').coins(104,10,2).drop(106,10);
  B.checkpoint(115).row(119,5,'?M?').enemy('gloop',124);
  B.sign(127,'Shh! A Dozy. It wakes if you land close by.');
  B.enemy('fenDozy',133,2,{rx:2.5}).row(136,5,'?L?');
  /* pads with Gulpers between them; for Pip, coins far out over the water */
  B.fall(142,2,2).fall(146,2,2).enemy('fenGulper',144.5,2,{rise:3,phase:0.4}).enemy('fenGulper',148.5,2,{rise:3,phase:1.1}).coins(140,10,10);
  B.row(155,5,'B?B').enemy('ribbit',160).enemy('buzz',165,7);
  /* for Pogo: a shelf too high to jump to */
  B.row(168,9,'==').coins(168,10,2);
  /* for Tumble: a stump with a cracked side */
  B.fill(172,2,176,4,HARD).clear(173,2,175,3).cracked(172,2,172,3).coinBox(173,2,175,3);
  B.warp(180,2,'in').enemy('fenDozy',184,2,{rx:1.5}).warp(188,3,'out',true);
  B.stairs(192,4).fill(196,2,196,5,HARD);
  B.goal(198);
  /* under the roots: a glowing cap to bounce on, a shelf, and the third drop */
  B.fill(210,2,213,15,GROUND).ground(214,239).fill(214,2,214,15,HARD).fill(239,2,239,15,HARD);
  B.warp(216,2,'in',true).warp(235,2,'out').coinBox(220,3,223,4).row(226,2,'J').coinCol(226,5,4).row(228,9,'====').coins(228,10,2).drop(231,10).row(229,13,'?L?');
  return B.L;
}
/* 14-2: Mangrove Roots, at twilight. Channels too wide to jump, and creepers hanging from the mangroves to swing
   across them; swamp gas up to a boardwalk in the branches; Dozys asleep on the narrow root walks, where there is no
   room to go round; and a shack on stilts with its door ajar. */
function w14l2(){
  const B=LevelBuilder(250,'fen'); B.liquid(1.5);
  B.room(0,219).room(224,249,0,15,true);
  B.ground(0,28).ground(42,60).ground(80,130).ground(159,223);
  w14Lamps(B,[12,[35,1.2],48,[70,1.2],84,102,120,[138,1.2],[150,1.2],166,190]);
  B.coins(5,3,3).row(9,5,'?M?').enemy('buzz',17,6).enemy('gloop',22);
  /* the first creeper; for Pip, coins high over the channel */
  B.vine(35,10,6).drop(35,5).coins(30,12,10);
  B.row(46,5,'B?B').enemy('fenDozy',53,2,{rx:2});
  /* two creepers, one after the other, over the wide channel; a Gulper under them */
  B.vine(66,10,6).vine(74,10,6,0.9,1.7,1.5).enemy('fenGulper',70,2,{rise:3,phase:0.6});
  /* gas up to the boardwalk in the branches, a Dozy asleep along it and a drop at its end */
  B.geyser(85,2,8,4.5).coinCol(85,4,4).row(87,9,'=======').enemy('fenDozy',90,10,{rx:2}).coins(88,10,2).drop(93,10);
  B.row(96,5,'?B?').enemy('ribbit',101);
  B.checkpoint(108).row(112,5,'?M?').enemy('gloop',118).enemy('buzz',124,7);
  /* the root walk: narrow, a Dozy asleep on the first, a Gulper in the gap, then a creeper to the bank */
  B.row(133,4,'=====').enemy('fenDozy',135,5,{rx:1.5}).enemy('fenGulper',139,2,{rise:2.5}).row(141,5,'====').coins(141,6,4);
  B.vine(151,11,6,0.9,1.7,0.8);
  B.row(163,5,'B?B').enemy('buzz',168,7).enemy('ribbit',174);
  /* for Pogo: a shelf too high to jump to */
  B.row(170,9,'==').coins(170,10,2);
  /* the shack on stilts: its door; for Rocko, coins on a bed of thorns */
  B.door(179,2,'shack').spikes(184,186,2).coins(184,3,3).enemy('gloop',189);
  B.stairs(192,4).fill(196,2,196,5,HARD);
  B.goal(198);
  /* inside the shack: a bouncy cap to a shelf with the drop on it, and a life up in the rafters */
  B.fill(220,2,223,15,GROUND).ground(224,249).fill(224,2,224,15,HARD).fill(249,2,249,15,HARD);
  B.door(227,2,'shack').row(232,2,'J').coinCol(232,5,4).row(234,9,'=====').coins(234,10,2).drop(237,10).row(235,13,'?L?').coinBox(241,3,246,4);
  return B.L;
}
/* 14-3: The Reed Swim. Night falls: the first dark level, kindly lit. Lanterns stand along the banks, glowing caps
   grow in the flooded places, and a sunbloom at the start (and another after the flag at halfway) makes the hero
   shine. A high bank of earth with a flooded passage through it (over the top is the road, down the well and through
   the reeds is a drop); then a bank that reaches the sky, and the only way on is to swim under it through the reeds;
   two posts of mud to kick up between; and pads over the black water with a Wisp going round them. */
function w14l3(){
  const B=LevelBuilder(240,'fen'); B.liquid(1.5).set('dark',0.5);
  B.ground(0,30).ground(36,50).ground(51,90,8).ground(91,120).ground(121,150,16).ground(151,177).ground(195,239);
  w14Lamps(B,[3,12,22,[33,1.2],40,[56,8],[68,8],[80,8],[89,8],97,108,117,154,163,173,[181,1.2],[189,1.2],198,206,216,226]);
  B.set('shrooms',[[57,2],[69,2],[82,2],[124,2],[136,2],[148,2]]);
  B.sign(4,'Night on the fen. Follow the lanterns. A sunbloom makes you shine.');
  B.coins(6,3,2).row(9,5,'?O?').enemy('gloop',17).coins(20,3,3);
  B.fall(32,2,2).drop(32.5,5);
  B.enemy('ribbit',42).stairs(46,5);
  /* the high bank: mud and a ring of Wisps on top; a flooded passage through it, a well at each end */
  B.clear(53,2,88,6).clear(53,7,54,7).clear(87,7,88,7).water(53,2,88,7);
  B.fill(60,2,60,3,HARD).fill(66,5,66,6,HARD).fill(72,2,72,3,HARD).fill(78,5,78,6,HARD);
  B.enemy('jelly',63,4,{ry:0.8}).enemy('jelly',75,3.5,{ry:0.8,sp:1.3}).drop(69,3).coins(56,3,3).coins(81,3,4);
  B.sticky(58,7,64,7).coins(58,9,7).row(70,12,'?').enemy('wisp',70,12.4,{rx:2.2,ry:2,sp:1.2}).enemy('wisp',70,12.4,{rx:2.2,ry:2,sp:1.2,phase:Math.PI/1.2});
  B.enemy('fenDozy',80,8,{rx:2}).enemy('ribbit',85,8);
  B.stairs(91,5,-1);
  B.checkpoint(100).row(104,5,'?O?').enemy('fenDozy',112,2,{rx:2});
  /* for Pogo: a shelf too high to jump to */
  B.row(116,9,'==').coins(116,10,2);
  /* the bank to the sky: through the reeds under it, or nowhere */
  B.sign(118,'The way on is under the bank, through the flooded reeds.');
  B.clear(121,2,150,6).water(121,2,150,6);
  B.fill(127,2,127,3,HARD).fill(133,5,133,6,HARD).fill(139,2,139,3,HARD).fill(145,5,145,6,HARD);
  B.enemy('puffer',136,3,{rx:1.5}).enemy('jelly',142,4,{ry:0.9}).coins(123,4,3).coins(129,3,3).coins(147,3,3);
  B.enemy('ribbit',158);
  /* two posts of mud to kick up between: the third drop at the top, above the lantern light */
  B.fill(166,5,166,12,STICKY).fill(170,5,170,12,STICKY).coinCol(168,5,7).drop(168,13);
  /* the last pads, with a Wisp going round them; for Pip, coins far out over the water */
  B.fall(179,2,2).fall(183,2,2).fall(187,2,2).fall(191,2,2).enemy('wisp',185.5,4,{rx:4.5,ry:1.6,sp:0.9}).coins(183,4,2).coins(187,4,2).coins(178,11,14);
  B.row(199,5,'B?B').row(200,9,'I').enemy('gloop',204);
  B.stairs(208,4).fill(212,2,212,5,HARD);
  B.goal(214);
  return B.L;
}
/* 14-4: The Punt Way. Deeper night, and mist on the water. Punts that pole themselves along hidden rails carry the
   hero over the open water: the first past leaping Gulpers, the second up over a jam of sunken logs (and a perch above
   it, with a drop, for whoever hops off at the top), the last through a lane of Wisps. Between them, rotten logs that
   crumble, a Dozy, and an old stump with a cracked lid. */
function w14l4(){
  const B=LevelBuilder(250,'fen'); B.liquid(1.5).set('dark',0.6);
  B.ground(0,26).ground(52,80).ground(95,122).ground(158,186).ground(214,249);
  w14Lamps(B,[4,12,21,[33,1.2],[45,1.2],55,66,77,[88,1.2],98,108,118,[127,1.2],[150,1.2],161,170,183,[193,1.2],[203,1.2],217,226]);
  B.set('shrooms',[[136,3],[143,3]]);
  B.coins(5,3,3).row(9,5,'?M?').enemy('gloop',17);
  B.sign(21,'Step into a punt, and it poles itself along. Mind what leaps from the water!');
  /* the first punt, past two Gulpers */
  B.cart(27,2,3,[[22,0]]).enemy('fenGulper',34,2,{rise:4,gap:2.2}).enemy('fenGulper',43,2,{rise:4,gap:2.2,phase:1}).drop(38,5);
  B.row(56,5,'B?B').row(63,6,'?').enemy('wisp',63,6.4,{rx:2.3,ry:2.3,sp:1.1}).enemy('ribbit',72);
  /* for Pogo: a shelf too high to jump to */
  B.row(59,10,'==').coins(59,11,2);
  /* rotten logs and a pad over the water */
  B.row(82,1,'KKKK').fall(88,2,2).row(92,1,'KKK').enemy('fenGulper',86,2,{rise:3,phase:0.5}).coins(82,3,4).coins(92,3,3);
  B.checkpoint(99).row(103,5,'?M?').enemy('fenDozy',110,2,{rx:2}).enemy('buzz',116,7);
  /* the second punt, up over the log jam; a perch over the top for whoever hops off */
  B.cart(123,2,3,[[6,0],[6,4],[10,0],[6,-4],[4,0]]).fill(134,0,146,2,GROUND).row(138,8,'===').drop(139,9).coins(130,9,3);
  B.enemy('ribbit',163).row(166,5,'?B?').row(167,9,'I');
  /* an old stump with a cracked lid: pound in for the third drop */
  B.fill(170,2,175,5,HARD).clear(171,2,174,4).cracked(171,5,174,5).drop(173,2).coins(171,2,2);
  /* for Tumble: a stump with a cracked side */
  B.fill(178,2,181,4,HARD).clear(179,2,180,3).cracked(178,2,178,3).coinBox(179,2,180,3);
  /* the last punt, through a lane of Wisps; for Pip, coins far out over the water */
  B.cart(187,2,3,[[24,0]]).enemy('wisp',195,6,{rx:2,ry:1.2}).enemy('wisp',205,6.5,{rx:2,ry:1.2,phase:2}).enemy('fenGulper',200,2,{rise:3.5,gap:2}).coins(190,10,12);
  B.row(218,5,'?B?').enemy('gloop',222);
  B.stairs(225,4).fill(229,2,229,5,HARD);
  B.goal(231);
  return B.L;
}
/* 14-5: King Croak's Court. The King's night, under a great green-gold moon. The way in by lantern light: pads, a
   Dozy and a ring of Wisps, a creeper over the moat, swamp gas up to the high walk where the second drop is kept, two
   frogs glaring at each other across a gap, and a bank with a cracked lid over a hollow (a pipe out of it comes up
   further on). Then in under the gate to his pond, walled to the sky. */
function w14l5(){
  const B=LevelBuilder(200,'fen'); B.liquid(1.5).set('dark',0.45);
  B.ground(0,24).ground(41,60).ground(75,107).ground(112,199);
  w14Lamps(B,[4,12,20,[28,1.2],[36,1.2],44,54,[67,1.2],79,90,101,[110,1.2],116,[128,7],140,150,158,170,182,192]);
  B.coins(5,3,3).row(8,5,'?M?').enemy('ribbit',18);
  B.fall(26,2,2).fall(30,2,2).fall(34,2,2).fall(38,2,2).enemy('fenGulper',32.5,2,{rise:3,phase:0.6}).drop(30.5,5).coins(26,4,2).coins(38,4,2);
  B.enemy('fenDozy',46,2,{rx:2}).row(50,5,'B?B').row(56,6,'?').enemy('wisp',56,6.4,{rx:2.3,ry:2.3,sp:1.1}).enemy('wisp',56,6.4,{rx:2.3,ry:2.3,sp:1.1,phase:Math.PI/1.1});
  /* the moat, and a creeper over it; for Pip, coins high over it */
  B.vine(67,10,6).enemy('fenGulper',70,2,{rise:3,phase:1}).coins(62,12,10);
  /* gas up to the high walk and the second drop */
  B.geyser(81,2,8,4.5).coinCol(81,4,4).row(83,9,'=====').coins(83,10,2).drop(87,10).enemy('buzz',92,7);
  B.enemy('ribbit',96).checkpoint(100).row(104,5,'?M?');
  /* two frogs glaring at each other, and steps up the bank */
  B.enemy('ribbit',106).enemy('ribbit',115);
  /* a bank with a cracked lid; down in the hollow, the third drop and a pipe out */
  B.ground(122,135,7).clear(124,2,133,5).cracked(128,6,129,6).drop(125,2).coins(126,2,2).warp(131,2,'w14h');
  B.sign(112.5,'A cracked lid! Press {down} in the air to pound through it.').stairs(117,5);
  /* for Blorp: a lone post on a block */
  B.row(140,5,'BHB').fill(141,6,141,13,HARD).coinCol(141,14,2);
  B.warp(144,3,'w14h',true).enemy('gloop',149).row(152,5,'?L?').row(155,5,'?M?');
  B.sign(158,'King Croak! Jump his tongue, dodge his leap, and stomp him while he is winded.');
  /* the King's pond: in under the gate, stone to the sky at the far end */
  B.fill(162,5,162,15,HARD).fill(196,2,199,15,HARD);
  B.boss(188,164,194,12,'croak');
  return B.L;
}

/* ---------- the island on the map ---------- */
/* King Croak's throne: a great stump with a lily for a cushion, a crown carved on its back, and a torch each side */
function w14Throne(){ const t='#6b4a30',d='#4a3220',m='#5f9a4a',g='#ffc928'; return [[-9,0,-8,18,5,16,t],[-11,0,-5,3,2.4,4,d],[8,0,-2,3,2,4,d],[-4,0,8,3,1.8,3,d],[3,0,7,3,1.4,3,d],
  [-9,5,-8,18,0.6,16,'#b89a6a'],[-7,5.6,-2,14,1.2,9,'#4f9a5a'],[-6,6.8,-1,12,0.6,7,'#6fc45a'],
  [-8,5.6,-8,16,13,3.4,t],[-9,10,-8.4,2,10,3,d],[7,10,-8.4,2,10,3,d],[-6,18.6,-8,12,2.4,3,d],[-3,21,-8,6,2,3,t],
  [-2,12.6,-4.5,4,0.9,0.4,g],[-2,13.5,-4.5,0.9,1.3,0.4,g],[-0.45,13.5,-4.5,0.9,1.8,0.4,g],[1.1,13.5,-4.5,0.9,1.3,0.4,g],
  [-8.4,7,-5,2.4,1,2,m],[6,9,-4.8,2.4,1,2,m],[-4,23,-7.6,3,0.8,2.4,m],
  [-11.5,0,5,1,9,1,d],[10.5,0,5,1,9,1,d],[-12,9,4.5,2,0.8,2,d],[10,9,4.5,2,0.8,2,d]]; }
function w14ThroneGlow(){ return [[-11.7,9.8,4.8,1.4,2.2,1.4,'#ffb347'],[-11.4,12,5.1,0.8,1.2,0.8,'#ffe9a0'],[10.3,9.8,4.8,1.4,2.2,1.4,'#ffb347'],[10.6,12,5.1,0.8,1.2,0.8,'#ffe9a0'],[-7,5.6,6,1.6,1.4,1.6,'#7dfff0'],[5,5.6,5.6,1.2,1,1.2,'#b6ff8a']]; }
defWorld({n:14,name:'Firefly Fen',theme:'fen',levels:[w14l1,w14l2,w14l3,w14l4,w14l5],
  map:{
    /* low, murky ground, with moss in patches */
    ground:(h,p)=>[p<0.3?['#5f9248','#588a44']:['#4d7f42','#487a3e'],['#5c4433','#4f3a2b']],
    pond:['#2fa89a','#1f7f80','#145a66'],
    scatter(M,c){ const r=c.r, tree=['#6b4a38','#4a3226','#3a7a4a','#2f6a44','#4a8a50','#9fb88a'];
      if(r<0.1&&c.clear(2.4)) M.put(M.flora,w14Cypress(c.R,tree),c.x,c.y,c.z,0.55+c.r2*0.2,0.15);
      else if(r<0.16&&c.clear(1.6)) M.put(M.flora,w14Mangrove(c.R,tree),c.x,c.y,c.z,0.6,0.15);
      else if(r<0.3) M.put(M.flora,w14Cattail(c.R),c.x,c.y,c.z,0.55,0.8);
      else if(r<0.4){ const g=pick(c.R,w14Glows); M.put(M.land,w14ShroomStalk(),c.x,c.y,c.z,0.9); M.put(M.glow,w14ShroomCap(g),c.x,c.y,c.z,0.9); if(c.r2<0.35) M.lamp(c.x,c.y+0.5,c.z,g,0.9,4); }
      else if(r<0.44&&c.clear(1.4)){ M.put(M.land,w14Post(),c.x,c.y,c.z,0.5); M.put(M.glow,w14Flame('#ffd27a'),c.x,c.y,c.z,0.5); M.lamp(c.x+0.2,c.y+1.2,c.z+0.2,0xffc870,1.2,5); }
      else if(r<0.56) M.put(M.flora,w14Fern(),c.x,c.y,c.z,0.8,1);
      else if(r<0.62) M.put(M.land,w14Stump(),c.x,c.y,c.z,0.7);
      if(r>0.8) M.mote({kind:1,x:c.x,y:c.y+0.5+c.r2*0.8,z:c.z,col:c.r2<0.5?'#d9ff6a':'#fff3a0',size:0.05,span:0.8,rate:0.2+c.r2*0.25}); },
    pondScatter(M,c){ if(c.r<0.6) M.put(M.land,w14Pad(c.r2<0.5?'#4f9a5a':'#5fae62',c.r<0.2?(c.r2<0.5?'#ff9fd0':'#fff6e0'):null),c.x,c.y,c.z,0.85);
      if(c.r>0.7) M.mote({kind:1,x:c.x,y:c.y+0.5+c.r2*0.5,z:c.z,col:'#d9ff6a',size:0.05,span:0.7,rate:0.25}); },
    /* the throne, the King on it, and his torches */
    landmark(M,x,y,z){ M.put(M.land,w14Throne(),x,y,z,1); M.put(M.glow,w14ThroneGlow(),x,y,z,1); M.put(M.land,w14bCroak(),x,y+0.93,z+0.3,1.5);
      M.lamp(x-1.4,y+1.5,z+0.7,0xffb347,1.4,6); M.lamp(x+1.4,y+1.5,z+0.7,0xffb347,1.4,6); }
  }});
