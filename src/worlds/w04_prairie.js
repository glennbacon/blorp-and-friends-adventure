/* ================= World 4: Pinwheel Prairie ================= */
/* Rolling green hills under a big breezy sky: windmills turning far off, pinwheels spinning in the grass, kites up on
   the wind, dandelion clocks, hay ricks, white fences and a slow canal along the bottom of every field. The fourth
   world of the Sunny Side, and the windy one: updrafts over the windmill vents, gusts along the ledges, windmill sails
   to ride, kites to bounce across, Whirls, hay bales and boost pads, candyfloss to glide on the wind, and a first ride
   on a hay wagon. A fall lands in the canal, which can always be swum out of. From morning in 4-1, through a blustery
   late morning and the afternoon, to golden hour and dusk in 4-5. Its own creatures are Hopsy the grasshopper and
   Scrubbles the tumbleweed. */

/* ---------- the tune ---------- */
/* @song */
/* F major in six-eight, a jig on the wind: a tin whistle with a breath of vibrato carries the tune, a plucked banjo
   rolls the chords underneath, an accordion goes oom-pah on the off-beats, and a shaker, a wood block and two toms
   keep it skipping. The middle eight lifts to B flat and floats, like a kite catching a gust, before the tune comes
   home. */
SONGS.prairie=(()=>{
  const a1='A4 - C5 F5 - A5  G5 - E5 C5 - .  D5 - F5 A5 - G5  F5 - D5 Bb4 - .  A4 - C5 F5 - G5  ';
  const a='A5 - Bb5 A5 - F5  G5 - E5 C5 - D5  E5 - - - . C5  ';
  const a2='Bb5 - A5 G5 - F5  E5 - G5 C6 - E5  F5 - - - . .  ';
  const b='D5 - - F5 - -  C5 - - A4 - -  Bb4 - D5 G5 - F5  F5 - - D5 - -  D5 - F5 Bb5 - A5  A5 - - F5 - C5  Bb4 - D5 G5 - Bb5  A5 - G5 E5 - C5  ';
  const lead=a1+a+a1+a2+b+a1+a2;
  const ch='F C Dm Bb F Bb C C  F C Dm Bb F Bb C F  Bb F Gm Dm Bb F Gm C  F C Dm Bb F Bb C F';
  const d1='k . r s . r ', d2='k . w s r r ';
  const eight=b=>(b?'kx . r s . r ':d1)+d2+d1+d2+d1+d2+d1+'k m m l s s ';
  return song({key:'F major',bpm:100,spb:3,bpb:2,ec:0.67,fb:0.28},
    [{w:'sine',v:0.15,h:2,vib:16,vr:6,a:0.012,s:0.65,g:0.92,e:1,r:0.3,pan:-0.12},lead],
    [{w:'sawtooth',v:0.045,lp:[7,1.1],g:0.45,r:0.2,pan:0.35},musArp(ch,6,'1 5 8 3^ 8 5','C4')],
    [{w:'square',v:0.028,det:9,a:0.03,s:0.7,g:0.8,lp:[2.4,2.4],r:0.35,pan:0.18},musChord(ch,6,'. x - . x -','F3')],
    [{w:'triangle',v:0.24,g:0.7},musArp(ch,6,'1 - . 5 - 5','F2')],
    [{dr:1,v:0.85},eight(1)+eight(0)+eight(1)+eight(0)]);
})();
/* @endsong */

/* ---------- small helpers ---------- */
/* a box turned a quarter-turn about the z axis, k times: for sails and pinwheel blades */
const w04Rot=(b,k)=>{ let x=b[0],y=b[1],w=b[3],h=b[4]; for(let i=0;i<k;i++){ const nx=-(y+h), ny=x; x=nx; y=ny; const t=w; w=h; h=t; } return [x,y,b[2],w,h,b[5],b[6]]; };
const w04Spin4=(blade,cols)=>{ const out=[]; for(let k=0;k<4;k++) for(const b of blade) out.push(w04Rot(b.slice(0,6).concat([b[6]==='*'?cols[k%cols.length]:b[6]]),k)); return out; };
const w04PinCols=[['#ff4f6b','#ffffff'],['#ffc62e','#36c9e8'],['#9a6cff','#ffe14d'],['#36c9e8','#ff8a2e'],['#ff8fc7','#7fe07a']];

/* ---------- models (eighths of a tile unless they say otherwise) ---------- */
/* a pinwheel: a striped stick, and a head of four folded blades that the wind turns */
function w04dPinStick(){ return [[-0.35,0,-0.35,0.7,7.4,0.7,'#f6f0e2'],[-0.36,1.5,-0.36,0.72,0.6,0.72,'#ff4f6b'],[-0.36,4,-0.36,0.72,0.6,0.72,'#ff4f6b'],[-0.6,6.8,-0.9,1.2,1.2,0.8,'#e0d6c0']]; }
function w04dPinHead(c1,c2){ return w04Spin4([[0.2,0,0,1.6,2.6,0.25,'*'],[0.2,2.6,0,0.9,0.8,0.25,'*'],[0.2,0.2,0.22,0.6,1.4,0.12,'#ffffff']],[c1,c2]).concat([[-0.45,-0.45,0.2,0.9,0.9,0.5,'#ffe14d']]); }
/* a run of white picket fence, two posts and two rails */
function w04dFence(){ const w='#f8f5ec',s='#d9d2c2', b=[[0,0,-0.6,1.6,7.6,1.2,s],[14.4,0,-0.6,1.6,7.6,1.2,s],[0,2,-0.3,16,0.9,0.6,s],[0,4.8,-0.3,16,0.9,0.6,s]];
  for(let i=0;i<6;i++){ const x=1.9+i*2.2; b.push([x,0.4,0.3,1.3,6,0.5,w],[x+0.3,6.4,0.3,0.7,0.8,0.5,w]); } return b; }
/* a hay rick: a dome of straw with a darker band and a tuft on top */
function w04dRick(){ const h='#f0cc5a',d='#d8a93a',l='#ffe48a', b=[];
  const rows=[[5,2],[5.4,1.6],[5.1,1.4],[4.5,1.2],[3.7,1.1],[2.7,1],[1.6,0.9]]; let y=0;
  rows.forEach((q,i)=>{ const r=q[0]; b.push([-r,y,-r*0.8,2*r,q[1],r*1.6,i%2?h:l]); if(i===2) b.push([-r-0.05,y+0.5,-r*0.8-0.05,2*r+0.1,0.5,r*1.6+0.1,'#8a5a2b']); y+=q[1]; });
  b.push([-0.5,y,-0.5,1,0.9,1,d],[-3.6,0,4.2,1.4,0.6,0.4,d],[2.4,0.4,4.2,1.2,0.5,0.4,d]); return b; }
/* a round bale lying on its side, its spiral face to the camera */
function w04dBale(){ const h='#ecc455',d='#c99a30',l='#ffe08a'; return [[-3,0,-3,6,7,5.6,h],[-3.8,1,-3,7.6,5,5.6,h],[-2.4,0.7,2.6,4.8,5.6,0.2,l],[-1.4,1.8,2.8,2.8,3.4,0.15,d],[-0.6,2.6,2.9,1.2,1.6,0.12,l],[-3.85,3.2,-3.05,7.7,0.6,5.7,'#8a5a2b']]; }
/* a dandelion clock: a white seed ball on a long stalk, or a yellow flower */
function w04dDandelion(ripe){ const g='#4fae3a', b=[[-0.25,0,-0.25,0.5,5.2,0.5,g],[-1.6,0,-0.4,1.4,0.6,0.8,'#5fbf44'],[0.3,0,-0.4,1.4,0.6,0.8,'#5fbf44']];
  if(ripe) b.push([-1.4,4.8,-1.4,2.8,2.8,2.8,'#ffffff'],[-1.7,5.3,-0.9,3.4,1.8,1.8,'#f4f4ea'],[-0.9,5.3,-1.7,1.8,1.8,3.4,'#f4f4ea'],[-0.3,4.6,-0.3,0.6,0.5,0.6,'#9ad07a']);
  else b.push([-1.1,4.8,-1.1,2.2,1,2.2,'#ffd21e'],[-0.7,5.8,-0.7,1.4,0.5,1.4,'#ffb81e']);
  return b; }
