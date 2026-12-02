/* ================= World 35: Neon Noodletown ================= */
/* The rooftops of a city at night, in the rain: towers behind towers with their windows lit, signs in pink, cyan and
   yellow, noodle bars steaming, a monorail and flying cars crossing the far view, and a black canal far below that
   shows it all twice. The roofs are alarmed: beams on timers, Zapbots, signs that flicker on and off to a beat, lift
   shafts, steam vents. Between the roofs run washing lines and the cables of the noodle-delivery carts. A fall ends in
   the canal. At the top of it all is the kitchen of the noodle tower, and its cook, Wokbot 3000. */

/* ---------- the tune ---------- */
/* @song */
/* D minor, synthwave, 112 to the minute on a grid of sixteenths: a sawtooth arpeggio that never stops running, a pad of
   whole chords that swells in from nothing, a pulsing bass, four on the floor with a clap on two and four, and over it a
   lead that holds long notes, shakes them, and lets the echo answer. */
SONGS.neon=(()=>{
  const h='D5 - - - A5 - - -  F5 - - - D5 - Bb4 -  C5 - - - F5 - A5 -  G5 - - - - - E5 - ';
  const a=h+'F5 - - - A5 - - -  Bb5 - A5 - F5 - - -  G5 - - - Bb5 - D6 -  C#6 - - - - - A5 - ';
  const a2=h+'F5 - - - A5 - D6 -  F6 - - - D6 - Bb5 -  C6 - E6 - G5 - C6 -  D6 - - - - - . . ';
  const b='Bb5 - - G5 Bb5 - D6 -  E6 - - - C6 - G5 -  A5 - - F5 A5 - C6 -  D6 - - - A5 - F5 -  D5 - F5 - Bb5 - - -  G5 - Bb5 - D6 - - -  E6 - - - C#6 - A5 -  G5 - A5 - C#6 - E6 - ';
  const ch='Dm Bb F C Dm Bb Gm A  Dm Bb F C Dm Bb C Dm  Gm C F Dm Bb Gm A A7  Dm Bb F C Dm Bb C Dm';
  const d='k . h . ksp . h . k . h . ksp . h o ';
  return song({key:'D minor',bpm:112,spb:4,ec:0.75,fb:0.4},
    [{w:'sawtooth',v:0.04,det:9,vib:13,s:0.75,a:0.02,g:0.95,lp:[3.5,7],e:1,r:0.45,pan:0.1},musX2(a+a2+b+a2)],
    [{w:'sawtooth',v:0.021,g:0.6,lp:[7,1.2],q:3,pan:0.35,r:0.3},musArp(ch,16,'1 5 8 5 3^ 5 8 5 1 5 8 5 3^ 5 8 5','A3')],
    [{w:'sawtooth',v:0.013,a:0.5,s:0.9,g:1,lp:[1.2,5],r:0.85,pan:-0.3},musChord(ch,16,'x - - - - - - - - - - - - - - -','A3')],
    [{w:'sawtooth',v:0.06,h:1,g:0.6,lp:[6,1.5]},musArp(ch,16,'1 . 1 . 1 . 1 . 1 . 1 . 1 . 8 1','A1')],
    [{dr:1,v:0.9},'kx . h . ksp . h . k . h . ksp . h o '+d.repeat(6)+'k . h . ksp . h . k . h . ks s m l ']);
})();
/* @endsong */

/* ---------- models (eighths of a tile unless they say otherwise) ---------- */
const w35Win=['#ffd27a','#ffe9a0','#ffc878','#ffd27a','#9fe8ff','#ff9ad0'];
const w35Hex=c=>parseInt(c.slice(1),16);
let w35SteamAt=[]; /* where steam rises in the level that is loaded: [x, y, z, puffs a second, size] */
/* a water tank on stilts, with a ladder */
function w35TankM(){ const w='#7a5238',d='#55372a',m='#434c80',r='#2a2f58',r2='#3a4170';
  return [[-5,0,-5,1,10,1,m],[4,0,-5,1,10,1,m],[-5,0,4,1,10,1,m],[4,0,4,1,10,1,m],[-5,4.6,4.2,10,0.8,0.6,m],
    [-6,10,-6,12,1,12,r],[-5,11,-5,10,13,10,w],[-5.3,13.5,-5.3,10.6,0.8,10.6,d],[-5.3,20,-5.3,10.6,0.8,10.6,d],[-2,11,5,0.4,13,0.15,d],[1.6,11,5,0.4,13,0.15,d],
    [-6,24,-6,12,1.2,12,r],[-4.4,25.2,-4.4,8.8,1.5,8.8,r2],[-2.6,26.7,-2.6,5.2,1.5,5.2,r],[-0.8,28.2,-0.8,1.6,1.6,1.6,r2],
    [5.4,0,-0.6,0.5,23,0.5,m],[5.4,0,1.2,0.5,23,0.5,m]]; }
/* an air-conditioner: a box with a fan behind a grille */
function w35AcM(){ const c='#9aa6d0',l='#c2ccee',d='#2a2f58';
  return [[-4,0.6,-3,8,5.6,6,c],[-4.3,6.2,-3.3,8.6,0.6,6.6,l],[-3.4,0,-2.4,1.2,0.6,4.8,d],[2.2,0,-2.4,1.2,0.6,4.8,d],
    [-3.2,1.4,3,4.2,4.2,0.2,d],[-1.7,2.9,3.2,1.2,1.2,0.15,'#7df3ff'],[-3,3.3,3.2,3.8,0.4,0.1,'#5a648f'],[-1.3,1.6,3.2,0.4,3.8,0.1,'#5a648f'],
    [1.6,1.6,3,1.8,0.5,0.2,d],[1.6,2.8,3,1.8,0.5,0.2,d],[1.6,4,3,1.8,0.5,0.2,d]]; }
function w35AerialM(h){ const c='#6f7bb0',d='#434c80';
  return [[-1.5,0,-1.5,3,1,3,d],[-0.4,1,-0.4,0.8,h-1,0.8,c],[-3,h-3,-0.25,6,0.5,0.5,c],[-2,h-6,-0.25,4,0.5,0.5,c],[-1.2,h-9,-0.25,2.4,0.5,0.5,c],[-3,h-3,-0.25,0.5,1.6,0.5,c],[2.5,h-3,-0.25,0.5,1.6,0.5,c]]; }
/* the frame of a sign: two posts and a dark board. What is written on it is a glyph, and glows. */
function w35SignM(){ const k='#1a1d3a',p='#434c80'; return [[-6,0,-0.5,1,9.5,1,p],[5,0,-0.5,1,9.5,1,p],[-7.5,9,-0.6,15,10,1.2,k],[-7.9,8.6,-0.8,15.8,0.6,1.6,p],[-7.9,18.8,-0.8,15.8,0.6,1.6,p]]; }
/* what a sign says, in tubes of light, ten wide and eight tall from its foot: 0 a bowl of noodles, 1 an arrow, 2 a word, 3 three bars */
function w35GlyphM(k,c,c2){ const w='#ffffff';
  return k===0?[[-4,1,0,8,2.2,0.3,c],[-2,0,0,4,1,0.3,c],[-4.8,3.2,0,9.6,0.8,0.3,c2],[-2.6,4.8,0,0.7,2.4,0.3,w],[-0.3,5.4,0,0.7,2.4,0.3,w],[2,4.8,0,0.7,2.4,0.3,w]]
    :k===1?[[-4.6,3.3,0,5.6,1.4,0.3,c],[1,1.2,0,1.3,5.6,0.3,c],[2.3,2,0,1.2,4,0.3,c],[3.5,2.9,0,1.1,2.2,0.3,c],[-4.6,0.6,0,3,0.8,0.3,c2],[-4.6,6.6,0,3,0.8,0.3,c2]]
    :k===2?[[-3.5,6.6,0,7,0.9,0.3,c],[-4.6,4,0,9.2,0.9,0.3,c],[-3.5,0.6,0,7,0.9,0.3,c],[-0.5,0.6,0,1,6.9,0.3,c],[-3.5,2.1,0,1,1.4,0.3,c2],[2.5,2.1,0,1,1.4,0.3,c2]]
    :[[-4.5,5.6,0,9,1.2,0.3,c],[-4.5,3.4,0,6.2,1.2,0.3,c2],[-4.5,1.2,0,8,1.2,0.3,c],[2.7,3.4,0,1.8,1.2,0.3,w]]; }
/* a noodle bar: a counter under a striped awning, curtains, a pot, three stools */
function w35BarM(){ const w='#6b4630',d='#4a2f22',k='#1f2340',r='#c93d3d',c='#fff2e0',s='#aab4d8',n='#2a3a8a',t='#434c80';
  return [[-10,0,-4,20,4.6,7,w],[-10.5,4.6,-4.5,21,0.8,8,d],[-10,5.4,-4.4,20,9,1,'#3a2a55'],[-10,5.4,2.4,1,9,1,k],[9,5.4,2.4,1,9,1,k],
    [-11.5,14.4,-5.4,23,1.4,10.4,r],[-11.5,12.8,4.6,23,1.6,0.5,r],[-9,12.8,4.8,3,1.6,0.4,c],[-1.5,12.8,4.8,3,1.6,0.4,c],[6,12.8,4.8,3,1.6,0.4,c],
    [-8.4,9.6,3,3.6,3.2,0.3,n],[-3.4,9.6,3,3.6,3.2,0.3,n],[1.6,9.6,3,3.6,3.2,0.3,n],
    [3.5,5.4,-1.8,4.4,2.4,3.6,s],[4,7.8,-1.3,3.4,0.5,2.6,'#7a84b0'],[-7,5.4,-1,2.4,1.2,2.4,c],[-3.6,5.4,-0.4,2.4,1.2,2.4,c],
    [-7.5,0,4.2,2.4,3,2.4,t],[-1.2,0,4.6,2.4,3,2.4,t],[5,0,4.2,2.4,3,2.4,t]]; }
