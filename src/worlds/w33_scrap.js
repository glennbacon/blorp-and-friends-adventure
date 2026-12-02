/* ================= World 33: Scrapheap Shuffle ================= */
/* A junkyard of old machines at the end of the working day: heaps of rust, crushed cars stacked like bricks, towers of
   tyres, cranes swinging cars on magnets, oil drums, a compactor and its chimneys, pylons, and the sodium lamps coming
   on one by one as the sparks fly. Rust, teal and safety yellow. The pits are black oil with a rainbow glint, or the
   glow of the furnace.
   The yard runs on its machines: lines of crushers hung from girders, crane magnets carrying ledges over the oil, belts
   that run the wrong way over the pits, laser grids that answer to switches and timed buttons, a stack of crushed cars
   to climb, and the furnace itself, filling with molten scrap. Its own creatures are the Rivet Rat, who scurries and
   stops and darts; Torchbot, a welding robot who stops to weld whatever is in front of him; and Magnet Mag, a crane's
   magnet swinging on its cable, whose top is safe to bounce on. Clonk is dressed here as a hydraulic press, Zapbots
   in safety yellow, and the chutes roll oil drums. */

/* ---------- the tune ---------- */
/* @song */
/* A dorian, a shuffle at 126 with a swing on the off-beats: a square-wave lead that clanks out a riff and answers it,
   a metal-bar arpeggio (a triangle with an out-of-tune partial, like a struck pipe), off-beat stabs on a buzzy saw, a
   plucked saw bass that walks, and a kit of kick, snare, hats, a wood block and rim clicks for the hammers. The middle
   eight climbs through F and C to an E that leans back into A. */
SONGS.scrap=(()=>{
  const a='A4 . A4 C5 . D5 E5 .  F#5 - E5 D5 . A4 . .  A4 . A4 C5 . D5 E5 G5  F#5 - - D5 E5 - . . ';
  const e1='G5 . E5 G5 . E5 C5 .  D5 - B4 D5 . G5 - .  F#5 - E5 - D5 - C5 -  D5 - - - . A4 B4 C5 ';
  const e2='E5 . G5 C6 . B5 G5 .  D5 - G5 - B5 - A5 G5  A5 - - E5 C5 - B4 -  A4 - - - . . . . ';
  const b='C6 - - A5 F5 - A5 .  G5 - - E5 C5 - E5 .  D5 - G5 - B5 - D6 -  C6 - B5 A5 - - E5 .  F5 . A5 C6 . A5 F5 .  E5 . G5 C6 . G5 E5 .  G#5 - - B5 - - D6 -  E6 - - - D6 C6 B5 G#5 ';
  const ch='Am D Am D C G D D  Am D Am D C G Am Am  F C G Am F C E7 E7  Am D Am D C G Am Am';
  const d='k . h w s . h n ', d2='k . h w s k h n ', d3='k w h k s . T T ', fill='k m m l s s s z ';
  const sec=d+d+d+d2+d+d+d3+fill;
  return song({key:'A dorian',bpm:126,sw:0.16,ec:0.5,fb:0.28},
    [{w:'square',v:0.05,det:7,g:0.55,lp:[5,1.4],e:1,r:0.25,pan:-0.1},a+e1+a+e2+b+a+e2],
    [{w:'triangle',v:0.05,h:2.76,g:0.35,lp:[8,1.5],r:0.3,pan:0.35},musArp(ch,8,'1 5 8 5 3^ 5 8 3^','A3')],
    [{w:'sawtooth',v:0.017,g:0.3,lp:[3,0.8],r:0.35,pan:-0.35},musChord(ch,8,'. . x . . x . x','A3')],
    [{w:'sawtooth',v:0.07,g:0.7,lp:[4,1]},musArp(ch,8,'1 . 1 8 . 5 1 5','A1')],
    [{dr:1,v:0.9},'kx . h w s . h n '+d+d+d2+d+d+d3+fill+sec+sec+sec]);
})();
/* @endsong */

/* ---------- models ---------- */
const w33Cars=['#c94a3a','#3f8fb0','#e8c34a','#6aa86a','#9a8fb0','#d97a2e','#4f8a8b'];
const w33DrumCols=['#3f8f8c','#c94a3a','#e8a92a','#5a6aa0','#7a3418'];
/* a stack of old tyres, each a little off the one under it */
function w33dTyres(R){ const b=[], n=2+((R()*3)|0); let x=0;
  for(let i=0;i<n;i++){ const y=i*1.9; b.push([x-3,y,-3,6,1.9,6,'#26232a'],[x-3.2,y+0.6,-3.2,6.4,0.7,6.4,'#3a3640']); if(i===n-1) b.push([x-1.4,y+1.9,-1.4,2.8,0.06,2.8,'#0c0b0e']); x+=(R()-0.5)*1.1; }
  if(R()<0.5) b.push([3.2,0,-1.6,1.9,6,6,'#26232a'],[3.15,2,0.6,2,2,0.4,'#0c0b0e']);
  return b; }
/* an oil drum standing, with its two hoops, a lid, a bung and a label */
function w33dDrum(c){ const d=shade(c,0.72), l=shade(c,1.2); return [[-2,0,-2,4,6.4,4,c],[-2.15,1.6,-2.15,4.3,0.5,4.3,d],[-2.15,4.3,-2.15,4.3,0.5,4.3,d],
  [-1.8,6.4,-1.8,3.6,0.25,3.6,l],[0.5,6.65,0.4,0.9,0.3,0.9,'#3a3a40'],[-1.2,2.5,2.02,2.4,1.4,0.1,'#f2e9d0'],[-0.5,2.8,2.1,1,0.8,0.06,'#c9302a']]; }
/* a drum on its side, leaking into a puddle with a rainbow in it */
function w33dDrumLying(c){ const d=shade(c,0.72); return [[-3.2,0,-2,6.4,4,4,c],[-1.7,0,-2.15,0.5,4.15,4.3,d],[1.2,0,-2.15,0.5,4.15,4.3,d],[-3.3,0.6,-1.4,0.1,2.8,2.8,shade(c,1.15)],
  [-7,0,-1,4,0.08,3.4,'#141016'],[-6.2,0.08,-0.2,1.6,0.03,1.2,'#7a5ab0'],[-5,0.08,0.4,1.2,0.03,0.8,'#5fd0b0']]; }
/* a car that has been through the crusher: flat, its roof pushed down, its wheels gone */
function w33dCar(c){ const d=shade(c,0.75), l=shade(c,1.18), k='#1c1a20'; return [
  [-7,0.4,-3.5,14,2.8,7,c],[-7,3.2,-3.5,14,0.4,7,l],[-4,3.6,-3,7.5,1.4,6,d],[-3.6,3.8,3.02,6.6,1,0.1,'#8fc8d0'],[-0.4,3.8,3.04,0.6,1,0.1,d],
  [-5.8,0,3.1,2.4,1.6,0.5,k],[3.4,0,3.1,2.4,1.6,0.5,k],[-5.8,0,-3.6,2.4,1.6,0.5,k],[3.4,0,-3.6,2.4,1.6,0.5,k],
  [6.9,1.6,1.4,0.2,0.9,1.4,'#fff1c2'],[6.9,1.6,-2.8,0.2,0.9,1.4,'#fff1c2'],[-7.1,1.6,1.6,0.2,0.7,1.2,'#ff4f4f'],
  [-6.8,1.2,3.52,13.6,0.3,0.1,d],[1,2,3.55,2.6,1.2,0.1,'#8a4a2a'],[-5,0.9,3.55,1.6,0.8,0.1,'#8a4a2a']]; }
function w33dCarStack(R,n){ const b=[]; let y=0;
  for(let i=0;i<n;i++){ const c=pick(R,w33Cars), dx=(R()-0.5)*2.4; for(const q of w33dCar(c)) b.push([q[0]+dx,q[1]+y,q[2],q[3],q[4],q[5],q[6]]); y+=5; } return b; }
/* a sodium lamp on a tall post, with a band of hazard paint at the foot; the light under its head is a model of its own */
function w33dLamp(){ const p='#3a3f48',d='#24272e'; return [[-1.2,0,-1.2,2.4,1,2.4,d],[-0.5,1,-0.5,1,21,1,p],[-0.5,21.4,-0.5,6,0.8,1,p],[3.2,20.4,-1.2,3.2,1.4,2.4,d],
  [-0.6,3,-0.6,1.2,0.7,1.2,'#f2b632'],[-0.6,3.7,-0.6,1.2,0.7,1.2,'#1c1a20'],[-0.6,4.4,-0.6,1.2,0.7,1.2,'#f2b632']]; }
function w33dLampGlow(c){ return [[3.4,19.9,-1,2.8,0.5,2,c]]; }
function w33dCone(){ const o='#ff7a1f'; return [[-1.6,0,-1.6,3.2,0.4,3.2,o],[-1.1,0.4,-1.1,2.2,1.4,2.2,o],[-0.8,1.8,-0.8,1.6,0.8,1.6,'#ffffff'],[-0.55,2.6,-0.55,1.1,1.2,1.1,o]]; }
/* a great cog stood on its edge */
function w33dGear(c){ const d=shade(c,0.7), b=[[-3.6,1.4,-0.6,7.2,7.2,1.2,c],[-2.6,0.4,-0.6,5.2,9.2,1.2,c],[-4.6,2.4,-0.6,9.2,5.2,1.2,c],[-1.2,3.8,0.6,2.4,2.4,0.3,d],[-0.5,4.5,0.9,1,1,0.2,'#1c1a20']];
  for(let i=0;i<8;i++){ const a=i/8*6.283+0.39, x=Math.cos(a)*5.2, y=5+Math.sin(a)*5.2; b.push([x-0.9,Math.max(0,y-0.9),-0.5,1.8,1.8,1,c]); } return b; }