/* buttercups and daisies in a little clump */
function w04dClump(c){ const g='#4fae3a', b=[]; for(const q of [[-1.6,2.4],[0.4,3.4],[1.8,2]]) b.push([q[0]-0.2,0,-0.2,0.4,q[1],0.4,g],[q[0]-0.8,q[1],-0.8,1.6,0.6,1.6,c],[q[0]-0.3,q[1]+0.4,-0.3,0.6,0.4,0.6,c==='#ffffff'?'#ffd21e':'#fff3a0']); b.push([-2.4,0,-1,4.8,0.8,2,'#5fbf44']); return b; }
/* an oak: a stout trunk and a round, lumpy crown */
function w04dOak(R){ const t='#8a5a32',t2='#6f4626', c=pick(R,['#5fbf44','#6cc84e','#57b03e']), l=shade(c,1.15), d=shade(c,0.85), h=10+R()*4;
  const b=[[-1.6,0,-1.6,3.2,h,3.2,t],[-2.2,0,-2.2,4.4,1.2,4.4,t2],[1.4,h-3,-0.6,4,1.2,1.2,t2],[-5,h-2,-0.6,3.6,1.2,1.2,t2]];
  b.push([-8,h,-6,16,6,12,c],[-9.5,h+2,-4.5,19,4,9,d],[-6.5,h+6,-5,13,4,10,l],[-4,h+10,-3.5,8,2.5,7,c],[-7,h+1,5.2,4,3,1.2,l],[2,h+3,5.2,4,3,1.2,l],[-2,h+7,4.4,3,2,1.2,shade(l,1.08)]);
  if(R()<0.4) b.push([2.6,h+4,6.1,1.2,1.2,0.4,'#ff4f6b'],[-4.6,h+2,6.1,1.2,1.2,0.4,'#ff4f6b'],[-0.6,h+8,5.3,1.2,1.2,0.4,'#ff4f6b']);
  return b; }
/* a scarecrow on his pole; his head is a separate piece that turns to watch the hero go by */
function w04dScarecrow(){ const k='#8a5a32',r='#d8503a',y='#f2c84a',s='#f0cc5a',bl='#4a6ab8';
  return [[-0.5,0,-0.5,1,10.4,1,k],[-6.4,9,-0.5,12.8,1,1,k],[-3,5.6,-1.4,6,5,2.8,r],[-3.02,7.4,-1.42,6.04,0.4,2.84,y],[-3.02,9.2,-1.42,6.04,0.4,2.84,y],[-1.2,5.6,-1.42,0.4,5,2.84,y],[1,5.6,-1.42,0.4,5,2.84,y],
    [-6,8.5,-1,3.2,1.9,2,r],[2.8,8.5,-1,3.2,1.9,2,r],[-7.4,8.6,-0.7,1.4,1.6,1.4,s],[6,8.6,-0.7,1.4,1.6,1.4,s],[-2.6,3,-1.2,5.2,2.8,2.4,bl],[-2.2,1.8,-1,1.6,1.4,2,bl],[0.6,1.8,-1,1.6,1.4,2,bl],
    [-2.4,1.2,-0.8,1.2,0.8,1.6,s],[1.2,1.2,-0.8,1.2,0.8,1.6,s],[-1,5.2,1.3,2,0.6,0.2,s],[-2,3.8,1.25,1.4,1.4,0.1,'#6a8ad0']]; }
function w04dScareHead(){ const k='#8a5a32', s='#f0cc5a'; return [[-2,0,-2,4,4,4,'#e8d4a0'],[-1.3,2,2.02,0.8,0.8,0.1,'#2c2447'],[0.5,2,2.02,0.8,0.8,0.1,'#2c2447'],[-1.3,0.8,2.02,2.6,0.3,0.1,k],[-0.9,0.5,2.02,0.25,0.9,0.1,k],[0.6,0.5,2.02,0.25,0.9,0.1,k],
  [-0.4,1.3,2.02,0.8,0.6,0.15,'#ff8a5a'],[-3.4,3.6,-3.4,6.8,0.6,6.8,'#8a6a3a'],[-2.1,4.2,-2.1,4.2,2.6,4.2,'#9a7a4a'],[-2.15,4.3,-2.15,4.3,0.6,4.3,'#d8503a'],[-2.6,-0.4,-1.2,1,1.6,2.4,s],[1.6,-0.4,-1.2,1,1.6,2.4,s],[1.4,4.8,2.1,1.2,1.2,0.2,'#ffe14d']]; }
/* a farm wind pump: a galvanised lattice tower, a red tail vane, and a many-bladed wheel that spins */
function w04dPump(){ const m='#a8b2bc',d='#7f8a96', b=[[-5,0,-5,10,0.8,10,'#c9bfa8']];
  for(let i=0;i<10;i++){ const y=0.8+i*3.2, k=4.2-i*0.28; for(const q of [[-1,-1],[1,-1],[-1,1],[1,1]]) b.push([q[0]*k-0.45,y,q[1]*k-0.45,0.9,3.3,0.9,m]); if(i%2) b.push([-k,y+1.4,k-0.3,2*k,0.4,0.4,d],[-k,y+1.4,-k-0.1,2*k,0.4,0.4,d]); }
  b.push([-2,32.8,-2,4,1,4,d],[-0.5,33.8,-0.5,1,2.4,1,m],[-0.3,35,-9,0.6,0.6,9,d],[-0.3,33.6,-12,0.6,4.2,3.4,'#d8503a'],[-0.32,34.8,-11.4,0.64,1.6,2.4,'#ffffff']);
  return b; }
function w04dPumpWheel(){ const blade=[[-0.4,1,0,0.8,6.4,0.3,'#e8ecf0'],[-0.2,1,0.3,0.4,6.4,0.2,'#c0c8d0']]; const b=w04Spin4(blade,[]); return b.concat([[-6.6,-0.3,0.4,13.2,0.6,0.2,'#d8503a'],[-0.3,-6.6,0.4,0.6,13.2,0.2,'#d8503a'],[-1,-1,-0.4,2,2,1.4,'#7f8a96']]); }
/* a lantern on a crook, for the dusk */
function w04dLantern(){ const k='#5a4a3a'; return [[-0.5,0,-0.5,1,12,1,k],[-0.5,11.4,-0.5,4,0.8,1,k],[2.6,10.4,-0.2,0.4,1,0.4,k],[1.8,7.6,-1,2,2.8,2,'#3a3040'],[1.6,10.2,-1.2,2.4,0.4,2.4,k]]; }

/* the big windmill: a whitewashed tower on a stone foot, a gallery round its middle and a red cap. Its sails are a
   separate piece, hub at the origin, so they can turn. */
function w04Mill(){ const w='#fbf4e6',ws='#ece2d0',st='#cdbd9c',r='#c8503a',r2='#e0664e',k='#7a5232', b=[[-8,0,-8,16,2.4,16,st],[-7.2,2.4,-7.2,14.4,0.6,14.4,shade(st,0.9)]];
  for(let i=0;i<6;i++){ const s=12.6-i*1.15, y=3+i*3.8; b.push([-s/2,y,-s/2,s,3.8,s,i%2?ws:w],[-s/2-0.5,y,-s/2+1.2,s+1,3.8,s-2.4,i%2?w:ws],[-s/2+1.2,y,-s/2-0.5,s-2.4,3.8,s+1,i%2?w:ws]); }
  b.push([-8,13,-8,16,0.8,16,'#a87a4a'],[-8,13.8,7.4,16,1.6,0.4,'#c49a64'],[-8,13.8,-8,0.4,1.6,16,'#c49a64'],[7.6,13.8,-8,0.4,1.6,16,'#c49a64']);
  b.push([-6.4,25.8,-6.4,12.8,1.6,12.8,r],[-5.4,27.4,-5.4,10.8,1.6,10.8,r2],[-4,29,-4,8,1.6,8,r],[-2.4,30.6,-2.4,4.8,1.4,4.8,r2],[-0.6,32,-0.6,1.2,2.4,1.2,'#4a3a2a'],[-1.8,33.6,-0.2,3.6,1,0.4,'#ffc62e']);
  b.push([-1.8,3,6.3,3.6,6,0.4,k],[-2.1,8.6,6.25,4.2,0.6,0.5,'#5a3a22'],[-1,17,5.2,2,2.6,0.4,'#4d6a8f'],[-1,10.2,6.05,2,2.4,0.4,'#4d6a8f'],[-1.2,22,4.5,2.4,2.6,2.4,k]);
  return b; }