/* its lights: two paper lanterns, a strip under the counter's edge, and a bowl of noodles on the roof */
function w35BarGlowM(c){ const g=[[-11.2,8.4,4.2,2,3,2,'#ff4f4f'],[9.2,8.4,4.2,2,3,2,'#ff4f4f'],[-9.6,5.5,3.5,19.2,0.3,0.3,'#ffd27a']];
  for(const b of scaled(w35GlyphM(0,c,'#ffe14d'),1.1)) g.push([b[0],b[1]+16.2,b[2]-1,b[3],b[4],b[5],b[6]]);
  return g; }
/* a paper lantern on a post: the post, and the lantern */
function w35LampM(){ const k='#2a2f58'; return [[-1.4,0,-1.4,2.8,0.8,2.8,k],[-0.4,0.8,-0.4,0.8,12.4,0.8,k],[-0.4,12.6,-0.4,4.6,0.6,0.8,k],[2.5,11.6,-0.9,1.8,0.5,1.8,k],[2.5,7.6,-0.9,1.8,0.5,1.8,k]]; }
function w35LampGlowM(c){ return [[2.1,8.1,-1.3,2.6,3.5,2.6,c],[2.9,7.2,-0.5,1,0.4,1,'#ffe14d']]; }
/* a stub of chimney, for steam to come out of */
function w35StackM(){ return [[-2,0,-2,4,7,4,'#5a648f'],[-2.6,7,-2.6,5.2,1,5.2,'#434c80'],[-1.4,8,-1.4,2.8,0.15,2.8,'#14183a'],[-2.1,3,-2.1,4.2,0.6,4.2,'#434c80']]; }
/* a washing line on two poles behind the lane, with shirts and socks pegged out in the rain */
function w35LineM(R){ const p='#434c80', b=[[-12,0,-0.4,0.8,14,0.8,p],[11.2,0,-0.4,0.8,14,0.8,p],[-12,13.4,-0.2,24,0.2,0.2,'#c8cfe8']], cs=['#ff8fc0','#9fe8ff','#ffe9a0','#b6ff6a','#ffffff','#c8a0ff'];
  for(let x=-10;x<9;x+=3+R()*2){ const c=pick(R,cs), k=R(); if(k<0.5) b.push([x,9.4,0,2.6,4,0.3,c],[x-0.6,12,0,3.8,1.4,0.3,c]); else if(k<0.8) b.push([x,10.6,0,0.9,2.8,0.3,c],[x,10.6,0,1.6,0.8,0.3,c]); else b.push([x,8.6,0,2.4,4.8,0.3,c]); }
  return b; }
/* the monorail and a flying car, in whole tiles: each a body, and its lights */
function w35TrainM(){ const b=[]; for(let i=0;i<3;i++){ const x=i*5.4; b.push([x,0,-0.7,5,1.5,1.4,'#c9d2f0'],[x-0.02,0.25,-0.75,5.04,0.3,1.5,'#ff3fa4'],[x+0.3,1.5,-0.5,4.4,0.2,1,'#8a94b8']); } return b; }
function w35TrainGlowM(){ const b=[[15.82,0.4,-0.4,0.12,0.4,0.8,'#ffffff'],[-0.1,0.4,-0.4,0.12,0.3,0.8,'#ff3b4f']]; for(let i=0;i<3;i++) for(let k=0;k<4;k++) b.push([i*5.4+0.5+k*1.1,0.75,0.7,0.8,0.5,0.06,'#ffe9a0']); return b; }
function w35CarM(){ return [[-0.9,0,-0.4,1.8,0.45,0.8,'#2a2f58'],[-0.5,0.45,-0.35,0.9,0.32,0.7,'#434c80']]; }
function w35CarGlowM(){ return [[0.9,0.1,-0.3,0.1,0.22,0.6,'#fff3c2'],[-1,0.1,-0.3,0.1,0.22,0.6,'#ff3b4f'],[-0.7,-0.09,-0.3,1.4,0.07,0.6,'#3ff0ff']]; }

/* Awnings to bounce on: red and cream stripes with a scalloped edge and a tube of light along the front */
BOUNCE_LOOKS.neonAwning=function(g,part,c){
  for(let x=0;x<16;x+=4){ PX(g,c[0],x,0,2,16); PX(g,c[1],x+2,0,2,16); }
  PX(g,c[2],0,0,16,1);
  if(part===0){ PX(g,'#ffffff',1,3,1,1); PX(g,'#ffffff',9,10,1,1); return; }
  for(let x=0;x<16;x+=4){ PX(g,c[2],x,12,2,4); PX(g,c[0],x+2,13,2,3); } PX(g,'#3ff0ff',0,1,16,1); };

/* ---------- the world's own creatures ---------- */
/* a Zapbot in the city's colours */
function w35ZapbotM(){ return mDrone('#5a66a8','#2a2f58','#7df3ff').concat([[-3.9,3.6,-0.4,0.3,0.5,0.8,'#7df3ff'],[3.6,3.6,-0.4,0.3,0.5,0.8,'#7df3ff'],[-2,1.2,2.5,4,0.5,0.3,'#ff3fa4']]); }
/* a pigeon: plump and grey, a green sheen at the neck, one beady eye each side of the beak */
function w35PigeonM(){ const c='#8a94b8',l='#b4bedc',d='#5a648f'; return [
  [-2.2,0.8,-2.6,4.4,3.4,5,c],[-1.7,3.4,0.6,3.4,2.8,2.8,l],[-1.8,3,0.5,3.6,0.7,3,'#5fd6b0'],
  ...eye(-1.6,4.4,3.4,1.3,1.3,0.7,0.8,0.3,0.2),...eye(0.3,4.4,3.4,1.3,1.3,0.7,0.8,0.3,0.2),
  [-0.5,3.7,3.4,1,0.7,1.1,'#ffb347'],[-1.4,1.8,-4.2,2.8,1,1.8,d],[-1,1.2,-5.4,2,0.8,1.4,d],
  [-1.5,0,-0.4,0.9,0.8,1.4,'#ff8f7a'],[0.6,0,-0.4,0.9,0.8,1.4,'#ff8f7a'],[-1.4,1.2,2.4,2.8,1.6,0.2,l]]; }
function w35PigeonWingM(sx){ const d='#6a7498',l='#a8b2d4'; return sx>0?[[0,-0.4,-1.6,3.4,0.8,3.2,d],[3.4,-0.2,-1.1,1.8,0.5,2.2,d],[0.5,0.4,-1.2,2.4,0.12,2.2,l]]:[[-3.4,-0.4,-1.6,3.4,0.8,3.2,d],[-5.2,-0.2,-1.1,1.8,0.5,2.2,d],[-2.9,0.4,-1.2,2.4,0.12,2.2,l]]; }
/* The pigeon flies a figure of eight, as a Batty does, and can be stomped. All it knows is in plain numbers on e. */
defEnemy('neonPigeon',{h:0.7,stomp:true,fly:true, init(e,d){ e.ox=d.x; e.oy=d.y; e.rx=d.rx||3; e.ry=d.ry||1; e.sp=d.sp||1.3; },
  mesh(){ const g=new T.Group(), u=g.userData; u.body=vmesh('w35Pigeon',w35PigeonM); u.wl=vmesh('w35PigeonWL',()=>w35PigeonWingM(-1)); u.wr=vmesh('w35PigeonWR',()=>w35PigeonWingM(1));
    u.wl.position.set(-2.2*S8,3.2*S8,-0.6*S8); u.wr.position.set(2.2*S8,3.2*S8,-0.6*S8); g.add(u.body,u.wl,u.wr); return g; },
  tick(e){ e.x=e.ox+Math.sin(e.t*e.sp)*e.rx; e.y=e.oy+Math.sin(e.t*e.sp*2)*e.ry; },
  anim(e,m,dt,time){ const u=m.userData; u.wl.rotation.z=Math.sin(time*15+e.ox)*0.75; u.wr.rotation.z=-u.wl.rotation.z; m.rotation.y=(Math.cos(e.t*e.sp)>0?1:-1)*1.05; m.rotation.z=Math.sin(time*4+e.ox)*0.06; }});

/* ---------- the steambun ---------- */
/* A steamed bun that got up and walked out of the kitchen, in its bamboo basket. It plods along, turning at walls and
   ledges. Every few seconds its lid rattles (the warning), and then it stops and blows a column of steam straight up:
   while it steams it is too hot to land on. Stomp it between times. */
