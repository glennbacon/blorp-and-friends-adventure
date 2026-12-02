/* ================= World 31: Tick-Tock Works ================= */
/* Gizmo City begins in a clockwork toy factory of brass and copper. Indoors a wall of riveted panels stands close
   behind the lane, hung with pipes, dials, furnace windows and cogs that turn; a level marked `roof` is out on the
   rooftops instead, with the city's chimneys and clock towers behind. Everything here moves on a mechanism: belts in
   every direction, Clonk crushers stamping in rows, cannons, cogs whose rims carry ledges round, pendulums to ride,
   pistons that rise and fall out of the molten brass, red and blue blocks that tick over on the beat, and a great
   clock to climb whose buttons are timers. From the belt hall in 31-1, through the rooftops at sunset and the teal
   packing floor, up the inside of the great clock at night, to the red boiler rooms in 31-5. Its own creatures are
   Windy, a tin toy with a key in its back; the Cuckoo, who lives in the walls and pecks; and the Gnasher, a loose cog
   that rolls. */

/* ---------- the tune ---------- */
/* @song */
/* B minor on a sixteenth grid, as stiff and wound-up as ever: the old square lead in long eighths, a piston arpeggio
   chugging underneath, an octave-jumping bass, off-beat stabs, and a drum kit of ticks and tocks. In the middle
   section a music-box bell rings the chord tones over the machinery, and the claps come in. */
SONGS.works=(()=>{
  const h='B4 . B4 D5 F#5 . F#5 .  B5 . A5 F#5 D5 . F#5 .  G4 . G4 B4 D5 . D5 .  G5 . F#5 D5 B4 . D5 . ';
  const a=h+'E5 . E5 G5 B5 . B5 .  E6 . D6 B5 G5 . B5 .  F#5 . A#5 . C#6 . A#5 .  F#5 F#5 . F#5 A#5 C#6 F#6 . ';
  const a2=h+'E5 . E5 G5 B5 . E6 .  C#6 . A#5 . F#5 . A#5 C#6  B5 - . F#5 D5 . F#5 .  B4 . B4 . B5 . . . ';
  const b='F#5 - - A5 D6 - - .  C#6 - D6 - A5 - - .  E5 - - A5 C#6 - - .  B5 - C#6 - A5 - - .  G5 - - B5 E6 - - .  D6 - E6 - B5 - G5 .  A#5 - - C#6 F#6 - - .  E6 - C#6 - A#5 - F#5 . ';
  const ch='Bm Bm G G Em Em F# F#  Bm Bm G G Em F# Bm Bm  D D A A Em Em F# F#7  Bm Bm G G Em F# Bm Bm';
  const rest='. . . . . . . . . . . . . . . . ';
  const bell=rest.repeat(16)+musArp('D D A A Em Em F# F#7',16,'8 . . . 5 . . . 3^ . . . 5 . 8 .','B4')+' '+rest.repeat(8);
  const A='kt . h . sT . h . kt . h k sT . h h ', Bv='kt . h . sT . h . kt . h . sT . o . ', F='kt . h . sT . h . kt . s . s s s s ',
    Br='kt . h r spT . h r kt . h r spT . h r ', Fx='kt . h . sT . h . kt s . s sT s s s ';
  const drums=(A+A+A+Bv+A+A+A+F).repeat(2)+Br.repeat(7)+F+A+A+A+Bv+A+A+A+Fx;
  return song({key:'B minor',bpm:138,spb:4,ec:0.5,fb:0.28},
    [{w:'square',v:0.046,det:7,g:0.8,e:1,pan:-0.1},musX2(a+a2+b+a2)],
    [{w:'square',v:0.02,g:0.45,lp:[4,1.4],pan:0.25},musArp(ch,16,'1 5 8 5 3 5 8 5','D3')],
    [{w:'triangle',v:0.26,g:0.6},musArp(ch,16,'1 . 1 . 8 . 1 . 1 . 1 . 8 . 5 .','E2')],
    [{w:'square',v:0.016,det:6,lp:[3,1.1],g:0.35,r:0.2,pan:-0.3},musChord(ch,16,'. . . . x . . . . . . . x . x .','B3')],
    [{w:'sine',v:0.07,h:3,g:0.6,e:1,r:0.4,pan:0.35},bell],
    [{dr:1,v:0.9},drums]);
})();
/* @endsong */

/* ---------- small helpers ---------- */
const w31Toys=['#ff4f7b','#2fd6c3','#ffd23e','#b58cff','#7ee0a8'];
/* the highest solid tile under (x, y), for standing something on; 0 over a pit */
function w31Floor(x,y){ for(let k=Math.floor(y)-1;k>=0;k--){ const t=tileAt(x,k); if(SOLID[t]||t===SEMI) return k+1; } return 0; }
/* a cogwheel in whole tiles round its own middle, so that it can be turned: slabs that make a disc, eight teeth, a hub */
function w31Cog(r,col,teeth){ const b=[], d=shade(col,0.7), s=0.5, n=teeth||8;
  for(let y=-r;y<r-0.01;y+=s){ const hw=Math.sqrt(Math.max(0,r*r-(y+s/2)*(y+s/2))); b.push([-hw,y,0,2*hw,s,0.5,col]); }
  for(let k=0;k<n;k++){ const a=k*Math.PI*2/n, cx=Math.cos(a)*(r+0.18), cy=Math.sin(a)*(r+0.18); b.push([cx-0.45,cy-0.45,0.05,0.9,0.9,0.4,col]); }
  const h=r*0.42; for(let y=-h;y<h-0.01;y+=s){ const hw=Math.sqrt(Math.max(0,h*h-(y+s/2)*(y+s/2))); b.push([-hw,y,0.5,2*hw,s,0.14,d]); }
  b.push([-0.35,-0.35,0.64,0.7,0.7,0.14,'#fff0c0']); for(const q of [[1,0],[-1,0],[0,1],[0,-1]]) b.push([q[0]*r*0.72-0.22,q[1]*r*0.72-0.22,0.5,0.44,0.44,0.12,d]);
  return b; }
/* a mesh of the level's own that turns about z for ever, or by a rule of its own */
function w31Turning(boxes,x,y,z,speed,mat){ const m=new T.Mesh(tmpGeo(voxGeo(boxes,1)),mat||MAT.vox); m.position.set(x,y,z); world.add(m); if(speed) critters.push({tick(dt){ m.rotation.z+=speed*dt; }}); return m; }

/* ---------- models (eighths of a tile unless they say otherwise) ---------- */
function w31dCrate(c){ const d=shade(c,0.7); return [[-3,0,-3,6,6,6,c],[-3,0,3,6,0.8,0.15,d],[-3,5.2,3,6,0.8,0.15,d],[-3,0,3,0.8,6,0.15,d],[2.2,0,3,0.8,6,0.15,d],[-3,6,-3,6,0.3,6,shade(c,1.2)],[-2.6,0.6,3.05,5.2,0.5,0.1,d]]; }
function w31dBarrel(c){ return [[-2.2,0,-2.2,4.4,6,4.4,c],[-2.5,1,-2.5,5,0.7,5,'#5e4a30'],[-2.5,4.3,-2.5,5,0.7,5,'#5e4a30'],[-1.6,6,-1.6,3.2,0.3,3.2,shade(c,1.2)]]; }
function w31dRobot(c){ return [[-2,2,-1.6,4,4,3.2,c],[-1.6,6,-1.4,3.2,2.6,2.8,shade(c,1.15)],[-1.1,6.9,1.4,0.8,0.9,0.15,WHITE],[0.3,6.9,1.4,0.8,0.9,0.15,WHITE],[-0.9,7.1,1.5,0.4,0.5,0.1,INK],[0.5,7.1,1.5,0.4,0.5,0.1,INK],
  [-1.6,0,-1,1.2,2,2,'#5f7080'],[0.4,0,-1,1.2,2,2,'#5f7080'],[-3,3,-0.6,1,2.6,1.2,'#5f7080'],[2,3,-0.6,1,2.6,1.2,'#5f7080'],[-0.2,8.6,-0.2,0.4,1.4,0.4,'#5f7080'],[-0.9,3.4,1.6,1.8,1.2,0.12,'#fff0c0'],[2,5,-2.4,0.8,0.8,1,'#e0a84a']]; }