function w33dFridge(c){ const d=shade(c,0.8); return [[-2.6,0,-2.2,5.2,9.6,4.4,c],[-2.4,6,2.2,4.8,0.25,0.15,d],[1.4,6.6,2.25,0.5,2,0.3,'#c9d2dc'],[1.4,2.4,2.25,0.5,2.4,0.3,'#c9d2dc'],
  [-2,1.5,2.22,1.4,1.6,0.1,'#b5562e'],[-0.6,8,2.22,1.6,0.8,0.1,'#b5562e'],[-2.6,9.6,-2.2,5.2,0.3,4.4,shade(c,1.1)]]; }
/* a road barrier: a board striped yellow and black on two legs */
function w33dHazard(){ const y='#f2b632',k='#1c1a20', b=[[-4.4,0,-0.4,0.8,4.4,0.8,'#6a6e78'],[3.6,0,-0.4,0.8,4.4,0.8,'#6a6e78'],[-4.8,0,-1.2,1.6,0.4,2.4,k],[3.2,0,-1.2,1.6,0.4,2.4,k],[-5,3,0.4,10,1.6,0.3,y]];
  for(let i=0;i<5;i++) b.push([-4.6+i*2,3,0.72,0.9,1.6,0.06,k]); return b; }
/* nuts, bolts and a spanner, for the front lip */
function w33dBits(R){ const g=['#8a94a0','#6a6e78','#b5562e','#c9d2dc'], b=[]; for(let i=0;i<3;i++) b.push([(R()-0.5)*4,0,(R()-0.5)*1.5,0.6+R()*1.2,0.3+R()*0.4,0.6+R()*0.8,pick(R,g)]); return b; }
function w33dHubcap(){ return [[-1.6,0,-1.6,3.2,0.3,3.2,'#c9d2dc'],[-0.7,0.3,-0.7,1.4,0.25,1.4,'#8a94a0']]; }
/* a heap of odds and ends on a bed of dirt */
function w33dHeap(R){ const cols=['#b5562e','#9a4526','#3f8f8c','#6a6e78','#f2b632','#8a7a6a','#c9d2dc'], b=[[-5,0,-3,10,1.6,5,'#5a4638'],[-3,1.6,-2.4,6,1.2,4,'#5a4638']];
  for(let i=0;i<9;i++){ const w=1.5+R()*3.5, h=0.8+R()*2.2, x=(R()-0.5)*8, y=Math.max(0,(3-Math.abs(x)*0.6))*R(); b.push([x-w/2,y,-2.5+R()*1.5,w,h,1.5+R()*2.5,pick(R,cols)]); } return b; }
/* an old television on its back legs, its screen long dead */
function w33dTV(){ return [[-2.4,1,-2,4.8,4,4,'#7a6450'],[-1.8,1.7,2.02,3.2,2.6,0.1,'#22302f'],[-1.4,3.6,2.1,1,0.4,0.05,'#4a6a68'],[1.5,2,2.02,0.6,0.6,0.15,'#c9d2dc'],[1.5,3,2.02,0.6,0.6,0.15,'#c9d2dc'],
  [-2,0,-1.6,0.5,1,0.5,'#3a3036'],[1.5,0,-1.6,0.5,1,0.5,'#3a3036'],[-0.2,5,-0.2,0.3,2.4,0.3,'#8a94a0'],[0.4,5,0.2,0.3,2,0.3,'#8a94a0']]; }
function w33dFlame(){ return [[-1.5,6.5,-1.5,3,1,3,'#ff7a1f'],[-1,7.5,-1,2,1.3,2,'#ffb02e'],[-0.5,8.8,-0.5,1,1,1,'#ffe14d']]; }
/* the crane's load, in whole tiles: the cable hangs from the origin, the magnet on it, and a car on the magnet */
function w33LoadM(len,c){ return [[-0.07,-len,-0.07,0.14,len,0.14,'#24262c'],[-0.9,-len-0.55,-0.9,1.8,0.55,1.8,'#c9302a'],[-0.95,-len-0.7,-0.95,1.9,0.15,1.9,'#c9d2dc'],
  [-1.8,-len-1.9,-0.9,3.6,1.2,1.8,c],[-1.1,-len-1.25,-0.8,2.2,0.55,1.6,shade(c,0.8)],[-1.5,-len-2.05,0.5,0.7,0.5,0.45,'#1c1a20'],[0.8,-len-2.05,0.5,0.7,0.5,0.45,'#1c1a20']]; }
function w33PuffM(){ const c='#9a9088'; return [[-0.6,-0.5,-0.6,1.2,1,1.2,c],[-0.8,-0.3,-0.3,1.6,0.6,0.6,c],[-0.3,-0.3,-0.8,0.6,0.6,1.6,c]]; }
function w33CrateM(){ return [[-0.45,0,-0.45,0.9,0.9,0.9,'#b5793f'],[-0.47,0.4,-0.47,0.94,0.1,0.94,'#7d4f24']]; }
/* a gull, and its wings to flap */
function w33GullM(){ return [[-2,-0.6,-1,4,2,2,'#ffffff'],[2,0.2,-0.8,2,1.8,1.6,'#ffffff'],[4,0.6,-0.3,1.4,0.6,0.6,'#f2b632'],[3,1.2,0.8,0.5,0.6,0.1,INK],[-3.6,-0.2,-0.6,1.8,1,1.2,'#c9d2dc']]; }
function w33GullWingM(sx){ return sx>0?[[0,0,-1,3.6,0.5,2,'#dfe4ea'],[3.4,0.2,-0.8,1.6,0.4,1.6,'#3a3a40']]:[[-3.6,0,-1,3.6,0.5,2,'#dfe4ea'],[-5,0.2,-0.8,1.6,0.4,1.6,'#3a3a40']]; }

/* one-way ledges are yellow girders, and bouncy blocks are tyres */
SEMI_LOOKS.scrapGirder=(g,part)=>{ const y='#f2b632',l='#ffe08a',d='#9a6a10';
  PX(g,y,0,0,16,16); PX(g,l,0,0,16,1); PX(g,d,0,7,16,1);
  if(part===0){ for(let x=1;x<16;x+=4) PX(g,d,x,3,2,2); PX(g,d,0,15,16,1); return; }
  for(let x=0;x<16;x+=8) PX(g,'#1c1a20',x+1,1,3,2); for(let x=2;x<16;x+=5) PX(g,'#5a3a08',x,4,2,2);
  if(part===2){ PX(g,INK,6,3,1,2); PX(g,INK,9,3,1,2); } };
SEMI_UNDER.scrapGirder='#7a5208';
BOUNCE_LOOKS.scrapTyre=(g,part,c)=>{
  if(part===0){ PX(g,c[2],0,0,16,16); PX(g,c[0],1,1,14,14); PX(g,c[1],3,3,10,10); PX(g,'#8a8f99',5,5,6,6); PX(g,'#c9d2dc',6,6,4,4); PX(g,'#5a5f68',7,7,2,2); return; }
  PX(g,c[0],0,0,16,16); for(let x=0;x<16;x+=4){ PX(g,c[2],x,1,2,3); PX(g,c[2],x+2,5,2,3); PX(g,c[2],x,9,2,3); }
  PX(g,c[1],0,13,16,1); PX(g,'#d8d8d0',0,14,16,1); PX(g,c[2],0,15,16,1); };

/* ---------- the world's own creatures ---------- */
/* the Zapbot, in safety yellow with teal ear-plates; and the chute's drums */
function w33mZapbot(){ return mDrone('#e8a92a','#9a6a10','#ffe08a').concat([[-3.9,2.6,-1,0.4,1.6,2,'#3f8f8c'],[3.5,2.6,-1,0.4,1.6,2,'#3f8f8c'],[-2.6,4.2,2.4,1.6,0.6,0.2,'#b5562e']]); }
function w33mDrumRoll(){ const c='#3f8f8c',d='#2a5a58'; return [[-3,-3.6,-3.4,6,7.2,6.8,c],[-3.6,-3,-3.4,7.2,6,6.8,c],[-3.8,-3.8,-3.7,7.6,7.6,0.9,d],[-3.8,-3.8,2.8,7.6,7.6,0.9,d],[-3.8,-3.8,-0.5,7.6,7.6,0.9,d],
  [-1.6,-1.6,3.7,3.2,3.2,0.15,'#f2b632'],[-0.5,-0.5,3.85,1,1,0.15,'#1c1a20'],[1.6,1.8,3.7,1,1,0.3,'#c9d2dc']]; }
/* Clonk as a hydraulic press: a steel ram with a jaw of teeth, hazard paint, two warning lamps, and its piston going up
   into the girder it hangs from (it shows as the ram comes down) */
function w33mCrusher(){ const st='#6a6e78',l='#9aa2ac',d='#3a3f48',y='#f2b632',k='#1c1a20', b=[[-8,2.4,-5,16,11.6,10,st],[-8,14,-5,16,2,10,l],[-8.4,0.6,-5.4,16.8,1.8,10.8,d],
  [-8,5,5,16,3,0.2,y],[-6.6,10,5,2.2,2.2,0.3,'#ff3b2e'],[4.4,10,5,2.2,2.2,0.3,'#ff3b2e'],[-1.5,10.4,5,3,1.4,0.2,d],[-3,16,-3,6,2,6,d],[-2,18,-2,4,40,4,'#c9d2dc'],[-2.1,18,1.95,0.6,40,0.2,'#8a94a0']];
  for(let i=0;i<4;i++) b.push([-7+i*4,5,5.15,2,3,0.1,k]);
  for(let x=-7.6;x<7;x+=3.8) b.push([x,-0.8,-4,2.2,1.4,8,'#c9d2dc']);
  return b; }