function w35BunM(){ const b='#fff4e6',l='#ffffff',d='#e8d6c0',k='#c9a06a',kd='#8a6a3a';
  return [[-3.6,0,-3.2,7.2,2,6.4,k],[-3.8,1.6,-3.4,7.6,0.6,6.8,kd],[-3.2,2.2,-2.8,6.4,3.2,5.6,b],[-2.6,5.4,-2.2,5.2,1,4.4,b],[-1.4,6.4,-1.2,2.8,0.8,2.4,d],[-0.5,7.2,-0.5,1,0.6,1,'#ff8fa8'],
    [-2.4,5,2.3,1,0.6,0.4,d],[1.4,5,2.3,1,0.6,0.4,d],[-2.6,2.6,2.8,5.2,0.4,0.2,l],
    ...eye(-2,3.4,2.8,1.4,1.4,0.6,0.8,0.3,0.2),...eye(0.6,3.4,2.8,1.4,1.4,0.6,0.8,0.3,0.2),[-0.6,2.7,2.9,1.2,0.4,0.15,INK],[-3,3,2.9,0.8,0.5,0.1,'#ffb3c0'],[2.2,3,2.9,0.8,0.5,0.1,'#ffb3c0']]; }
defEnemy('neonBun',{w:0.9,h:0.9,stomp:true,
  init(e,d){ e.vx=-1; e.st=0; e.stT=1.5+Math.random()*2; },
  mesh:()=>G1('w35Bun',w35BunM),
  spiky:e=>e.st===2,
  tick(e,dt){ e.stT-=dt;
    if(e.st===0){ if(e.stT<=0){ e.st=1; e.stT=0.7; e.sv=e.vx; e.vx=0; } else if(ledgeAhead(e)) e.vx=-e.vx; }
    else if(e.st===1){ if(e.stT<=0){ e.st=2; e.stT=1.3; if(onScreen(e)){ soundAt(e.x); sfx.geyser(); } } }
    else if(e.stT<=0){ e.st=0; e.stT=2.4+Math.random()*1.4; e.vx=e.sv||-1; }
    walk(e,dt); },
  anim(e,m,dt,time){ m.rotation.y=(e.vx<0||e.sv<0?-1:1)*0.4;
    m.rotation.z=e.st===1?Math.sin(time*50)*0.06:e.st===0?Math.sin(time*8+e.x)*0.05:0;
    const q=e.st===2?1.08:1; m.scale.set(1/q,q,1/q);
    if(e.st===2&&Math.random()<dt*40) spawnPart(e.x+(Math.random()-0.5)*0.3,e.y+e.h+0.1,0.1,'#ffffff',(Math.random()-0.5)*0.4,3+Math.random()*1.5,0,0.55,0.18,-0.4,false,{grow:2.2,drag:0.6});
    else if(e.st===1&&Math.random()<dt*10) spawnPart(e.x,e.y+e.h,0.1,'#ffffff',0,0.8,0,0.3,0.08,-0.3); }});

/* ---------- Wokbot 3000, the world's boss ---------- */
/* the noodle bar's cook: a boiler on legs with a wok for a hat, and the noodles in it */
function w35bWok(){ const c='#9aa7c2',d='#5a6788',l='#d5deee',k='#2c3048',n='#3ff0ff'; return [
  [-4,1.6,-3.4,8,6.4,6.8,c],[-3.4,8,-2.8,6.8,1,5.6,l],[-4.3,3.2,-3.7,8.6,1,7.4,d],[-4.3,6,-3.7,8.6,0.6,7.4,d],
  [-3,4.6,3.4,6,2.8,0.3,k],[-2.4,5.2,3.7,1.6,1.6,0.15,n],[0.8,5.2,3.7,1.6,1.6,0.15,n],[-1.9,5.7,3.85,0.6,0.6,0.1,WHITE],[1.3,5.7,3.85,0.6,0.6,0.1,WHITE],
  [-2.2,2.4,3.4,4.4,1.2,0.3,k],[-1.8,2.7,3.7,0.6,0.6,0.15,'#ffe14d'],[-0.8,2.7,3.7,0.6,0.6,0.15,'#ffe14d'],[0.2,2.7,3.7,0.6,0.6,0.15,'#ffe14d'],[1.2,2.7,3.7,0.6,0.6,0.15,'#ffe14d'],
  [-5,9,-4.4,10,0.8,8.8,k],[-4.2,9.8,-3.6,8.4,0.6,7.2,'#3a4266'],[-5.8,9.2,-0.5,0.9,0.5,1,k],[4.9,9.2,-0.5,0.9,0.5,1,k],
  [-5.6,3,-1,1.6,3.6,2,d],[4,3,-1,1.6,3.6,2,d],[-6,2,-1.2,2.2,1.4,2.4,l],[3.8,2,-1.2,2.2,1.4,2.4,l],
  [-3.2,0,-1.6,2.4,1.6,3.6,d],[0.8,0,-1.6,2.4,1.6,3.6,d],[-0.3,10.4,-0.3,0.6,1.6,0.6,d],[-0.6,12,-0.6,1.2,1.2,1.2,'#ff4f7b']]; }
function w35bNoodles(){ const y='#ffe08a',o='#ffb347'; return [[-3.4,10.2,-2.8,6.8,0.8,5.6,y],[-2.4,11,-1.8,2,0.6,1.6,o],[0.6,11,0.2,1.8,0.6,1.6,o],[-0.6,11,-2.4,1.2,0.5,1.2,'#7ee0a8'],[1.4,11,-1.8,1,0.8,1,'#ff8fa8']]; }
/* a dumpling on fire, for throwing */
function w35bDumpling(){ return [[-2,-1.6,-2,4,3,4,'#fff2e0'],[-1.4,1.4,-1.4,2.8,1,2.8,'#f0dcc0'],[-0.5,2.4,-0.5,1,0.6,1,'#e8c8a0'],[-2.6,-1.2,-1.4,0.8,2,2.8,'#ff7a1f'],[1.8,-1.2,-1.4,0.8,2,2.8,'#ffb02e'],[-1.2,-2.4,-1.2,2.4,0.8,2.4,'#ff7a1f']]; }
/* He plods after the hero with his wok too hot to touch, and tosses flaming dumplings in arcs. Then his eyes flicker
   red (the tell) and a beam sweeps the floor in front of him: jump it. That overheats him, and he stands venting steam
   with stars over his head: his top is safe to land on then. From the third stomp on he adds a round: he crouches,
   shuddering, leaps up high and comes down on the floor so hard that a shockwave runs out both ways (jump it), and only
   then fires the beam. For the last stomp he fires it twice. */