function w31dBlocks(){ return [[-3,0,-2,3,3,3,'#ff4f7b'],[0.2,0,-2,3,3,3,'#2fd6c3'],[-1.4,3,-2,3,3,3,'#ffd23e'],[-2.2,0.8,1,1.4,1.4,0.12,WHITE],[1,0.8,1,1.4,1.4,0.12,WHITE],[-0.6,3.8,1,1.4,1.4,0.12,WHITE]]; }
function w31dDuck(){ return [[-2,0,-1.6,4,2.4,3.2,'#ffd23e'],[0.2,2.4,-1.2,2,2,2.4,'#ffd23e'],[2.2,2.8,-0.6,1,0.7,1.2,'#ff8f3c'],[1.2,3.4,1.2,0.5,0.6,0.12,INK],[-2.8,1,-1,1,1.4,2,'#ffe680'],[-1.5,0,-2,3,0.4,4,'#ff4f7b']]; }
function w31dGear(c){ return [[-2.5,0,-2.5,5,0.8,5,c],[-3.2,0,-0.6,6.4,0.8,1.2,c],[-0.6,0,-3.2,1.2,0.8,6.4,c],[-1,0.8,-1,2,0.3,2,shade(c,0.7)]]; }
function w31dPanel(){ return [[-2.4,0,-1,4.8,6.5,2,'#5f7080'],[-2.4,6.5,-1,4.8,0.4,2,'#9fb0c0'],[-1.8,3.4,1,3.6,2.4,0.15,'#2c3545'],[-1.9,0.8,1,0.8,1.6,0.3,'#d5e0ea'],[0,0.8,1,0.8,1.6,0.3,'#d5e0ea']]; }
function w31dValve(){ return [[-0.6,0,-0.6,1.2,5,1.2,'#d9773f'],[-1,5,-1,2,0.6,2,'#b85a2a'],[-2,5.6,-0.4,4,0.6,0.8,'#ff4f7b'],[-0.4,5.6,-2,0.8,0.6,4,'#ff4f7b']]; }
function w31dChimney(){ return [[-2,0,-2,4,10,4,'#a8563a'],[-2.6,10,-2.6,5.2,1.4,5.2,'#7d3a24'],[-2.6,3,-2.6,5.2,0.8,5.2,'#7d3a24']]; }
function w31dVane(){ return [[-0.3,0,-0.3,0.6,9,0.6,'#5f7080'],[-3,7,-0.2,6,0.5,0.4,'#d5e0ea'],[2,6.4,-0.2,1.6,1.7,0.4,'#ff4f7b'],[-0.8,9,-0.8,1.6,1.6,1.6,'#ffd23e']]; }
/* an oil can with a long spout, and a mantel clock */
function w31dOilcan(){ return [[-1.6,0,-1.6,3.2,2.6,3.2,'#c9d3e6'],[-1,2.6,-1,2,0.8,2,'#9fb0c0'],[-0.3,3.4,-0.3,0.6,0.6,0.6,'#9fb0c0'],[1.6,1.6,-0.3,3,0.5,0.6,'#9fb0c0'],[4.4,1.9,-0.3,0.6,0.5,0.6,'#9fb0c0'],[-2.2,0.8,-0.3,0.6,1.6,0.6,'#5f7080'],[-1.65,1,1.62,3.3,0.5,0.1,'#ff4f7b']]; }
function w31dClock(c){ return [[-2.4,0,-1.4,4.8,5,2.8,c],[-1.8,5,-1.2,3.6,1.2,2.4,c],[-0.8,6.2,-1,1.6,0.6,2,c],[-1.7,1.4,1.42,3.4,3.4,0.12,'#fff6dc'],[-0.15,3,1.56,0.3,1.4,0.08,INK],[-0.15,3,1.56,1.2,0.3,0.08,INK],[-2.6,0,-1.6,5.2,0.5,3.2,shade(c,0.75)],[-0.2,0.6,1.44,0.4,0.6,0.1,'#e0a84a']]; }
/* a lamp on a bracket, hung from above: its glow is added beside it */
function w31dHanging(len,trim){ return [[-0.12,-len,-0.12,0.24,len,0.24,'#2c3545'],[-2.8,-len-2.4,-2.8,5.6,2.4,5.6,trim]]; }
/* a wall clock with a door that a Cuckoo lives behind: drawn on the front of a wall, its middle at the bird's height */
function w31mCuckooDial(){ const w='#8a5a34',d='#5e3a20',f='#fff6dc', b=[[-4,-3,8.1,8,10,0.6,w],[-4.8,7,8.1,9.6,1,0.7,d],[-3.6,8,8.1,7.2,1,0.7,d],[-2.4,9,8.1,4.8,1,0.7,d],[-1.2,10,8.1,2.4,1,0.7,d],
  [-2.8,0.6,8.7,5.6,5.6,0.2,f],[-0.2,3.2,8.9,0.4,2.4,0.1,INK],[-0.2,3.2,8.9,1.8,0.4,0.1,INK],[-0.5,2.9,8.92,1,1,0.1,'#e0a84a'],[-3,-2.6,8.7,6,2.4,0.2,d],[-0.3,-6,8.4,0.6,3,0.3,'#e0a84a'],[-1.2,-7.4,8.4,2.4,1.6,0.4,'#e0a84a']];
  for(let k=0;k<12;k++){ const a=k*Math.PI/6; b.push([Math.cos(a)*2.3-0.2,3.2+Math.sin(a)*2.3-0.2,8.85,0.4,0.4,0.08,INK]); } return b; }
/* the Cuckoo, facing +x, and the spring it comes out on (one tile long, toward -x, to be stretched) */
function w31mCuckoo(){ const c='#5fa0ff',l='#bfe0ff',k=INK,o='#ff8f3c'; return [[-3,0.4,-2,5,3.6,4,c],[-3.6,2.4,-1.4,1.4,1.6,2.8,shade(c,0.8)],[-4.6,3,-1,1.4,0.8,2,shade(c,0.7)],[-1.6,0.2,-2.05,3,2,4.1,l],
  [0.6,2.6,-1.7,3.2,3.2,3.4,c],[3.8,3.6,-0.5,2.2,0.7,1,o],[3.8,3.1,-0.4,1.6,0.5,0.8,shade(o,0.8)],[2.2,4.4,1.7,0.9,0.9,0.12,WHITE],[2.6,4.6,1.82,0.5,0.5,0.1,k],[2.2,4.4,-1.82,0.9,0.9,0.12,WHITE],[2.6,4.6,-1.92,0.5,0.5,0.1,k],
  [1.4,5.8,-0.4,1.6,0.8,0.8,'#ff4f7b'],[-2.2,2.6,2,3,1.2,0.2,shade(c,0.75)],[-2.2,2.6,-2.2,3,1.2,0.2,shade(c,0.75)]]; }
function w31mCuckooSpring(){ const b=[]; for(let i=0;i<5;i++) b.push([-8+i*1.6,1.2,-1,0.6,2.4,2,i%2?'#c9d3e6':'#9fb0c0']); b.push([-8,2,-0.3,8,0.6,0.6,'#9fb0c0']); return b; }
/* Windy: a tin drum on two feet, with a big key in its back */
function w31mWindy(){ const c='#ff6f61',d='#c04a40',br='#e0a84a'; return [[-3.2,1.2,-2.8,6.4,4,5.6,c],[-3.35,2.2,-2.95,6.7,0.7,5.9,br],[-3.35,4.4,-2.95,6.7,0.5,5.9,br],[-2.6,5.2,-2.2,5.2,0.6,4.4,shade(c,1.12)],
  ...eye(-2.4,3.1,2.8,2,1.9,1,1.1,0.6,0.3),...eye(0.4,3.1,2.8,2,1.9,1,1.1,0.4,0.3),[-1,1.7,2.85,2,0.4,0.2,d],
  [-2.6,0,-1.4,2,1.2,2.8,'#5f7080'],[0.6,0,-1.4,2,1.2,2.8,'#5f7080'],[-2.8,0,0.8,2.4,0.6,1.2,'#5f7080'],[0.4,0,0.8,2.4,0.6,1.2,'#5f7080']]; }
function w31mWindyKey(){ const br='#ffd23e',d='#c99a1a'; return [[-0.4,0,-0.4,0.8,1.8,0.8,d],[-3.2,1.6,-0.4,2.8,2.6,0.8,br],[0.4,1.6,-0.4,2.8,2.6,0.8,br],[-2.4,2.3,-0.45,1.2,1.2,0.9,d],[1.2,2.3,-0.45,1.2,1.2,0.9,d],[-0.6,1.6,-0.5,1.2,1.4,1,d]]; }
/* the Gnasher: a loose cog with a scowl, drawn round its own middle so it can roll */
function w31mGnasher(){ const c='#c9d3e6', b=[], r=3.2;
  for(let y=-r;y<r-0.01;y+=0.8){ const hw=Math.sqrt(Math.max(0,r*r-(y+0.4)*(y+0.4))); b.push([-hw,y,-2,2*hw,0.8,4,c]); }
  for(let k=0;k<8;k++){ const a=k*Math.PI/4; b.push([Math.cos(a)*3.6-0.8,Math.sin(a)*3.6-0.8,-1.6,1.6,1.6,3.2,'#9fb0c0']); }
  b.push([-1.6,-1.6,2,3.2,3.2,0.3,'#8a94ab']); return b; }
function w31mGnasherFace(){ return [[-2.2,0.4,2.4,1.6,1.4,0.2,WHITE],[0.6,0.4,2.4,1.6,1.4,0.2,WHITE],[-1.6,0.5,2.6,0.8,0.9,0.12,INK],[1.0,0.5,2.6,0.8,0.9,0.12,INK],[-2.4,1.8,2.5,2,0.5,0.2,INK],[0.4,1.8,2.5,2,0.5,0.2,INK],
  [-1.4,-1.6,2.5,2.8,0.7,0.2,INK],[-1,-1.5,2.62,0.5,0.5,0.1,WHITE],[0.5,-1.5,2.62,0.5,0.5,0.1,WHITE]]; }