/* a crane's rig for a moving ledge, in tiles from the ledge's left end: a chain at each end up to a spreader, the
   magnet holding the spreader, and the cable going up out of sight */
function w33RigM(w){ const k='#2a2c34',r='#c9302a'; return [[0.15,0,-1.08,0.14,2.6,0.14,k],[w-0.29,0,-1.08,0.14,2.6,0.14,k],[0,2.6,-1.15,w,0.22,0.3,'#4a4e58'],
  [w/2-0.9,2.82,-1.3,1.8,0.2,0.6,'#c9d2dc'],[w/2-0.85,3.02,-1.3,1.7,0.6,0.6,r],[w/2-0.25,3.62,-1.1,0.5,0.3,0.2,'#f2b632'],[w/2-0.06,3.62,-1.06,0.12,30,0.12,k]]; }

/* The Rivet Rat: grey, pink-eared, a collar of rivets down its back. Seen from the side, nose to the right. */
function w33mRat(){ const c='#8a7a72',d='#5a4c48',p='#ff9aa8',s='#c9d2dc'; return scaled([
  [-3,0.8,-2,6,3,4,c],[-3.4,1.4,-1.6,1,2,3.2,d],[2.6,1.2,-1.4,2.6,2.2,2.8,c],[5,1.6,-0.6,1,1,1.2,p],
  [2.6,3.2,-1.8,1.2,1.4,0.6,p],[2.6,3.2,1.2,1.2,1.4,0.6,p],...eye(3.4,2.4,1.4,1.1,1.1,0.6,0.7,0.4,0.2),
  [-6.5,1.2,-0.3,3.6,0.5,0.6,p],[-7.5,1.7,-0.3,1.2,0.5,0.6,p],[5.6,1.9,1.1,1.4,0.15,0.1,'#e0d8d0'],[5.6,1.4,1.1,1.4,0.15,0.1,'#e0d8d0'],
  [-2.4,0,-1.8,1.2,0.8,1,d],[1.2,0,-1.8,1.2,0.8,1,d],[-2.4,0,0.8,1.2,0.8,1,d],[1.2,0,0.8,1.2,0.8,1,d],
  [-2,3.8,-0.5,0.8,0.4,0.8,s],[-0.4,3.8,-0.5,0.8,0.4,0.8,s],[1.2,3.8,-0.5,0.8,0.4,0.8,s]],0.85); }
/* It scurries, stops to sniff the air, and then darts off, toward the hero if he is near and on its level. */
defEnemy('scrapRat',{w:0.8,h:0.55,stomp:true, init(e){ e.vx=-2; e.st=0; e.stT=0.8+Math.random()*1.2; e.fast=0; },
  mesh:()=>G1('scrapRat',w33mRat),
  tick(e,dt){ e.stT-=dt; e.fast=Math.max(0,e.fast-dt);
    if(e.st===0){ e.vx=sgn(e.vx)*(e.fast>0?3.6:2); if(ledgeAhead(e)) e.vx=-e.vx; walk(e,dt); if(e.stT<=0){ e.st=1; e.stT=0.45+Math.random()*0.4; } }
    else { const v=e.vx; e.vx=0; walk(e,dt); e.vx=v;
      if(e.stT<=0){ const p=player; if(!p.dead&&Math.abs(p.y-e.y)<1.5&&Math.abs(p.x-e.x)<8) e.vx=(p.x<e.x?-1:1)*2; e.st=0; e.fast=0.7; e.stT=1.2+Math.random()*1.4; } } },
  anim(e,m,dt,time){ m.scale.x=e.vx<0?-1:1; m.rotation.y=0.25*(e.vx<0?-1:1); const run=e.st===0;
    m.position.y=e.y+(run?Math.abs(Math.sin(time*(e.fast>0?30:20)+e.x))*0.05:0); m.rotation.z=run?0:Math.sin(time*14)*0.05; }});

/* Torchbot: a teal welding robot on tracks, an arm with a torch out in front. Side on, facing right. */
function w33mWelder(){ const c='#3f8f8c',l='#6fc0b8',d='#2a5a58',y='#f2b632',k='#1c1a20'; return [
  [-3.4,0,-2.6,6.8,1.6,5.2,k],[-3.8,0.3,-2.8,0.8,1,5.6,'#4a4552'],[3,0.3,-2.8,0.8,1,5.6,'#4a4552'],[-2.4,0.5,2.62,1,0.6,0.1,'#8a94a0'],[1.4,0.5,2.62,1,0.6,0.1,'#8a94a0'],
  [-2.8,1.6,-2.2,5.6,4.4,4.4,c],[-2.8,6,-2.2,5.6,0.5,4.4,l],[-1.6,2.4,2.2,3.2,1.4,0.2,y],[-1.2,2.5,2.4,0.6,1.2,0.1,k],[0.2,2.5,2.4,0.6,1.2,0.1,k],
  [-1.8,6.5,-1.8,3.8,2.8,3.6,c],[2,6.8,-1.6,0.4,1.9,3.2,k],[2.1,7.3,-1.1,0.4,0.8,2.2,'#7df3c8'],[-1.2,6.9,1.8,1.2,1.2,0.2,d],
  [-0.4,9.3,-0.3,0.6,1.6,0.6,d],[-0.7,10.9,-0.6,1.2,0.6,1.2,'#ff4f4f'],
  [2.8,3.6,-0.5,2.4,1,1,d],[5,3.2,-0.6,1.2,1.8,1.2,'#8a94a0'],[6.2,3.7,-0.3,0.8,0.8,0.6,'#ff7a1f'],[-3.6,2.4,-1.4,0.8,3,2.8,d]]; }
function w33mWeldFlame(){ return [[7,3.4,-0.8,4,1.4,1.6,'#ffe14d'],[10,3.6,-0.6,4.5,1,1.2,'#7df3ff'],[14,3.8,-0.4,3,0.6,0.8,'#ffffff'],[7,3.8,-0.4,9,0.6,0.8,'#fff3c2']]; }
/* He trundles about, turning at ledges. Every few seconds he stops, turns to face the hero, his torch sputters for a
   moment, and then it burns for a second and a bit, two tiles out in front of him. From above he is a plain stomp. */
defEnemy('scrapWelder',{w:0.9,h:1.1,stomp:true,fireproof:true, init(e){ e.vx=-1; e.dir=-1; e.st=0; e.stT=1.5+Math.random()*1.5; },
  mesh(){ const g=G1('scrapWelder',w33mWelder), u=g.userData; u.flame=vmesh('scrapWeldFlame',w33mWeldFlame,MAT.glow); u.flame.castShadow=false; u.flame.visible=false; g.add(u.flame); return g; },
  tick(e,dt){ const p=player; e.stT-=dt;
    if(e.st===0){ if(ledgeAhead(e)) e.vx=-e.vx; e.dir=e.vx<0?-1:1; walk(e,dt);
      if(e.stT<=0&&e.onGround){ e.st=1; e.stT=0.7; e.dir=p.x<e.x?-1:1; if(onScreen(e)){ soundAt(e.x); sfx.fuse(); } } }
    else { const v=e.vx; e.vx=0; walk(e,dt); e.vx=v;
      if(e.st===1){ if(e.stT<=0){ e.st=2; e.stT=1.3; if(onScreen(e)){ soundAt(e.x); sfx.laser(); } } }
      else { const a=e.x+e.dir*0.55, b=e.x+e.dir*2.1, lo=Math.min(a,b), hi=Math.max(a,b);
        if(!p.dead&&p.x+p.w/2>lo&&p.x-p.w/2<hi&&p.y<e.y+0.95&&p.y+p.h>e.y+0.3) hurtPlayer();
        if(e.stT<=0){ e.st=0; e.stT=2.2+Math.random()*1.2; e.vx=e.dir; } } } },
  anim(e,m,dt,time){ const u=m.userData; m.scale.x=e.dir; m.rotation.y=0.3*e.dir;
    u.flame.visible=e.st===2||(e.st===1&&((time*20|0)%3===0)); if(u.flame.visible) u.flame.scale.set(0.9+Math.random()*0.2,0.8+Math.random()*0.4,1);
    if(e.st===2){ glowAt(e.x+e.dir*1.2,e.y+0.5,0.4,0x9fe8ff,1.3,5); if(Math.random()<dt*40) spawnPart(e.x+e.dir*(1+Math.random()),e.y+0.5,0.2,Math.random()<0.5?'#ffe14d':'#ffffff',(Math.random()-0.5)*4,1+Math.random()*3,(Math.random()-0.5)*2,0.35,0.05,16,true); }
    m.rotation.z=e.st===0?Math.sin(time*8+e.x)*0.03:0; }});

/* Magnet Mag: a crane's electromagnet, red, with a grumpy face, hung on a cable from somewhere above. */
function w33mMagnet(){ const r='#c9302a',l='#ff6a5a',k='#1c1a20',y='#f2b632'; return [
  [-6,1.6,-3,12,4,6,r],[-6,5.6,-3,12,0.6,6,l],[-6.4,0,-3.2,12.8,1.6,6.4,'#c9d2dc'],[-6.45,0,-3.25,12.9,0.4,6.5,'#8a94a0'],
  [-2,6.2,-1.4,4,1.2,2.8,k],[-0.7,7.4,-0.7,1.4,0.8,1.4,y],[-6,1.6,3.02,12,0.5,0.1,y],
  [-4.6,2.6,3,2,2,0.2,WHITE],[2.6,2.6,3,2,2,0.2,WHITE],[-3.9,2.9,3.2,1.2,1.3,0.15,k],[3.1,2.9,3.2,1.2,1.3,0.15,k],[-5,4.4,3,3,0.5,0.25,k],[2,4.4,3,3,0.5,0.25,k]]; }