defBoss('wokbot','Wokbot 3000','Wokbot 3000 boils over and sits down in a cloud of steam. Every sign in Noodletown lights up at once, and the rain stops.',{
  init(e,d){ bossInit(e,d); e.w=2.4; e.h=2.7; e.st='walk'; e.stT=1.4; e.spiky=true; e.dir=-1; e.beam=0; e.reach=0; e.shots=0; },
  mesh(){ const g=new T.Group(), m=vmesh('w35Wok',w35bWok), nd=vmesh('w35WokNoodles',w35bNoodles), bm=new T.Mesh(partGeo,pmatOf('#ff3b6b',true)), core=new T.Mesh(partGeo,pmatOf('#ffffff',true));
    m.scale.setScalar(2.2); nd.scale.setScalar(2.2); bm.visible=core.visible=false; g.add(m,nd,bm,core); Object.assign(g.userData,{bot:m,nd,bm,core}); return g; },
  tick(e,dt){ const p=player, rage=(e.hp0-e.hp)/e.hp0; e.inv=Math.max(0,e.inv-dt); e.stT-=dt; e.beam=0;
    const aim=()=>{ e.st='aim'; e.stT=0.95-rage*0.2; e.dir=p.x<e.x?-1:1; e.reach=tongueReach(e,30); soundAt(e.x); sfx.bleep(); };
    if(e.st==='walk'){ e.spiky=true; e.dir=p.x<e.x?-1:1; if(e.onGround) e.vx+=(e.dir*(1.3+rage)-e.vx)*Math.min(1,dt*3); if(e.stT<=0){ e.st='toss'; e.stT=0.9+rage*0.4; e.n=0; e.vx=0; } }
    else if(e.st==='toss'){ const want=2+Math.round(rage*2), due=Math.floor((0.9+rage*0.4-e.stT)/0.3); e.vx=0;
      if(due>e.n&&e.n<want&&!p.dead){ e.n++; throwAt(e.x,e.y+3.2,clamp((p.x-e.x)/1.15+(e.n-1.5)*1.6,-9,9),11.5,w35bDumpling,'w35Dump',{r:0.36,glow:false,col:'#ff7a1f'}); soundAt(e.x); sfx.fire(); }
      if(e.stT<=0){ e.shots=rage>0.7?2:1; if(rage>0.35){ e.st='crouch'; e.stT=0.75; soundAt(e.x); sfx.bossRoar(); } else aim(); } }
    else if(e.st==='crouch'){ e.vx=0; if(Math.random()<dt*14) dust(e.x+(Math.random()-0.5)*2,e.y,1,Math.random()<0.5?-1:1); if(e.stT<=0&&e.onGround){ e.st='leap'; e.vy=17; e.onGround=false; e.dir=p.x<e.x?-1:1; e.vx=clamp((p.x-e.x)*0.6,-3,3); } }
    else if(e.st==='leap'){ /* the landing is in bossMove below */ }
    else if(e.st==='aim'){ e.beam=-1; e.vx=0; if(e.stT<=0){ e.st='beam'; e.stT=0.34; soundAt(e.x); sfx.laser(); flash(0.08); } }
    else if(e.st==='beam'){ e.beam=1; if(tongueHits(e,1.2,e.reach-1.2,0,0.6)) hurtPlayer(); if(e.stT<=0){ e.shots--; if(e.shots>0) aim(); else { e.st='vent'; e.stT=2.8-rage*0.8; soundAt(e.x); sfx.geyser(); } } }
    else if(e.st==='vent'){ e.spiky=false; e.vx=0; if(e.stT<=0){ e.st='walk'; e.stT=1.4-rage*0.5; } }
    const thud=bossMove(e,dt);
    if(e.st==='leap'&&e.onGround){ e.vx=0; if(!thud){ shake(0.3); sfx.thud(); } shockwave(e.x,e.y); ripple(e.x,e.y+1,0.02,0.5,0.5); e.st='settle'; e.stT=0.9; }
    else if(e.st==='settle'){ e.vx=0; if(e.stT<=0) aim(); } },
  hurt(e){ e.st='walk'; e.stT=1.1; e.spiky=true; e.vx=0; },
  anim(e,m,dt,time){ const u=m.userData; u.bot.rotation.y=u.nd.rotation.y=e.dir*0.6;
    u.bot.rotation.z=e.st==='vent'?Math.sin(time*30)*0.03:e.st==='crouch'?Math.sin(time*60)*0.05:e.onGround&&e.st==='walk'?Math.sin(time*7)*0.05:0;
    const sq=e.st==='crouch'?0.86:e.st==='leap'?1.08:1; u.bot.scale.set(2.2/Math.sqrt(sq),2.2*sq,2.2/Math.sqrt(sq)); u.nd.scale.copy(u.bot.scale);
    u.nd.visible=e.st!=='vent'; u.bm.visible=e.beam!==0&&(e.beam>0||((time*16|0)%2===0)); u.core.visible=e.beam>0;
    if(u.bm.visible){ const ln=Math.max(0.1,e.reach-1.2), th=e.beam>0?0.34+Math.sin(time*50)*0.05:0.05; u.bm.position.set(e.dir*(1.2+ln/2),0.32,0.3); u.bm.scale.set(ln,th,th); u.core.position.copy(u.bm.position); u.core.scale.set(ln,th*0.4,th*0.6); if(e.beam>0) glowAt(e.x+e.dir*4,e.y+0.4,0.8,0xff3b6b,1.5,9); }
    if(e.st==='vent'){ if(Math.random()<dt*30) puff(e.x+(Math.random()-0.5)*1.4,e.y+2.6,'#ffffff',1,0.22,2.4); bossStars(e,time); }
    else if(e.spiky&&Math.random()<dt*10) spawnPart(e.x+(Math.random()-0.5)*1.8,e.y+2.8,0.3,'#ffb02e',0,1.5,0,0.4,0.09,-2,true);
    bossBlink(e,m,time); }});