/* skins: a stamping press for the Clonks, a cog-saw for the saws, a clockwork mouse for the blobs */
function w31mPress(){ const c='#7a8aa0',l='#a8b8cc',d='#4a5668',y='#ffd23e'; const b=[[-8,2,-5,16,14,10,c],[-8,15,-5,16,1,10.1,l],[-8.4,0,-5.4,16.8,2.2,10.8,d],[-2,16,-2,4,10,4,'#c9d3e6'],[-3,24,-3,6,2,6,d],
  [-5.5,8.5,5,3.6,3,0.3,WHITE],[1.9,8.5,5,3.6,3,0.3,WHITE],[-4.4,9,5.3,1.6,1.6,0.15,INK],[2.8,9,5.3,1.6,1.6,0.15,INK],[-6,11.6,5,4.4,1,0.5,d],[1.6,11.6,5,4.4,1,0.5,d],[-3.5,4,5,7,1.4,0.3,INK]];
  for(let x=-8;x<8;x+=4) b.push([x,0,5.45,2,2.2,0.12,y],[x+2,0,5.45,2,2.2,0.12,INK]); return b; }
function w31mSawCog(){ const c='#e0a84a',d='#b07a2a', b=[[-2.6,-2.6,-0.5,5.2,5.2,1,c],[-1.8,-3.2,-0.5,3.6,6.4,1,c],[-3.2,-1.8,-0.5,6.4,3.6,1,c]];
  for(let k=0;k<8;k++){ const a=k*Math.PI/4; b.push([Math.cos(a)*3.4-0.6,Math.sin(a)*3.4-0.6,-0.4,1.2,1.2,0.8,d]); } b.push([-1,-1,-0.8,2,2,1.6,'#5f7080'],[-0.4,-0.4,-0.9,0.8,0.8,1.8,WHITE]); return b; }
function w31mMouse(){ const c='#b8c4d8',d='#7a8aa0',p='#ff8fc7'; return [[-3.4,0.8,-2.4,6.4,3.6,4.8,c],[-2.6,4.4,-1.8,4.6,0.8,3.6,c],[2.4,1.4,-1.4,2,2.2,2.8,c],[4.2,2,-0.4,0.8,0.8,0.8,p],[0.6,4.2,-2.6,1.8,2,0.6,p],[0.6,4.2,2,1.8,2,0.6,p],
  ...eye(-1.6,2.4,2.4,1.6,1.6,0.8,1,0.4,0.2),...eye(0.6,2.4,2.4,1.6,1.6,0.8,1,0.4,0.2),[-5.4,1.6,-0.2,2,0.4,0.4,d],[-2.6,0,-1.6,1.4,0.8,3.2,'#4a5668'],[0.8,0,-1.6,1.4,0.8,3.2,'#4a5668'],
  [-0.4,5.2,-0.3,0.6,1.4,0.6,'#c99a1a'],[-1.8,6.4,-0.35,1.6,1.6,0.7,'#ffd23e'],[0.4,6.4,-0.35,1.6,1.6,0.7,'#ffd23e']]; }

/* far away, in whole tiles: a clock tower for the skyline, with a face that is drawn to glow */
function w31fTower(c,h){ return [[-3,-6,-3,6,h+6,6,c],[-3.5,h,-3.5,7,1,7,shade(c,0.75)],[-2,h+1,-2,4,4,4,c],[-2.6,h+5,-2.6,5.2,0.6,5.2,shade(c,0.75)],[-1.4,h+5.6,-1.4,2.8,1.6,2.8,c],[-0.4,h+7.2,-0.4,0.8,2.2,0.8,'#e0a84a']]; }

/* one-way ledges as riveted girders, and bouncy blocks as brass drums */
SEMI_LOOKS.worksGirder=function(g,part){
  if(part===0){ PX(g,'#8a6a3a',0,0,16,16); for(let y=0;y<16;y+=8){ PX(g,'#a8844a',0,y,16,1); PX(g,'#5e4626',0,y+7,16,1); } PX(g,'#ffd27a',3,3); PX(g,'#ffd27a',12,11); return; }
  PX(g,'#c9984a',0,0,16,16); PX(g,'#ffe0a0',0,0,16,1); PX(g,'#8a6428',0,6,16,2); PX(g,'#a87a38',0,4,16,1);
  for(let x=1;x<16;x+=5) PX(g,'#fff0c0',x,2);
  if(part===2){ PX(g,INK,6,1,1,2); PX(g,INK,9,1,1,2); } };
SEMI_UNDER.worksGirder='#6a5030';
BOUNCE_LOOKS.worksDrum=function(g,part,c){
  if(part===0){ PX(g,c[0],0,0,16,16); PX(g,c[2],0,0,16,2); PX(g,c[2],0,14,16,2); for(let x=1;x<16;x+=4){ PX(g,c[1],x,3,1,10); } return; }
  PX(g,'#fff6dc',0,0,16,16); PX(g,'#ffffff',2,2,12,4); PX(g,c[0],0,12,16,4); PX(g,c[1],0,12,16,1); PX(g,c[2],0,15,16,1);
  for(let x=1;x<16;x+=5) PX(g,c[1],x,13,2,2); };

/* ---------- Windy, a tin toy with a key in its back ---------- */
/* Windy walks, turning at walls and at the edges of ledges. His spring runs down as he goes: he slows, stands still a
   moment while the key turns him back up, and sets off again at a trot. He is plain to stomp. */
defEnemy('worksWindy',{w:0.8,h:0.8,stomp:true,
  init(e){ e.dir=-1; e.wound=4.2; e.st=0; e.stT=0; },
  mesh(){ const g=G1('w31Windy',w31mWindy), u=g.userData; u.key=vmesh('w31WindyKey',w31mWindyKey); u.key.position.set(0,5.6*S8,-0.4*S8); g.add(u.key); return g; },
  tick(e,dt){ if(e.vx) e.dir=sgn(e.vx);
    if(e.st===0){ e.wound-=dt; const sp=e.wound>1.2?2.3:Math.max(0,e.wound)/1.2*2.3; e.vx=e.dir*sp;
      if(ledgeAhead(e)){ e.dir=-e.dir; e.vx=-e.vx; }
      if(walk(e,dt)) e.dir=-e.dir;
      if(e.wound<=0){ e.st=1; e.stT=1.1; e.vx=0; } return; }
    e.vx=0; walk(e,dt); e.stT-=dt; if(e.stT<=0){ e.st=0; e.wound=4.2; e.vx=e.dir*2.3; if(onScreen(e)){ soundAt(e.x); sfx.tick(); } } },
  anim(e,m,dt,time){ const u=m.userData, run=e.st===0?Math.min(1,e.wound/1.2):0;
    u.key.rotation.y=e.st===1?-time*14:u.key.rotation.y+dt*3*run;
    m.rotation.z=e.st===0?Math.sin(time*16)*0.08*run:Math.sin(time*40)*0.02; m.rotation.y=e.dir*0.3; }});

/* ---------- the Cuckoo, who lives in the walls ---------- */
/* A clock hangs on the face of a wall. When a hero comes within six tiles in front of it, at about its height, its
   door rattles and it calls; half a second later the Cuckoo shoots out on its spring, two and a half tiles, and pecks
   there for a second before it goes back in. Out, it can be stomped; in, it cannot be touched. Put it in the wall
   tile itself, at the height its beak should go, with `dir` the way out of the wall. */
defEnemy('worksCuckoo',{w:0.8,h:0.7,stomp:true,fly:true,solo:true,
  init(e,d){ e.ox=d.x; e.dir=d.dir||-1; e.st=0; e.stT=0.5; e.ext=0; },
  mesh(e){ const g=new T.Group(), u=g.userData, l=e.dir<0;
    u.bird=vmesh(l?'w31CuckooL':'w31Cuckoo',l?()=>mirrored(w31mCuckoo()):w31mCuckoo); u.spring=vmesh(l?'w31CuckooSprL':'w31CuckooSpr',l?()=>mirrored(w31mCuckooSpring()):w31mCuckooSpring);
    u.dial=vmesh('w31CuckooDial',w31mCuckooDial); u.dial.castShadow=false; g.add(u.bird,u.spring,u.dial); return g; },
  box:e=>e.ext>0.5?[e.y,e.h]:null,
  tick(e,dt){ const p=player; e.stT-=dt;
    if(e.st===0){ e.ext=0; if(e.stT<=0&&!p.dead&&(p.x-e.ox)*e.dir>0&&(p.x-e.ox)*e.dir<6&&Math.abs(p.y-e.y)<1.8){ e.st=1; e.stT=0.55; if(onScreen(e)){ soundAt(e.ox); tone('sine',1320,0,0.12,0.16); tone('sine',1047,0,0.2,0.16,0.18); } } }
    else if(e.st===1){ if(e.stT<=0){ e.st=2; e.stT=0.18; if(onScreen(e)){ soundAt(e.ox); sfx.boing(); } } }
    else if(e.st===2){ e.ext=Math.min(2.5,e.ext+dt*14); if(e.ext>=2.5){ e.st=3; e.stT=1.0; } }
    else if(e.st===3){ if(e.stT<=0) e.st=4; }
    else { e.ext=Math.max(0,e.ext-dt*5); if(e.ext<=0){ e.st=0; e.stT=1.6; } }
    e.x=e.ox+e.dir*(0.1+e.ext); },
  anim(e,m,dt,time){ const u=m.userData, back=-e.dir*(0.1+e.ext);
    u.dial.position.x=back; u.dial.position.y=0; u.bird.visible=e.ext>0.05;
    u.spring.visible=e.ext>0.05; u.spring.scale.x=Math.max(0.05,e.ext+0.1); u.spring.position.x=0;
    u.bird.rotation.z=e.st===3?Math.sin(time*30)*0.18*e.dir:0;
    u.dial.rotation.z=e.st===1?Math.sin(time*50)*0.05:0; }});