function w33mCable(){ return [[-0.4,0,-0.4,0.8,8,0.8,'#24262c']]; }
/* It swings on its cable for ever: `len` tiles of cable above its top, `amp` the swing in radians, `sp` how fast. Its
   sides and its underside hurt; its top bounces whoever lands on it. (x, y) is the foot of the swing. */
defEnemy('scrapMagnet',{w:1.5,h:0.9,fly:true,heavy:true,fireproof:true,bouncy:true,
  init(e,d){ e.ox=d.x; e.oy=d.y; e.len=d.len||6; e.amp=d.amp===undefined?0.7:d.amp; e.sp=d.sp||1.2; e.t=d.phase||0; e.a=0; },
  mesh(){ const g=new T.Group(), u=g.userData; u.body=vmesh('scrapMagnet',w33mMagnet); u.cable=vmesh('scrapCable',w33mCable); u.cable.castShadow=false; u.cable.position.y=0.9; g.add(u.body,u.cable); return g; },
  tick(e){ e.a=e.amp*Math.sin(e.t*e.sp); e.x=e.ox+Math.sin(e.a)*e.len; e.y=e.oy+(1-Math.cos(e.a))*e.len; },
  bounced(e){ sfx.clonk(); burst(e.x,e.y+0.9,'#ffe14d',5,3,0.08,0.3,true); },
  anim(e,m,dt,time){ const u=m.userData; u.cable.rotation.z=e.a; u.cable.scale.y=e.len; u.body.rotation.z=e.a*0.5;
    if(Math.random()<dt*3) spawnPart(e.x+(Math.random()-0.5)*1.4,e.y,0.4,'#bfeaff',(Math.random()-0.5)*2,-1,0,0.25,0.05,0,true); }});