function w04MillGlow(){ return [[-0.8,17.2,5.65,1.6,2.2,0.12,'#ffd27a'],[-0.8,10.4,6.5,1.6,2,0.12,'#ffd27a'],[-1.4,3.4,6.75,2.8,3,0.1,'#ffc060']]; }
function w04Sails(){ const blade=[[-0.6,1.4,0.6,1.2,17,0.8,'#7a5232'],[0.6,4,0.4,4.6,14,0.3,'#fff4dc'],[-5.2,4,0.4,4.6,14,0.3,'*']];
  for(let k=0;k<6;k++) blade.push([0.6,4+k*2.6,0.75,4.6,0.4,0.3,'#7a5232']);
  blade.push([0.6,4,0.75,0.4,14,0.3,'#7a5232'],[4.8,4,0.75,0.4,14,0.3,'#7a5232']);
  const b=w04Spin4(blade,['#e8d8b8','#f2e6cc']); b.push([-1.6,-1.6,0,3.2,3.2,2.2,'#5a3a22'],[-0.6,-0.6,2.2,1.2,1.2,0.6,'#ffc62e']); return b; }
/* far away, in whole tiles: a lollipop tree, a hedge, a narrowboat on the canal, a kite on the wind */
function w04fTree(R){ const c=pick(R,['#5fbf44','#6cc84e','#4fa83c','#7fd05a']); return [[-0.25,0,-0.25,0.5,2,0.5,'#7a5232'],[-1.6,1.6,-1.6,3.2,2.6,3.2,c],[-1.1,4.2,-1.1,2.2,0.9,2.2,shade(c,1.12)],[-1.9,2.2,-1.2,3.8,1.4,2.4,shade(c,0.92)]]; }
function w04fPoplar(){ return [[-0.2,0,-0.2,0.4,1.4,0.4,'#7a5232'],[-0.7,1.2,-0.7,1.4,5,1.4,'#4f9a3c'],[-0.5,6.2,-0.5,1,1.4,1,'#5aa844']]; }
function w04fBoat(c){ return [[-3,0,-0.6,6,0.7,1.2,'#2f6a4a'],[-3.02,0.45,-0.62,6.04,0.16,1.24,'#ffc62e'],[-2.3,0.7,-0.5,3.8,0.9,1,c],[-2.4,1.6,-0.55,4,0.16,1.1,'#2f6a4a'],[-2,1.0,0.51,0.5,0.4,0.02,'#fff4dc'],[-1,1.0,0.51,0.5,0.4,0.02,'#fff4dc'],[0.4,1.0,0.51,0.5,0.4,0.02,'#fff4dc'],
  [1.1,1.76,-0.1,0.2,0.5,0.2,'#2c2447'],[-1.8,1.76,-0.2,0.5,0.3,0.4,'#ff4f6b'],[-1.2,1.76,-0.2,0.5,0.3,0.4,'#ffe14d'],[2.4,0.7,-0.15,0.3,0.5,0.3,'#8a5a32']]; }
function w04fKite(c){ const l=shade(c,1.25), b=[[-0.18,-1.3,0,0.36,2.6,0.1,c],[-0.6,-0.85,0,1.2,1.7,0.1,c],[-1,-0.3,0,2,0.6,0.1,c],[-0.05,-1.3,0.1,0.1,2.6,0.05,'#fff4dc'],[-1,-0.05,0.1,2,0.1,0.05,'#fff4dc'],[-0.6,0,0.02,0.6,0.8,0.1,l]];
  for(let k=0;k<5;k++) b.push([-0.04+(k%2?0.12:-0.12),-1.9-k*0.55,0,0.08,0.55,0.05,'#fff4dc'],[-0.22+(k%2?0.12:-0.12),-2.1-k*0.55,0,0.44,0.2,0.08,k%2?'#ffffff':c]);
  return b; }
/* Hopsy the grasshopper, a ripe-corn orange to stand out from the grass; head toward +x */
function w04mHopper(){ const g='#ff9a2e',d='#d8641a',l='#ffe08a',k='#2c2447', b=[[-3.6,1.6,-1.6,6,2.6,3.2,g],[-3.2,1.2,-1.4,5,0.6,2.8,l],[1.8,1.8,-1.8,2.8,3.4,3.6,'#ffb04a'],[2.2,1.4,-1.4,2.4,0.6,2.8,l],[-3.6,4.1,-1.3,4.8,0.5,2.6,d],[-4.6,3.4,-0.9,1.4,0.8,1.8,d]];
  for(const z of [1.7,-2.1]){ b.push([2.4,3.6,z,1.6,1.8,0.4,'#ffffff'],[3.4,4,z+(z>0?0.25:-0.05),0.6,0.9,0.2,k]);
    b.push([-3.4,3,z,3.4,1.2,0.6,d],[-4.2,3.6,z,1.2,1.4,0.6,d],[-4.6,0,z,0.8,4.2,0.6,g],[-5.2,0,z-0.2,1.6,0.5,1,d],[1,0,z*0.75,0.5,1.8,0.5,d],[-0.6,0,z*0.75,0.5,1.8,0.5,d]); }
  b.push([4.5,2.6,-0.8,0.2,0.3,1.6,k],[3.6,5.2,-0.9,0.3,2.2,0.3,d],[3.6,5.2,0.6,0.3,2.2,0.3,d],[3.9,7.2,-0.9,1.2,0.3,0.3,d],[3.9,7.2,0.6,1.2,0.3,0.3,d],[4.3,2.4,-1.5,0.4,0.4,0.4,'#ff9ab0'],[4.3,2.4,1.1,0.4,0.4,0.4,'#ff9ab0']);
  return b; }
/* a canal roach for the snappers: silver-blue with red fins */
function w04mRoach(){ return mSnapper('#a8cce8','#e8604a'); }

/* the one-way ledges are fence rails, painted white */
SEMI_LOOKS.prairieRail=function(g,part){
  PX(g,'#f6f2e6',0,0,16,16); PX(g,'#ffffff',0,0,16,1);
  if(part===0){ PX(g,'#ddd6c4',0,7,16,1); PX(g,'#ddd6c4',0,15,16,1); for(let x=3;x<16;x+=8){ PX(g,'#b8ae98',x,3); PX(g,'#b8ae98',x,11); } return; }
  PX(g,'#ddd6c4',0,6,16,2); PX(g,'#b8ae98',0,7,16,1); PX(g,'#b8ae98',3,3); PX(g,'#b8ae98',12,3); PX(g,'#e8e0cc',6,2,4,1);
  if(part===2){ PX(g,INK,6,2,1,2); PX(g,INK,9,2,1,2); PX(g,'#ffb3c7',4,4,2,1); PX(g,'#ffb3c7',10,4,2,1); } };
SEMI_UNDER.prairieRail='#b8ae98';

/* ---------- Hopsy, the world's own creature ---------- */
/* A grasshopper. Hopsy springs along his patch of grass in little arcs, two tiles a hop, and turns round at walls
   and before the edge of anything. He means no particular harm, but he is not to be bumped into: stomp him between
   hops, or wait for him to go by underneath. */
defEnemy('prairieHopper',{w:0.85,h:0.75,stomp:true,
  init(e){ e.dir=-1; e.wait=0.5+Math.random()*0.6; },
  mesh:()=>G1('w04Hopper',w04mHopper),
  tick(e,dt){
    if(e.onGround){ e.vx=0; e.wait-=dt;
      if(e.wait<=0){ const ax=Math.floor(e.x+e.dir*1.8), ay=Math.floor(e.y-0.5), ax2=Math.floor(e.x+e.dir*0.9);
        if((!solidAt(ax,ay)&&!semiAt(ax,ay))||solidAt(ax2,Math.floor(e.y+0.3))) e.dir=-e.dir;
        e.vy=11; e.vx=e.dir*2.4; e.onGround=false; e.wait=0.75+Math.random()*0.45; } }
    const v=e.vx; if(walk(e,dt)&&v) e.dir=-e.dir; },
  anim(e,m,dt,time){ m.scale.x=e.dir; const k=e.onGround?1-Math.max(0,0.2-e.wait)*1.1+Math.sin(time*9+e.x)*0.02:1+clamp(e.vy,-6,8)*0.025; m.scale.y=k; m.scale.z=1/Math.sqrt(Math.max(0.5,k)); m.rotation.z=e.onGround?0:clamp(e.vy*0.03,-0.3,0.3)*e.dir; }});

/* ---------- Scrubbles, the tumbleweed ---------- */
/* A ball of dry twigs blown along the ground by the breeze, a pair of beady eyes peering out of the tangle. It never
   stops: it rolls the way the wind sends it in little skips, and now and then a gust throws it up higher, so it is
   jumped by timing the skip. It turns back at walls and before the edge of anything. A stomp scatters it. */