/* ---------- the Gnasher, a cog that got loose ---------- */
/* It rolls along the floor, turning at walls and rolling off ledges, and its teeth are not to be stood on: jump it,
   or let a pound's shock or an acorn bowl it over. */
defEnemy('worksGnasher',{w:0.85,h:0.85,flip:true,
  init(e,d){ e.vx=(d.dir||-1)*2.7; },
  mesh(){ const g=new T.Group(), u=g.userData; u.cog=vmesh('w31Gnasher',w31mGnasher); u.face=vmesh('w31GnasherFace',w31mGnasherFace); u.cog.position.y=u.face.position.y=0.45; g.add(u.cog,u.face); return g; },
  tick(e,dt){ walk(e,dt); if(Math.random()<dt*3&&e.onGround&&onScreen(e)) spawnPart(e.x-sgn(e.vx)*0.4,e.y+0.05,0.3,'#fff3a0',-sgn(e.vx)*2,1.5,0,0.25,0.05,12,true); },
  anim(e,m,dt){ m.userData.cog.rotation.z-=e.vx*dt/0.45; }});

/* ---------- the theme ---------- */
THEMES.works={ music:'works', air:'hum',
  /* 31-1: the belt hall, lamplit brass under a smoky blue-grey roof */
  sky:['#161c2c','#222d44','#33425e'], skyMid:0.5, glowCol:0xffc070, sunGlow:0,
  fog:0x222d44, fogNear:10, fogFar:70,
  hemiSky:0xfff0dc, hemiGround:0x8f7a66, hemiI:0.6, sunI:0.62, sunCol:0xffe8c8, sunDir:[-0.3,0.62,0.72],
  top:'#e6b85a', topS:['#f0c870','#d9a94a','#ecc066','#e0b058'], dirt:'#b07f38', dirtS:['#a07030','#c08f48'], cap:'#f7d88a', capL:'#fff0c0', capD:'#7a5522', stone:true,
  brick:['#d9673f','#9c3f20','#ffa27a'], hard:['#9fb0c0','#d5e0ea','#5f7080'], pipe:['#ff6f91','#ffc2d0','#c93d62','#7a1f3d'],
  semi:'worksGirder', plat:['#ffc94a','#a8741a'], dust:'#fff0d0', back:-2.5,
  liquid:{kind:'brass',a:'#ff8a1f',b:'#ffe14d',op:1,mask:0.35,flow:0.5},
  wall:'#34465e', trim:'#e0a84a', bloom:1, hi:0.1, ao:0.85, sat:1.08,
  grade:{shadow:[0.94,0.97,1.08],high:[1.06,1.0,0.92]},
  geyser:['#eef0f4','#ffffff'], laser:'#ff4f4f', crack:['#b8a88a','#d8ccb0','#7a6a50'],
  bounce:{kind:'worksDrum',cols:['#d9473f','#ffd23e','#8a2a20']}, bounceCol:'#fff0d0',
  bumper:['#e0a84a','#fff6dc','#ff4f7b'], door:['#5f7080','#c98a3a','#ffd23e'], rope:['#9fb0c0','#5f7080','#ffd23e'],
  cart:['#d9773f','#ffd23e','#3a4458'], rail:['#c9d3e6','#6a5030'],
  skins:{clonk:w31mPress,saw:w31mSawCog,blob:w31mMouse},
  looks:[null,
    /* 31-2: the rooftops at sunset */
    {roof:true,sky:['#4a3a8c','#e0709a','#ffc070'],fog:0xe8a898,fogNear:14,fogFar:120,sunCol:0xffb88a,hemiSky:0xffe0d0,hemiI:0.6,sunGlow:0.9,glowCol:0xff9060,sunDir:[-0.66,0.42,0.5],
      top:'#c96f52',topS:['#d98062','#b85f44','#d17658'],dirt:'#8a4a36',dirtS:['#7d402e','#99573f'],cap:'#f0a080',capL:'#ffc8a8',capD:'#5e2e20',liquid:{kind:'void'},disc:['#ff9a3d','#ffd27a','#b3520f'],
      cloud:0.4,cloudCol:'#ffc8a8',cloudShade:'#a85a8a',cloudY:0.6,rays:0.55,air:'wind',grade:{shadow:[1.0,0.92,1.04],high:[1.08,1.0,0.92]}},
    /* 31-3: the packing floor, lit teal */
    {wall:'#2a4a52',trim:'#7ee0c8',hemiSky:0xdcfff4,sunCol:0xe8fff4,fog:0x1f3a40,sky:['#0f2228','#1f3a40','#2c5058'],plat:['#7ee0c8','#2a8a78'],
      grade:{shadow:[0.92,1.0,1.04],high:[1.02,1.04,0.98]}},
    /* 31-4: the great clock, at night, with the stars over the city */
    {wall:'#3c3460',trim:'#ffd23e',hemiSky:0xf0e6ff,sunCol:0xfff0d0,fog:0x2a2448,hemiI:0.62,sky:['#0c0a24','#241c52','#4a3a8c'],stars:0.9,shoot:1,fogFar:110,air:'bells',
      grade:{shadow:[0.94,0.94,1.12],high:[1.06,1.02,0.96]}},
    /* 31-5: the boiler rooms, red and roaring */
    {wall:'#45292c',trim:'#ff8a4a',hemiSky:0xffd9c0,hemiGround:0x8a4a3a,sunCol:0xffc8a0,hemiI:0.54,sunI:0.56,fog:0x2c1a1c,bloom:1.15,sky:['#1c0c0c','#3a1a18','#5a2a20'],air:'embers',
      liquid:{kind:'brass',a:'#ff5a1f',b:'#ffd23e',op:1,mask:0.35,flow:0.7},haze:0.0009,grade:{shadow:[1.04,0.94,0.94],high:[1.08,1.0,0.9]}}],

  /* Indoors: a wall of riveted panels three and a half tiles back, a copper skirting, pipes with flanges along it,
     down-pipes with dials, furnace windows that light the floor, lamps hung from above, cogs turning in pairs, and toy
     blocks riding a chute across the hall. Out on the roofs: chimneys, clock towers and smoke against the sunset. In
     a tall level the wall runs to `wallTop`, where the night and the city begin, and the great clock's face hangs at
     `clockFace`. Wherever the level has them: a cog behind every circling ledge with an arm out to it, a piston under
     every rising ledge, and a bracket over every swinging one. */
  scenery(S,R){
    const W=S.W, H=S.H, Lv=S.L, far=S.far, gf=S.glowFar;
    if(TH.roof){
      for(let x=-50;x<W+50;x+=7+R()*9){ const z=-18-R()*30, w=4+R()*6, h=3+R()*11, c=shade('#5a3f6e',0.7+R()*0.5);
        far.push([x,-6,z,w,h+6,5,c],[x-0.3,h,z-0.3,w+0.6,0.6,5.6,shade(c,0.8)]);
        if(R()<0.45) far.push([x+w*0.2,h+0.6,z+1,1.2,2+R()*3,1.2,shade(c,0.75)]);
        for(let wy=h-2;wy>-3;wy-=2.3) for(let wx=x+0.7;wx<x+w-1;wx+=1.9) if(R()<0.55) gf.push([wx,wy,z+5,0.8,1.1,0.12,pick(R,['#ffd27a','#ffe9a8','#ff9a5a'])]); }
      for(let x=30;x<W;x+=70+R()*40){ const z=-30, c='#6a4a80', h=16+R()*6; put(far,w31fTower(c,h),x,0,z);
        gf.push([x-1.6,h+1.6,z+2.05,3.2,3.2,0.15,'#fff0c0']); w31Turning([[-0.1,0,0,0.2,1.3,0.1,INK]],x,h+3.2,z+2.3,0.4); w31Turning([[-0.12,0,0,0.24,0.9,0.1,INK]],x,h+3.2,z+2.35,0.035); }
      /* nearer roofs behind the lane: slates, a parapet and chimney pots */
      for(let x=-20;x<W+20;x+=9+R()*8){ const z=-6-R()*4, w=6+R()*5, h=-1+R()*3, c=shade('#7a4a5a',0.8+R()*0.3); far.push([x,-6,z,w,h+6,3,c],[x-0.2,h,z-0.2,w+0.4,0.4,3.4,shade(c,0.7)]);
        if(R()<0.6){ const cx=x+1+R()*(w-2); far.push([cx,h+0.4,z+0.8,0.9,1.4+R()*1.5,0.9,'#a8563a']); } }
      for(let x=-40;x<W+40;x+=12+R()*12) S.addCloud(x,9+R()*7,-36-R()*30,R,'#ffb89a');
      for(let x=-20;x<W+20;x+=18+R()*20) S.addCloud(x,5+R()*5,-14-R()*5,R,'#8a6a8f',0.5+R()*0.4);
      skyDisc(TH.disc,null,7); S.addWeather('dust',{n:40,size:[0.08,0.08],vel:[-1.6,0.3,0],cols:['#ffd9a8','#ffffff'],op:0.8});
    } else {
      const wz=-3.5, wall=TH.wall, trim=TH.trim, cop='#d9773f', wallTop=Lv.wallTop||H+6;
      if(Lv.wallTop){ /* above the wall: the night, the city's lit windows */
        for(let x=-40;x<W+40;x+=6+R()*8){ const z=-16-R()*26, w=4+R()*6, h=wallTop-8+R()*14, c=shade('#3a3460',0.7+R()*0.5); far.push([x,-6,z,w,h+6,5,c]);
          for(let wy=h-2;wy>wallTop-8;wy-=2.3) for(let wx=x+0.7;wx<x+w-1;wx+=1.9) if(R()<0.5) gf.push([wx,wy,z+5,0.8,1.1,0.12,pick(R,['#ffd27a','#ffe9a8','#9fd4ff'])]); }
        for(let x=-30;x<W+30;x+=14+R()*12) S.addCloud(x,wallTop+5+R()*7,-30-R()*20,R,'#6a6aa8');
        skyDisc(['#f4f6ff','#ffffff','#b8c4e0'],null,wallTop+10); }
      for(let gy=-4;gy<wallTop;gy+=4) for(let gx=-16;gx<W+16;gx+=4){ far.push([gx+0.07,gy+0.07,wz-0.7+R()*0.25,3.86,3.86,1,shade(wall,0.84+R()*0.26)]);
        if(R()<0.3) far.push([gx+0.3,gy+0.3,wz+0.31,0.2,0.2,0.1,shade(wall,1.35)],[gx+3.5,gy+0.3,wz+0.31,0.2,0.2,0.1,shade(wall,1.35)]); }
      far.push([-16,1.6,wz+0.3,W+32,0.9,0.35,shade(wall,0.6)],[-16,2.5,wz+0.3,W+32,0.18,0.4,trim]);
      for(let py=8.4;py<wallTop-2;py+=9){ far.push([-16,py,wz+0.4,W+32,0.5,0.5,cop],[-16,py+1.1,wz+0.4,W+32,0.3,0.3,shade(cop,0.8)]); for(let x=-14;x<W+14;x+=6) far.push([x,py-0.15,wz+0.32,0.4,0.8,0.66,trim]); }
      for(let x=6+R()*8;x<W;x+=13+R()*9){ const y0=2.5, y1=8.4; far.push([x,y0,wz+0.4,0.5,y1-y0,0.5,cop],[x-0.15,y0+1.2,wz+0.3,0.8,0.4,0.7,trim]);
        gf.push([x-0.35,y0+2.6,wz+0.9,1.2,1.2,0.12,'#fff0c0']); far.push([x+0.15,y0+3.1,wz+1.02,0.12,0.55,0.05,'#ff4f7b'],[x-0.45,y0+2.5,wz+0.85,1.4,1.4,0.1,trim]); }
      /* furnace windows that glow and light the floor */
      for(let y0=0;y0<wallTop-6;y0+=14) for(let x=10+R()*6;x<W;x+=17+R()*8){ const y=y0+4+R()*2; far.push([x-0.3,y-0.3,wz+0.3,3.6,3.6,0.4,shade(wall,0.55)],[x+1.35,y,wz+0.75,0.3,3,0.1,shade(wall,0.5)],[x,y+1.35,wz+0.75,3,0.3,0.1,shade(wall,0.5)]);
        gf.push([x,y,wz+0.66,3,3,0.08,pick(R,['#ffb347','#ff9a3d','#ffd27a'])]); lamps.push({x:x+1.5,y:y+1.5,z:-1.6,col:0xffa040,power:0.9,reach:9}); }
      /* cogs turning in pairs on the wall */
      for(let y0=0;y0<wallTop-10;y0+=16) for(let x=4+R()*10;x<W;x+=19+R()*10){ const r=1.8+R()*1.9, cy=y0+6.5+R()*5, c=pick(R,[trim,'#e0a84a','#d9773f','#c9d3e6']), sp=(R()<0.5?-1:1)*(0.35+R()*0.5);
        w31Turning(w31Cog(r,c),x,cy,wz+0.75,sp);
        if(R()<0.6){ const r2=0.9+R()*0.7; w31Turning(w31Cog(r2,shade(c,0.85)),x+r+r2+0.25,cy+(R()-0.5)*1.5,wz+0.75,-sp*r/r2); } }
      /* lamps hung from the roof (in a level of ordinary height) */
      if(!Lv.wallTop) for(let x=5+R()*6;x<W;x+=11+R()*5){ const top=H-0.5, len=1.5+R()*2;
        far.push([x-0.06,top-len,-1.6,0.12,len+1,0.12,'#2c3545'],[x-0.35,top-len-0.3,-1.95,0.7,0.3,0.7,trim]); gf.push([x-0.22,top-len-0.75,-1.82,0.44,0.45,0.44,'#fff0c0']); lamps.push({x,y:top-len-1,z:-1.2,col:0xffe2a8,power:0.7,reach:8}); }
      /* toy blocks riding a chute across the hall */
      if(!Lv.wallTop){ const n=Math.ceil(W/9), y=Math.min(H-4,11.4);
        far.push([-16,y-0.3,wz+0.9,W+32,0.25,0.9,shade(wall,0.5)]);
        for(let i=0;i<n;i++){ const m=new T.Mesh(geo('w31toy'+(i%5),()=>[[-0.4,0,-0.4,0.8,0.8,0.8,w31Toys[i%5]],[-0.2,0.2,0.4,0.4,0.4,0.06,WHITE]],1),MAT.vox); m.position.set(i*9+R()*3,y,wz+1.35); world.add(m);
          critters.push({tick(dt,time){ m.position.x+=1.4*dt; if(m.position.x>W+12) m.position.x=-12; m.position.y=y+Math.abs(Math.sin(time*5+i))*0.06; }}); } }
      /* the great clock's face, high on the wall, its hands going round */
      if(Lv.clockFace){ const cx=Lv.clockFace[0], cy=Lv.clockFace[1], r=Lv.clockFace[2]||7, z=wz+0.9;
        for(let y=-r;y<r;y+=0.5){ const hw=Math.sqrt(Math.max(0,r*r-(y+0.25)*(y+0.25))); far.push([cx-hw-0.5,cy+y,z-0.3,2*hw+1,0.5,0.3,'#c99a3a']); gf.push([cx-hw*0.92,cy+y*0.92,z,2*hw*0.92,0.46,0.1,'#fff6dc']); }
        for(let k=0;k<12;k++){ const a=k*Math.PI/6, rr=r*0.8; far.push([cx+Math.cos(a)*rr-0.3,cy+Math.sin(a)*rr-0.3,z+0.12,0.6,0.6,0.1,k%3?'#5a4a7a':'#2c2447']); }
        w31Turning([[-0.25,-0.6,0,0.5,r*0.85,0.12,'#2c2447']],cx,cy,z+0.2,-0.5); w31Turning([[-0.35,-0.6,0,0.7,r*0.55,0.12,'#2c2447']],cx,cy,z+0.3,-0.04);
        far.push([cx-0.5,cy-0.5,z+0.4,1,1,0.15,'#e0a84a']); lamps.push({x:cx,y:cy,z:-2,col:0xfff0c0,power:1.1,reach:14}); }
    }
    /* the mechanisms the level asked for */
    for(const q of Lv.plats){
      if(q.axis==='c'){ const cx=q.x+q.w/2, cy=q.y-0.2, r=q.range, c=TH.trim||'#e0a84a';
        const cog=w31Cog(Math.max(0.9,r*0.55),shade(c,0.9)); cog.push([0,-0.18,0.7,r,0.36,0.3,'#5f7080'],[r-0.3,-0.3,0.6,0.6,0.6,0.5,'#2c3545']);
        const m=w31Turning(cog,cx,cy,-1.7,0), o=q;
        critters.push({tick(){ for(const p of plats) if(p.ax==='c'&&p.ox===o.x&&p.oy===o.y){ m.rotation.z=p.t*p.sp+p.ph; break; } }}); }
      else if(q.axis==='y'){ const cx=q.x+q.w/2, f=w31Floor(Math.floor(cx),q.y), top=q.y-0.45;
        if(top>f+0.2) far.push([cx-0.45,f-0.2,-0.6,0.9,top-f+0.2,0.9,'#5f7080'],[cx-0.6,top-0.4,-0.7,1.2,0.4,1.1,TH.trim||'#e0a84a']);
        const rod=new T.Mesh(geo('w31Rod',()=>[[-0.2,0,-0.2,0.4,1,0.4,'#d5e0ea']],1),MAT.shiny), o=q; rod.position.set(cx,top,-0.4); world.add(rod);
        critters.push({tick(){ for(const p of plats) if(p.ax==='y'&&p.ox===o.x&&p.a0===o.y){ rod.scale.y=Math.max(0.01,p.y-0.4-top); break; } }}); }
      else if(q.axis==='s') far.push([q.x+q.w/2-0.7,q.y+q.range-0.2,-0.7,1.4,0.7,1.4,'#5f7080'],[q.x+q.w/2-0.3,q.y+q.range+0.5,-0.5,0.6,0.6,1,TH.trim||'#e0a84a']);
    }
    if(TH.air==='embers') S.addWeather('ember',{n:50});
    else S.addMotes(0xfff0d0,Math.round(W/4),0.1,-0.5);
    for(let x=12;x<W;x+=22+R()*18) S.addShaft(x,(Lv.wallTop?R()*Lv.wallTop*0.8:0)+6+R()*3,-3,1.5+R()*2,10,TH.roof?'#ffd0a0':'#fff0c8',-0.5);
  },
  /* On the factory floor: crates, barrels, toy robots, toy blocks, rubber ducks, control panels with winking lights,
     valves, oil cans, mantel clocks and loose gears; small gears and bolts on the lip. On the roofs: chimneys, weather
     vanes, crates and barrels. */
  decor(S,D,R){
    const r=R(), y=D.ty*8;
    if(TH.roof){
      if(r<0.07&&D.free(3)&&D.open) put(S.near,w31dChimney(),D.jx(),y,D.zb(1.5,2.1));
      else if(r<0.12&&D.free(3)&&D.open) put(S.flora,w31dVane(),D.jx(),y,D.zb(1.4,2.1),0.25);
      else if(r<0.2) put(S.near,w31dCrate(pick(R,['#8fa0e6','#d99a5b'])),D.jx(),y,D.zb(1.4,2));
      else if(r<0.26) put(S.near,w31dBarrel('#b85a2a'),D.jx(),y,D.zb(1.4,2));
      return;
    }
    if(r<0.07) put(S.near,w31dCrate(pick(R,['#d99a5b','#c98848','#8fa0e6'])),D.jx(),y,D.zb(1.4,2));
    else if(r<0.11) put(S.near,w31dBarrel(pick(R,['#b85a2a','#3f8f9c'])),D.jx(),y,D.zb(1.4,2));
    else if(r<0.15) put(S.near,w31dRobot(pick(R,['#ff8fc7','#5fd0ff','#ffd23e','#7ee0a8'])),D.jx(),y,D.zb(1.4,2.1));
    else if(r<0.19) put(S.near,w31dBlocks(),D.jx(),y,D.zb(1.4,2));
    else if(r<0.22) put(S.near,w31dDuck(),D.jx(),y,D.zb(1.3,2.1));
    else if(r<0.26&&D.free(2)){ const jx=D.jx(); put(S.near,w31dPanel(),jx,y,D.zb(1.6,2.1)); S.glow.push([jx-1.4,y+3.9,-11.6,0.8,0.8,0.2,pick(R,['#7dffb0','#ff4f7b','#ffe14d'])],[jx+0.4,y+3.9,-11.6,0.8,0.8,0.2,pick(R,['#7dffb0','#3ff0ff'])]); }
    else if(r<0.3) put(S.near,w31dValve(),D.jx(),y,D.zb(1.5,2.1));
    else if(r<0.33) put(S.near,w31dOilcan(),D.jx(),y,D.zb(1.3,2));
    else if(r<0.36) put(S.near,w31dClock(pick(R,['#8a5a34','#5f7080','#a8563a'])),D.jx(),y,D.zb(1.4,2.1));
    else if(r<0.42) put(S.near,w31dGear(pick(R,['#e0a84a','#c9d3e6','#d9773f'])),D.jx(),y,D.zb(1.2,2.1));
    const f=R(); if(f<0.08) put(S.near,w31dGear('#c9d3e6'),D.jx(),y,D.zf()); else if(f<0.13) put(S.near,[[-1,0,-1,2,1.4,2,'#ff4f7b'],[-0.6,1.4,-0.6,1.2,0.6,1.2,'#ffd23e']],D.jx(),y,D.zf());
    else if(f<0.17) put(S.near,[[-0.6,0,-0.6,1.2,0.6,1.2,'#9fb0c0'],[-0.3,0.6,-0.3,0.6,0.8,0.6,'#d5e0ea']],D.jx(),y,D.zf());
  }
};