/* ---------- the theme ---------- */
THEMES.scrap={ music:'scrap', air:'hum',
  /* late afternoon: a hazy blue going to amber over the heaps */
  sky:['#5d7fa6','#d9a27a','#ffd39a'], skyMid:0.55, glowCol:0xffc070, sunGlow:0.8, cloud:0.4, cloudCol:'#ffe6c8', cloudShade:'#b07a6a', cloudY:0.7,
  fog:0xd8a888, fogNear:16, fogFar:140,
  hemiSky:0xfff0dc, hemiGround:0x9a7a6a, hemiI:0.6, sunI:0.75, sunCol:0xffd8a8, sunDir:[-0.5,0.62,0.5],
  /* packed dirt and gravel with flecks of rust and teal, and a yellow line along the lip */
  top:'#7a6a5a', topS:['#8a7a68','#6a5a4c','#9a6a4a','#5f8a84'], dirt:'#5a4638', dirtS:['#4a3a2e','#6a5242','#3f342c'], cap:'#6a5a4a', capL:'#f2b632', capD:'#2a221c',
  brick:['#b5562e','#7a3418','#e08a5a'], hard:['#4f8a8b','#8ccfc8','#2f5658'], pipe:['#e8a92a','#ffe08a','#9a6a10','#2a1c0a'],
  semi:'scrapGirder', plat:['#f2b632','#9a6a10'], dust:'#d9c2a8', back:-5.5,
  liquid:{kind:'oil',a:'#141018',b:'#6a4a9a',op:1,far:60,mirror:0.5,glint:'#6ff0c8',flow:0.25},
  bounce:{kind:'scrapTyre',cols:['#2a262e','#4a4552','#141216']}, bounceCol:'#7a7480',
  sticky:['#231d24','#4a3f4c','#0f0c10'], stickyCol:'#1a141c',
  laser:'#ff3b2e', crack:['#9a9088','#c4bab0','#6a625c'], cart:['#e8a92a','#ffe08a','#2a2a30'], rail:['#6a7078','#4a3a2e'], rollerCol:'#3f8f8c', heapCol:'#6a5a4a',
  disc:['#ffd27a','#fff0c0','#e0782a'], bloom:0.95, hi:0.18, rays:0.35, sat:1.08, grade:{shadow:[0.95,0.97,1.06],high:[1.07,1.0,0.92]},
  skins:{drone:w33mZapbot, roller:w33mDrumRoll, clonk:w33mCrusher},
  rope:['#4a4e58','#2a2c34','#c9302a'], bumper:['#c9302a','#f2b632','#ffffff'], door:['#4a4e58','#b5562e','#f2b632'],
  looks:[null,
    /* knocking-off time: the sun going down red behind the cranes */
    {sky:['#3e4f8f','#e07a6a','#ffc27a'],skyMid:0.52,fog:0xd88a74,sunCol:0xffb080,hemiSky:0xffd8c0,hemiGround:0x8a5a5a,glowCol:0xff8a40,sunGlow:1,sunDir:[-0.65,0.42,0.5],
      disc:['#ff8a3d','#ffd27a','#b3420f'],cloudCol:'#ffc0a0',cloudShade:'#a0587a',rays:0.5,grade:{shadow:[1.0,0.93,1.04],high:[1.08,0.99,0.9]}},
    /* dusk: the lamps coming on, one by one */
    {sky:['#1e2a5a','#7a4a7a','#e88a6a'],skyMid:0.5,fog:0x6a4a6a,hemiSky:0xc0b0e0,hemiGround:0x7a5a5a,hemiI:0.56,sunI:0.45,sunCol:0xffa070,glowCol:0xff7a4a,sunGlow:0.55,stars:0.3,
      sunDir:[-0.7,0.3,0.5],disc:['#ff7a3a','#ffb070','#a03a1a'],cloud:0.35,cloudCol:'#a06a8a',cloudShade:'#3a2a4a',rays:0.25,lit:true,
      liquid:{kind:'oil',a:'#100c16',b:'#8a5ab0',op:1,far:60,mirror:0.55,glint:'#ffb070',flow:0.25},grade:{shadow:[0.94,0.93,1.1],high:[1.08,0.98,0.94]}},
    /* the night shift: a teal night, a moon, and the furnace glowing in the pits */
    {sky:['#060a18','#122848','#2a5a6a'],skyMid:0.55,fog:0x1a2a3a,hemiSky:0x8ab0d0,hemiGround:0x6a4a3a,hemiI:0.5,sunI:0.35,sunCol:0x9ab8e0,glowCol:0x9ab8e0,sunGlow:0.35,
      stars:0.75,shoot:1,sunDir:[-0.4,0.7,0.5],disc:['#eef4ff','#ffffff','#a0b0c8'],cloud:0.3,cloudCol:'#2a3a5a',cloudShade:'#0a1020',rays:0.15,lit:true,night:true,
      liquid:{kind:'slag',a:'#ff5a1f',b:'#ffd23e',op:1,mask:0.7,glint:'#fff2c0',flow:0.4},darkAmb:0x2a2c44,grade:{shadow:[0.9,0.96,1.14],high:[1.06,1.0,0.96]}},
    /* inside the compactor: smoke, furnace light from below, and the walls of crushed cars going up and up */
    {sky:['#1a0a0a','#6a2a1a','#ff7a2e'],skyMid:0.6,fog:0x6a2a1e,fogNear:12,fogFar:110,hemiSky:0xffb080,hemiGround:0xff6a2a,hemiI:0.66,sunI:0.5,sunCol:0xffa060,glowCol:0xff7a2e,
      sunGlow:0.5,stars:0,cloud:0.55,cloudCol:'#8a3a2a',cloudShade:'#2a0a0a',cloudY:0.78,disc:null,rays:0,haze:0.0012,lit:true,furnace:true,
      liquid:{kind:'slag',a:'#ff5a1f',b:'#ffd23e',op:1,mask:0.7,glint:'#fff2c0',flow:0.35},grade:{shadow:[1.04,0.94,0.98],high:[1.08,1.0,0.9]}}],
  /* the far view: heaps on the skyline and pylons striding across it, the compactor plant and its chimneys smoking,
     cranes swinging cars on their magnets, car stacks along the yard, gulls, and sparks
     flying from welders at work somewhere behind */
  scenery(S,R){
    const W=S.W, far=S.far, gf=S.glowFar, lit=!!TH.lit, night=!!TH.night, furnace=!!TH.furnace, LV=S.L||L, fy=1.85;
    const rust=['#9a5a3a','#8a4a30','#a8683e','#7a4a34'];
    /* the floor of the yard behind the lane, over the oil */
    far.push([-120,fy-3,-70,W+240,3,64.5,furnace?'#3a2620':'#5a4a3c']);
    /* heaps on the skyline */
    for(let x=-90;x<W+90;x+=16+R()*20){ const z=-78-R()*18, w=20+R()*22, top=6+R()*9;
      hill(far,x,top,z,w,furnace?pick(R,['#4a2a22','#5a3226']):pick(R,rust),R,false);
      for(let k=0;k<5;k++){ const px=x+(R()-0.5)*w*0.5, s=1.5+R()*2.5; far.push([px-s/2,top-1.2+R()*1.5,z-1+R()*2,s,s*0.6,s,pick(R,['#3f8f8c','#c9d2dc','#e8a92a','#6a6e78','#c94a3a'])]); } }
    /* nearer heaps on the yard floor, with junk sticking out of them */
    for(let x=-60;x<W+60;x+=13+R()*16){ const z=-34-R()*16, w=9+R()*12, top=fy+2.5+R()*4.5;
      hill(far,x,top,z,w,furnace?pick(R,['#4a2a22','#5a3226']):pick(R,['#7a5a44','#8a5a3a','#6a5040']),R,false);
      for(let k=0;k<4;k++){ const px=x+(R()-0.5)*w*0.45, s=0.8+R()*1.6; far.push([px-s/2,top-0.8+R()*0.9,z+R()*1.5,s*(1+R()),s*0.6,s,pick(R,['#3f8f8c','#c9d2dc','#e8a92a','#6a6e78','#c94a3a','#26232a'])]); } }
    /* pylons, and the wires between them */
    if(!furnace){ let px=-70+R()*20, prev=null;
      for(;px<W+90;px+=44+R()*10){ const z=-60, h=16+R()*3, c=night?'#141a24':'#4a4e5a';
        for(let k=0;k<8;k++){ const w=3.4*(1-k/9); far.push([px-w/2,fy+k*h/8,z-0.4,w,h/8,0.8,c]); }
        far.push([px-4,fy+h-2,z-0.3,8,0.3,0.6,c],[px-3,fy+h-4.5,z-0.3,6,0.3,0.6,c],[px-0.2,fy+h,z-0.2,0.4,1.4,0.4,c]);
        if(prev!==null) for(const q of [[-3.8,-2.1],[3.6,-2.1],[-2.8,-4.6],[2.6,-4.6]]) far.push([prev+q[0],fy+h+q[1],z-0.05,px-prev,0.08,0.1,c]);
        if(night||lit) gf.push([px-0.25,fy+h+1.4,z-0.25,0.5,0.5,0.5,'#ff3b2e']);
        prev=px; } }
    /* the plant: a long shed with lit windows, and its chimneys, smoking */
    for(let i=0;i<Math.max(1,Math.round(W/170));i++){ const x=W*(0.15+0.7*R())+(i*W/3), z=-62-R()*6, w=26+R()*10, h=7+R()*3;
      far.push([x-w/2,fy,z-6,w,h,8,furnace?'#3a2a26':'#7a6e66'],[x-w/2-0.5,fy+h,z-6.5,w+1,0.6,9,furnace?'#2a1a18':'#5a5048'],[x-w/2,fy+h*0.55,z+2.01,w,0.6,0.05,'#f2b632']);
      for(let wx=x-w/2+1.5;wx<x+w/2-2;wx+=2.6) (lit||furnace?gf:far).push([wx,fy+h*0.25,z+2.02,1.4,1.4,0.05,lit||furnace?'#ffc860':'#3a4448']);
      for(let k=0;k<3;k++){ const sx=x-w/2+5+k*(w-10)/2, sh=h+9+R()*5, sz=z-3;
        far.push([sx-1,fy,sz-1,2,sh,2,'#9a8a7a'],[sx-1.05,fy+sh-3,sz-1.05,2.1,1,2.1,'#c94a3a'],[sx-1.05,fy+sh-1,sz-1.05,2.1,0.8,2.1,'#f2f0ea'],[sx-1.2,fy+sh,sz-1.2,2.4,0.4,2.4,'#5a5048']);
        if(lit) gf.push([sx-0.2,fy+sh+0.4,sz-0.2,0.4,0.4,0.4,'#ff3b2e']);
        for(let j=0;j<5;j++){ const m=new T.Mesh(geo('w33Puff',w33PuffM,1),MAT.vox), ph=j/5, top=fy+sh+0.4; world.add(m);
          critters.push({tick(dt,time){ const u=(time*0.11+ph+sx*0.013)%1; m.position.set(sx+u*7,top+u*10,sz-u*2); m.scale.setScalar(0.5+u*2.6); }}); } } }
    /* cranes, each with a car hanging from its magnet */
    for(let x=10+R()*30;x<W+20;x+=42+R()*26){ const z=-30-R()*8, h=13+R()*5, jib=7+R()*3, yl='#e8a92a', d='#9a6a10';
      far.push([x-0.7,fy,z-0.7,1.4,h,1.4,yl],[x-1.6,fy,z-1.6,3.2,0.8,3.2,'#4a4e58']);
      for(let y=fy+1;y<fy+h-1;y+=1.4) far.push([x-0.75,y,z+0.68,1.5,0.18,0.06,d],[x-0.75,y+0.7,z+0.68,0.18,0.7,0.06,d]);
      far.push([x-1.2,fy+h,z-1.1,2.4,1.6,2.2,yl],[x-4.5,fy+h+1.6,z-0.4,jib+4.5,0.6,0.8,yl],[x-4.8,fy+h+0.6,z-0.6,1.8,1,1.2,'#5a5f68'],[x-0.2,fy+h+2.2,z-0.2,0.4,2.4,0.4,yl]);
      gf.push([x-0.9,fy+h+0.5,z+1.12,1.8,0.7,0.05,lit?'#ffd27a':'#bfe0e8']); if(lit) gf.push([x+jib-0.3,fy+h+2.2,z-0.2,0.4,0.4,0.4,'#ff3b2e']);
      const len=5+((R()*4)|0), c=pick(R,w33Cars), m=new T.Mesh(geo('w33Load'+len+c,()=>w33LoadM(len,c),1),MAT.vox), ph=R()*9; m.position.set(x+jib-0.5,fy+h+1.6,z); world.add(m);
      critters.push({tick(dt,time){ m.rotation.z=Math.sin(time*0.7+ph)*0.09; m.rotation.y=Math.sin(time*0.3+ph)*0.3; }}); }
    /* walls of crushed cars along the yard, between the lane and the cranes */
    for(let x=-30;x<W+30;x+=8+R()*10){ const z=-11-R()*6, n=furnace?4+((R()*3)|0):1+((R()*3)|0); put(S.near,scaled(w33dCarStack(R,n),1.3),x*8,fy*8,z*8);
      if(R()<0.4) put(S.near,scaled(w33dTyres(R),1.6),(x+4)*8,fy*8,(z+1.5)*8); }
    /* in the compactor: its walls go up out of sight, and the rams above them come down and go up */
    if(furnace){ for(let x=-40;x<W+40;x+=7){ const z=-16-R()*3, h=24+R()*14; far.push([x,fy,z-3,6.6,h,3,pick(R,['#5a3a2e','#4a2e26','#6a4434'])]);
        for(let y=fy+0.6;y<h;y+=0.9+R()*0.6) if(R()<0.7) far.push([x+0.3+R()*4.6,y,z+0.01,0.7+R()*1.2,0.35+R()*0.3,0.1,shade(pick(R,w33Cars),0.75)]); }
      for(let x=10;x<W;x+=40){ const m=new T.Mesh(geo('w33Ram',()=>[[-6,0,-2,12,1.6,4,'#4a4e58'],[-6,1.6,-2,12,0.3,4,'#f2b632'],[-1,1.9,-1,2,20,2,'#8a94a0']],1),MAT.vox), ph=x; m.position.set(x,30,-13); world.add(m);
        critters.push({tick(dt,time){ m.position.y=27+Math.sin(time*0.25+ph)*4; }}); }
      for(let x=-20;x<W+20;x+=11+R()*9) gf.push([x,fy+0.05,-14.5,2+R()*3,0.3,0.2,pick(R,['#ff7a2e','#ff5a1f'])]); }
    /* gulls over the heaps */
    if(!night&&!furnace) for(let i=0;i<Math.ceil(W/60);i++){ const g=new T.Group(), wl=new T.Mesh(geo('w33GullL',()=>w33GullWingM(-1)),MAT.vox), wr=new T.Mesh(geo('w33GullR',()=>w33GullWingM(1)),MAT.vox);
      g.add(new T.Mesh(geo('w33Gull',w33GullM),MAT.vox),wl,wr); const x0=R()*W, y0=11+R()*5, z=-14-R()*14, ph=R()*9, rr=4+R()*5; g.position.set(x0,y0,z); world.add(g);
      critters.push({tick(dt,time){ const a=time*0.4+ph; g.position.x=x0+Math.cos(a)*rr; g.position.y=y0+Math.sin(a*2)*0.6; g.rotation.y=Math.sin(a)>0?Math.PI:0; const f=Math.sin(time*7+ph)*0.6; wl.rotation.z=f; wr.rotation.z=-f; }}); }
    /* every ledge that slides, rises or circles hangs from a crane's magnet: the rig follows its ledge */
    for(const d of LV.plats||[]) if(d.axis==='x'||d.axis==='y'||d.axis==='c'){ const m=new T.Mesh(geo('w33Rig'+d.w,()=>w33RigM(d.w),1),MAT.vox); m.position.set(d.x,d.y,0); world.add(m); let pl=null;
      critters.push({tick(){ if(!pl) pl=plats.find(q=>q.ox===d.x&&q.oy===d.y&&q.w===d.w)||null; if(pl) m.position.set(pl.x,pl.y,0); }}); }
    if(TH.disc) skyDisc(TH.disc,null,13.5);
    for(let x=-50;x<W+50;x+=16+R()*16) S.addCloud(x,12+R()*7,-40-R()*40,R,TH.cloudCol&&mixc(TH.cloudCol,'#ffffff',0.3));
    /* dust in the air, and sparks */
    S.addWeather('dust',{n:60,size:[0.16,0.16],cols:furnace?['#ffb08a','#c87a5a']:['#f0dcc0','#d8bc98'],vel:[0.6,0.2,0],op:0.18,sway:[0.8,0.4,0.4],box:[46,16,10],z:-5});
    S.addWeather('ember',{n:night||furnace?70:22});
    for(let x=14;x<W;x+=30+R()*20) if(!night) S.addShaft(x,4+R()*3,-4-R()*2,2+R()*2,10,furnace?'#ff9a5a':lit?'#ffb080':'#ffe6b8',-0.45);
    /* welders somewhere behind the heaps: a shower of sparks now and then */
    critters.push({tick(dt){ if(!(dt>0)) return; if(Math.random()<dt*(lit?1.4:0.8)){ const x=camX+(Math.random()-0.5)*2*viewHalfW, z=-6-Math.random()*9, y=fy+1+Math.random()*3;
      for(let i=0;i<10;i++) spawnPart(x,y,z,Math.random()<0.5?'#ffe14d':'#ffb02e',(Math.random()-0.5)*3,1+Math.random()*3,(Math.random()-0.5),0.6+Math.random()*0.4,0.06,14,true); } }});
    /* the lamps a dark level asks for: posts by the lane, at the places it names */
    for(const lx of LV.lampsAt||[]){ let ty=0; while(ty<LV.H&&SOLID[LV.tiles[ty*LV.W+lx]]) ty++;
      put(S.near,w33dLamp(),lx*8,ty*8,-14); put(S.glow,w33dLampGlow('#ffb347'),lx*8,ty*8,-14); lamps.push({x:lx+0.6,y:ty+2.5,z:-1.6,col:0xffa040,power:1.6,reach:10}); }
  },
  /* on the ground: the yard fence along the back, and in front of it car stacks, sodium lamps, tyres, drums standing
     and lying in their puddles, cogs, a fridge, a television, hazard signs, heaps of odds and ends, cones, fire
     barrels when it is dark; on the lip, nuts and bolts and hubcaps */
  decor(S,D,R){
    if(D.wet) return;
    const r=R(), y=D.ty*8, bz=D.back*8, lit=!!TH.lit;
    S.near.push([D.x*8,y,bz+0.3,8,0.35,0.3,'#7a828c'],[D.x*8,y+9.6,bz+0.3,8,0.35,0.3,'#7a828c']);
    for(let i=1;i<8;i+=2) S.near.push([D.x*8+i,y+0.35,bz+0.4,0.18,9.25,0.12,'#5f6770']);
    if(D.x%4===0) S.near.push([D.x*8-0.4,y,bz,0.8,11,0.8,'#4a5058']);
    if(!D.free(2)) return;
    const x=D.jx(), open=D.open;
    if(r<0.04&&D.free(6)&&open) put(S.near,w33dCarStack(R,2+((R()*2)|0)),x,y,D.zb(3.4,4.6));
    else if(r<0.075&&D.free(4)&&open){ const z=D.zb(2,4.4); put(S.near,w33dLamp(),x,y,z); put(S.glow,w33dLampGlow(lit?'#ffb347':'#fff0d0'),x,y,z); if(lit) lamps.push({x:x/8+0.6,y:D.ty+2.4,z:z/8,col:0xffa040,power:1.4,reach:9}); }
    else if(r<0.13) put(S.near,w33dTyres(R),x,y,D.zb(1.6,4.6));
    else if(r<0.18) put(S.near,w33dDrum(pick(R,w33DrumCols)),x,y,D.zb(1.5,4.6));
    else if(r<0.21) put(S.near,w33dDrumLying(pick(R,w33DrumCols)),x,y,D.zb(1.8,4.6));
    else if(r<0.25&&D.free(3)&&open) put(S.near,w33dCar(pick(R,w33Cars)),x,y,D.zb(2.4,4.4));
    else if(r<0.28&&D.free(3)&&open) put(S.near,w33dGear(pick(R,['#8a94a0','#9a5a3a','#6a6e78'])),x,y,D.zb(2,4.6));
    else if(r<0.31&&D.free(3)&&open) put(S.near,w33dFridge(pick(R,['#e8e4d8','#9fd0c8','#f0c8a0'])),x,y,D.zb(1.8,4.6));
    else if(r<0.34&&open) put(S.near,w33dHazard(),x,y,D.zb(1.4,3));
    else if(r<0.39) put(S.near,w33dHeap(R),x,y,D.zb(2,4.8));
    else if(r<(lit?0.45:0.41)){ const z=D.zb(1.6,4.4); put(S.near,w33dDrum('#5a3a2a'),x,y,z); if(lit){ put(S.glow,w33dFlame(),x,y,z); lamps.push({x:x/8,y:D.ty+1.3,z:z/8,col:0xff7a2e,power:1.2,reach:6}); } }
    else if(r<0.49) put(S.near,w33dTV(),x,y,D.zb(1.4,4.6));
    else if(r<0.54) put(S.near,w33dCone(),x,y,D.zb(1.2,4.6));
    else if(r<0.6){ const z=D.zb(1.3,4.6); S.near.push([x-3,y,z-1.5,6,0.08,3,'#18141c'],[x-1.5,y+0.08,z-0.6,2,0.03,1,'#7a5ab0'],[x+0.4,y+0.08,z-0.2,1.4,0.03,0.7,'#5fd0b0']); }
    const f=R(); if(f<0.14) put(S.near,w33dBits(R),D.jx(),y,D.zf()); else if(f<0.2) put(S.near,w33dHubcap(),D.jx(),y,D.zf());
  }
};