/* ---------- the theme ---------- */
THEMES.neon={ music:'neon', air:'rain',
  /* evening, with the last blue in the sky: the glow of the city along the skyline, blue above it */
  sky:['#1b2a7a','#7a4a9e','#ff9ab0'], skyMid:0.6, sunGlow:0, stars:0.22, cloud:0.55, cloudCol:'#8a78c4', cloudShade:'#2f2c66', cloudY:0.74, neb:['#ff3fa4','#3fd0ff'], nebI:0.2,
  fog:0x5a4690, fogNear:16, fogFar:135,
  hemiSky:0xc2ccff, hemiGround:0xff9ad0, hemiI:0.74, sunI:0.5, sunCol:0xa8d4ff, sunDir:[-0.4,0.72,0.56],
  /* wet roofs: dark slate laid in courses, with a bright line along every edge */
  top:'#3d4577', topS:['#475089','#343b68','#4f5a98','#6170b8'], dirt:'#2b3058', dirtS:['#23274a','#353b6a','#1d2140'], cap:'#4a5596', capL:'#7df3ff', capD:'#181b38', stone:true,
  brick:['#c2457f','#7a2455','#ff8fc0'], hard:['#6f7bb0','#aab6ea','#434c80'], pipe:['#22c7b8','#9ffff0','#12807a','#06302f'],
  semi:'beam', plat:['#ffd23e','#c9741f'], dust:'#cfe0ff', back:-5.5,
  /* the canal: black, and a mirror. Nobody swims in it. */
  liquid:{kind:'canal',a:'#0c1236',b:'#7df3ff',op:1,far:60,mirror:0.85,glint:'#ff8fd0',flow:0.5},
  bounce:{kind:'neonAwning',cols:['#c93d3d','#fff2e0','#7a2455']}, bounceCol:'#cfe0ff', laser:'#ff2e6a',
  /* steam from the vents, washing lines, the delivery carts on their cables, and bumpers like neon rings */
  geyser:['#dfe8ff','#ffffff'], rope:['#e8ecff','#9aa4c8','#ff3fa4'], cart:['#c93d3d','#ffe14d','#2a2f58'], rail:['#8a94b8','#262b55'],
  bumper:['#3ff0ff','#1a1d3a','#ff3fa4'], crack:['#7a7290','#a8a0c0','#4a4460'], door:['#2a2f58','#c93d3d','#ffe14d'],
  bloom:1.0, hi:0.2, rays:0, sat:1.12, con:1.05, vig:0.5, grade:{shadow:[0.92,0.96,1.14],high:[1.07,0.98,1.03]},
  skins:{drone:w35ZapbotM}, neons:['#ff3fa4','#3ff0ff','#ffe14d'],
  looks:[null,
    /* deep night */
    {sky:['#050818','#2a1a5a','#6a2f8a'],fog:0x241c52,hemiSky:0x9aa8ff,hemiGround:0xff7ac8,hemiI:0.68,sunI:0.42,sunCol:0x8ab8ff,stars:0.55,shoot:1,cloud:0.38,cloudCol:'#4a4490',cloudShade:'#171a40',nebI:0.3,
      cap:'#4a4f9a',capL:'#ff7ac8',neons:['#ff3fa4','#8a6cff','#3ff0ff'],liquid:{kind:'canal',a:'#070b26',b:'#ff9ad0',op:1,far:60,mirror:0.88,glint:'#7df3ff',flow:0.5},grade:{shadow:[0.9,0.94,1.18],high:[1.06,0.98,1.06]}},
    /* the sign district: a haze of magenta, lit from below in green */
    {sky:['#1c0f40','#a03a9a','#ff5fae'],skyMid:0.62,fog:0x7a3288,hemiSky:0xd8b0ff,hemiGround:0x6ff0d8,hemiI:0.72,sunI:0.45,sunCol:0xff9ad8,stars:0.1,cloud:0.3,cloudCol:'#c47ad8',cloudShade:'#4a2470',neb:['#3ff0c0','#ffe14d'],nebI:0.26,
      cap:'#5a4a96',capL:'#b6ff6a',neons:['#b6ff6a','#ff3fa4','#3ff0ff','#ffe14d'],liquid:{kind:'canal',a:'#160c36',b:'#b6ff6a',op:1,far:60,mirror:0.85,glint:'#ff5fae',flow:0.5},grade:{shadow:[1.0,0.92,1.14],high:[1.06,1.0,0.98]}},
    /* a storm: low cloud, hard rain, lightning */
    {sky:['#080a18','#2e3a5c','#51618a'],skyMid:0.62,fog:0x2c3654,hemiSky:0xa8b8dc,hemiGround:0x7f8fc0,hemiI:0.66,sunI:0.36,sunCol:0xb8d0ff,stars:0,cloud:0.95,cloudCol:'#55628a',cloudShade:'#141a2e',cloudY:0.68,nebI:0.06,storm:1,sat:1.02,
      cap:'#4a5a8a',capL:'#cfe6ff',neons:['#3ff0ff','#ff3fa4','#cfe6ff'],liquid:{kind:'canal',a:'#080c1c',b:'#cfe6ff',op:1,far:60,mirror:0.8,glint:'#cfe6ff',flow:1.5},grade:{shadow:[0.9,0.97,1.12],high:[1.0,1.0,1.06]}},
    /* the kitchen roof: everything lit by the burners */
    {sky:['#1c0a18','#8a2a2a','#ff7a2e'],skyMid:0.62,fog:0x6a2630,hemiSky:0xffc4a8,hemiGround:0xff7a3d,hemiI:0.72,sunI:0.5,sunCol:0xffb878,stars:0,cloud:0.5,cloudCol:'#b8553f',cloudShade:'#34121c',neb:['#ff7a2e','#ffd23e'],nebI:0.24,kitchen:1,
      top:'#4a3f6a',cap:'#7a4a5a',capL:'#ffb02e',neons:['#ff7a3d','#ffe14d','#ff3b4f'],liquid:{kind:'canal',a:'#1a0a14',b:'#ffb02e',op:1,far:60,mirror:0.85,glint:'#ff7a2e',flow:0.5},grade:{shadow:[1.06,0.94,1.0],high:[1.08,1.0,0.92]}}],
  /* the far view: a skyline a long way off, towers in the middle distance with signs down their corners, the monorail
     on its pylons, and the far bank of the canal with its billboards, tanks and steaming kitchens. Flying cars, the
     train, searchlights, rain near and far, and lightning now and then. */
  scenery(S,R){
    const W=S.W, far=S.far, gf=S.glowFar, soft=S.soft, ly=S.L.liquidY, storm=!!TH.storm, kitchen=!!TH.kitchen, NE=TH.neons;
    w35SteamAt=[];
    /* a tower standing in the canal: a dark block, a cap, and rows of lit windows up its face */
    const tower=(x,z,w,top,d,col,cw,chh,lit)=>{
      far.push([x-w/2,ly-42,z-d,w,top-ly+42,d,col],[x-w/2-0.25,top,z-d-0.25,w+0.5,0.45,d+0.5,shade(col,1.3)]);
      const cols=Math.max(1,Math.floor((w-0.8)/cw)), rows=Math.max(0,Math.floor((top-ly-1)/chh)), x0=x-cols*cw/2;
      for(let j=0;j<rows;j++) for(let i=0;i<cols;i++){ if(R()>lit) continue; let n=1; while(i+n<cols&&R()<0.3) n++;
        soft.push([x0+i*cw+cw*0.18,top-(j+1)*chh+chh*0.2,z,n*cw-cw*0.36,chh*0.56,0.08,pick(R,w35Win)]); i+=n; }
    };
    /* the skyline; a tall level sees more of it, so it stands taller there */
    const lift=Math.max(0,S.H-16)*0.7;
    for(let x=-90;x<W+90;x+=7+R()*8){ const z=-74-R()*22, w=5+R()*7, top=5+lift+R()*13+(R()<0.15?9:0); tower(x,z,w,top,6,'#161a40',2.4,2.3,0.3);
      if(R()<0.4){ const h=3+R()*4; far.push([x-0.15,top+0.45,z-3,0.3,h,0.3,'#2a2f58']); gf.push([x-0.3,top+0.45+h,z-3.15,0.6,0.6,0.6,'#ff3b4f']); } }
    /* the middle distance: some wear a sign down one corner, some an aerial with a red light */
    for(let x=-60;x<W+60;x+=8+R()*9){ const z=-40-R()*16, w=4.5+R()*5, top=4+lift*0.8+R()*10, q=R(); tower(x,z,w,top,6,'#1c2150',1.5,1.6,0.42);
      if(q<0.4){ const c=pick(R,NE), sx=x+(R()<0.5?-w/2+0.3:w/2-1.1), n=3+((R()*3)|0); far.push([sx-0.15,top-2.1-(n-1)*1.1,z+0.02,1.1,n*1.1+0.3,0.1,'#0e1130']); for(let k=0;k<n;k++) gf.push([sx,top-1.5-k*1.1,z+0.12,0.8,0.8,0.1,c]); }
      else if(q<0.7){ const h=2.5+R()*3; far.push([x-0.12,top+0.45,z-3,0.25,h,0.25,'#3a4170']); gf.push([x-0.25,top+0.45+h,z-3.12,0.5,0.5,0.5,'#ff3b4f']); } }
    /* the monorail: a beam on pylons with a line of light under it, and two trains that come by in turn */
    { const ry=6.6+lift*0.5, span=W+260; far.push([-90,ry,-34.6,W+180,0.5,1.2,'#262b55']); gf.push([-90,ry-0.14,-33.4,W+180,0.12,0.06,NE[1%NE.length]]);
      for(let x=-84;x<W+90;x+=13) far.push([x-0.5,ly-3,-34.5,1,ry-ly+3,1,'#1c2150']);
      for(let i=0;i<2;i++){ const g=new T.Group(), off=i*span*0.5; g.add(new T.Mesh(geo('w35Train',w35TrainM,1),MAT.vox),new T.Mesh(geo('w35TrainG',w35TrainGlowM,1),MAT.glow)); g.position.set(-200,ry+0.5,-34); world.add(g);
        critters.push({tick(dt,time){ g.position.x=(time*11+off)%span-110; }}); } }
    /* the far bank: a street front of lower roofs, with billboards, water tanks and kitchens on them */
    for(let x=-34;x<W+34;){ const w=5+R()*6, z=-20-R()*5, top=1.6+R()*7.5, q=R(); x+=w/2;
      tower(x,z,w,top,7,'#232857',1.25,1.35,0.5);
      if(q<0.3) put(S.near,scaled(w35TankM(),1.4),x*8,top*8+3.6,(z-3.5)*8);
      else if(q<0.62){ const c=pick(R,NE), c2=pick(R,NE), k=(R()*4)|0; far.push([x-2.5,top+1.5,z-1.6,5,3.7,0.3,'#0e1130'],[x-2,top+0.45,z-1.5,0.3,1.1,0.3,'#3a4170'],[x+1.7,top+0.45,z-1.5,0.3,1.1,0.3,'#3a4170']);
        put(S.glow,scaled(w35GlyphM(k,c,c2),3.4),x*8,(top+1.75)*8,(z-1.3)*8); }
      else if(q<(kitchen?0.95:0.8)){ far.push([x-0.6,top+0.45,z-2.6,1.2,1.1,1.2,'#3a4170']); w35SteamAt.push([x,top+1.6,z-2,kitchen?2.4:1.5,0.36]); }
      if(R()<0.55) gf.push([x-w/2,top+0.45,z+0.04,w,0.1,0.08,pick(R,NE)]);
      x+=w/2+0.4+R()*2.5; }
    /* low cloud, and searchlights that lean about in it */
    for(let x=-60;x<W+60;x+=(storm?16:30)+R()*24) S.addCloud(x,13+lift+R()*5,-46-R()*30,R,storm?'#3a4466':kitchen?'#6a3a4a':'#5a4f98',storm?1.2+R():undefined);
    for(let x=20+R()*30;x<W;x+=46+R()*40){ const ln=(R()-0.5)*0.9, m=S.addShaft(x,ly,-44-R()*10,2.6,30+lift,pick(R,NE),ln); critters.push({tick(dt,time){ m.rotation.z=ln+Math.sin(time*0.3+x)*0.16; }}); }
    /* flying cars: a dark body, headlights, tail lights */
    for(let i=0;i<Math.ceil(W/55)+2;i++){ const z=-37-R()*20, y0=8.5+lift+R()*7, sp=(R()<0.5?-1:1)*(5+R()*6), ph=R()*400, span=W+180, g=new T.Group();
      g.add(new T.Mesh(geo('w35Car',w35CarM,1),MAT.vox),new T.Mesh(geo('w35CarG',w35CarGlowM,1),MAT.glow)); if(sp<0) g.rotation.y=Math.PI; g.position.set(-99,y0,z); world.add(g);
      critters.push({tick(dt,time){ const u=(time*Math.abs(sp)+ph)%span; g.position.x=sp>0?u-90:W+90-u; g.position.y=y0+Math.sin(time*0.6+ph)*0.35; }}); }
    /* rain, far and near; over the kitchens, steam and sparks as well */
    S.addWeather('rain',storm?{n:720,vel:[-10,-25,0],tilt:-0.38,size:[0.04,0.9]}:{n:440});
    S.addWeather('rain',{n:storm?90:50,z:6,size:[0.055,1.3],box:[46,18,4],op:0.32,vel:storm?[-10,-25,0]:[-5,-22,0],tilt:storm?-0.38:-0.22});
    if(kitchen){ S.addWeather('dust',{n:60,size:[0.5,0.5],cols:['#fff0e6','#ffd9c2'],vel:[0.3,1.4,0],op:0.16,sway:[0.8,0.4,0.5],box:[46,16,8],z:-4}); S.addWeather('ember',{n:40}); }
    /* lightning: the sky goes white for a moment, and now and then thunder follows */
    { let next=(storm?2:6)+R()*8, again=0;
      critters.push({tick(dt){ next-=dt; if(again>0){ again-=dt; if(again<=0) skyU.uBolt.value=0.85; }
        if(next<=0){ next=(storm?3.5:10)+Math.random()*(storm?6:16); skyU.uBolt.value=1; if(storm){ flash(0.07); if(Math.random()<0.6) again=0.16; }
          if(G.state==='play'&&Math.random()<(storm?0.5:0.3)) sfx.thunder(); } }}); }
    /* steam from every kitchen and chimney near the camera, and the rain splashing on whatever it lands on */
    critters.push({tick(dt){ if(!(dt>0)) return;
      for(const s of w35SteamAt) if(Math.abs(s[0]-camX)<viewHalfW+6&&Math.random()<dt*s[3]) spawnPart(s[0]+(Math.random()-0.5)*0.3,s[1],s[2],kitchen?'#fff0e6':'#dfe8ff',(Math.random()-0.5)*0.3,0.8+Math.random()*0.5,0,1.7,s[4],-0.3,false,{grow:2.6,drag:0.5,spin:0.8});
      if(Math.random()<dt*(storm?26:14)){ const x=camX+(Math.random()-0.5)*2*viewHalfW, tx=Math.floor(x); if(tx<0||tx>=W) return; let ty=H-1; while(ty>=0&&!solidAt(tx,ty)) ty--;
        if(ty>=0) spawnPart(x,ty+1.04,tileAt(tx,ty)===GROUND?-4.5+Math.random()*5.8:(Math.random()-0.5)*1.6,'#cfe0ff',(Math.random()-0.5)*1.2,1.4+Math.random(),0,0.22,0.05,12); } }});
  },
  /* on the roofs: a parapet along the back with a line of light on it, another line under the front lip, windows in
     the wall below; and standing about, water tanks, noodle bars, signs, aerials, lanterns, washing lines,
     air-conditioners, chimneys, crates, dishes and puddles */
  decor(S,D,R){
    const r=R(), y=D.ty*8, bz=D.back*8, NE=TH.neons, kitchen=!!TH.kitchen, c0=NE[((D.x>>4)+D.ty)%NE.length];
    S.near.push([D.x*8,y,bz,8,2.2,1.4,'#262b55']);
    S.glow.push([D.x*8,y+2.2,bz+0.35,8,0.4,0.5,c0],[D.x*8,y-2.7,12.02,8,0.45,0.2,c0]);
    for(let wy=D.ty-1.1;wy>0.5;wy-=1.5) if(R()<0.38) S.soft.push([D.x+0.18+R()*0.2,wy,1.5,0.42,0.52,0.03,pick(R,w35Win)]);
    if(!D.free(2)) return;
    const x=D.jx(), open=D.open;
    if(r<0.03&&D.free(5)&&open) put(S.near,w35TankM(),x,y,D.zb(2.7,3.6));
    else if(r<(kitchen?0.1:0.065)&&D.free(4)&&open){ const z=D.zb(2.7,3.5); put(S.near,w35BarM(),x,y,z); put(S.glow,w35BarGlowM(pick(R,NE)),x,y,z);
      lamps.push({x:x/8,y:D.ty+1.3,z:z/8+1,col:'#ff9a6a',power:1.3,reach:7}); w35SteamAt.push([x/8+0.6,D.ty+1.05,z/8-0.1,2.2,0.15]); }
    else if(r<0.115&&D.free(4)&&open){ const z=D.zb(2.4,4.4), c=pick(R,NE); put(S.near,w35SignM(),x,y,z); put(S.glow,w35GlyphM((R()*4)|0,c,pick(R,NE)),x,y+9.6,z+0.65);
      lamps.push({x:x/8,y:D.ty+1.7,z:z/8+0.7,col:c,power:1.2,reach:6.5}); }
    else if(r<0.155&&D.free(4)&&open){ const z=D.zb(2,4.8), h=16+R()*9; put(S.near,w35AerialM(h),x,y,z); S.glow.push([x-0.5,y+h,z-0.5,1,1,1,'#ff3b4f']); }
    else if(r<0.215&&D.free(3)&&open){ const z=D.zb(1.5,4.4), c=kitchen?'#ff7a3d':pick(R,['#ff4f4f','#ff7a3d','#ff3fa4']); put(S.near,w35LampM(),x,y,z); put(S.glow,w35LampGlowM(c),x,y,z);
      lamps.push({x:x/8+0.4,y:D.ty+1.2,z:z/8,col:c,power:1.1,reach:6}); }
    else if(r<0.24&&D.free(3)&&open&&!kitchen) put(S.near,w35LineM(R),x,y,D.zb(3.2,4.6));
    else if(r<0.31) put(S.near,w35AcM(),x,y,D.zb(1.7,4.6));
    else if(r<0.355){ const z=D.zb(1.7,4.6); put(S.near,w35StackM(),x,y,z); w35SteamAt.push([x/8,D.ty+1.05,z/8,1.4,0.13]); }
    else if(r<0.4) put(S.near,dCrate(pick(R,['#5a648f','#7a5238','#434c80'])),x,y,D.zb(1.6,4.8));
    else if(r<0.435&&D.free(3)) put(S.near,dDish(),x,y,D.zb(1.8,4.8));
    else if(r<0.54){ const z=D.zb(1.3,4.6), w=3+R()*4; S.near.push([x-w/2,y,z-1.5,w,0.12,3,'#5868a8'],[x-w/2+0.6,y+0.12,z-0.9,w*0.4,0.05,1,'#8fa0e0']); }
    /* now and then a little bulb on the roof's front lip */
    if(R()<0.1) S.glow.push([D.jx(),y,D.zf()-0.4,0.7,0.7,0.7,pick(R,NE)]);
  }
};