/* ---------- the levels ---------- */
/* 31-1: The Belt Hall. Belts in every direction: along the floor with you and against you, a stair of belts that run
   opposite ways up to a drop, a row of stamping presses over a belt that hurries you under them, a steam spout up a
   wall, and belts for a bridge over the molten brass. Windy, the Gnasher and a first Cuckoo are introduced. A pipe
   goes down to the stock room, where belts run rings round the third drop. */
function w31l1(){
  const B=LevelBuilder(236,'works');
  B.room(0,205).room(210,235,0,15,true);
  B.ground(0,30).ground(35,79).ground(85,144).ground(161,205).fill(0,14,205,15,GROUND);
  B.coins(7,3,3).row(10,5,'?M?');
  B.sign(14,'Belts carry whatever stands on them.');
  B.conveyor(17,28,1,1).coins(19,3,8).enemy('worksWindy',26);
  B.arc(30,4,6);
  /* a belt that pushes back toward the pit, then the first press */
  B.conveyor(35,44,1,-1).enemy('worksWindy',41).enemy('clonk',49,8).row(53,5,'B?B');
  /* the stair of belts, each running the other way, up to the first drop; for Tumble, a cracked cupboard under it */
  B.conveyor(57,62,4,1).conveyor(64,70,7,-1).conveyor(56,61,10,1).coins(57,11,3).drop(60,11);
  B.fill(72,2,73,5,HARD).cracked(72,2,72,3).clear(73,2,73,3).coins(73,2,1).coins(73,3,1);
  /* a belt to run on, and a gap to leap */
  B.conveyor(74,79,1,1).arc(79,5,7);
  /* the press line: three presses over a belt that hurries you under them */
  B.sign(87,'Presses drop when you pass under. Their tops are safe.');
  B.conveyor(89,104,1,1).enemy('clonk',93,8).enemy('clonk',97.5,8).enemy('clonk',102,8).coins(91,3,12);
  /* for Blorp: a lone pillar with coins on top */
  B.fill(110,2,110,10,HARD).coins(110,11,1).coins(110,12,1).row(107,5,'i?');
  B.checkpoint(116);
  B.row(120,5,'?M?').enemy('worksGnasher',127);
  /* a steam spout up the face of a wall; on top, the second drop in plain sight */
  B.sign(130,'Steam! Ride it up.');
  B.geyser(132,2,9,4.2).fill(134,2,137,9,HARD).coins(134,10,2).drop(136,10).ground(138,144).enemy('worksWindy',141);
  /* belts for a bridge over the brass: the first fights you, the second helps */
  B.conveyor(147,151,3,-1).conveyor(154,158,4,1).coins(148,4,3).coins(155,5,3);
  /* for Pip: coins far out over the brass */
  B.coins(147,10,11);
  /* the pipe to the stock room, a Cuckoo in a wall, and for Pogo a ledge seven up */
  B.warp(164,2,'s').row(170,5,'B?B');
  B.fill(176,2,177,4,HARD).enemy('worksCuckoo',176,2.2,{dir:-1}).enemy('worksGnasher',182);
  B.row(171,9,'===').coins(171,10,3);
  B.warp(184,2,'t',true);
  B.goal(187);
  /* the stock room: belts that run a ring of coins round, a life, and the third drop at the top */
  B.fill(206,2,209,13,GROUND).ground(206,235).fill(210,2,210,15,HARD).fill(235,2,235,15,HARD).fill(210,14,235,15,HARD);
  B.warp(212,2,'s',true).warp(231,2,'t').conveyor(215,226,4,1).conveyor(217,224,7,-1).coins(215,5,12).coins(217,8,8).row(219,10,'====').drop(221,11).row(228,6,'?L?').conveyor(219,224,1,-1);
  return B.L;
}
/* 31-2: Rooftop Cannonade. Out across the factory roofs at sunset, where a fall is a fall: cannons on the ridges and
   in the chimney stacks, pendulums hung from crane arms to ride across the gaps, a crane's cable to swing on, Cuckoos
   in the chimneys, and a clockwork drone. A roof hatch drops into the attic, where the third drop is kept. */