/* ---------- the levels ---------- */
/* 33-1: Crusher Line. The yard in the late afternoon, and the presses at work: rows of crushers hung from girders,
   each dropping on whoever walks under it, first over plain ground, then over a belt that pushes back toward the oil,
   and last over a belt that hurries the hero along beneath them. Between, a string of belt islands over the oil, every
   one running backward. Drops: between the first two crushers; high over a tyre in the floor; in the press room down
   the pipe, under a crusher of its own. For Tumble, a cracked door to a store of coins; for Blorp, a mast standing on
   nothing; for Pogo, a ledge seven up with a life over it. */
function w33l1(){
  const B=LevelBuilder(250,'scrap');
  B.room(0,221).room(226,249,0,15,true);
  B.ground(0,48).ground(53,100).ground(106,140).ground(162,221);
  B.coins(7,3,3).row(10,5,'?M?').enemy('scrapRat',16);
  /* the first crusher line, over plain ground */
  B.sign(20,'Crushers drop on whoever walks under. Let one fall, then hop its back.');
  B.fill(24,10,44,10,HARD).enemy('clonk',27,7).enemy('clonk',33,7).enemy('clonk',39,7).drop(30,3).coins(35,2,3).coins(41,2,2);
  /* over the oil onto a belt that runs back toward it */
  B.conveyor(53,62,1,-1).coins(55,4,4).row(64,5,'B?B').enemy('scrapRat',60);
  B.enemy('scrapWelder',70);
  /* for Tumble: a cracked door, and a store of coins behind it */
  B.fill(76,2,81,4,HARD).clear(77,2,80,3).cracked(76,2,76,3).coinBox(77,2,80,3).coins(77,5,4);
  /* the second line, over a belt running backward, right up to the edge of the oil */
  B.fill(86,10,100,10,HARD).conveyor(86,100,1,-1).enemy('clonk',89,7).enemy('clonk',95,7).coins(91,2,3);
  B.arc(100,5,6);
  B.checkpoint(109).row(113,5,'?M?').enemy('volt',118);
  /* for Pogo: a girder seven up, and a life over it */
  B.row(120,8,'===').coins(120,9,3).row(121,12,'L');
  B.warp(126,2,'in').enemy('scrapRat',130).warp(132,3,'out',true);
  /* for Blorp: a mast standing on nothing */
  B.fill(136,6,137,13,HARD).coins(136,14,2);
  /* belt islands over the oil, every one running back the way the hero came */
  B.sign(139,'Every belt here runs backward. Do not stand still!');
  B.row(144,4,'<<<').row(150,5,'<<<<').row(156,4,'<<<').coins(144,6,3).coins(150,7,4).coins(156,6,3);
  /* a tyre in the floor: a held bounce reaches the second drop */
  B.bounce(166,166,1).coinCol(166,4,3).drop(166,11).enemy('scrapRat',170);
  /* the last line, over a belt that hurries the hero along under the crushers */
  B.fill(174,10,194,10,HARD).conveyor(174,194,1,1).enemy('clonk',177,7).enemy('clonk',183,7).enemy('clonk',189,7).coins(179,2,3).coins(185,2,3);
  B.enemy('scrapWelder',198);
  B.goal(203);
  /* the press room: a crusher over the third drop, and a life */
  B.fill(222,2,225,15,GROUND).fill(226,2,226,15,HARD).fill(249,2,249,15,HARD).ground(226,249);
  B.warp(228,2,'in',true).warp(245,2,'out');
  B.fill(234,10,242,10,HARD).enemy('clonk',238,7).drop(238,3).coinBox(232,2,233,4).coinBox(242,2,243,4).row(230,6,'?L?');
  return B.L;
}
/* 33-2: Crane Hop. Sunset over the cranes, and the oil pits too wide to jump: the crane magnets carry ledges across,
   to and fro, up and down, round and round. Then a switch block and lasers that answer to it: red beams across the
   way until the switch is hit, which brings up a blue bridge; and on the far side blue beams, and a second switch to
   turn red back. Magnet Mag swinging over the yard, Zapbots, Torchbots. Drops: over the second crane's run; on the
   girder that houses the red lasers, up blue steps; in the store through the door. For Pip, coins out over the first
   pit; for Rocko, coins on a bed of spikes; for Pogo, a girder high over the second switch. */