/* ---------- the levels ---------- */
/* 35-1: Rooftop Run. Evening rain, and a run across the roofs of Noodletown: gaps a run wide between the buildings,
   the striped awnings of the noodle bars to bounce up onto taller roofs, and washing lines strung over the widest
   alleys to swing across by. Steambuns out of the kitchens, pigeons, the first Zapbots, an alarm beam over the way.
   A pipe on the last roof goes down to a laundry. */
function w35l1(){
  const B=LevelBuilder(284,'neon');
  B.liquid(0.7).room(0,255).room(260,283,0,15,true);
  B.ground(0,30).ground(36,40).ground(44,60,8).ground(65,71,6).ground(83,104,6).ground(110,140).ground(146,170,4).ground(174,195,10).ground(208,222,7).ground(226,255);
  B.coins(7,3,3).row(11,5,'?M?').enemy('neonBun',20);
  B.arc(30,4,6);
  /* the first awning: a hop gets onto the tall roof, a held bounce reaches the drop above it */
  B.sign(37,'Noodle-bar awnings are bouncy. Hold {jump} as you land to go high.');
  B.fill(41,2,43,2,HARD).row(41,3,'JJJ').coinCol(42,6,3).drop(42,13);
  B.enemy('drone',52,10.5,{ry:1.5}).row(55,12,'?B?').coins(57,9,3);
  /* for Pogo: a ledge over the tall roof */
  B.row(47,14,'==').coins(47,15,2);
  B.enemy('neonPigeon',62,11,{rx:2});
  /* the first washing line, over the widest alley; for Pip, coins far out over it */
  B.sign(67,'Washing lines! Jump to the peg at the end and swing. {jump} lets go.',6);
  B.vine(76,15,6).coins(73,14,8);
  B.row(88,10,'B?B').enemy('neonBun',91,6).drop(95,9).enemy('neonPigeon',99,10,{rx:2.5});
  B.arc(104,7,6);
  B.checkpoint(114);
  B.row(118,5,'?M?').enemy('shellby',123);
  /* for Pogo: a ledge seven up */
  B.row(126,8,'==').coins(126,9,2);
  /* an alarm beam over the way */
  B.fill(130,7,132,7,HARD).laser(131,7,'d',5,3.5,0,{duty:0.4}).coins(133,3,2);
  /* for Tumble: a shed with a cracked door */
  B.fill(135,2,139,4,HARD).clear(136,2,138,3).cracked(135,2,135,3).coinBox(136,2,138,3);
  B.arc(140,5,6);
  B.row(151,7,'BLB').enemy('neonBun',156,4).enemy('drone',162,6.5,{ry:2});
  /* the second awning, up to the tallest roof */
  B.fill(170,4,172,4,HARD).row(170,5,'JJ').enemy('fizzle',180,10).row(183,14,'?B?').enemy('neonPigeon',190,14,{rx:2});
  /* the second line, down off the tallest roof */
  B.vine(201,15,5).coins(198,14,8);
  B.enemy('shellby',215,7).row(218,11,'?');
  B.warp(213,2,'in',false,7).warp(228,2,'out',true);
  B.goal(234);
  /* the laundry: coins in the baskets, a dryer vent up to a shelf with the third drop */
  B.fill(256,2,259,15,GROUND).ground(260,283).fill(260,2,260,15,HARD).fill(283,2,283,15,HARD);
  B.warp(262,2,'in',true).warp(279,2,'out').coinBox(265,3,269,4).row(266,6,'?L?');
  B.wind(272,2,273,9,0,125).coinCol(272,4,5).row(274,8,'====').coins(274,9,2).drop(276,9);
  return B.L;
}
/* 35-2: The Lift Shaft. Deep night. In at the foot of a tower and up its empty lift shaft: a lift, a steam vent that
   blows in turns across an alarm beam, a second lift to the roof. Up there the wind and a cracked skylight over the
   tower's strongroom; then down over the canal by old signs that crumble underfoot, with a storm cloud overhead, and
   across the next street on steam vents standing in the water. Beams shine up out of the last roof. */