function w31l2(){
  const B=LevelBuilder(256,'works');
  B.room(0,225).room(230,255,0,15,true);
  B.ground(0,28).ground(39,70).ground(81,112).ground(117,148).ground(166,194).ground(200,225);
  B.coins(6,3,3).row(10,5,'?M?').enemy('worksWindy',17);
  B.cannon(24,2,3.4).cannon(24,3,3.4,1.7).coins(24,4,1);
  /* the first pendulum, hung from a crane arm */
  B.sign(26,'Ride the pendulum across.');
  B.plat(32,3,3,'s',5,1.5).coins(32,9,3);
  /* a chimney stack with a Cuckoo in it, and a cannon on its top */
  B.fill(47,2,48,5,HARD).enemy('worksCuckoo',47,2.2,{dir:-1}).coins(47,6,2);
  B.row(53,5,'B?B').enemy('worksWindy',58).cannon(66,2,3.2).fill(66,3,66,3,HARD);
  /* the crane's cable over the next gap; the first drop hangs where the swing carries you */
  B.sign(68,'Jump to the ring, then jump to let go.');
  B.vine(75,12,8).drop(75,4).coins(78,6,3);
  /* a ridge of cannons, and a drone over it */
  B.row(85,5,'?B?').cannon(91,2,3).cannon(91,3,3,1.5).enemy('drone',98,6,{ry:2}).enemy('worksWindy',103);
  /* for Rocko: a life on a bed of spikes behind the ridge */
  B.spikes(105,109,2).coins(105,3,4).row(107,6,'I');
  B.arc(112,4,6);
  B.checkpoint(122);
  B.row(126,5,'?M?').enemy('worksGnasher',134);
  /* two chimneys, a cannon between them */
  B.fill(138,2,139,6,HARD).enemy('worksCuckoo',138,2.2,{dir:-1}).cannon(143,2,3.1).fill(145,2,146,4,HARD).coins(138,7,2).drop(142,7);
  /* two pendulums over a long gap, swinging by turns; for Zig, coins across the narrow end */
  B.plat(151,3,3,'s',5,1.4,0).plat(159,3,3,'s',5,1.4,Math.PI).coins(155,12,4);
  /* the second drop on a girder that only the far pendulum, at the top of its swing, comes near */
  B.row(166,8,'===').drop(167,9);
  B.enemy('drone',172,7,{ry:2}).row(171,5,'B?B').enemy('worksWindy',178);
  /* the hatch in a roof to the attic */
  B.fill(183,2,186,4,HARD).door(184,5,'h').coins(183,5,1).coins(186,5,1);
  B.cannon(192,2,2.8).fill(192,3,192,3,HARD);
  /* for Pogo: coins seven up over the last gap */
  B.coins(196,10,3).door(202,2,'x',true);
  B.goal(206);
  /* the attic: rafters, crates of toys and a spring up to the third drop */
  B.fill(226,2,229,15,GROUND).ground(226,255).fill(230,2,230,15,HARD).fill(255,2,255,15,HARD).fill(230,13,255,15,HARD);
  B.door(233,2,'h').coinBox(236,2,238,3).spring(241).row(240,10,'===').drop(241,11).row(246,5,'?L?').row(249,8,'===').coins(249,9,3);
  B.door(252,2,'x');
  return B.L;
}
/* 31-3: The Stamping Line. Down the teal packing floor, where everything keeps time: presses that stamp in rows,
   pistons that rise out of the brass and sink again, red and blue blocks that tick over on the beat of the tune (eight
   beats to a turn), and cogs that carry ledges round on their rims. A cracked floor drops into the parts store. */