function w33l2(){
  const B=LevelBuilder(260,'scrap');
  B.room(0,233).room(236,259,0,15,true);
  B.ground(0,40).ground(59,90).ground(113,142).ground(151,166).ground(176,233);
  B.coins(5,3,3).row(9,5,'?M?').enemy('scrapRat',15);
  /* the first crane: a ledge that slides over the pit and back */
  B.sign(20,'The cranes carry ledges over the oil. Hop on, and hop off on the far side.');
  B.coins(26,3,3).row(30,5,'B?B');
  B.plat(42,4,3,'x',13,0.9).coins(44,6,9);
  B.enemy('drone',66,4.5,{ry:2}).row(70,5,'B?B');
  B.enemy('scrapMagnet',80,2.5,{len:7,amp:0.62,sp:1.3}).coins(78,3,5);
  /* two cranes: one going up and down, then one going to and fro, higher */
  B.plat(92,5,3,'y',4,1.2).plat(100,7,3,'x',6,1.1,1.5).drop(104,10);
  B.checkpoint(117).row(121,5,'?M?').row(126,7,'I').enemy('scrapWelder',128);
  /* a switch, red lasers that answer to it, and a blue bridge beyond */
  B.sign(131,'Red beams! Hit the switch: they go out, and the blue blocks come.');
  B.row(133,5,'X').row(135,7,'U').fill(137,9,145,9,HARD).laser(138,9,'d',7,0,0,{sw:'red'}).laser(141,9,'d',7,0,0,{sw:'red'}).laser(144,9,'d',7,0,0,{sw:'red'});
  B.drop(141,11).coins(139,10,2).coins(143,10,2);
  B.row(143,2,'UUUUUUUU').coins(145,4,4);
  /* the blue beams, and the switch before them that turns red back */
  B.row(152,5,'X').fill(155,9,163,9,HARD).laser(156,9,'d',7,0,0,{sw:'blue'}).laser(160,9,'d',7,0,0,{sw:'blue'}).coins(157,3,3);
  /* for Pogo: a girder high over the switch */
  B.row(151,9,'==').coins(151,10,2);
  /* a crane that goes round and round */
  B.plat(168,4,3,'c',2,1.1).coins(169,8,3);
  B.enemy('scrapRat',180).enemy('drone',184,5,{ry:2}).enemy('scrapMagnet',190,2.5,{len:7,amp:0.66,sp:1.2,phase:1});
  /* for Rocko: coins on a bed of spikes */
  B.spikes(196,199).coins(196,3,4);
  B.row(201,5,'?B?').enemy('scrapWelder',203);
  B.door(208,2,'d');
  B.goal(213);
  /* the store through the door: a crane ledge up to the third drop on a girder */
  B.fill(234,2,235,15,GROUND).fill(236,2,236,15,HARD).fill(259,2,259,15,HARD).ground(236,259);
  B.door(239,2,'d').coinBox(242,2,243,4).plat(245,3,3,'y',5,1).row(250,9,'====').drop(252,10).coins(250,10,2).row(254,5,'?L?');
  return B.L;
}
/* 33-3: Button Relay. Dusk in the laser sheds, the lamps coming on. Timed buttons everywhere: each one puts the red
   beams out and brings the blue blocks for a few seconds, ticking. A grid to run through; a blue bridge to run across;
   a relay of buttons, each winding the clock afresh for the next stretch of beams; a blue stair that falls away; and a
   bridge under beams that blink by themselves. A wall to the sky, and doors through it. Drops: in the first grid; at
   the top of the blue stair; behind a grid in the room through the second door. For Tumble, a cracked door; for Pogo, a
   girder seven up; for Pip, coins far out over the last pit. */
function w33l3(){
  const B=LevelBuilder(271,'scrap');
  B.room(0,244).room(247,270,0,15,true);
  B.ground(0,44).ground(57,139).ground(152,244);
  B.coins(5,3,3).row(9,5,'?M?').enemy('scrapRat',14);
  /* the first button: through a grid of red beams, and over a blue bridge */
  B.sign(19,'A button puts the red beams out and brings the blue blocks, for a while. Run!');
  B.button(22,2,6).fill(26,9,40,9,HARD).laser(27,9,'d',7,0,0,{sw:'red'}).laser(31,9,'d',7,0,0,{sw:'red'}).laser(35,9,'d',7,0,0,{sw:'red'}).laser(39,9,'d',7,0,0,{sw:'red'}).drop(33,3).coins(28,3,2).coins(36,3,2);
  B.button(42,2,4).row(45,2,'UUUUUUUUUUUU').coins(47,5,8);
  B.row(60,6,'I').enemy('scrapWelder',64).enemy('drone',72,4.5,{ry:2});
  /* the relay: each button winds the clock for the next stretch of beams */
  B.sign(76,'Each button winds the clock again. Keep going!');
  B.fill(81,9,103,9,HARD).button(78,2,3).laser(82,9,'d',7,0,0,{sw:'red'}).laser(86,9,'d',7,0,0,{sw:'red'}).laser(90,9,'d',7,0,0,{sw:'red'});
  B.button(93,2,3).laser(97,9,'d',7,0,0,{sw:'red'}).laser(101,9,'d',7,0,0,{sw:'red'}).coins(83,3,3).coins(98,3,2);
  B.checkpoint(108).row(111,5,'?M?');
  /* a blue stair that is only there while the button ticks, up to a girder and the second drop */
  B.button(116,2,5).row(119,4,'UU').row(122,7,'UU').row(125,10,'UU').row(128,12,'HHH').drop(129,14).coins(119,6,2).coins(122,9,2);
  /* for Pogo: a girder seven up */
  B.row(133,8,'===').coins(133,9,3);
  /* a blue bridge under beams that blink by themselves */
  B.button(137,2,8).row(140,2,'UUUUUUUUUUUU').fill(142,9,149,9,HARD).laser(143,9,'d',6,3,0,{duty:0.4}).laser(147,9,'d',6,3,1.5,{duty:0.4});
  /* for Pip: coins far out over the pit */
  B.coins(142,12,6);
  B.enemy('scrapWelder',160).enemy('scrapRat',168).row(164,5,'B?B');
  /* a wall to the sky, and a door through it */
  B.door(176,2,'a').fill(179,2,180,15,HARD).door(183,2,'a').enemy('drone',190,4.5,{ry:2});
  B.door(194,2,'b').enemy('volt',200);
  /* for Tumble: a cracked door, and a store of coins behind it */
  B.fill(206,2,211,4,HARD).clear(207,2,210,3).cracked(206,2,206,3).coinBox(207,2,210,3).coins(207,5,4);
  B.enemy('scrapRat',215);
  B.goal(222);
  /* the room through the second door: a button, a grid, and the third drop behind it */
  B.fill(245,2,246,15,GROUND).fill(247,2,247,15,HARD).fill(270,2,270,15,HARD).ground(247,270);
  B.door(250,2,'b').button(253,2,4).fill(256,9,265,9,HARD).laser(257,9,'d',7,0,0,{sw:'red'}).laser(260,9,'d',7,0,0,{sw:'red'}).laser(263,9,'d',7,0,0,{sw:'red'}).drop(266,3).coinBox(258,2,259,3).row(252,6,'?L?');
  return B.L;
}
/* 33-4: The Car Stack. The night shift, a moon over the yard, and the only way out is up: a climb of crushed cars and
   girders from the yard floor to the top of the stack. Car piles for steps, a Torchbot on the tallest, a wall-kick
   shaft between a girder post and the yard wall, a crane ledge across the gap at the halfway flag, Magnet Mag swinging
   over the far ledge, and a shaft of sticky tar to the top. Drops: over the second car pile; over Mag, from a bounce off
   his top; inside the tall car, through the cracked roof. For Blorp, a mast on nothing; for Rocko, coins on spikes;
   for Pogo, a girder seven over the halfway flag. */
function w33l4(){
  const B=LevelBuilder(56,'scrap',56);
  B.ground(0,55).fill(0,2,1,55,HARD).fill(54,2,55,55,HARD);
  B.sign(5,'The only way out of the yard is up. Climb the stack!');
  B.row(8,5,'?M?').enemy('scrapRat',12);
  /* car piles for steps, and girders */
  B.fill(14,2,19,4,HARD).fill(20,2,25,7,HARD).drop(23,10).row(28,10,'=====').coins(29,12,3);
  /* for Blorp: a mast standing on nothing */
  B.fill(9,8,10,18,HARD).coins(9,19,2);
  /* the tall car: a Torchbot on its roof, and a cracked patch in the roof over a hollow with the third drop */
  B.fill(35,2,41,13,HARD).clear(36,3,40,12).cracked(37,13,39,13).drop(37,4).coinBox(36,6,40,7).door(39,3,'c').door(33,2,'c',true);
  B.enemy('scrapWelder',40,14);
  /* for Rocko: coins on a bed of spikes under the girders */
  B.spikes(43,49).coins(43,3,7);
  B.row(44,16,'====').row(50,17,'====');
  /* the shaft: kick up between the girder post and the yard wall */
  B.sign(51,'Kick from wall to wall to climb.',18);
  B.fill(49,20,49,34,HARD).coins(51,24,2).coins(51,30,2);
  B.fill(38,34,48,34,HARD).checkpoint(45,35).row(38,38,'?M?');
  /* for Pogo: a girder seven over the flag */
  B.row(45,42,'===').coins(45,43,3);
  /* a crane ledge across the gap */
  B.plat(22,35,3,'x',10,0.9).coins(24,38,8);
  B.fill(2,34,21,34,HARD).enemy('scrapRat',7,35).enemy('scrapMagnet',14,35.6,{len:6,amp:0.6,sp:1.2}).drop(14,40);
  /* the tar shaft to the top */
  B.sticky(5,38,5,45).fill(5,46,53,47,GROUND).coins(3,40,2).coins(3,44,2);
  B.enemy('scrapWelder',16,48).enemy('drone',22,51,{ry:2}).row(12,52,'B?B');
  B.goal(30,48);
  return B.L;
}
/* 33-5: Meltdown. Inside the furnace, and its doors have shut: molten scrap wells up out of the pits behind, flooding
   the furnace floor, then the first shelf, then the second, so the first half is a race up shelf after shelf, past a
   crusher over a belt running backward and a Torchbot's torch. Over the halfway flag the melt has stopped rising, and
   the furnace is all embers leaping from the pits, a chute rolling drums down a heap of slag, belt islands that run
   back toward the melt, and a crane ledge over the last pit. Drops: over the first shelf; high over a tyre on the heap;
   in the cooling room down the pipe. For Pogo, a girder seven up; for Rocko, coins on spikes; for Pip, coins far out
   over the last pit. */