function w04mTumble(){ const a='#c8a060',b='#a8804a',c='#e2c486',d='#7a5830', o=[[-1.8,-1.8,-1.8,3.6,3.6,3.6,d]];
  for(let i=0;i<10;i++){ const t=i/10*6.283, x=Math.cos(t)*3, y=Math.sin(t)*3;
    o.push([x-0.6,y-0.6,-0.4,1.2,1.2,0.8,a],[-0.4,y-0.6,x-0.6,0.8,1.2,1.2,b],[x*0.72-0.5,-0.5+(i%2?1.6:-1.6),y*0.72-0.5,1,1,1,i%3?c:a]); }
  o.push([2.6,1.6,-0.2,1.6,0.4,0.4,c],[-4,-0.6,0.6,1.4,0.4,0.4,b],[-0.6,2.8,1.4,0.4,1.6,0.4,c],[0.8,-4,-1,0.4,1.4,0.4,a]);
  return o; }
function w04mTumbleEyes(){ return [[-1.5,3.1,2.3,1.2,1.4,0.3,WHITE],[0.3,3.1,2.3,1.2,1.4,0.3,WHITE],[-1.1,3.3,2.62,0.6,0.9,0.1,INK],[0.7,3.3,2.62,0.6,0.9,0.1,INK],[-1.7,4.6,2.3,1.5,0.35,0.3,'#7a5830'],[0.2,4.6,2.3,1.5,0.35,0.3,'#7a5830']]; }
defEnemy('prairieTumble',{w:0.8,h:0.8,stomp:true,
  init(e,d){ e.dir=d.dir||-1; e.vx=e.dir*2.8; e.spin=0; },
  mesh(){ const g=new T.Group(), b=vmesh('w04Tumble',w04mTumble); b.position.y=0.42; g.add(b); g.add(vmesh('w04TumbleEyes',w04mTumbleEyes)); return g; },
  tick(e,dt){
    if(walk(e,dt)) e.dir=-e.dir;
    if(e.onGround){ const ay=Math.floor(e.y-0.5);
      for(const k of [0.6,1.3,1.9]){ const ax=Math.floor(e.x+e.dir*k); if(!solidAt(ax,ay)&&!semiAt(ax,ay)){ e.dir=-e.dir; break; } }
      e.vy=Math.random()<0.22?12.5:5+Math.random()*4; e.onGround=false; }
    e.vx=e.dir*2.8; },
  anim(e,m,dt,time){ e.spin-=e.vx*dt/0.42; const b=m.children[0]; b.rotation.z=e.spin; b.rotation.x=Math.sin(e.spin*0.4)*0.3;
    const f=m.children[1]; f.scale.x=e.dir; f.position.y=Math.sin(time*7+e.x)*0.03; }});