function w35l2(){
  const B=LevelBuilder(250,'neon',26);
  B.liquid(0.7);
  B.ground(0,40).ground(46,76).ground(77,112,21).ground(138,160,6).fill(165,0,166,2,HARD).ground(171,190,10).ground(197,249);
  B.coins(6,3,3).row(10,5,'?M?').enemy('neonBun',18);
  /* for Blorp: a lone aerial mast on a bracket, clear of the roof, with coins on top */
  B.fill(26,5,26,12,HARD).coinCol(26,13,3);
  B.enemy('drone',35,5,{ry:2}).arc(40,4,6);
  B.row(50,5,'B?B').enemy('fizzle',55);
  /* the shaft: in at the foot, up by a lift to the landing, by the vent past the beam, and by the second lift to the roof */
  B.sign(58,'The lift shaft. Ride up, and mind the alarm beam across the middle.');
  B.fill(62,6,62,25,HARD);
  B.plat(63,2,3,'y',8,0.9).fill(67,8,76,8,HARD).coins(68,3,8).enemy('neonBun',72).drop(70,10);
  B.geyser(73,9,7,4.5).coinCol(73,11,3);
  B.laser(76,12,'l',13,3.2,0,{duty:0.4});
  B.fill(63,15,70,15,HARD).coins(64,16,3);
  B.plat(74,16,3,'y',6,0.8);
  /* for Pogo: a ledge high in the shaft */
  B.row(63,22,'==').coins(63,23,2);
  /* the roof: the checkpoint, and a cracked skylight over the strongroom (a pipe takes you out again) */
  B.checkpoint(82,21).row(86,24,'?M?').enemy('drone',95,23,{ry:1.5});
  B.clear(96,15,104,19).cracked(98,20,100,20).coins(97,15,2).drop(100,16).warp(102,2,'up',false,15).warp(107,2,'up',true,21);
  B.enemy('neonPigeon',110,24,{rx:2});
  /* down over the canal by crumbling signs, a storm cloud overhead; for Pip, coins far out over it */
  B.sign(110,'These old signs crumble underfoot. Keep moving!',21);
  B.row(115,18,'KKK').row(120,15,'KKK').row(125,12,'KKK').row(130,9,'KKK').coins(115,19,3).coins(120,16,3).coins(125,13,3).coins(130,10,3);
  B.enemy('zappy',124,22,{rx:6}).coins(118,22,12);
  B.row(143,9,'?B?').enemy('neonBun',148,6).enemy('neonPigeon',154,11,{rx:2.5});
  /* steam vents in the canal: wait on the post for the steam, ride it up, jump for the roof (or for the drop) */
  B.sign(157,'Steam vents! Stand on the spout and ride the steam.',6);
  B.geyser(165,3,8,4).drop(165,14);
  B.row(174,13,'?L?').enemy('drone',181,12.5,{ry:1.5}).enemy('fizzle',186,10);
  /* for Pogo: a ledge seven up */
  B.row(188,16,'==').coins(188,17,2);
  B.arc(191,11,6);
  B.row(201,5,'B?B').enemy('neonBun',205);
  /* beams up out of the last roof, out of step in pairs */
  B.laser(210,2,'u',6,3.2,0).laser(214,2,'u',6,3.2,1.6).laser(218,2,'u',6,3.2,0).coins(211,3,3).coins(215,3,3);
  B.goal(226);
  return B.L;
}
/* 35-3: The Sign District. Magenta haze. Every sign in the district flickers to one beat, the red ones lit while the
   blue ones are dark and then the other way about, and the alarm beams keep the same time: the signs are the only way
   over the canal, so cross by hopping from colour to colour as they change. A grid of red and blue beams, a stack of
   signs to climb on the beat for a drop, a long crossing of eight signs in a row, and a pipe down to a sign-maker's
   workshop. */
function w35l3(){
  const B=LevelBuilder(256,'neon');
  B.liquid(0.7).beat(2.4).room(0,225).room(230,255,0,15,true);
  B.ground(0,31).ground(58,95).ground(110,150).ground(186,229);
  B.coins(6,3,3).row(10,5,'?M?').enemy('neonPigeon',18,7,{rx:2.5}).enemy('neonBun',24);
  /* the first crossing: up and down by signs of both colours; the drop over the middle one */
  B.sign(27,'The signs flicker to a beat: red, then blue. Three ticks warn of each change. Hop to the colour coming on!');
  B.row(33,3,'RRR').row(37,4,'UUU').row(41,5,'RRR').row(45,6,'UUU').row(49,5,'RRR').row(53,4,'UUU').drop(46,9);
  B.row(62,5,'B?B').enemy('drone',67,4.5,{ry:2});
  /* a grid of beams under a gantry, red and blue by turns: wait between them */
  B.sign(68,'Red beams fire while the red signs are lit, blue ones while the blue are.');
  B.fill(70,7,84,7,HARD).laser(72,7,'d',5,0,0,{sw:'red'}).laser(75,7,'d',5,0,0,{sw:'blue'}).laser(78,7,'d',5,0,0,{sw:'red'}).laser(81,7,'d',5,0,0,{sw:'blue'});
  B.coins(73,2,2).coins(76,2,2).coins(79,2,2);
  /* for Tumble: a cracked door in a shed */
  B.fill(87,2,91,4,HARD).clear(88,2,90,3).cracked(87,2,87,3).coinBox(88,2,90,3);
  B.enemy('neonBun',93);
  /* the second crossing, a pigeon in the way */
  B.row(98,3,'UU').row(102,5,'RR').row(106,3,'UU').enemy('neonPigeon',103,9,{rx:2});
  B.checkpoint(114);
  B.row(118,5,'?M?').enemy('shellby',124);
  /* for Pogo: a ledge seven up */
  B.row(128,8,'==').coins(128,9,2);
  /* a stack of signs to climb on the beat, to the drop at the top */
  B.row(136,4,'RRR').row(140,7,'UUU').row(136,10,'RRR').row(140,13,'UUU').drop(141,14).coins(137,5,3).coins(137,11,3);
  /* for Nutmeg: a Spikit pacing a ledge of coins */
  B.row(144,6,'HHHHH').enemy('spikit',146,7).coins(144,7,5);
  /* the long crossing: eight signs in a row, red and blue by turns; for Pip, coins far up over the canal */
  B.sign(148,'A long way over. Keep hopping on the beat!');
  ['RRR','UUU','RRR','UUU','RRR','UUU','RRR','UUU'].forEach((s,i)=>B.row(153+i*4,i<2||i>5?3:4,s));
  B.coins(156,11,24).enemy('zappy',168,12,{rx:6});
  B.row(190,5,'B?B').enemy('drone',196,4.5,{ry:2});
  B.warp(199,2,'in').enemy('neonBun',204).warp(208,3,'out',true);
  B.goal(211);
  /* the workshop: coins, a life, and a stair of signs on the beat to the third drop */
  B.fill(226,2,229,15,GROUND).ground(230,255).fill(230,2,230,15,HARD).fill(255,2,255,15,HARD);
  B.warp(232,2,'in',true).warp(251,2,'out').coinBox(236,3,239,4).row(237,6,'?L?');
  B.row(241,4,'RR').row(244,7,'UU').row(241,10,'RR').row(245,10,'===').drop(247,11);
  return B.L;
}
/* 35-4: The Noodle Express. A storm over the city, and the noodle-delivery carts still running on their cables from
   roof to roof. Ride three of them: over the canal under a storm cloud, down through a dip and up again past pigeons,
   and last of all up a long climb to the highest roofs. Between rides, a washing line to swing on, cannons on the
   roofs, steam vents, and a gantry with a drop on it for whoever rides the steam high enough. */
function w35l4(){
  const B=LevelBuilder(262,'neon');
  B.liquid(0.7);
  B.ground(0,28).ground(66,83).ground(84,90,5).ground(104,125,6).ground(167,200).ground(226,261,10);
  B.coins(6,3,3).row(10,5,'?M?').enemy('neonBun',20);
  /* the first cart: over the canal, a storm cloud dropping bolts overhead */
  B.sign(23,'A noodle cart! Step aboard and it runs along its cable.');
  B.cart(29,2,3,[[6,0],[6,4],[10,0],[6,-4],[6,0]]).coins(40,9,3).drop(48,10).coins(55,9,3);
  B.enemy('zappy',45,13,{rx:7});
  B.row(70,5,'B?B').enemy('drone',76,4.5,{ry:2}).enemy('neonBun',80);
  /* the washing line between the roofs; for Pip, coins far out over it */
  B.vine(96,13,6).coins(93,13,8);
  B.checkpoint(108,6);
  B.row(112,9,'?M?').enemy('shellby',117,6).cannon(124,6,3.4);
  /* for Pogo: a ledge seven up */
  B.row(120,12,'==').coins(120,13,2);
  /* the second cart: down through a dip and up again, pigeons along the way; a drop over the dip for a well-timed jump */
  B.cart(126,6,3,[[8,0],[8,-4],[8,0],[8,4],[6,0]]).enemy('neonPigeon',138,9,{rx:2}).enemy('neonPigeon',152,11,{rx:2.5}).drop(147,8).coins(143,6,3);
  B.ground(164,166,6).row(172,5,'?L?').enemy('neonBun',176).cannon(182,2,3.2,1);
  /* a steam vent on the roof rides up to a gantry, and a drop, high over the way */
  B.geyser(184,2,9,4.5).row(186,11,'====').drop(188,12).coins(186,12,2);
  /* the last cart: up the long climb to the highest roofs */
  B.cart(201,2,3,[[6,0],[8,8],[8,0]]).enemy('drone',214,13,{ry:1.5}).coins(208,6,3);
  B.enemy('neonBun',230,10).row(228,13,'B?B');
  B.goal(234,10);
  return B.L;
}
/* 35-5: Wokbot's Kitchen. The roof of the noodle tower, lit orange by the burners. The way in is the kitchen's own:
   burners that flare in turn, the long belt of the noodle line running the wrong way with steambuns riding it, a
   serving hatch that slides over the canal, a steam vent up to the pass, a pantry with a cracked lid, and the alarm
   beams over the cold store. Then the kitchen itself, walled to the sky, with a gate at floor level: Wokbot 3000 is
   cooking. */