function w33l5(){
  const B=LevelBuilder(266,'scrap',26);
  B.room(0,240,0,25).room(242,265,0,25,true).rise(0.3,9,5);
  B.ground(0,26).ground(30,58,5).ground(62,84,8).ground(88,103,11).ground(110,143,11).ground(144,152,15).ground(175,185,12).ground(200,240,12);
  B.sign(4,'The furnace is filling up! Climb, and keep climbing!');
  B.row(8,5,'?M?').enemy('scrapRat',17);
  /* the first shelf: a crusher over a belt that runs back toward the melt */
  B.conveyor(36,48,4,-1).fill(39,12,45,12,HARD).enemy('clonk',42,9).coins(38,6,3).drop(50,8).enemy('scrapRat',54,5);
  /* the second shelf: a Torchbot and a flame jet */
  B.enemy('scrapWelder',70,8).jet(78,8,3,3).coins(75,9,2);
  B.checkpoint(93,11).row(97,14,'?M?');
  /* for Pogo: a girder seven up */
  B.row(100,17,'===').coins(100,18,3);
  /* an ember leaping from the pit */
  B.enemy('ember',106,2,{rise:11,gap:1.8}).arc(103,13,7);
  /* for Rocko: coins on a bed of spikes */
  B.spikes(113,115,11).coins(113,12,3);
  B.enemy('scrapWelder',118,11);
  B.warp(122,2,'in',false,11).row(127,14,'B?B').warp(132,2,'out',true,11);
  /* a heap of slag with a chute at the top rolling drums down it, and a tyre on the top */
  B.ground(138,143,13).chute(146,15,3.4,-1).fill(150,14,150,14,BOUNCE).coinCol(150,17,3).drop(150,22);
  /* belt islands, every one running back toward the melt */
  B.row(156,13,'<<<').row(162,14,'<<<<').row(169,13,'<<<').coins(162,16,4).enemy('ember',159,2,{rise:12,gap:2.2,phase:1});
  B.enemy('scrapRat',181,12);
  /* the crane ledge over the last pit; for Pip, coins far out over it */
  B.plat(187,12,3,'x',9,1).coins(188,18,8);
  B.enemy('scrapMagnet',208,12.5,{len:7,amp:0.6,sp:1.2}).row(214,16,'?B?');
  B.goal(220,12);
  /* the cooling room down the pipe */
  B.fill(241,0,265,11,GROUND).fill(241,12,242,25,HARD).fill(265,12,265,25,HARD);
  B.warp(245,2,'in',true,12).warp(261,2,'out',false,12);
  B.fill(250,12,255,14,HARD).fill(251,15,254,18,HARD).drop(252,20).coinBox(256,12,258,13).row(247,16,'?L?').enemy('scrapRat',258,12);
  return B.L;
}

/* ---------- the island on the map ---------- */
/* the great crane: a lattice mast on a plinth, its cab and jib, a counterweight, and a chimney beside it */
function w33mpCrane(){ const y='#e8a92a',d='#9a6a10',k='#3a3f48', b=[[-11,0,-11,22,1.4,22,'#6a5a4a'],[-4.4,1.4,-4.4,8.8,2,8.8,k],[5,1.4,4,4,1.2,4,'#5a4a3c']];
  for(let i=0;i<4;i++){ const px=i%2?2.2:-3.2, pz=i<2?-3.2:2.2; b.push([px,3.4,pz,1,30,1,y]); }
  for(let h=5;h<33;h+=3.2) b.push([-3.4,h,-3.4,6.8,0.5,0.6,d],[-3.4,h,2.8,6.8,0.5,0.6,d],[-3.4,h,-3.4,0.6,0.5,6.8,d],[2.8,h,-3.4,0.6,0.5,6.8,d],[-2.4,h+1.6,2.9,4.8,0.4,0.4,d]);
  b.push([-4,33.4,-4,8,4,8,y],[-3.6,34.4,4.02,3,2,0.2,'#9fd8e0'],[-12,37.4,-1.2,26,1.6,2.4,y],[-12,39,-0.6,26,0.4,1.2,d],[-13,34.6,-2,5,2.8,4,k],
    [-0.6,37.4,-0.6,1.2,7,1.2,y],[-8,40.4,-0.2,7,0.4,0.4,k],[0.6,42,-0.2,6,0.4,0.4,k],[6.6,40.4,-0.2,6,0.4,0.4,k],
    [-9,1.4,4,3,13,3,'#9a8a7a'],[-9.1,11,3.9,3.2,1,3.2,'#c94a3a'],[-9.1,13,3.9,3.2,0.8,3.2,'#f2f0ea']);
  return b; }
/* what hangs from the jib, drawn from the hook down: the cable, the magnet and a car on it */
function w33mpLoad(){ const c='#3f8fb0'; return [[-0.3,-12,-0.3,0.6,12,0.6,'#24262c'],[-3,-14,-3,6,2,6,'#c9302a'],[-3.2,-14.6,-3.2,6.4,0.6,6.4,'#c9d2dc'],
  [-6,-18.6,-3,12,4,6,c],[-3.6,-16.2,-2.6,7.2,1.6,5.2,shade(c,0.8)],[-3.2,-16,2.65,6.4,1.2,0.1,'#9fd8e0'],[-5,-19.2,1.8,2.2,1.2,1.4,'#1c1a20'],[2.8,-19.2,1.8,2.2,1.2,1.4,'#1c1a20'],[5.9,-17.6,1,0.3,1,1.4,'#fff1c2']]; }
defWorld({n:33,name:'Scrapheap Shuffle',theme:'scrap',levels:[w33l1,w33l2,w33l3,w33l4,w33l5],
  map:{
    /* packed dirt and gravel, rust on the heaps */
    ground:(h,p)=>[h>=3?(p<0.5?['#a0583a','#94502f']:['#8a4a30','#7e4429']):p<0.3?['#8a7a64','#82725c']:['#7a6a58','#726250'],['#5a4638','#4e3c30']],
    pond:['#4a3a5a','#2a2036','#141018'],
    scatter(M,c){ const r=c.r, R=c.R;
      if(r<0.1&&c.clear(1.6)) M.put(M.land,w33dCarStack(R,2+((c.r2*2)|0)),c.x,c.y,c.z,0.55);
      else if(r<0.2) M.put(M.land,w33dTyres(R),c.x,c.y,c.z,0.8);
      else if(r<0.28) M.put(M.land,w33dDrum(pick(R,w33DrumCols)),c.x,c.y,c.z,0.8);
      else if(r<0.33&&c.clear(2.4)){ M.put(M.land,w33dLamp(),c.x,c.y,c.z,0.5); M.put(M.glow,w33dLampGlow('#ffb347'),c.x,c.y,c.z,0.5); if(c.r2<0.5) M.lamp(c.x+0.2,c.y+1.2,c.z,0xffa040,1.1,5); }
      else if(r<0.42) M.put(M.land,w33dHeap(R),c.x,c.y,c.z,0.7);
      else if(r<0.47) M.put(M.land,w33dCone(),c.x,c.y,c.z,0.9);
      else if(r<0.52) M.put(M.land,w33dGear(pick(R,['#8a94a0','#9a5a3a'])),c.x,c.y,c.z,0.6);
      else if(r<0.56) M.put(M.land,w33dDrumLying(pick(R,w33DrumCols)),c.x,c.y,c.z,0.8);
      if(r>0.94) M.mote({kind:0,x:c.x,y:c.y+0.3,z:c.z,col:'#ffb02e',size:0.04,span:0.8,rate:0.9}); },
    /* the crane, a car swaying on its magnet, and smoke from the chimney at its foot */
    landmark(M,x,y,z){ M.put(M.land,w33mpCrane(),x,y,z,1);
      M.bob(M.part(w33mpLoad(),x+10*S8,y+37.4*S8,z),0.03,0.8,0.05);
      M.glow.push([x+0.4*S8,y+34.6*S8,z+4.1*S8,1.6*S8,1.2*S8,0.1*S8,'#ffd27a']);
      for(let i=0;i<3;i++) M.smoke({x:x-7.5*S8,y:y+14.6*S8,z:z+5.5*S8,col:'#b8b0a8',size:0.28,rise:1.6,drift:0.6,rate:0.22,ph:i/3});
      M.lamp(x,y+1,z+1.4,0xffa040,1.4,6); M.lamp(x+10*S8,y+4.2,z,0xff7a2e,1.1,5); }
  }});