/* ---------- the theme ---------- */
THEMES.prairie={ music:'prairie', air:'birds',
  sky:['#3d8fe8','#9fd2ff','#fff4dc'], skyMid:0.52, glowCol:0xfff1c8, sunGlow:0.85, cloud:0.55, cloudShade:'#d6e4f4', cloudY:0.7, spokes:0.35,
  fog:0xe6f0f2, fogNear:20, fogFar:160,
  hemiSky:0xffffff, hemiGround:0xd6e6b4, hemiI:0.64, sunI:0.72, sunCol:0xfff4e0, sunDir:[-0.45,0.76,0.5],
  top:'#8edc5a', topS:['#9fe46a','#7fd04e','#94e060','#b0ea7a'], dirt:'#b07a4c', dirtS:['#9e6c44','#c08a5c','#8f603c'], cap:'#8edc5a', capL:'#c4f590', capD:'#5aa83e',
  brick:['#d65a43','#9c3628','#f49b80'], hard:['#e9dcc0','#fff7e4','#a89878'], pipe:['#4fb6e8','#c6ecff','#2c78b0','#163e60'],
  semi:'prairieRail', plat:['#fff4dc','#d65a43'], dust:'#fff4dc', back:-6, fringe:['#9fe46a','#7fd04e','#ffe14d','#ffffff','#b0ea7a','#9fe46a'],
  liquid:{kind:'water',a:'#3fa6dc',b:'#e6fbff',op:0.82}, pool:{kind:'water',a:'#4cb4e4',b:'#eafcff',op:0.6},
  bounce:{kind:'hay',cols:['#f2cc58','#ffe99a','#c99a30']}, bounceCol:'#ffe99a', crack:['#ddd0b4','#f4ead6','#a8987a'],
  kiteCols:['#ff4f6b','#ffc62e','#36c9e8','#9a6cff','#ff8a2e'], heapCol:'#9a6a44',
  cart:['#e8c060','#fff0a8','#6f4626'], rail:['#8a5a32','#5a3a22'], rope:['#d8c08a','#a8884a','#ff4f6b'],
  disc:['#ffe14d','#fff3a0','#e8a018'], bloom:0.9, hi:0.14, rays:0.3, sat:1.08, grade:{shadow:[0.97,0.97,1.05],high:[1.04,1.02,0.97]},
  skins:{snapper:w04mRoach},
  looks:[null,
    /* 4-2: a blustery late morning, big white clouds scudding over and the light coming and going */
    {sky:['#5a8fd8','#c2dcf4','#eef4fa'],fog:0xe8eef4,cloud:0.9,cloudCol:'#ffffff',cloudShade:'#b8c6d8',cloudY:0.6,sunDir:[-0.3,0.82,0.5],spokes:0,sunI:0.66,hemiI:0.68,air:'wind',
      grade:{shadow:[0.95,0.97,1.06],high:[1.02,1.02,1.0]}},
    /* 4-3: afternoon, a deeper blue and a warmer haze */
    {sky:['#3a82dc','#a2cff8','#fff0c8'],fog:0xf2ecd8,cloud:0.45,sunCol:0xfff0d0,sunDir:[-0.6,0.62,0.5],grade:{shadow:[0.97,0.96,1.04],high:[1.05,1.02,0.95]}},
    /* 4-4: golden hour, long light over the kite field and into the great mill */
    {sky:['#5f86d0','#ffc68a','#ffe9a8'],fog:0xffdcb0,sunCol:0xffd08a,hemiSky:0xffe6c0,hemiGround:0xd8c890,glowCol:0xffb060,sunGlow:1,sunDir:[-0.72,0.42,0.5],disc:['#ffb03a','#ffe08a','#c8620f'],
      cloud:0.5,cloudCol:'#ffe6c4',cloudShade:'#f0a080',rays:0.5,liquid:{kind:'water',a:'#4a8ed0',b:'#ffe0b0',op:0.82},grade:{shadow:[1.0,0.94,1.02],high:[1.08,1.0,0.9]}},
    /* 4-5: dusk, the first stars, lanterns and fireflies */
    {sky:['#28306e','#7a5aa0','#ff9a7a'],fog:0xa888b0,sunCol:0xd6b8ff,hemiSky:0xe6d6ff,hemiGround:0x9a88b8,hemiI:0.52,sunI:0.5,glowCol:0xffc0a0,sunDir:[-0.6,0.5,0.5],stars:0.65,shoot:1,sunGlow:0.5,
      disc:['#fff6e0','#fffdf2','#c9b8e0'],cloud:0.35,cloudCol:'#c9a8e0',cloudShade:'#7a5aa0',rays:0.18,air:'crickets',lit:true,
      liquid:{kind:'water',a:'#3a4fa8',b:'#ffc2e6',op:0.84},grade:{shadow:[0.92,0.94,1.12],high:[1.06,1.0,1.0]}}],

  /* The far view: the meadow running back from the lane to a towpath and the canal, narrowboats on it, a patchwork
     of fields, hedges and sheep on the far bank, then fields on rolling hills with hedges, trees and hay ricks, windmills turning on the rises, kites up on the
     wind, clouds going over, and dandelion seed blowing past. A windmill stands behind each set of sails the hero
     rides. */
  scenery(S,R){
    const W=S.W, far=S.far, soft=S.soft, lit=!!TH.lit, Lv=S.L;
    /* meadow, towpath, canal and the far bank, in long strips */
    for(let x=-80;x<W+80;x+=16){ far.push([x,-8,-12.2,16.05,9.75,6.4,x%32?'#88d656':'#82d052'],[x,-8,-13.6,16.05,9.7,1.4,'#e2cc94'],[x,-8,-19.6,16.05,9.3,6,'#4aa8dc'],[x,-8,-60,16.05,9.8,40.4,x%32?'#7cc850':'#78c24c']);
      for(let k=0;k<3;k++) soft.push([x+R()*14,1.31,-19.4+R()*5.4,1+R()*2,0.02,0.12,lit?'#ffd0f0':'#e6fbff']); }
    /* the towpath's fence, and on the far bank a patchwork of flat fields with hedges, trees, ricks and sheep */
    for(let x=-60;x<W+60;x+=3.2) far.push([x,1.7,-12.6,0.25,0.9,0.25,'#f4efe2']);
    for(let x=-60;x<W+60;x+=4) far.push([x-2,2.35,-12.6,4.05,0.14,0.14,'#f4efe2']);
    for(let x=-70;x<W+70;){ const w=10+R()*14, z=-22-R()*3, d=8+R()*8, kind=R();
      if(kind<0.3) for(let k=0;k<d;k+=1.4) far.push([x+0.6,1.8,z-k-0.8,w-1.2,0.06,0.7,k%2.8<1.4?'#e8c860':'#d8b450']);
      else if(kind<0.45) for(let k=0;k<d;k+=1.2) far.push([x+0.6,1.8,z-k-0.7,w-1.2,0.08,0.6,k%2.4<1.2?'#a8784a':'#8f6440']);
      else if(kind<0.6) far.push([x+0.6,1.8,z-d,w-1.2,0.05,d,'#96dc66']);
      else for(let i=0;i<3+R()*5;i++){ const sx=x+1+R()*(w-2), sz=z-1-R()*(d-2); far.push([sx-0.4,1.85,sz-0.25,0.8,0.5,0.5,'#fbf8f0'],[sx+0.3,2.05,sz-0.18,0.3,0.32,0.36,'#3a3040'],[sx-0.3,1.8,sz-0.15,0.12,0.12,0.1,'#3a3040'],[sx+0.15,1.8,sz-0.15,0.12,0.12,0.1,'#3a3040']); }
      far.push([x,1.8,z-d-0.5,w,0.7,0.6,'#4f9a3c'],[x-0.3,1.8,z-d-0.5,0.6,0.7,d+0.5,'#4f9a3c']);
      if(R()<0.5) put(far,R()<0.4?w04fPoplar():w04fTree(R),x+R()*w,1.8,z-d-0.2);
      if(kind<0.3&&R()<0.7) put(far,scaled(w04dRick(),0.14),x+2+R()*(w-4),1.8,z-2-R()*(d-4));
      x+=w; }
    /* rolling hills of fields, the near ones green and gold, the far ones blue with distance */
    for(let x=-90;x<W+90;x+=26+R()*22){ const z=-72-R()*30; hill(far,x,7+R()*7,z,30+R()*24,pick(R,['#9cc8a0','#a6d0a4','#94c09a']),R,false); }
    for(let x=-70;x<W+70;x+=18+R()*16){ const z=-30-R()*20, w=18+R()*16, top=3+R()*5, gold=R()<0.12;
      hill(far,x,top,z,w,gold?pick(R,['#cfd46a','#d8d070']):pick(R,['#7fd05a','#72c44e','#8ad864']),R,false);
      /* a hedge along the brow, a tree or two, a rick in the stubble */
      far.push([x-w*0.22,top-0.6,z+1.2,w*0.44,0.8,0.7,'#4f9a3c']);
      for(let k=0;k<2;k++) if(R()<0.7) put(far,R()<0.3?w04fPoplar():w04fTree(R),x+(R()-0.5)*w*0.5,top-0.8,z-R()*1.5);
      if(gold&&R()<0.8) put(far,scaled(w04dRick(),0.22),x+(R()-0.5)*w*0.3,top-0.6,z+0.5); }
    /* windmills on the rises: one always in sight of the start, for the title screen */
    const mills=[20+R()*4]; for(let x=mills[0]+60+R()*30;x<W+20;x+=65+R()*50) mills.push(x);
    for(const x of mills){ const z=-44-R()*8, k=0.36, y=2.6+R()*1.2, ph=R()*6;
      hill(far,x,y,z,26,'#7fd05a',R,false); put(far,scaled(w04Mill(),k),x,y-0.3,z);
      if(lit) put(S.glowFar,scaled(w04MillGlow(),k),x,y-0.3,z);
      const m=new T.Mesh(geo('w04SailsFar',()=>scaled(w04Sails(),k),1),MAT.vox); m.position.set(x,y-0.3+23*k,z+7.6*k); world.add(m);
      critters.push({tick(dt,time){ m.rotation.z=-(time*0.5+ph); }}); }
    /* narrowboats chugging along the canal */
    for(let i=0;i<Math.max(1,Math.round(W/120));i++){ const c=pick(R,['#d8503a','#2e6a9a','#ffc62e']), m=new T.Mesh(geo('w04Boat'+c,()=>w04fBoat(c),1),MAT.vox), x0=R()*W, sp=(R()<0.5?-1:1)*(0.5+R()*0.4), span=W+80, z=-17.5+R()*1.5;
      world.add(m); if(sp<0) m.rotation.y=Math.PI;
      critters.push({tick(dt,time){ m.position.set(((x0+time*sp)%span+span)%span-40,1.25+Math.sin(time*1.3+x0)*0.03,z); }}); }
    /* kites on long strings, high on the wind */
    for(let i=0;i<Math.ceil(W/45);i++){ const c=pick(R,TH.kiteCols), m=new T.Mesh(geo('w04KiteFar'+c,()=>w04fKite(c),1),MAT.vox), x0=R()*W, y0=11+R()*5, z=-22-R()*22, ph=R()*9;
      world.add(m); critters.push({tick(dt,time){ m.position.set(x0+Math.sin(time*0.4+ph)*1.6,y0+Math.sin(time*0.9+ph)*0.8,z); m.rotation.z=Math.sin(time*1.3+ph)*0.35; }}); }
    /* the windmills behind the sails in the lane: a tower behind the hub, and spokes that turn with the ledges */
    for(const q of (Lv.mills||[])){ const cx=q[0], cy=q[1], r=q[2], base=q[3], k=(cy-base)*8/23, zt=-(1.7*8+8*k);
      if(!q[4]){ put(S.near,scaled(w04Mill(),k),cx*8,base*8,zt); if(lit) put(S.glow,scaled(w04MillGlow(),k),cx*8,base*8,zt); }
      const g=new T.Group(); for(let a=0;a<4;a++){ const sp=new T.Mesh(geo('w04Spoke'+r,()=>[[0,-0.12,-0.12,r,0.24,0.24,'#7a5232'],[r*0.3,-0.06,-0.2,r*0.62,0.12,0.12,'#a8784a']],1),MAT.vox); sp.rotation.z=a*Math.PI/2; g.add(sp); }
      g.add(new T.Mesh(geo('w04Hub',()=>[[-0.4,-0.4,-0.1,0.8,0.8,0.5,'#5a3a22'],[-0.15,-0.15,0.4,0.3,0.3,0.15,'#ffc62e']],1),MAT.vox));
      g.position.set(cx,cy,-1.3); world.add(g);
      critters.push({tick(){ if(typeof plats==='undefined') return; for(const pl of plats) if(pl.ax==='c'&&Math.abs(pl.ox+pl.w/2-cx)<0.01&&Math.abs(pl.oy-cy)<0.01){ g.rotation.z=pl.t*pl.sp+pl.ph; g.position.y=cy-0.2; return; } }}); }
    /* inside the great mill: a whitewashed back wall, timber posts and a beam under every floor, little windows full of
       evening light, and sacks of flour stacked on the beams */
    if(Lv.millIn){ const x0=Lv.millIn[0], x1=Lv.millIn[1]+1, top=Lv.millIn[2]+1, z=-1.8;
      far.push([x0,0,z-0.4,x1-x0,top,0.4,'#efe2c8'],[x0,0,z-0.3,x1-x0,1.2,0.3,'#cdbd9c']);
      for(let x=x0+3;x<x1-2;x+=6.5) far.push([x,0,z-0.2,0.7,top,0.3,'#8a5a32']);
      for(const y of [1.6,8.6,18.6,26.6]) far.push([x0,y-0.6,z-0.2,x1-x0,0.6,0.35,'#7a4e2c']);
      for(let y=5;y<top-3;y+=8) for(let x=x0+5.5;x<x1-4;x+=13){ far.push([x-0.15,y-0.15,z-0.3,1.6,2.3,0.12,'#8a5a32']); S.glowFar.push([x,y,z-0.25,1.3,2,0.1,lit?'#ffd27a':'#ffe2a8']); far.push([x+0.6,y,z-0.2,0.1,2,0.1,'#8a5a32']); }
      for(let i=0;i<8;i++){ const x=x0+2.5+R()*(x1-x0-5), y=pick(R,[2,9,19,27]); far.push([x,y,z+0.05,0.9,0.7,0.6,'#f4ead6'],[x+0.15,y+0.7,z+0.15,0.6,0.15,0.4,'#d8c8a8']); }
      for(let x=x0+2;x<x1-2;x+=7+R()*5) S.addShaft(x,10+R()*16,-1.2,1.2+R(),8,'#ffd8a0',-0.5); }
    for(let x=-50;x<W+50;x+=10+R()*12) S.addCloud(x,10+R()*8,-36-R()*44,R,TH.cloudCol&&mixc(TH.cloudCol,'#ffffff',0.5),0.5+R()*0.4);
    skyDisc(TH.disc,null,14.5);
    /* dandelion seed on the wind, near and far; fireflies at dusk */
    const gust=Lv.stage===1?1.8:1;
    S.addWeather('dust',{n:Math.round(70*gust),size:[0.11,0.11],vel:[-1.5*gust,0.18,0],sway:[0.8,0.5,0.9],spin:0.6,cols:['#ffffff','#fffbe8','#f4f4ea'],op:0.92});
    S.addWeather('dust',{n:10,z:6,size:[0.22,0.22],vel:[-1.9,0.2,0],sway:[0.9,0.5,0.8],cols:['#ffffff'],op:0.9,box:[46,18,4]});
    if(lit) S.addWeather('firefly',{n:60});
    for(let x=12;x<W;x+=16+R()*16) S.addShaft(x,5+R()*3,-4-R()*2,2+R()*2,9,lit?'#d6b8ff':'#fff4d0',-0.4);
  },
  /* On the grass: oaks, wind pumps and scarecrows now and then, hay ricks and round bales, white fences, pinwheels
     spinning in the breeze, dandelion clocks and clumps of buttercups and daisies; lanterns on crooks at dusk. */
  decor(S,D,R){
    /* nothing under water, and nothing in a tunnel under a hill, where it would show through the cut */
    if(D.wet||[3,4,5,6].some(k=>tileAt(D.x,D.ty+k)===GROUND)) return;
    const r=R(), y=D.ty*8, lit=!!TH.lit;
    if(r<0.055&&D.free(7)&&D.open) put(S.flora,w04dOak(R),D.jx(),y,D.zb(3.4,5.4),0.25);
    else if(r<0.07&&D.free(7)&&D.open){ const x=D.jx(), z=D.zb(4.2,5.2), ph=R()*6; put(S.near,w04dPump(),x,y,z);
      const wh=new T.Mesh(geo('w04PumpWheel',w04dPumpWheel),MAT.vox); wh.position.set(x/8,(y+34.4)/8,(z+0.8)/8); wh.castShadow=true; world.add(wh);
      critters.push({tick(dt,time){ wh.rotation.z=-(time*(2.4+Math.sin(time*0.3+ph)*1.2)+ph); }}); }
    else if(r<0.09&&D.free(3)&&D.open){ const x=D.jx(), z=D.zb(2.2,3.4); put(S.near,w04dScarecrow(),x,y,z);
      const h=new T.Mesh(geo('w04ScareHead',w04dScareHead),MAT.vox); h.position.set(x/8,(y+10.6)/8,z/8); h.castShadow=true; world.add(h);
      critters.push({tick(dt,time){ const px=(typeof player!=='undefined'&&player)?player.x:x/8; const want=clamp((px-x/8)*0.18,-1.1,1.1); h.rotation.y+=(want-h.rotation.y)*Math.min(1,dt*3); h.rotation.z=Math.sin(time*1.1+x)*0.04; }}); }
    else if(lit&&r<0.12&&D.free(2)&&D.open){ const x=D.jx(), z=D.zb(1.5,2.6); put(S.near,w04dLantern(),x,y,z); S.glow.push([x+2.1,y+7.9,z-0.7,1.4,2.2,1.4,'#ffd27a']); lamps.push({x:(x+2.8)/8,y:D.ty+1.1,z:z/8,col:0xffc870,power:1.3,reach:6.5}); }
    else if(r<0.15&&D.free(2)) put(S.near,R()<0.6?w04dRick():w04dBale(),D.jx(),y,D.zb(1.9,4.6));
    else if(r<0.22&&D.free(1)) put(S.near,w04dFence(),D.x*8,y,D.zb(1.5,2.2));
    else if(r<0.33&&D.free(1)){ const x=D.jx(), z=D.zb(1.3,3.6), c=pick(R,w04PinCols), ph=R()*6, sp=3+R()*3; put(S.near,w04dPinStick(),x,y,z);
      const m=new T.Mesh(geo('w04Pin'+c[0],()=>w04dPinHead(c[0],c[1])),MAT.vox); m.position.set(x/8,(y+7.2)/8,(z+0.5)/8); world.add(m);
      critters.push({tick(dt,time){ m.rotation.z=-(time*sp+Math.sin(time*0.7+ph)*2+ph); }}); }
    else if(r<0.45) put(S.flora,w04dDandelion(R()<0.65),D.jx(),y,D.zb(1.2,4.8),1.1);
    else if(r<0.58) put(S.flora,w04dClump(pick(R,['#ffd21e','#ffffff','#ffd21e','#ff4f6b'])),D.jx(),y,D.zb(1.2,5),1);
    else if(r<0.64) put(S.flora,dTuft(pick(R,['#7fd04e','#9fe46a'])),D.jx(),y,D.zb(1.2,4),1.3);
    const f=R();
    if(f<0.12) put(S.flora,w04dDandelion(f<0.07),D.jx(),y,D.zf(),1);
    else if(f<0.2) put(S.flora,dFlower(pick(R,['#ffd21e','#ffffff','#ff4f6b'])),D.jx(),y,D.zf(),1);
  }
};