function w35l5(){
  const B=LevelBuilder(186,'neon');
  B.liquid(0.7);
  B.ground(0,34).ground(40,68).ground(81,98).ground(99,116,6).ground(117,185);
  B.coins(6,3,3).row(10,5,'?M?').enemy('neonBun',16);
  /* burners in turn */
  B.sign(19,'The burners flare in turn. Wait for each flame to drop.');
  B.jet(23,2,3,3).jet(27,2,3,3,1).jet(31,2,3,3,2).coins(24,3,3).coins(28,3,3);
  /* the noodle line: a belt the wrong way, buns riding it, burners in it, a drop over the middle */
  B.conveyor(41,64,1,-1).enemy('neonBun',50).enemy('neonBun',60).jet(46,2,3,3.2).jet(55,2,3,3.2,1.6).row(50,5,'B?B').drop(51,8);
  /* for Pogo: a shelf high over the line */
  B.row(58,10,'==').coins(58,11,2);
  /* the serving hatch over the canal */
  B.plat(70,2,3,'x',6,1.2).coins(72,5,3).enemy('neonPigeon',76,8,{rx:2});
  B.row(85,5,'?L?').enemy('drone',90,4.5,{ry:2});
  /* for Nutmeg: a Spikit pacing the shelf over the pass, with its coins */
  B.row(88,8,'HHHHH').enemy('spikit',90,9).coins(88,9,5);
  /* the steam vent up to the pass; ride it higher for the drop */
  B.geyser(96,2,9,4).drop(96,13);
  B.checkpoint(103,6).row(107,9,'?M?').enemy('neonBun',111,6);
  /* the pantry: pound its cracked lid for the drop inside */
  B.fill(119,2,123,4,HARD).clear(120,2,122,3).cracked(120,4,122,4).coins(120,2,2).drop(122,2);
  /* the cold store's alarm beams, in a wave */
  B.fill(126,7,140,7,HARD).laser(128,7,'d',5,3.6,0,{duty:0.4}).laser(132,7,'d',5,3.6,2.4,{duty:0.4}).laser(136,7,'d',5,3.6,1.2,{duty:0.4}).coins(129,3,2).coins(133,3,2);
  B.row(142,5,'?M?');
  B.sign(145,'Wokbot 3000! Jump his beam. When he stops to let off steam, stomp his head!');
  /* the kitchen: a gate in the wall at floor level, the far wall up to the sky */
  B.fill(150,5,150,15,HARD).fill(180,2,185,15,HARD);
  B.boss(172,152,179,15,'wokbot');
  return B.L;
}

/* ---------- the island on the map ---------- */
function w35MapTowerM(h,c){ const d=shade(c,0.78); return [[-2.6,0,-2.6,5.2,h,5.2,c],[-3,h,-3,6,0.6,6,d],[-0.3,h+0.6,-0.3,0.6,3,0.6,'#6f7bb0'],[0.8,h+0.6,-1.8,1.6,1.1,1.6,d]]; }
function w35MapTowerGlowM(h,c,R){ const b=[[-2.9,0.8,2.5,0.4,h-1.6,0.3,c],[-0.4,h+3.6,-0.4,0.8,0.8,0.8,'#ff3b4f']];
  for(let y=1.4;y<h-1.4;y+=2.1) for(let i=0;i<3;i++){ if(R()<0.6) b.push([-1.9+i*1.5,y,2.6,0.9,1.1,0.12,pick(R,w35Win)]); if(R()<0.5) b.push([2.6,y,-1.9+i*1.5,0.12,1.1,0.9,pick(R,w35Win)]); }
  return b; }
/* the noodle tower: a podium, a shaft of five floors, a deck, and on a stand above it the bowl */
function w35MapNoodleM(){ const c='#3d4577',d='#2a2f58',k='#1d2140', b=[[-10,0,-10,20,2.4,20,d],[-6.5,2.4,-6.5,13,23,13,c],[-8.5,25.4,-8.5,17,1.4,17,d],[-1.2,26.8,-1.2,2.4,3.4,2.4,'#6f7bb0'],
    [-4.5,5.6,6.5,9,1,2.2,'#c93d3d'],[-4.5,5.2,8.3,9,0.5,0.4,'#fff2e0'],[7,26.8,5,0.5,5,0.5,'#6f7bb0'],[-7.6,26.8,-7.2,3,2.2,3,'#5a648f']];
  for(let i=1;i<5;i++) b.push([-6.9,5.8+i*4,-6.9,13.8,0.5,13.8,k]); return b; }
function w35MapNoodleGlowM(){ const p='#ff3fa4',w='#ffe9a0', b=[[-3,30.2,-3,6,1,6,p],[-5,31.2,-5,10,2.6,10,p],[-5.8,33.8,-5.8,11.6,0.9,11.6,'#ff9ad0'],[-4.6,34.7,-4.6,9.2,0.7,9.2,w],[1,35.2,-0.6,6.5,0.5,0.5,'#fff2c2'],[1,35.2,0.8,6.5,0.5,0.5,'#fff2c2'],
    [6.5,4,3.6,0.5,18,2.4,'#3ff0ff'],[-1.5,2.4,6.5,3,2.8,0.15,'#ffd27a'],[6.9,31.8,4.9,0.7,0.7,0.7,'#ff3b4f'],[-10,2.4,9.6,20,0.3,0.4,p],[-10,2.4,-10,0.4,0.3,19.6,'#3ff0ff'],[9.6,2.4,-10,0.4,0.3,19.6,'#3ff0ff']];
  for(let j=0;j<5;j++) for(let i=0;i<3;i++){ if((i+j*2)%5!==3&&j>0) b.push([-4.9+i*3.6,6.8+j*4,6.5,2.4,2.2,0.15,w]); if(i<2&&(i+j)%3!==2) b.push([6.5,6.8+j*4,-4.9+i*3.6,0.15,2.2,2.4,w]); }
  return b; }
defWorld({n:35,name:'Neon Noodletown',theme:'neon',levels:[w35l1,w35l2,w35l3,w35l4,w35l5],
  map:{
    /* dark slate, wet, with lines of light laid along it */
    ground:(h,p)=>[p<0.3?['#3d4577','#394070']:['#333a66','#2f3560'],['#23274a','#1d2140']],
    pond:['#2a3a8a','#1a2466','#0c1236'],
    scatter(M,c){ const r=c.r, R=c.R, NE=['#ff3fa4','#3ff0ff','#ffe14d'];
      if(r<0.15&&c.clear(2.4)){ const h=9+((c.r2*9)|0), nc=pick(R,NE); M.put(M.land,w35MapTowerM(h,pick(R,['#3a4170','#2f3560','#454d86'])),c.x,c.y,c.z,0.8); M.put(M.glow,w35MapTowerGlowM(h,nc,R),c.x,c.y,c.z,0.8);
        if(c.r2<0.35) M.lamp(c.x,c.y+0.6,c.z+0.5,w35Hex(nc),1.1,5); }
      else if(r<0.23&&c.clear(1.5)){ const nc=pick(R,NE); M.put(M.land,w35SignM(),c.x,c.y,c.z,0.42); M.put(M.glow,w35GlyphM((R()*4)|0,nc,pick(R,NE)),c.x,c.y+9.6*0.42*S8,c.z+0.65*0.42*S8,0.42); }
      else if(r<0.3) M.put(M.land,w35AcM(),c.x,c.y,c.z,0.5);
      else if(r<0.36&&c.clear(1.2)){ M.put(M.land,w35LampM(),c.x,c.y,c.z,0.5); M.put(M.glow,w35LampGlowM('#ff4f4f'),c.x,c.y,c.z,0.5); }
      else if(r<0.64){ const nc=NE[(c.cx+c.cz)%3]; if(c.r2<0.5) M.glow.push([c.cx+0.03,c.y+0.004,c.cz+0.45,0.94,0.035,0.1,nc]); else M.glow.push([c.cx+0.45,c.y+0.004,c.cz+0.03,0.1,0.035,0.94,nc]); }
      if(r>0.93) M.mote({kind:2,x:c.x,y:c.y+0.9+c.r2,z:c.z,col:'#cfe0ff',size:0.04,span:0.4,rate:0.8}); },
    /* the noodle tower, its bowl alight and steaming */
    landmark(M,x,y,z){ M.put(M.land,w35MapNoodleM(),x,y,z,1); M.put(M.glow,w35MapNoodleGlowM(),x,y,z,1);
      for(let i=0;i<3;i++) M.smoke({x:x-0.3+i*0.3,y:y+35.4*S8,z:z,col:'#eef2ff',size:0.3,rise:1.5,drift:0.5,rate:0.24,ph:i/3});
      M.lamp(x,y+1,z+1.6,0xffd27a,1.4,6); M.lamp(x,y+4.2,z+0.9,0xff3fa4,1.6,7); }
  }});