function w31l3(){
  const B=LevelBuilder(248,'works');
  B.room(0,247).beat(60/138*8);
  B.ground(0,45).ground(58,63).ground(80,139).ground(160,247).fill(0,14,247,15,GROUND);
  B.coins(6,3,3).row(9,5,'?M?').enemy('worksWindy',19);
  /* three presses to time, over plain floor */
  B.enemy('clonk',28,8).enemy('clonk',32,8).enemy('clonk',36,8).coins(26,3,13).enemy('blob',42);
  /* pistons out of the brass, by turns; the first drop over the second */
  B.sign(44,'Pistons rise and fall. Ride them over.');
  B.plat(48,2,2,'y',5,1.3,0).plat(53,2,2,'y',5,1.3,Math.PI).drop(53,10);
  /* the beat: red and blue girders over the brass, changing places as the tune ticks */
  B.sign(61,'Red and blue tick over in time. Count the ticks!');
  B.row(65,3,'RRRRRR').row(69,6,'UUUUUU').row(75,3,'RRRRR').coins(70,7,4);
  /* for Tumble: a low tunnel with coins; for Blorp, a pillar */
  B.fill(86,3,92,5,HARD).coins(86,2,7).enemy('worksGnasher',97);
  B.row(100,5,'B?B?B').enemy('worksWindy',106).fill(110,2,110,11,HARD).coins(110,12,2);
  /* a Cuckoo, a red gate that only lets you by on the blue beat, and the checkpoint behind it */
  B.fill(114,2,115,4,HARD).enemy('worksCuckoo',114,2.2,{dir:-1}).coins(114,5,2);
  B.row(121,2,'R').row(121,3,'R').row(121,4,'R').fill(121,5,121,13,HARD);
  B.checkpoint(126);
  B.row(129,5,'?M?').enemy('worksGnasher',135);
  /* two cogs, turning, with ledges on their rims; the second drop where the top of the far one comes round */
  B.sign(137,'The cogs carry ledges round.');
  B.plat(144,5,2,'c',3,1.0,0).plat(153,5,2,'c',3,1.0,Math.PI).drop(154,10);
  /* for Zig: coins across the gap at running height */
  B.coins(141,4,1).coins(158,4,1);
  /* a stamping row over a belt that runs against you */
  B.sign(163,'This belt runs the wrong way.');
  B.conveyor(166,188,1,-1).enemy('clonk',170,8).enemy('clonk',174,8).enemy('clonk',178,8).enemy('clonk',182,8).coins(168,3,18);
  B.row(189,5,'?B?');
  /* for Nutmeg: a Gnasher pacing a girder of coins */
  B.row(194,6,'HHHHHHHH').row(194,7,'H').row(201,7,'H').coins(195,7,6).enemy('worksGnasher',198,7);
  /* the parts store, under a cracked floor: the third drop, and a door out */
  B.fill(204,2,219,5,HARD).clear(206,2,217,4).cracked(210,5,211,5).coins(210,6,2);
  B.sign(202,'Cracked! Pound it with {down} in the air.');
  B.coins(207,2,3).drop(213,2).door(216,2,'p').door(222,2,'p',true);
  B.enemy('worksWindy',226);
  B.goal(229);
  return B.L;
}
/* 31-4: The Great Clock. Up the inside of the great clock at night, behind its face: buttons that are timers, each
   setting a stair of blue girders ticking for a few seconds; a cog that carries a ledge up its rim; a pendulum across
   the shaft; the chain of a weight to swing from; a piston; and the flag on the gallery at the top, under the stars.
   A door on the gallery leads down to the clockmaker's cupboard. */
function w31l4(){
  const B=LevelBuilder(64,'works',60);
  B.room(0,47,0,59).room(50,63,0,15,true).set('wallTop',53).set('clockFace',[24,28,8]).start(4);
  B.ground(0,47).fill(0,2,1,59,HARD).fill(46,2,47,59,HARD);
  B.coins(4,3,3).row(7,5,'?M?').enemy('worksWindy',16);
  /* the first timer, and a stair of blue girders up to the first floor */
  B.sign(9,'A timer! Step on it, then hurry up the blue steps.');
  B.button(11,2,7).row(14,4,'UU').row(17,6,'UU').row(20,8,'UU').fill(22,10,31,10,HARD).coins(23,11,3).enemy('worksWindy',29,11);
  /* for Pogo: coins seven up over the first floor */
  B.coins(23,18,2);
  /* a cog with a ledge on its rim, up to the second floor; the first drop there, with a Cuckoo in the wall */
  B.plat(35,14,2,'c',3,0.9).fill(40,16,45,16,HARD).drop(43,17).enemy('worksCuckoo',46,17.2,{dir:-1});
  /* the pendulum back across the shaft to the third floor, and the checkpoint */
  B.plat(30,18,3,'s',5,1.3).fill(2,22,22,22,HARD);
  B.checkpoint(6,23).row(12,27,'?M?').enemy('worksGnasher',19,23);
  /* the second timer: a longer stair over to the fourth floor */
  B.button(3,23,9).row(24,24,'UU').row(27,26,'UU').row(30,28,'UU').fill(33,30,45,30,HARD).coins(36,31,4).enemy('clonk',41,36);
  /* the chain of the weight to swing from, across to the fifth floor; the second drop on a girder past it */
  B.vine(27,40,6).row(34,39,'====').drop(35,40).fill(6,34,18,34,HARD).row(10,39,'?L?');
  /* a piston up to the sixth floor, and the last timer up to the gallery */
  B.plat(19,35,2,'y',6,1.1).fill(8,43,15,43,HARD).button(11,44,6).row(17,45,'UU').row(21,47,'UU').enemy('worksWindy',13,44);
  B.fill(25,49,45,49,HARD).goal(26,50);
  /* the door down to the clockmaker's cupboard, and back */
  B.door(9,44,'c').door(14,44,'d',true);
  B.fill(48,0,49,59,GROUND).ground(50,63).fill(50,2,50,15,HARD).fill(63,2,63,15,HARD).fill(50,14,63,15,HARD);
  B.door(52,2,'c',true).coinBox(54,2,56,3).spring(58).row(57,10,'===').drop(58,11).row(54,7,'=').coins(54,8,1).door(61,2,'d');
  return B.L;
}

/* 31-5: The Boiler Works. The finale, down in the red heat of the boiler rooms, where every machine in the factory is
   running at once and a little closer together than is comfortable: flame jets on a belt, barrels rolled down from a
   hatch, pistons under cannon fire, cog-saws, presses and jets by turns, a steam spout to a perch, and two cogs over
   the widest stretch of brass. A pipe at the end goes down into the boiler itself. */