/* ---------- the levels ---------- */
/* the windmill sails a level rides: four ledges circling one hub, and a note for the scenery to draw the mill */
/* the great gear wheel inside the mill: four ledges circling a hub, as the sails do, but with no mill drawn behind */
function w04Gear(B,cx,cy,r,sp){ for(let i=0;i<4;i++) B.plat(cx-1.5,cy,3,'c',r,sp||0.5,i*Math.PI/2); (B.L.mills=B.L.mills||[]).push([cx,cy,r,0,true]); return B; }
function w04Mill4(B,cx,cy,r,base,sp){ for(let i=0;i<4;i++) B.plat(cx-1.5,cy,3,'c',r,sp||0.5,i*Math.PI/2); const L=B.L; (L.mills=L.mills||[]).push([cx,cy,r,base]); return B; }

/* 4-1: A Gusty Day. Morning, and the wind is up. Updrafts over the windmill vents lift you up a bank and carry you over
   the canal, fence rails cross the water into a headwind with a tumbleweed bowling along them, and after the
   checkpoint a candyfloss block, for gliding: a glider rides the gentlest air up to a drop no jump reaches. A pipe
   leads down into a silo whose own vent blows you up to the loft. */
function w04l1(){
  const B=LevelBuilder(262,'prairie');
  B.room(0,230).room(235,261,0,15,true);
  B.ground(0,37).ground(38,52,8).ground(67,78,8).ground(79,102).ground(119,140).ground(164,230);
  B.coins(6,3,3).row(10,5,'?F?').enemy('prairieHopper',17);
  /* for Pogo: a rail too high to jump to */
  B.row(20,8,'===').coins(20,9,3).enemy('prairieTumble',26);
  /* the first vent: up the bank on the rising air. The first drop hangs at the top of it. */
  B.sign(31,'Rising air! Step into the updraft over the vent and ride it up.');
  B.wind(36,2,37,11,0,125).coinCol(36,4,6).drop(36,12);
  B.coins(42,9,4).enemy('prairieTumble',47,8);
  /* a vent in the canal: jump for it, or swim to it and be lifted out */
  B.fill(58,0,59,1,HARD).wind(58,2,59,12,0,125).arc(53,9,5).coins(61,12,4);
  B.enemy('prairieHopper',73,8).stairs(79,5,-1);
  /* for Blorp: a lone post */
  B.row(90,5,'?H?').fill(91,6,91,13,HARD).coinCol(91,14,2).enemy('copycat',96);
  /* fence rails over the water, into the wind, and a tumbleweed rolling along them */
  B.row(104,4,'======').row(112,4,'======').wind(103,5,118,10,-12,0).coins(105,6,4).enemy('prairieTumble',114,5);
  B.checkpoint(124);
  B.row(128,5,'?F?');
  B.sign(132,'Candyfloss: hold {jump} to glide. Gliders ride even a gentle updraft.');
  /* the long canal, three vents across it; for Pip, coins far out */
  for(const x of [145,151,157]) B.fill(x,0,x+1,1,HARD).wind(x,2,x+1,11,0,125).coinCol(x,4,3);
  B.coins(146,14,12);
  /* a gentle updraft that only lifts a glider, to the second drop */
  B.wind(169,2,170,14,0,60).coinCol(169,5,6).drop(169,14,'fluff');
  /* hay bales, and a rail to bounce up to */
  B.row(174,2,'JJ').row(177,10,'====').coins(177,11,4).enemy('whirl',183,2,{rx:1.5});
  /* for Tumble: a stone shed with a cracked door */
  B.fill(186,2,190,4,HARD).clear(187,2,189,3).cracked(186,2,186,3).coinBox(187,2,189,3);
  B.warp(193,2,'in').enemy('prairieTumble',198).warp(201,3,'out',true);
  B.stairs(204,5).fill(209,2,209,6,HARD);
  B.goal(212);
  /* the silo: its vent blows you up to the loft, where the third drop is */
  B.fill(231,2,234,15,GROUND).ground(235,261).fill(235,2,235,15,HARD).fill(261,2,261,15,HARD);
  B.warp(237,2,'in',true).coinBox(240,3,241,4).wind(243,2,244,11,0,125).coinCol(243,5,5).row(245,9,'======').coins(245,10,3).drop(249,10).row(252,5,'?L?').warp(257,2,'out');
  return B.L;
}