function w31l5(){
  const B=LevelBuilder(280,'works');
  B.room(0,255).room(258,279,0,15,true);
  B.ground(0,24).ground(30,62).ground(75,110).ground(123,170).ground(187,255).fill(0,14,255,15,GROUND);
  B.coins(6,3,3).row(9,5,'?M?').enemy('worksWindy',18).arc(24,4,7);
  /* flame jets on a belt that carries you into them */
  B.jet(34,2,3,3).conveyor(36,48,1,1).jet(41,2,3,3,1).jet(46,2,3,3,2).coins(37,5,10);
  /* a hatch on a wall that rolls barrels down at you; for Tumble, a cracked locker in its foot */
  B.fill(52,2,55,4,HARD).chute(55,5,3.6,-1).coins(52,5,3).cracked(52,2,52,3).clear(53,2,54,3).coins(53,2,2);
  /* pistons out of the brass, and a cannon on the far side; the first drop over the second piston */
  B.plat(65,2,2,'y',5,1.4,0).plat(70,2,2,'y',5,1.4,Math.PI).drop(70,10).fill(80,2,80,2,HARD).cannon(80,3,3.4);
  B.enemy('worksGnasher',86).fill(91,2,92,4,HARD).enemy('worksCuckoo',91,2.2,{dir:-1}).coins(91,5,2);
  /* a cog-saw rising and falling, to slip under */
  B.row(95,5,'B?B').enemy('saw',100,2.6,{ry:6,sp:1.2}).enemy('clonk',104,8);
  /* for Blorp: a lone pillar */
  B.fill(108,2,108,10,HARD).coins(108,11,2);
  /* belts for a bridge, a drone over them; for Pip, coins far out */
  B.conveyor(113,116,3,-1).conveyor(119,121,5,1).enemy('drone',117,9,{ry:2}).coins(112,11,10);
  B.checkpoint(128);
  B.row(132,5,'?M?').row(136,8,'==').coins(136,9,2);
  /* presses and jets by turns */
  B.enemy('clonk',141,8).jet(144,2,2,2.6).enemy('clonk',147,8).jet(150,2,2,2.6,1.3).enemy('clonk',153,8);
  /* a steam spout up a wall; the second drop on a girder back the way you came */
  B.geyser(157,2,9,4.2).fill(159,2,162,9,HARD).row(151,10,'===').drop(152,11).coins(159,10,4).enemy('worksWindy',166);
  /* two cogs over the brass, turning by turns */
  B.plat(174,5,2,'c',3,1.0,0).plat(182,5,2,'c',3,1.0,Math.PI).coins(175,11,2).coins(183,11,2);
  /* the last press line over a belt that hurries you, then a cannon and a Cuckoo, and the pipe into the boiler */
  B.row(190,5,'?L?').conveyor(194,212,1,1).enemy('clonk',198,8).enemy('clonk',202,8).enemy('clonk',206,8).enemy('clonk',210,8).coins(195,3,16);
  B.warp(216,2,'b').fill(221,2,222,4,HARD).enemy('worksCuckoo',221,2.2,{dir:-1}).cannon(226,2,3).fill(226,3,226,3,HARD).warp(229,2,'e',true).enemy('worksGnasher',233);
  B.goal(236);
  /* inside the boiler: steam to ride up to the third drop, and a heap of coins */
  B.fill(256,2,257,15,GROUND).ground(256,279).fill(258,2,258,15,HARD).fill(279,2,279,15,HARD).fill(258,13,279,15,HARD);
  B.warp(260,2,'b',true).geyser(266,2,7,3.6).row(268,9,'====').drop(270,10).coinBox(271,2,274,3).warp(276,2,'e');
  return B.L;
}

/* ---------- the island on the map ---------- */
/* the clock tower for the landmark: a brick shaft, a gallery, the face on all four sides; its hands are separate so
   that they turn */
function w31dTower(){ const br='#b85a3a',d='#7d3a24',st='#c9d3e6',f='#fff6dc',g='#e0a84a', b=[[-6,0,-6,12,28,12,br],[-6.6,0,-6.6,13.2,2,13.2,'#5f7080'],[-6.6,13,-6.6,13.2,1,13.2,st],[-6.6,27,-6.6,13.2,1.2,13.2,st],
  [-7,28.2,-7,14,10,14,shade(br,1.08)],[-7.6,38.2,-7.6,15.2,1.2,15.2,d],[-5.6,39.4,-5.6,11.2,3,11.2,d],[-3.6,42.4,-3.6,7.2,3,7.2,d],[-1.6,45.4,-1.6,3.2,2.4,3.2,d],[-0.3,47.8,-0.3,0.6,3,0.6,g],[-0.8,50.6,-0.8,1.6,1.6,1.6,g],
  [-2,0,5.9,4,6,0.4,'#5e3a20'],[-1.5,0,6.1,3,5.4,0.3,'#8a5a34']];
  for(const s of [1,-1]){ b.push([-4.6,29.4,s>0?7:-7.4,9.2,7.6,0.4,g],[-4,30,s>0?7.3:-7.6,8,6.4,0.3,f]); b.push([s>0?7:-7.4,29.4,-4.6,0.4,7.6,9.2,g],[s>0?7.3:-7.6,30,-4,0.3,6.4,8,f]); }
  for(let y=4;y<26;y+=5) b.push([-2,y,5.95,1.6,2.6,0.2,'#ffd27a'],[0.6,y+1.5,5.95,1.6,2.6,0.2,'#ffd27a']);
  return b; }
function w31dHand(len,w){ return [[-w/2,-1,0,w,len+1,0.4,'#2c2447']]; }
defWorld({n:31,name:'Tick-Tock Works',theme:'works',levels:[w31l1,w31l2,w31l3,w31l4,w31l5],
  map:{
    /* brass deck plates and riveted steel by turns, over brick-red earth */
    ground:(h,p)=>[h>=3?['#c9d3e6','#b8c4d8']:p>0.62?['#e6b85a','#d9a94a']:['#9fb0c0','#93a4b6'],['#a8563a','#94482e']],
    under:['#7d3a24','#5f7080','#3a4458'],
    scatter(M,c){ const r=c.r;
      if(r<0.06&&c.clear(1.4)){ M.put(M.land,w31dChimney(),c.x,c.y,c.z,0.6); M.smoke({x:c.x,y:c.y+0.95,z:c.z,col:'#d8d0d8',size:0.22}); }
      else if(r<0.12&&c.clear(1.2)){ const k=0.5, cg=w31dGear(pick(c.R,['#e0a84a','#c9d3e6','#d9773f'])); M.spin(M.part(cg,c.x,c.y+0.05,c.z,k),'y',0.8+c.r2*1.5); }
      else if(r<0.18) M.put(M.land,w31dCrate(pick(c.R,['#d99a5b','#8fa0e6','#c98848'])),c.x,c.y,c.z,0.5);
      else if(r<0.22&&c.clear(1.2)) M.put(M.land,w31dRobot(pick(c.R,['#ff8fc7','#5fd0ff','#ffd23e','#7ee0a8'])),c.x,c.y,c.z,0.6);
      else if(r<0.26) M.put(M.land,w31dBarrel(pick(c.R,['#b85a2a','#3f8f9c'])),c.x,c.y,c.z,0.5);
      else if(r<0.3) M.put(M.land,w31dBlocks(),c.x,c.y,c.z,0.55);
      else if(r<0.33&&c.clear(1.2)) M.put(M.land,w31dValve(),c.x,c.y,c.z,0.6);
      /* rivets in the deck plates */
      if(c.R()<0.5) M.land.push([c.x-0.35+c.R()*0.7,c.y,c.z-0.35+c.R()*0.7,0.06,0.03,0.06,'#fff0c0']);
      if(r>0.95) M.mote({kind:1,x:c.x,y:c.y+0.4+c.r2*0.5,z:c.z,col:'#ffd27a',size:0.05,span:0.8,rate:0.2+c.r2*0.2}); },
    /* a brick clock tower with a face on every side whose hands go round, and a pair of great cogs at its foot */
    landmark(M,x,y,z){ const k=0.9;
      M.put(M.land,w31dTower(),x,y,z,k);
      const fy=y+33.2*k*S8;
      for(const s of [1,-1]){ M.spin(M.part(w31dHand(3,0.8),x,fy,z+s*7.7*k*S8,k),'z',-1.2*s); M.spin(M.part(w31dHand(2,1.1),x,fy,z+s*7.75*k*S8,k),'z',-0.1*s); }
      const cg=(r,c)=>w31Cog(r,c,10).map(b=>[b[0]*8,b[1]*8,b[2]*8,b[3]*8,b[4]*8,b[5]*8,b[6]]);
      M.spin(M.part(cg(1.6,'#e0a84a'),x-1.2,y+0.75,z+0.6,0.5),'z',0.9); M.spin(M.part(cg(1,'#c9d3e6'),x-0.15,y+0.5,z+0.9,0.5),'z',-1.5);
      M.lamp(x,fy,z+1.2,0xfff0c0,1.2,6); M.smoke({x:x+0.9,y:y+0.6,z:z+0.6,col:'#ffffff',size:0.3}); }
  }});