/* 4-2: The Kite Festival. A blustery late morning and every kite in the county is up. Strings of them fly over the
   canal, one low and one high where a drop waits on a rail for whoever bounces up the two; a lock of the canal to
   swim, a rope swinging wide over a cutting, a bumper in the last of the water, and a kite shed down a pipe. */
function w04l2(){
  const B=LevelBuilder(280,'prairie');
  B.room(0,246).room(251,279,0,15,true);
  B.ground(0,41).ground(57,63).ground(64,90,6).ground(91,103).ground(123,140).ground(141,145,7).ground(159,166,7).ground(167,181).ground(198,246);
  B.coins(6,3,3).row(10,5,'?M?').enemy('copycat',18).enemy('prairieHopper',26);
  /* for Pogo: a rail too high to jump to */
  B.row(30,8,'==').coins(30,9,2);
  B.sign(35,'Kites! Bounce on one to ride the breeze. Each is good for one bounce.');
  B.flock(38,60,4,1.8,-1,0.5).arc(44,7,10);
  /* a lock of the canal to swim, a puffer in it and the first drop down on the bed */
  B.stairs(60,4).clear(66,2,88,5).water(66,2,88,5).coins(68,2,5).enemy('puffer',76,3.5,{rx:3}).drop(80,2).coins(70,8,4).coins(81,8,4);
  B.stairs(91,4,-1).enemy('prairieTumble',99);
  /* two strings of kites at two heights over the widest water: bounce from the low ones to the high, and on up to the rail */
  B.flock(100,126,4,1.8,-1,0.5).flock(102,128,9,2.2,-1,0.4,1).row(112,13,'====').drop(114,14).coins(112,14,2).coins(116,14,2);
  B.checkpoint(129);
  B.row(132,5,'?M?').enemy('copycat',135);
  /* the cutting: up the bank and across on a rope that swings wide */
  B.stairs(137,4).vine(152,14,6,1.0,1.6).coins(149,9,7);
  /* for Tumble: a cache in the far bank, its cracked door on the downhill side */
  B.clear(162,2,165,4).cracked(166,2,166,4).coinBox(162,2,165,3).enemy('prairieTumble',175);
  /* the last of the water: kites, with a bumper standing in it to catch a fall; for Pip, coins far out */
  B.flock(178,200,5,1.6,-1,0.6).bumper(189,2).coins(184,10,11);
  B.enemy('copycat',204).warp(207,2,'in').enemy('prairieHopper',212).warp(216,3,'out',true);
  B.stairs(220,5).fill(225,2,225,6,HARD);
  B.goal(228);
  /* the kite shed: kites flying indoors, the third drop on the rafters, and a life */
  B.fill(247,2,250,15,GROUND).ground(251,279).fill(251,2,251,15,HARD).fill(279,2,279,15,HARD);
  B.warp(253,2,'in',true).flock(257,276,4,2,-1,0.4).row(262,9,'=====').coins(262,10,2).drop(265,10).coinBox(258,3,260,4).row(270,5,'?L?').warp(275,2,'out');
  return B.L;
}

/* 4-3: The Mill Race. An afternoon dash downhill from the top field to the bottom one: boost pads that fling you off
   the brow, a mill's sails to ride across a cutting, the mill race itself to swim with the current behind you, a
   Whirl up the last bank, a cellar under it to pound into (its vent blows you out again), and a final boost-pad leap
   down to the flag. */
function w04l3(){
  const B=LevelBuilder(251,'prairie',20);
  B.start(3,12).ground(0,30,12).ground(41,60,9).ground(61,63,6).ground(77,90,6).ground(102,108).ground(109,150,6).ground(151,169).ground(170,195,8).ground(208,250);
  B.coins(7,13,3).row(11,16,'?M?').enemy('prairieHopper',19,12);
  B.sign(23,'Boost pads! They send you off at full tilt. Jump at the end to fly.',12);
  B.boost(26,30,1,11).arc(32,14,8).drop(36,16);
  B.enemy('prairieTumble',48,9).row(52,13,'B?B');
  /* the mill in the cutting: ride the sails across. The second drop is above the hub, for a jump from the top. */
  w04Mill4(B,70,9.5,3.5,2,0.5).drop(69.5,15.5);
  /* a long run down to the race, and off the end of the bank */
  B.enemy('copycat',80,6).boost(84,90,1,5).coins(93,8,7);
  /* the mill race: swim it, the current at your back, puffers in the water and coins on the bed */
  B.stairs(105,4).clear(111,2,147,5).water(111,2,147,5).wind(111,2,147,5,10,0).coins(113,2,8).coins(132,2,8);
  B.enemy('puffer',122,3.5,{rx:3}).enemy('puffer',139,3.5,{rx:3,sp:1.3}).coins(124,8,5);
  B.stairs(151,4,-1);
  B.checkpoint(157);
  B.row(160,5,'?M?');
  B.sign(163,'A Whirl means no harm. Step in, and up you go!');
  B.enemy('whirl',166,2,{rx:1.2});
  /* the last bank, a cellar under it: pound through the cracked lid, and its vent blows you back out */
  B.clear(172,2,182,6).cracked(174,7).clear(181,7,182,7).wind(181,2,182,10,0,125).coinBox(173,2,175,3).row(177,5,'L').drop(178,2);
  B.enemy('prairieTumble',186,8);
  B.boost(188,195,1,7).coins(198,12,9);
  /* for Pogo: a rail too high to jump to */
  B.row(213,8,'==').coins(213,9,2).enemy('copycat',216);
  /* for Blorp: a lone post */
  B.row(220,5,'?H?').fill(221,6,221,14,HARD).coinCol(221,15,2);
  B.row(226,2,'J').enemy('prairieHopper',229);
  B.goal(232);
  return B.L;
}

/* 4-4: The Great Windmill. Golden hour. Across the kite field to the biggest mill on the prairie, in at its door, and
   up through it, floor by floor: a vent in the floor to blow you up, the great gear wheel to ride, a second vent, hay
   bales to bounce from, and out of a hatch under the cap onto its gallery, thirty tiles up. Then down on its sails,
   which turn slow and wide, a drop riding at their top, and on across the field to the flag. */
function w04l4(){
  const B=LevelBuilder(219,'prairie',36);
  B.set('millIn',[90,129,35]);
  B.ground(0,40).ground(57,218);
  B.coins(6,3,3).row(10,5,'?M?').enemy('prairieHopper',17).enemy('prairieTumble',27);
  /* for Pogo: a rail too high to jump to */
  B.row(32,8,'==').coins(32,9,2);
  /* kites over the canal; for Pip, coins far out */
  B.flock(37,60,4,1.8,-1,0.5).coins(43,10,10);
  B.enemy('copycat',66).row(70,5,'B?B').enemy('prairieTumble',78);
  /* for Tumble: a cracked door into the mill's coal hole */
  B.fill(82,2,86,4,HARD).clear(83,2,85,3).cracked(82,2,82,3).coinBox(83,2,85,3);
  /* the mill: its walls, and a door at the bottom of the near one */
  B.fill(90,5,91,35,HARD).fill(128,2,129,31,HARD);
  B.checkpoint(94).row(96,5,'?F?');
  /* the ground floor: a vent up to the first floor, where the first drop is */
  B.wind(100,2,101,9,0,125).coinCol(100,4,4).row(102,8,'=========================').row(110,5,'?L?').drop(106,10);
  /* the great gear wheel, up to the second floor */
  w04Gear(B,116,14.5,4,0.45).coins(103,9,4);
  B.row(92,18,'HHHH').row(96,18,'================').enemy('copycat',104,19);
  /* a second vent, up to the third floor; hay bales there, one pair to the shelf with the second drop, one to the hatch */
  B.wind(93,19,94,27,0,125).coinCol(93,21,5).row(96,26,'=================').row(101,26,'JJ').row(113,26,'JJ');
  B.row(98,32,'===').drop(99,33).row(117,31,'===========').coins(119,32,6);
  /* the gallery outside, and the sails, slow and wide: the third drop rides at their top */
  B.row(130,31,'HHHHHH');
  w04Mill4(B,141,24,6,2,0.35).drop(140.5,32.5);
  B.row(150,19,'=====').coins(150,20,5).coinCol(152,6,8);
  B.enemy('prairieHopper',164).row(168,5,'?M?').enemy('prairieTumble',174).enemy('copycat',182);
  B.row(186,2,'J').row(188,9,'===').coins(188,10,3);
  B.goal(198);
  return B.L;
}

/* 4-5: Harvest Home. Dusk, lanterns lit, and the last of the hay coming in: a ride on the hay wagon over the canal
   (up over the lock and down again, kites overhead), a farmyard with a vent up to the hayloft, a sunbloom and a barn
   with a cracked door to dash through, then bale after bale standing in the water to bounce across to the flag, and a
   pipe down to the harvest supper. */
function w04l5(){
  const B=LevelBuilder(290,'prairie');
  B.room(0,252).room(257,289,0,15,true);
  B.ground(0,35).ground(85,157).ground(196,252);
  B.coins(6,3,3).row(10,5,'?M?').enemy('prairieHopper',18).enemy('prairieTumble',26);
  /* the hay wagon, over the canal and the lock; the first drop is over the lock, a hop up from the wagon */
  B.sign(30,'All aboard the hay wagon! Step on, and off it goes along the rails.');
  B.cart(36,2,3,[[18,0],[5,4],[10,0],[5,-4],[8,0]],4.5).coins(40,4,12).coins(61,8,8).drop(65,8).enemy('puff',48,7,{rx:2});
  B.flock(40,82,9,2.4,-1,0.5).coins(56,13,10);
  /* the farmyard: for Pogo a rail too high to jump to, and a vent up to the hayloft */
  B.row(88,8,'==').coins(88,9,2).enemy('copycat',93);
  B.wind(97,2,98,10,0,125).coinCol(97,4,5).row(99,9,'======').coins(99,10,4).row(101,13,'?');
  /* for Blorp: a lone post */
  B.row(108,5,'?H?').fill(109,6,109,13,HARD).coinCol(109,14,2);
  B.row(114,2,'JJ').row(117,10,'===').coins(117,11,3).enemy('prairieTumble',121);
  /* for Tumble: a low tunnel through a rick */
  B.fill(126,2,131,4,HARD).clear(126,2,131,2).coins(127,2,4);
  B.checkpoint(136);
  /* a sunbloom, and the barn: its cracked door is for dashing through, and the second drop is inside */
  B.row(140,5,'?O?');
  B.sign(143,'A sunbloom! Press {run} to dash. A dash breaks cracked stone side on.');
  B.row(145,2,'J').fill(148,2,153,5,HARD).clear(149,2,152,4).cracked(148,2,148,3).coinBox(150,2,152,3).drop(149,2,'sun');
  /* bales standing in the water, to bounce across; a puff over them */
  for(const x of [162,168,174,180,186,191]) B.row(x,1,'JJ');
  B.coins(162,6,2).coins(174,6,2).coins(186,6,2).enemy('puff',177,9,{rx:2});
  B.enemy('copycat',200).warp(203,2,'in').enemy('prairieHopper',208).warp(212,3,'out',true);
  B.row(216,2,'J').row(219,9,'====').coins(219,10,4);
  B.stairs(224,5).fill(229,2,229,6,HARD);
  B.goal(234);
  /* the harvest supper in the big barn: a bale up to the rafters for the third drop, and a life */
  B.fill(253,2,256,15,GROUND).ground(257,289).fill(257,2,257,15,HARD).fill(289,2,289,15,HARD);
  B.warp(259,2,'in',true).coinBox(262,3,263,5).row(265,2,'J').row(267,10,'======').coins(267,11,2).drop(270,11).row(276,5,'?L?').coinBox(279,3,281,4).warp(284,2,'out');
  return B.L;
}

/* ---------- the island on the map ---------- */
defWorld({n:4,name:'Pinwheel Prairie',theme:'prairie',levels:[w04l1,w04l2,w04l3,w04l4,w04l5],
  map:{
    /* meadow grass, with patches of ripe wheat on the higher ground */
    ground:(h,p)=>[h>=3&&p>0.72?['#f0d468','#e8c858']:p<0.3?['#9fe46a','#94dc60']:['#8edc5a','#84d250'],['#b07a4c','#9e6c44']],
    pond:['#7fd0f0','#3fa6dc','#2a78b8'],
    scatter(M,c){ const r=c.r;
      if(r<0.08&&c.clear(1.6)){ const k=0.7, col=w04PinCols[(c.r2*5)|0]; M.put(M.land,w04dPinStick(),c.x,c.y,c.z,k); M.spin(M.part(w04dPinHead(col[0],col[1]),c.x,c.y+7.2*k*S8,c.z+0.06,k),'z',3+c.r2*3); }
      else if(r<0.14&&c.clear(2.2)) M.put(M.flora,w04dOak(c.R),c.x,c.y,c.z,0.42,0.2);
      else if(r<0.2) M.put(M.land,w04dRick(),c.x,c.y,c.z,0.5);
      else if(r<0.25) M.put(M.land,w04dFence(),c.x-0.5,c.y,c.z,0.55);
      else if(r<0.28&&c.clear(2)){ M.put(M.land,w04dPump(),c.x,c.y,c.z,0.32); M.spin(M.part(w04dPumpWheel(),c.x,c.y+34.4*0.32*S8,c.z+0.03,0.32),'z',2.6); }
      else if(r<0.44) M.put(M.flora,w04dDandelion(c.r2<0.6),c.x,c.y,c.z,0.9,1);
      else if(r<0.56) M.put(M.flora,w04dClump(c.r2<0.5?'#ffd21e':'#ffffff'),c.x,c.y,c.z,0.8,1);
      if(r>0.9) M.mote({kind:1,x:c.x,y:c.y+0.5+c.r2*0.6,z:c.z,col:'#ffffff',size:0.05,span:0.9,rate:0.25+c.r2*0.2}); },
    /* the great windmill, its sails turning, with a ring of pinwheels round its foot */
    landmark(M,x,y,z){ const k=1.15;
      M.put(M.land,w04Mill(),x,y,z,k); M.put(M.glow,w04MillGlow(),x,y,z,k);
      M.spin(M.part(w04Sails(),x,y+23*k*S8,z+7.6*k*S8,k),'z',-0.7);
      for(let i=0;i<8;i++){ const a=i/8*6.283+0.3, px=x+Math.cos(a)*1.45, pz=z+Math.sin(a)*1.3, col=w04PinCols[i%5];
        if(pz<z-0.6) continue;
        M.put(M.land,w04dPinStick(),px,y,pz,0.8); M.spin(M.part(w04dPinHead(col[0],col[1]),px,y+7.2*0.8*S8,pz+0.06,0.8),'z',3+i*0.4); }
      M.lamp(x,y+1.6,z+1.4,0xffd27a,1.2,6); }
  }});
