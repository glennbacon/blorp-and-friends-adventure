/* ================= World 32: Boombox Boulevard ================= */
/* A street made of music, at a party that starts at sunset and is all lit up by the last level. The pavement is a
   keyboard, the buildings are speaker stacks and cassettes, records turn on the walls, a glitter ball hangs where the
   sun should be, and an equaliser rises and falls along the skyline in time with the tune. The pits hold nothing but
   the bass, which glows and is the end of whoever falls in.
   Here the beat rules everything: the red and blue blocks change over by the clock, once a bar (the tune is written
   at exactly 120 so that a bar is two seconds), and are often the only floor over the bass; the lasers are stage
   lights that keep the same time; speakers in the floor thump a column of air up on every other bar; drums are the
   bouncy blocks, tape is the belt, notes hop and metronomes march on the beat. One street speeds up as it goes. */

/* ---------- the tune ---------- */
/* @song */
/* A minor, funk-pop at exactly 120 on a grid of sixteenths: a bright square lead that leans on the off-beats, a plucked
   bass with a line of its own, a clavinet picking at the chords, stabs, a clap on two and four and hats all the way.
   The middle eight turns to A major and four on the floor, and E7 drags it back to the minor. */
SONGS.boom=(()=>{
  const h='E5 . . G5 . . A5 - - . C6 . A5 . G5 .  A5 - - - . . E5 . G5 . A5 . . . . .  F5 . . A5 . . D6 - - . C6 . A5 . F5 .  A5 - - - . . D5 . F5 . A5 . C6 . D6 . ';
  const e1='C6 . . A5 . . C6 - - . A5 . F5 . A5 .  D6 . . B5 . . D6 - - . B5 . G5 . B5 .  E6 - - D6 . C6 . A5 - - . . C6 . D6 .  E6 - - - . . B5 . G#5 . B5 . E5 - . . ';
  const e2='C6 . . A5 . . C6 - - . A5 . F5 . A5 .  D6 . . B5 . . D6 - - . E6 . D6 . B5 .  A5 - - - . . E5 . A5 . C6 . E6 . A6 .  A6 - - - - - . . . . . . E5 G5 A5 B5 ';
  const b='C#6 - - - E6 - - - A6 - - . E6 . C#6 .  E6 - - - - - C#6 - A5 - - - . . . .  D6 - - - F#6 - - - A6 - - . F#6 . D6 .  F#6 - - - - - D6 - A5 - - - . . A5 B5  '+
    'C#6 - - . C#6 . A5 . F#5 - - . A5 . C#6 .  D6 - - . D6 . A5 . F#5 - - . A5 . D6 .  E6 - - . E6 . B5 . G#5 - - . B5 . E6 .  G#6 - - - E6 - - - D6 - - - B5 - G#5 - ';
  const a=h+e1, a2=h+e2;
  const cA='Am7 Am7 Dm7 Dm7 F G Am7 E7  Am7 Am7 Dm7 Dm7 F G Am Am', cB='A A D D F#m D E E7', cC='Am7 Am7 Dm7 Dm7 F G Am Am';
  const pA='1 - . 1 . 8 . . 1 . . 7 8 . 5 .', pB='1 . 8 . 1 . 8 . 1 . 8 . 1 . 8 5';
  const sA='. . x . . . . X . . . . x . . .', sB='x . . x . . x . . . x . . x . .';
  const dA='kh h h h psh h h kh h h kh h psh h o h ', dX='kxh h h h psh h h kh h h kh h psh h o h ', dF='kh h h h psh h h kh h h psh h ps ps m l ';
  const dB='k h o h kps h o h k h o h kps h o h ', dY='kx h o h kps h o h k h o h kps h o h ', dG='k h o h kps h o h k h kps h ps ps m l ';
  return song({key:'A minor',bpm:120,spb:4,ec:0.75,fb:0.26},
    [{w:'square',v:0.046,det:8,vib:8,s:0.6,g:0.85,e:1,r:0.2},a+a2+b+a2],
    [{w:'square',v:0.018,g:0.4,lp:[9,2],pan:0.35},musArp(cA+' '+cB+' '+cC,16,'. 5 . 8 5 . 3^ . . 5 8 . 5 . 3^ .','A3')],
    [{w:'sawtooth',v:0.017,g:0.55,lp:[5,1.3],pan:-0.3,r:0.35},musChord(cA,16,sA,'A3')+' '+musChord(cB,16,sB,'A3')+' '+musChord(cC,16,sA,'A3')],
    [{w:'sawtooth',v:0.08,h:1,g:0.75,lp:[6,1.1],q:3},musArp(cA,16,pA,'D2')+' '+musArp(cB,16,pB,'D2')+' '+musArp(cC,16,pA,'D2')],
    [{dr:1,v:0.85},dX+dA.repeat(6)+dF+dA.repeat(7)+dF+dY+dB.repeat(6)+dG+dX+dA.repeat(6)+dF]);
})();
/* @endsong */

/* ---------- models ---------- */
const w32Party=['#ff4fa8','#ffe14d','#3ff0e0','#b58cff','#ff8f3c'];
function w32Hash(a){ const s=Math.sin(a*12.9898)*43758.5453; return s-Math.floor(s); }
/* one speaker cabinet, 8 wide and 11 tall: a woofer, a tweeter and a strip of trim. c is the cabinet, g the cones */
function w32dSpeaker(c,g){ const d=shade(c,0.6), k='#1c1233'; g=g||'#ff4fa8'; return [
  [-4,0,-3,8,11,6,c],[-4,10.4,-3,8,0.6,6.1,shade(c,1.25)],[-4,0,3,8,0.6,0.2,d],
  [-3,1.2,3,6,5.2,0.25,k],[-2.4,0.6,3,4.8,6.4,0.25,k],[-2,2,3.25,4,3.6,0.2,g],[-0.9,2.9,3.45,1.8,1.8,0.2,shade(g,1.3)],
  [-1.6,7.6,3,3.2,2.2,0.25,k],[-0.8,8.1,3.25,1.6,1.2,0.2,g]]; }
/* two or three of them, stood on one another */
function w32dStack(R){ const cs=['#7a5cf0','#d04aa0','#3a3090','#2fa8c0','#e0902e'], n=2+((R()*2)|0), b=[]; let y=0;
  for(let i=0;i<n;i++){ const k=i?0.82:1.05; for(const q of scaled(w32dSpeaker(pick(R,cs),pick(R,w32Party)),k)) b.push([q[0],q[1]+y,q[2],q[3],q[4],q[5],q[6]]); y+=11*k; }
  return b; }
/* a street lamp bent like a note; its head is a light, added where it is stood */
function w32dLamp(){ const k='#2c2466', d='#1c1233'; return [[-0.5,0,-0.5,1,13,1,k],[-1.4,0,-1.4,2.8,0.8,2.8,d],[-0.5,12.2,-0.5,3.6,0.8,1,k],[2.3,10.4,-0.5,0.8,2,1,k]]; }
/* a cassette stood on its edge, as big as a shop sign */
function w32dTape(c){ const d=shade(c,0.7), k='#1c1233'; return [[-6,0,-1,12,8,2,c],[-6,7.4,-1,12,0.6,2.1,shade(c,1.25)],
  [-5,3.2,1,10,4,0.2,'#fff3d6'],[-5,5.9,1.2,10,0.5,0.1,'#ff4fa8'],[-5,5.1,1.2,10,0.4,0.1,'#ffb02e'],
  [-3.8,3.4,1.2,7.6,1.4,0.15,k],[-3.2,3.6,1.35,1,1,0.1,WHITE],[2.2,3.6,1.35,1,1,0.1,WHITE],
  [-3.6,0,1,7.2,2.2,0.2,d],[-2.6,0.7,1.2,0.7,0.7,0.1,k],[1.9,0.7,1.2,0.7,0.7,0.1,k]]; }
/* a boombox left on the pavement */
function w32dBox(c){ const d=shade(c,0.65), k='#1c1233', g='#c9d2e2'; return [[-6,0,-2,12,5.6,4,c],[-6,5.2,-2,12,0.4,4.1,shade(c,1.25)],
  [-5.4,0.8,2,3.6,3.6,0.2,k],[-4.6,1.6,2.2,2,2,0.2,g],[1.8,0.8,2,3.6,3.6,0.2,k],[2.6,1.6,2.2,2,2,0.2,g],
  [-1.4,1,2,2.8,2,0.2,'#fff3d6'],[-1.4,3.5,2,2.8,0.9,0.2,k],[-5,4.6,2,1,0.5,0.25,'#ffe14d'],[4,4.6,2,1,0.5,0.25,'#ff4f7b'],
  [-4.4,5.6,-0.4,0.6,1.4,0.8,d],[3.8,5.6,-0.4,0.6,1.4,0.8,d],[-4.4,7,-0.4,8.8,0.6,0.8,d]]; }
/* a neon sign on a post: the board, and what is lit on it */
function w32dNeon(){ return [[-0.5,0,-0.5,1,6,1,'#2c2466'],[-5,6,-0.6,10,7,1.2,'#1c1233'],[-5.4,5.6,-0.8,10.8,0.6,1.6,'#3a2f80'],[-5.4,12.8,-0.8,10.8,0.6,1.6,'#3a2f80']]; }
function w32dNeonG(kind,c){ const z=0.7, d=0.3;
  if(kind===0) return [[-2.6,7.2,z,2.6,2,d,c],[-0.6,8.2,z,0.6,4,d,c],[0,11.4,z,2.2,0.7,d,c],[1.6,9.8,z,0.6,1.6,d,c]];
  if(kind===1){ const hs=[2,4,3,5,2.5], b=[]; for(let i=0;i<5;i++) b.push([-3.8+i*1.6,7,z,1.1,hs[i],d,w32Party[i]]); return b; }
  if(kind===2) return [[-0.6,7.2,z,1.2,5.2,d,c],[-2.6,9.2,z,5.2,1.2,d,c],[-1.6,8.2,z,3.2,3.2,d,c]];
  return [[-3.8,8,z,1.6,0.8,d,c],[-2.2,8.8,z,1.2,0.8,d,c],[-1,9.6,z,1.2,0.8,d,c],[0.2,10.4,z,1.2,0.8,d,c],[1.4,9.6,z,1.2,0.8,d,c],[2.6,8.8,z,1.2,0.8,d,c]]; }
/* three balloons on strings, tied to a weight: they sway */
function w32dBalloons(R){ const b=[[-1.2,0,-1,2.4,1,2,'#3a2f80']];
  for(let i=0;i<3;i++){ const x=(i-1)*2.2+R()-0.5, hh=9+R()*4, c=pick(R,w32Party); b.push([x-0.1,0,-0.1,0.25,hh,0.25,'#e6e0ff'],[x-1.3,hh,-1.2,2.6,3,2.4,c],[x-0.9,hh+3,-0.8,1.8,0.6,1.6,shade(c,1.2)],[x-0.6,hh+1.6,1.2,0.7,0.9,0.15,WHITE]); }
  return b; }
/* a crate of records, and a drum left behind by the band */
function w32dCrate(){ const c='#b5793f', d='#8a5a2b', k='#1c1233'; return [[-3,0,-2.5,6,3.4,5,c],[-3,1.2,2.5,6,0.6,0.15,d],[-3,2.6,2.5,6,0.4,0.15,d],
  [-2.2,3.4,-1.8,0.5,2,3.6,k],[-1,3.4,-1.8,0.5,1.6,3.6,'#3a2f66'],[0.2,3.4,-1.8,0.5,2,3.6,k],[1.4,3.4,-1.8,0.5,1.4,3.6,k],[-2.2,3.9,1.2,0.52,1,0.6,'#ff4fa8'],[0.2,3.9,1.2,0.52,1,0.6,'#ffe14d']]; }
function w32dDrum(c){ const s='#c9d2e2'; return [[-2,0.6,-2,4,2.6,4,c],[-2.2,3.2,-2.2,4.4,0.4,4.4,'#fff2d6'],[-2.2,0.4,-2.2,4.4,0.4,4.4,'#fff2d6'],
  [-1.8,0,-1.8,0.5,0.6,0.5,s],[1.3,0,-1.8,0.5,0.6,0.5,s],[-1.8,0,1.3,0.5,0.6,0.5,s],[1.3,0,1.3,0.5,0.6,0.5,s],[-0.6,1.4,2,1.2,1.2,0.15,'#ffe14d']]; }
/* a record as big as a cartwheel, seen face on, to be turned about its middle; and the same lying flat */
function w32dDisc(){ const k='#15102e', g='#2c2466'; return [[-6,-6,-0.5,12,12,1,k],[-4.4,-7.6,-0.5,8.8,15.2,1,k],[-7.6,-4.4,-0.5,15.2,8.8,1,k],
  [-5,-5,0.5,10,10,0.15,g],[-4.2,-4.2,0.62,8.4,8.4,0.1,k],[-2.6,-2.6,0.7,5.2,5.2,0.2,'#ff4fa8'],[-2.6,0.2,0.88,2.4,2.4,0.1,'#ffe14d'],[-0.5,-0.5,0.9,1,1,0.2,WHITE],
  [5.2,-0.6,0.5,1.6,1.2,0.2,'#c9d2e2'],[-6.8,-0.6,0.5,1.6,1.2,0.2,'#6a5fb0']]; }
function w32dDiscFlat(){ return w32dDisc().map(q=>[q[0],q[2]+0.5,q[1],q[3],q[5],q[4],q[6]]); }
/* a note of light, to float up from the street */
function w32dNoteFx(c){ return [[-1.6,0,-0.5,3,2.2,1,c],[0.8,1.4,-0.5,0.7,5,1,c],[1.5,5.2,-0.5,1.8,1.2,1,c],[2.6,3.8,-0.5,0.7,1.6,1,c]]; }
/* the cone of a speaker that blows, drawn on the face of its two-by-two box */
function w32dCone(){ return [[-4,-4,0,8,8,0.3,'#ff4fa8'],[-2.6,-2.6,0.3,5.2,5.2,0.3,'#ff9ad8'],[-1,-1,0.6,2,2,0.3,'#ffe6f6']]; }
/* one bar of the equaliser, in tiles: fourteen lamps, sea green at the foot, yellow, then pink at the top */
function w32dEqBar(k){ const b=[], n=14;
  for(let i=0;i<n;i++){ const u=i/(n-1), c=u<0.45?mixc('#2fe0d0','#ffe14d',u/0.45):mixc('#ffe14d','#ff3fa8',(u-0.45)/0.55); b.push([-1.6,i*1.7,-0.3,3.2,1.3,0.6,mixc('#120c38',c,k)]); }
  return b; }
/* far scenery, in tiles: a speaker as big as a house, with a woofer and a tweeter on its face; g is the colour its cones glow */
function w32fHouse(far,gf,x,y,z,w,hh,c,g){ const d=3, zf=z+d/2, r=Math.min(w,hh*0.62)*0.36, cy=y+hh*0.4, k='#15102e', tr=r*0.36, ty=y+hh*0.82;
  far.push([x-w/2,y,z-d/2,w,hh,d,c],[x-w/2,y+hh-0.3,z-d/2-0.1,w,0.3,d+0.2,shade(c,1.3)]);
  far.push([x-r,cy-r*0.62,zf,2*r,r*1.24,0.12,k],[x-r*0.62,cy-r,zf,r*1.24,2*r,0.12,k],[x-tr,ty-tr,zf,2*tr,2*tr,0.12,k]);
  gf.push([x-r*0.6,cy-r*0.6,zf+0.13,r*1.2,r*1.2,0.08,g],[x-r*0.22,cy-r*0.22,zf+0.22,r*0.44,r*0.44,0.08,mixc(g,'#ffffff',0.45)],[x-tr*0.5,ty-tr*0.5,zf+0.13,tr,tr,0.08,g]); }
/* and a cassette as big as a floor of flats: label, window, two reels with the light on behind them */
function w32fCassette(far,gf,x,y,z,w,c,lit){ const hh=w*0.62, d=2.4, zf=z+d/2, k='#15102e';
  far.push([x-w/2,y,z-d/2,w,hh,d,c],[x-w/2,y+hh-0.25,z-d/2-0.1,w,0.25,d+0.2,shade(c,1.3)]);
  far.push([x-w*0.42,y+hh*0.36,zf,w*0.84,hh*0.52,0.1,'#f4ead6'],[x-w*0.42,y+hh*0.76,zf+0.1,w*0.84,hh*0.07,0.06,'#ff4fa8'],[x-w*0.42,y+hh*0.67,zf+0.1,w*0.84,hh*0.05,0.06,'#ffb02e']);
  far.push([x-w*0.3,y+hh*0.42,zf+0.1,w*0.6,hh*0.2,0.06,k],[x-w*0.3,y,zf,w*0.6,hh*0.2,0.1,shade(c,0.7)]);
  gf.push([x-w*0.24,y+hh*0.45,zf+0.17,w*0.1,hh*0.14,0.05,lit],[x+w*0.14,y+hh*0.45,zf+0.17,w*0.1,hh*0.14,0.05,lit]); }

/* ---------- this world's own creatures ---------- */
/* the record: a saw's rules, a record's looks. Black, a pink label, and chips of light round the rim that show it turning */
function w32mRecord(){ const k='#1c1233', g='#3a2f66', b=[[-3.2,-3.2,-0.5,6.4,6.4,1,k],[-2.2,-4.2,-0.5,4.4,8.4,1,k],[-4.2,-2.2,-0.5,8.4,4.4,1,k],
  [-2.8,-2.8,-0.6,5.6,5.6,1.2,g],[-2.2,-2.2,-0.7,4.4,4.4,1.4,k],[-1.4,-1.4,-0.8,2.8,2.8,1.6,'#ff4fa8'],[-1.4,0.2,-0.85,1.2,1.2,1.7,'#ffe14d'],[-0.4,-0.4,-0.9,0.8,0.8,1.8,WHITE]];
  for(let i=0;i<8;i++){ const a=i/8*6.283+0.39, x=Math.cos(a)*4.4, y=Math.sin(a)*4.4; b.push([x-0.7,y-0.7,-0.4,1.4,1.4,0.8,i%2?'#ff4fa8':WHITE]); }
  return b; }
/* the microphone: a Zapbot's rules. A grille for a head, a face, a short handle; the rotor is the Zapbot's own */
function w32mMic(){ const s='#c9d2e2', d='#8a94ab', k='#2c2447'; return [
  [-2.6,2.6,-2.6,5.2,4.2,5.2,s],[-2,2.2,-2,4,5,4,s],[-3,3.6,-1.8,6,2.2,3.6,s],[-2.7,4.3,-2.7,5.4,0.5,5.4,d],
  [-1.2,0,-1.2,2.4,2.2,2.4,k],[-1.4,1.6,-1.4,2.8,0.6,2.8,'#ff4fa8'],
  ...eye(-2.1,4.9,2.6,1.8,1.5,0.8,0.9,0.7,0.3),...eye(0.3,4.9,2.6,1.8,1.5,0.8,0.9,0.2,0.3),
  [-1,3,2.6,2,1.1,0.3,'#3a1a4a'],[-0.5,3.2,2.9,1,0.4,0.1,'#ff8fb0'],[-0.3,6.8,-0.3,0.6,0.8,0.6,d]]; }
/* the amp: a Clonk's rules (it waits overhead and drops; its top is safe), in a cabinet with a temper */
function w32mAmp(){ const c='#3a2f66', l='#6a5fb0', d='#1c1233';
  const b=[[-8,0,-5,16,16,10,c],[-8,15,-5,16,1,10.1,l],[-8,0,5,16,1,0.2,d],[-8,0,5,1,16,0.2,l],[7,0,5,1,16,0.2,d],
    [-7,12.6,5,14,2,0.3,'#ffe14d'],[-6,13,5.3,1.2,1.2,0.2,d],[-3.6,13,5.3,1.2,1.2,0.2,d],[-1.2,13,5.3,1.2,1.2,0.2,d],[4.6,13,5.3,1.4,1.2,0.2,'#ff4f7b'],
    [-7,1.4,5,14,10.6,0.25,'#54468c'],
    [-5.5,6.8,5.25,3.6,3,0.3,WHITE],[1.9,6.8,5.25,3.6,3,0.3,WHITE],[-4.4,7.2,5.55,1.6,1.6,0.15,INK],[2.8,7.2,5.55,1.6,1.6,0.15,INK],
    [-6,9.8,5.25,4.4,1,0.5,d],[1.6,9.8,5.25,4.4,1,0.5,d],[-2.2,9.2,5.25,1,0.8,0.5,d],[1.2,9.2,5.25,1,0.8,0.5,d],
    [-3,2,5.25,6,3.6,0.3,INK],[-2,2.8,5.55,4,2,0.2,'#ff4fa8'],[-0.8,3.3,5.75,1.6,1,0.15,'#ffd0ec']];
  for(let x=-7;x<7;x+=3.6) b.push([x,-1.6,-3,2.2,1.6,6,'#d5dcea']);
  return b; }
defEnemy('boomamp',Object.assign({},ETYPES.clonk,{mesh:()=>G1('boomamp',w32mAmp)}));
/* the note: a quaver with a face, sour green so that it shows against the night */
function w32mNote(){ const c='#c8f03c', d='#7fa81e'; return [
  [-3.2,1.2,-2.6,6.4,3.6,5.2,c],[-2.4,0.8,-2,4.8,4.6,4,c],
  [1.8,4.4,-0.6,1.2,6,1.2,d],[3,8.6,-0.6,2.2,1.2,1.2,d],[4.2,7,-0.6,1.2,1.6,1.2,d],
  ...eye(-2.6,2.4,2.6,2,1.8,1,1,0.8,0.3),...eye(0.2,2.4,2.6,2,1.8,1,1,0.2,0.3),
  [-1.2,1.4,2.6,2,0.5,0.2,INK],[-2.7,4.4,2.6,2.2,0.5,0.4,d],[0.1,4.4,2.6,2.2,0.5,0.4,d],
  [-2.6,0,-1.4,1.8,0.8,3,d],[0.8,0,-1.4,1.8,0.8,3,d]]; }
/* It sits still and hops exactly on the beat, twice a bar: `hop` tiles one way, then the same back, for ever. The beat
   is the level's own clock (the one the blocks change by), never the music. Every other hop it sings. */
defEnemy('boomnote',{w:0.75,h:0.8,stomp:true,solo:true,
  init(e,d){ e.hop=d.hop===undefined?2:d.hop; e.dir=d.dir||1; e.ph=0; e.sing=Math.floor(d.x)%5; },
  mesh:()=>G1('boomnote',w32mNote),
  tick(e,dt){
    const ph=L.beat?(G.beatT/(L.beat/2))%1:e.t%1;
    if(ph<e.ph&&e.onGround){ e.vy=13.5; e.vx=e.dir*e.hop/0.49; e.dir=-e.dir; e.onGround=false;
      if(e.dir<0&&onScreen(e)){ soundAt(e.x); sfx.note(e.sing); e.sing=(e.sing+2)%9; } }
    e.ph=ph;
    walk(e,dt); if(e.onGround) e.vx=0; },
  anim(e,m){ const k=e.onGround?1-0.2*Math.max(0,1-e.ph*5):1+clamp(e.vy,-6,8)*0.03, q=1/Math.sqrt(k); m.scale.set(q,k,q); m.rotation.y=(player.x>e.x?1:-1)*0.6; m.rotation.z=e.onGround?0:-e.vx*0.04; }});

/* the metronome: a wooden case with a face on its front and a pendulum that swings across it */
function w32mTick(){ const c='#c0703a', l='#e0965a', d='#8a4a22', k='#2c1a14'; return [
  [-3.8,0,-2.8,7.6,1.4,5.6,d],[-3.4,1.4,-2.4,6.8,2.6,4.8,c],[-2.8,4,-2,5.6,2.4,4,c],[-2.2,6.4,-1.6,4.4,2.2,3.2,c],[-1.4,8.6,-1.2,2.8,1,2.4,l],
  [-3.4,3.8,2.4,6.8,0.3,0.2,l],[-2.6,1.6,2.4,5.2,7,0.25,'#f4e6c8'],[-0.2,2,2.65,0.4,6.4,0.1,'#b09070'],
  ...eye(-2.4,3.6,2.65,2,1.9,1,1.1,0.7,0.3),...eye(0.4,3.6,2.65,2,1.9,1,1.1,0.3,0.3),[-1,2.2,2.7,2,0.5,0.2,k],
  [-3.4,-0.6,-1.6,2,0.8,3.2,k],[1.4,-0.6,-1.6,2,0.8,3.2,k]]; }
function w32mTickArm(){ return [[-0.3,0,-0.3,0.6,9.4,0.6,'#3a2f66'],[-1.2,5.6,-0.7,2.4,1.6,1.4,'#ffe14d'],[-0.9,5.9,0.7,1.8,1,0.2,'#fff3a0'],[-0.5,9.4,-0.5,1,1,1,'#ff4fa8']]; }
/* It marches in time: one quick stride on every quarter of the beat, still between strides, the pendulum ticking from
   side to side. It turns at walls and at the edge of whatever it walks on. In a street that speeds up, so does it. */
defEnemy('boomtick',{w:0.9,h:1.15,stomp:true,
  init(e,d){ e.dir=d.dir||-1; e.q=-1; e.stepT=0; e.qf=0; },
  mesh(){ const g=G1('boomtick',w32mTick), a=vmesh('boomtickArm',w32mTickArm); a.position.set(0,0.2,0.42); g.add(a); g.userData.arm=a; return g; },
  tick(e,dt){
    const per=L.beat?L.beat/4:0.5, t=L.beat?G.beatT:e.t, q=Math.floor(t/per);
    e.qf=(t/per)%2;
    if(q!==e.q){ e.q=q; if(e.onGround){ e.stepT=0.15; e.vx=e.dir*7.2; if(ledgeAhead(e)){ e.dir=-e.dir; e.vx=-e.vx; } } }
    if(e.stepT>0){ e.stepT-=dt; if(e.vx===0) e.vx=e.dir*7.2; } else e.vx=0;
    if(walk(e,dt)) e.dir=-e.dir;
    if(e.stepT>0&&ledgeAhead(e)){ e.dir=-e.dir; e.vx=0; e.stepT=0; } },
  anim(e,m){ const u=e.qf, k=e.stepT>0?1.06:1-0.05*Math.max(0,1-(u%1)*6);
    m.scale.set(1/Math.sqrt(k),k,1/Math.sqrt(k)); m.rotation.y=e.dir*0.55;
    m.userData.arm.rotation.z=(u<1?-1+2*Math.min(1,u*3):1-2*Math.min(1,(u-1)*3))*0.42; }});

/* one-way ledges here are slabs of keyboard */
SEMI_LOOKS.boomkeys=function(g,part){
  PX(g,'#f4f0ff',0,0,16,16);
  if(part===0){ for(let x=3;x<16;x+=4) PX(g,'#b0a6d8',x,0,1,16); PX(g,'#1c1233',2,0,2,9); PX(g,'#1c1233',10,0,2,9); return; }
  PX(g,'#ffffff',0,0,16,1); for(let x=3;x<16;x+=4) PX(g,'#b0a6d8',x,1,1,6); PX(g,'#1c1233',2,0,2,5); PX(g,'#1c1233',10,0,2,5); PX(g,'#8a80c0',0,7,16,1);
  if(part===2){ PX(g,INK,5,3,1,2); PX(g,INK,8,3,1,2); } };
SEMI_UNDER.boomkeys='#8a80c0';

/* ---------- the looks ---------- */
THEMES.boom={ music:'boom', air:'crowd',
  /* level 1 is magic hour: the sun is down, the glitter ball is up */
  sky:['#3b2385','#c2529e','#ffb46e'], skyMid:0.52, glowCol:0xffc890, sunGlow:0.85, spokes:0.45, stars:0.12,
  cloud:0.34, cloudCol:'#ffb0c8', cloudShade:'#8a4fb0', cloudY:0.66,
  fog:0x7a3f9a, fogNear:16, fogFar:150,
  hemiSky:0xffe2f0, hemiGround:0x7a5ab8, hemiI:0.62, sunI:0.66, sunCol:0xffc8a0, sunDir:[-0.55,0.55,0.5],
  /* the ground is a keyboard: ivory on top, ruled into keys, over a body as dark as a speaker cabinet */
  top:'#f1ecff', topS:['#ffffff','#e6defa','#f8f4ff','#dcd2f4'], dirt:'#2c2466', dirtS:['#241d58','#3d3390','#201a4e'], cap:'#f4f0ff', capL:'#ffffff', capD:'#15102e', stone:true,
  brick:['#a05cf0','#6a2fc0','#d0a8ff'], hard:['#8a8fc0','#c6caf0','#4a4f8a'], pipe:['#f2b632','#ffe9a0','#b9781a','#4a2a08'],
  semi:'boomkeys', plat:['#3fe0a0','#1f9a6a'], dust:'#ffd0f4', back:-6,
  liquid:{kind:'bass',a:'#e0218a',b:'#ffb8ec',op:1,mask:0.4,flow:2.2,glint:'#fff0fa'},
  bounce:{kind:'drum',cols:['#ff8f3c','#ffe14d','#8a3a1a']}, bounceCol:'#ffe9c0', laser:'#ff4f7b',
  disc:['#eef0ff',null,'#4a3f8a'], discX:0.7, bloom:1, hi:0.12, rays:0.4, sat:1.1, con:1.04, vig:0.48,
  grade:{shadow:[0.94,0.9,1.12],high:[1.08,1.0,0.98]},
  skins:{saw:w32mRecord,drone:w32mMic}, geyser:['#ff7ad0','#fff0fa'], bumper:['#ffd23e','#fff3a0','#ff4fa8'], rope:['#2c2466','#1c1233','#ff4fa8'], door:['#3a2f80','#ff4fa8','#ffe14d'], stackCols:['#7a5cf0','#ff4fa8','#ffd23e'],
  eq:0.45, /* how bright the equaliser and the windows are: it grows level by level */
  looks:[null,
    /* early night */
    {sky:['#1d1560','#5a2f9e','#d8559a'],fog:0x4a2a8e,stars:0.5,cloud:0.2,cloudCol:'#b070d8',cloudShade:'#3a2a80',hemiSky:0xd8ccff,hemiGround:0x5a4aa8,hemiI:0.55,sunI:0.5,sunCol:0xd8b8ff,sunDir:[-0.45,0.68,0.5],
      glowCol:0xff9ae0,sunGlow:0.6,eq:0.6,grade:{shadow:[0.9,0.9,1.16],high:[1.06,0.98,1.04]}},
    /* night, with coloured dust in the sky */
    {sky:['#0e0b3c','#2a1f7c','#8a3fb4'],fog:0x2a1f72,stars:0.85,shoot:1,cloud:0,neb:['#ff4fa8','#3fd0ff'],nebI:0.35,hemiSky:0xc4b8ff,hemiGround:0x4a3f9a,hemiI:0.52,sunI:0.46,sunCol:0xc0b0ff,sunDir:[-0.4,0.72,0.5],
      glowCol:0xd0a0ff,sunGlow:0.5,eq:0.75,grade:{shadow:[0.88,0.9,1.18],high:[1.05,0.98,1.06]}},
    /* the small hours: a ribbon of laser light over the roofs */
    {sky:['#07062c','#17135c','#3f2aa0'],fog:0x1c1660,stars:1,shoot:1,cloud:0,band:'#3ff0c8',neb:['#7a5cf0','#3fd0ff'],nebI:0.45,hemiSky:0xb8b0ff,hemiGround:0x40388a,hemiI:0.5,sunI:0.42,sunCol:0xb0b8ff,sunDir:[-0.35,0.76,0.5],
      glowCol:0xa0c0ff,sunGlow:0.45,eq:0.88,vig:0.55,grade:{shadow:[0.86,0.9,1.2],high:[1.04,0.99,1.08]}},
    /* the encore: everything that can be lit is lit */
    {sky:['#150a40','#52219a','#ff5fae'],fog:0x4a2090,stars:0.9,shoot:1,cloud:0,neb:['#ff4fa8','#ffe14d'],nebI:0.5,spokes:0.9,hemiSky:0xf0d0ff,hemiGround:0x6a48b0,hemiI:0.58,sunI:0.5,sunCol:0xffc0f0,sunDir:[-0.45,0.68,0.5],
      glowCol:0xff9ae0,sunGlow:0.9,eq:1,lit:true,bloom:1.1,grade:{shadow:[0.92,0.88,1.16],high:[1.08,0.98,1.04]}}],
  /* The far view. Behind the street a dance floor runs to the horizon, dark squares and lit ones; on it stand speakers
     the size of tower blocks, tower blocks made of cassettes, records turning on walls; beyond them all the equaliser
     rises out of the floor and falls back, four times a second, in time with the tune. Stage lights lean across it,
     notes float up, confetti comes down, and the glitter ball hangs over everything. */
  scenery(S,R){
    const W=S.W, far=S.far, gf=S.glowFar, k=TH.eq||0.5, lit=!!TH.lit, night=(TH.stars||0)>0.3, base=1.5, P=w32Party;
    const dim=(c,t)=>mixc('#17123f',c,clamp(t,0,1));
    far.push([-70,base-9,-112,W+140,9,105.9,'#191446']);
    for(let i=0;i*6<W+132;i++) for(let j=0;j<17;j++){ const x=-66+i*6, z=-12-j*6;
      if((i+j)&1) far.push([x,base,z,6,0.04,6,'#251d64']);
      if(R()<0.04+0.08*k) gf.push([x+0.5,base+0.05,z+0.5,5,0.04,5,dim(pick(R,P),0.3+0.55*k)]); }
    /* the equaliser: every bar is one tall mesh that slides up through the floor and back */
    const bars=[], eg=geo('boomEq'+Math.round(k*100),()=>w32dEqBar(k),1);
    for(let x=-58;x<W+58;x+=4.6){ const m=new T.Mesh(eg,MAT.glow); m.position.set(x,base-18,-90); world.add(m); bars.push({m,x}); }
    critters.push({tick(dt,time){ const bt=time*2, n=Math.floor(bt*2), f=bt*2-n;
      for(let i=0;i<bars.length;i++){ const q=bars[i]; if(Math.abs(q.x-camX)>80) continue;
        const a=w32Hash(i*3.17+n*1.31), b=w32Hash(i*3.17+(n-1)*1.31), w=0.6+0.4*Math.sin(i*0.5+bt*0.7);
        const lv=Math.max((0.25+0.75*a)*(1-0.5*f),(0.25+0.75*b)*0.5*(1-f))*w*(n%2?0.85:1.1);
        q.m.position.y=base-21.3+Math.min(1,lv)*20; } }});
    /* the skyline: speakers as big as tower blocks, dim with distance */
    for(let x=-54;x<W+54;x+=16+R()*13){ const z=-62-R()*16, w=10+R()*7, n=2+((R()*3)|0), c=pick(R,['#2b2170','#33267e','#261c62']), g=dim(pick(R,P),0.25+0.45*k); let y=base;
      for(let i=0;i<n;i++){ const hh=w*(0.85+R()*0.25); w32fHouse(far,gf,x,y,z,w,hh,c,g); y+=hh; } }
    /* the middle distance: tower blocks made of cassettes, and stacks of speakers */
    for(let x=-44;x<W+44;x+=14+R()*11){ const z=-28-R()*16;
      if(R()<0.55){ const w=9+R()*4, n=2+((R()*4)|0); let y=base;
        for(let i=0;i<n;i++){ w32fCassette(far,gf,x,y,z,w,pick(R,['#5a48c8','#c8409a','#2f9ab8','#d9902e','#4a3aa8']),dim(i%2?'#ffe9a0':'#9ff0ff',0.45+0.55*k)); y+=w*0.62; }
        if(night) gf.push([x-0.2,y,z,0.4,1.4+R()*2,0.4,'#ff4f7b']); }
      else { const w=6+R()*3, n=2+((R()*2)|0), c=pick(R,['#4a3aa8','#5a2f9a','#3a3090']), g=dim(pick(R,P),0.45+0.55*k); let y=base;
        for(let i=0;i<n;i++){ const hh=w*(0.9+R()*0.2); w32fHouse(far,gf,x,y,z,w,hh,c,g); y+=hh; } } }
    /* the far side of the street: small stacks, walls with a record turning on each, cassettes, lamps */
    const recs=[];
    for(let x=-18;x<W+18;x+=9+R()*8){ const z=-9-R()*5, t=R();
      if(t<0.3){ const w=3.6+R()*1.6, n=2+((R()*2)|0), c=pick(R,['#6a52e0','#d04aa0','#3a3090','#2fa8c0']), g=dim(pick(R,P),0.55+0.45*k); let y=base;
        for(let i=0;i<n;i++){ w32fHouse(far,gf,x,y,z,w,w,c,g); y+=w; } }
      else if(t<0.55){ const hh=7+R()*2; far.push([x-4,base,z-0.6,8,hh,1.2,pick(R,['#3a3090','#4a2f8a','#2c2a78'])],[x-4.3,base+hh,z-0.8,8.6,0.4,1.6,'#6a5fd0']);
        const m=new T.Mesh(geo('w32dDisc',w32dDisc,0.4),MAT.vox); m.position.set(x,base+hh*0.55,z+0.85); world.add(m); recs.push({m,sp:(0.8+R()*1.2)*(R()<0.5?1:-1)}); }
      else if(t<0.75) w32fCassette(far,gf,x,base,z,6.5+R()*2,pick(R,['#5a48c8','#c8409a','#2f9ab8','#d9902e']),dim('#ffe9a0',0.5+0.5*k));
      else { const c=pick(R,P); far.push([x-0.2,base,z-0.2,0.4,6.5,0.4,'#2c2466'],[x-0.2,base+6.3,z-0.2,1.6,0.4,0.4,'#2c2466']); gf.push([x+0.8,base+5.2,z-0.45,1.2,1.1,0.9,dim(c,0.6+0.4*k)]);
        if(night) lamps.push({x:x+1.4,y:base+5.6,z:z+0.6,col:c,power:1.2,reach:9}); } }
    if(recs.length) critters.push({tick(dt,time){ for(const q of recs) q.m.rotation.z=time*q.sp; }});
    /* stage lights */
    for(let x=6;x<W;x+=15+R()*12) S.addShaft(x,base,-10-R()*8,2.4+R()*2,15+R()*6,dim(pick(R,P),0.5+0.5*k),(R()<0.5?-1:1)*(0.2+R()*0.3));
    if(TH.cloud) for(let x=-50;x<W+50;x+=18+R()*16) S.addCloud(x,11+R()*7,-40-R()*40,R,mixc(TH.cloudCol||'#ffffff','#ffffff',0.3));
    /* the glitter ball: a moon with a face, tiled round the rim with little mirrors, hung on a wire */
    skyDisc(TH.disc,null,14.5,1.1);
    { const fb=[], fc=['#ffffff','#c9d6ff','#ff9ae0','#9ff0ff','#ffe9a0','#aeb8e6'];
      for(let i=-4;i<4;i++) for(let j=-4;j<4;j++){ const cx=i+0.5, cy=j+0.5; if(Math.abs(cx)+Math.abs(cy)>5.2||((i+j)&1)) continue; if(Math.abs(cx)<2.8&&cy>-2.6&&cy<2) continue; fb.push([i+0.12,j+0.12,1.02,0.76,0.76,0.08,pick(R,fc)]); }
      fb.push([-0.15,4,0.3,0.3,10,0.3,'#c9d2e2']);
      const mm=new T.MeshBasicMaterial({vertexColors:true,fog:false,opacity:0.5}); mm.userData.tmp=true;
      if(sunMesh) sunMesh.add(new T.Mesh(tmpGeo(voxGeo(fb,1.1)),mm)); }
    /* confetti, near and far; at night a few sparks hang in the air as well */
    S.addWeather('confetti',{n:lit?170:80,cols:P.concat(['#ffffff'])}); S.addWeather('confetti',{n:lit?18:9,z:6,size:[0.3,0.2],box:[46,18,4],cols:P});
    if(night) S.addWeather('star',{n:40,cols:['#ffffff','#ff9ae0','#9ff0ff'],box:[52,20,10],z:-9});
    /* notes that float up from the street behind the lane */
    const fl=[];
    for(let i=0;i<Math.ceil(W/15);i++){ const c=pick(R,P), m=new T.Mesh(geo('boomFx'+c,()=>w32dNoteFx(c)),MAT.glow); world.add(m); fl.push({m,x:R()*W,z:-1.8-R()*3.4,ph:R(),sp:0.1+R()*0.08,s:0.5+R()*0.4}); }
    critters.push({tick(dt,time){ for(const q of fl){ const u=(time*q.sp+q.ph)%1, on=Math.abs(q.x-camX)<40; q.m.visible=on; if(!on) continue;
      q.m.position.set(q.x+Math.sin(time*1.1+q.ph*40)*0.7,2.4+u*8,q.z); q.m.rotation.z=Math.sin(time*2+q.ph*20)*0.3; q.m.scale.setScalar(Math.max(0.01,q.s*Math.sin(u*Math.PI))); } }});
    /* the speakers that blow: a cone on the face of each box, thumping on the beat, and a glow on the side the air comes from */
    const cones=[];
    for(const q of (S.L.blow||[])){ const x=q[0], y=q[1], d=q[2];
      S.near.push([x*8+2,y*8+3,8.04,12,10,0.3,'#1c1233'],[x*8+3.5,y*8+1.5,8.04,9,13,0.3,'#1c1233']);
      const m=new T.Mesh(geo('w32dCone',w32dCone),MAT.glow); m.position.set(x+1,y+1,1.05); world.add(m); cones.push(m);
      S.glow.push([d>0?(x+2)*8:x*8-0.4,y*8+3,-5,0.4,10,10,'#ff9ae0']); }
    if(cones.length) critters.push({tick(dt,time){ const f=(time*2)%1, s=1+0.14*Math.max(0,1-f*3); for(const m of cones) m.scale.set(s,s,1); }});
    /* the speakers in the floor that thump the air up: a cabinet face under the spout, its cone kicking with the thump */
    const thumps=[];
    for(const q of (S.L.thump||[])){ const x=q[0], y=q[1];
      S.near.push([x*8-4,y*8-8,8.02,16,8,0.4,'#1c1233'],[x*8-4,y*8-0.6,8.06,16,0.6,0.4,'#6a5fd0']);
      const m=new T.Mesh(geo('w32dCone',w32dCone),MAT.glow); m.position.set(x+0.5,y-0.5,1.06); m.scale.set(0.8,0.8,1); world.add(m); thumps.push({m,q});
      S.glow.push([x*8+1,y*8,-6,6,0.3,4,'#ff9ae0']); }
    if(thumps.length) critters.push({tick(dt,time){ for(const o of thumps){ const g=geysers.find(z=>Math.abs(z.x-o.q[0]-0.5)<0.1&&z.y===o.q[1]), on=g?g.on:0, s=0.8+0.25*on; o.m.scale.set(s,s,1); } }});
  },
  /* on the pavement: black keys along the front lip, a chequer of dance floor behind the lane, and what a street party
     leaves standing about: speaker stacks, note lamps, cassettes, boomboxes, neon, balloons, crates of records, drums */
  decor(S,D,R){
    const r=R(), y=D.ty*8, x8=D.x*8, night=(TH.stars||0)>0.3, k=TH.eq||0.5, P=w32Party;
    if(D.wet) return;
    const m7=((D.x%7)+7)%7; if(m7!==2&&m7!==6) S.near.push([x8+2.4,y,9.2,3.2,0.55,3.1,'#1c1233']);
    S.near.push([x8,y,((D.x+D.ty)&1)?-22:-34,8,0.1,10,'#3a2f80']);
    if(R()<0.05+0.1*k) S.glow.push([x8+0.6,y+0.1,R()<0.5?-21.4:-33.4,6.8,0.08,8.8,mixc('#2a2068',pick(R,P),0.45+0.55*k)]);
    if(r<0.05&&D.free(6)&&D.open) put(S.near,w32dStack(R),D.jx(),y,D.zb(2.8,4.8));
    else if(r<0.1&&D.free(4)&&D.open){ const x=D.jx(), z=D.zb(1.7,4.6), c=pick(R,P); put(S.near,w32dLamp(),x,y,z); S.glow.push([x+1.4,y+8.2,z-1.1,3,2.4,2.2,c]);
      if(night) lamps.push({x:x/8+0.3,y:D.ty+1.2,z:z/8+0.4,col:c,power:1.3,reach:8}); }
    else if(r<0.14&&D.free(3)&&D.open) put(S.near,w32dTape(pick(R,['#5a48c8','#c8409a','#2f9ab8','#d9902e'])),D.jx(),y,D.zb(2.2,5));
    else if(r<0.19&&D.free(3)&&D.open) put(S.near,w32dBox(pick(R,['#7a5cf0','#ff4fa8','#2fb8c8','#ffb02e'])),D.jx(),y,D.zb(1.9,5));
    else if(r<0.24&&D.free(5)&&D.open){ const x=D.jx(), z=D.zb(3,5.2), c=pick(R,P); put(S.near,w32dNeon(),x,y,z);
      for(const b of w32dNeonG((R()*4)|0,c)) S.glow.push([b[0]+x,b[1]+y,b[2]+z,b[3],b[4],b[5],b[6]]);
      if(night&&R()<0.6) lamps.push({x:x/8,y:D.ty+1.2,z:z/8+0.5,col:c,power:1.1,reach:7}); }
    else if(r<0.3&&D.free(5)&&D.open) put(S.flora,w32dBalloons(R),D.jx(),y,D.zb(1.6,5),0.45);
    else if(r<0.37&&D.free(2)&&D.open) put(S.near,scaled(w32dSpeaker(pick(R,['#7a5cf0','#d04aa0','#3a3090','#2fa8c0']),pick(R,P)),0.7),D.jx(),y,D.zb(1.5,5.2));
    else if(r<0.44) put(S.near,w32dCrate(),D.jx(),y,D.zb(1.4,5.2));
    else if(r<0.5) put(S.near,w32dDrum(pick(R,['#ff8f3c','#ff4fa8','#3fd0e0'])),D.jx(),y,D.zb(1.3,5.2));
    if(R()<0.16) S.near.push([D.jx(),y,D.zf(),0.9,0.3,0.7,pick(R,P)]);
  }
};

/* ---------- things the levels are built from ---------- */
/* a laser that keeps time: on while the blocks of that colour are solid, and drawn in that colour */
function w32Lz(B,x,y,dir,len,sw){ return B.laser(x,y,dir,len,2,0,{sw,col:sw==='red'?'#ff4f7b':'#4d96ff'}); }
/* a speaker that blows: a box two by two with its foot at (x,y), and the air it pushes `len` tiles to one side.
   A push of 11 cannot be walked into from a standstill, only run into; whoever keeps moving hardly feels it. */
function w32Blow(B,x,y,dir,len,hgt){ hgt=hgt||3; B.fill(x,y,x+1,y+1,HARD);
  if(dir>0) B.wind(x+2,y,x+1+len,y+hgt-1,11,0); else B.wind(x-len,y,x-1,y+hgt-1,-11,0);
  (B.L.blow=B.L.blow||[]).push([x,y,dir]); return B; }
/* the walls of a secret room from x0 to x1, and the solid ground that shuts it off from the hut */
function w32Hut(B,x0,x1,top){ return B.fill(x0-4,2,x0-1,top,GROUND).ground(x0,x1).fill(x0,2,x0,top,HARD).fill(x1,2,x1,top,HARD); }
/* A speaker in the floor that thumps a column of air `h` tiles up on every other change of the beat: as the blue
   blocks come ('blue') or as the red ones do ('red'). The column holds whoever is in it at its top until it drops.
   It stands on a hard block at (x, y-1). The level must keep a beat of 2. */
function w32Thump(B,x,y,h,col){ B.fill(x,y-1,x,y-1,HARD).geyser(x,y,h,4,col==='red'?2:0);
  (B.L.thump=B.L.thump||[]).push([x,y]); return B; }
/* A street that speeds up: the beat is quicker the further along the hero is. `steps` is a list of [x, period], from
   the left; the period in force is that of the last step he is past. Read afresh every time the clock asks, so it is
   always the hero's place now that counts. */
function w32Tempo(B,steps){ Object.defineProperty(B.L,'beat',{configurable:true,enumerable:true,
  get(){ const x=typeof player!=='undefined'&&player?player.x:0; let p=steps[0][1]; for(const q of steps) if(x>=q[0]) p=q[1]; return p; }}); return B; }

/* ---------- the levels ---------- */
/* 32-1: Soundcheck Street, at magic hour. The street shows what it is made of, one thing at a time and each one
   harder the second time: blocks to watch the beat by, a bridge of colours with posts and one without, a line of
   drums over the bass, amps overhead, and the first speaker in the floor, which thumps the hero up over a wall.
   Drops: over the posted bridge; high over the middle drum; on the ledge the speaker in the green room reaches. */
function w32l1(){
  const B=LevelBuilder(260,'boom');
  B.room(0,228).room(233,259,0,15,true).beat(2);
  B.ground(0,40).ground(52,71).ground(91,138).ground(151,228);
  B.coins(6,3,3).row(10,5,'?M?').enemy('boomtick',17);
  B.sign(21,'Red and blue swap on the beat. Three ticks, then over they go.');
  B.row(24,4,'RR').row(27,4,'UU').coins(24,6,2).coins(27,6,2);
  /* for Pogo: a slab of keyboard seven up */
  B.row(32,8,'==').coins(32,9,2);
  /* the first bridge: red, a post, blue, a post, red */
  B.row(41,2,'RRR').fill(44,0,44,2,HARD).row(45,2,'UUU').fill(48,0,48,2,HARD).row(49,2,'RRR');
  B.coins(41,4,3).coins(49,4,3).drop(46,6);
  B.row(56,5,'B?B').enemy('boomnote',61,2,{hop:2}).enemy('boomtick',66);
  /* the drum line: three pairs of drums in the bass, and a drop for a high bounce off the middle one */
  B.sign(69,'Drums! Hold {jump} as you land on one to bounce high.');
  B.fill(74,0,75,0,HARD).row(74,1,'JJ').fill(80,0,81,0,HARD).row(80,1,'JJ').fill(86,0,87,0,HARD).row(86,1,'JJ');
  B.coins(76,6,4).coins(82,6,4).drop(80,9);
  B.sign(93,'An amp drops when you walk under it. Let it fall, then pass. Its top is safe.');
  B.enemy('boomamp',98,7).enemy('boomamp',103,8);
  /* for Blorp: a lone pillar with coins on top */
  B.fill(108,2,108,11,HARD).coins(108,12,1);
  /* the first speaker in the floor, and a wall only it gets you over */
  B.sign(111,'A speaker in the floor thumps the air up on the beat. Ride it up, then jump off the top.');
  w32Thump(B,115,2,8,'blue'); B.coinCol(115,4,5).fill(118,2,119,9,HARD).coins(118,10,2);
  B.checkpoint(124).row(128,5,'?M?').enemy('boomtick',134);
  /* a bridge with no posts */
  B.sign(136,'No posts now. Hop as the ticks end, and land on the new colour.');
  B.row(139,2,'RRRRUUUURRRR').coins(139,4,4).coins(143,4,4).coins(147,4,4);
  B.enemy('boomnote',156,2,{hop:3});
  /* tape that runs against you, with a record rolling along it */
  B.conveyor(162,171,1,-1).enemy('saw',163,2.5,{rx:7,sp:1.3}).coins(164,5,4);
  /* for Tumble: a speaker cabinet with a cracked back, full of coins */
  B.fill(174,2,178,4,HARD).clear(175,2,177,3).cracked(174,2,174,3).coinBox(175,2,177,3);
  B.row(181,5,'B?B').row(182,9,'I');
  B.warp(186,2,'in').enemy('fizzle',190).warp(194,3,'out',true);
  B.stairs(198,6).fill(204,2,204,7,HARD);
  B.goal(210);
  /* the green room: a speaker in the floor, and the drop on the ledge it throws you to */
  w32Hut(B,233,259,15);
  B.warp(235,2,'in',true).coinBox(239,3,241,4).row(244,5,'?L?');
  w32Thump(B,249,2,8,'red'); B.row(250,10,'====').drop(252,11).coins(250,11,2).coins(253,11,1);
  B.warp(255,2,'out');
  return B.L;
}
/* 32-2: The Drum Line, as night falls. The band has left its drums all down the street, and they are the floor now:
   a long line of them over the bass, a drum with a red lid over it that stops a high bounce until the lid goes, a
   microphone cable to swing on between two drums, and a blue ledge in mid-air that only a drum reaches, there for a
   bar and gone. Backstage, through the stage door, a drum kit.
   Drops: over the first drum line; on top of the blue ledge; on the high shelf backstage. */
function w32l2(){
  const B=LevelBuilder(266,'boom');
  B.room(0,236).room(241,265,0,15,true).beat(2);
  B.ground(0,34).ground(65,115).ground(144,159).ground(177,236);
  B.coins(6,3,3).row(10,5,'?M?').enemy('boomnote',17,2,{hop:2}).enemy('boomtick',25);
  /* the drum line: five pairs of drums and nothing else over thirty tiles of bass */
  B.sign(29,'A whole drum line over the bass. Keep bouncing!');
  for(const x of [37,43,49,55,61]) B.fill(x,0,x+1,0,HARD).row(x,1,'JJ');
  B.arc(39,4,4).arc(45,4,4).arc(51,4,4).arc(57,4,4).drop(47,7);
  /* for Pogo: a slab of keyboard over the far end */
  B.row(68,8,'==').coins(68,9,2);
  B.row(71,5,'B?B').enemy('rammy',79).enemy('boomtick',86);
  /* a drum under a red lid, and a wall only a high bounce clears */
  B.sign(89,'A red lid stops a high bounce. Bounce while it is gone.');
  B.row(92,1,'JJ').row(92,7,'RR').fill(96,2,97,7,HARD).coins(96,8,2);
  B.checkpoint(104).row(108,5,'?M?').enemy('boomnote',112,2,{hop:2});
  /* two drums with a microphone cable to swing on between them */
  B.fill(118,0,119,0,HARD).row(118,1,'JJ').vine(126,13,6).coins(123,9,1).coins(129,9,1);
  B.fill(133,0,134,0,HARD).row(133,1,'JJ').fill(139,0,140,0,HARD).row(139,1,'JJ');
  B.sign(113,'Bounce up to the cable, swing, and let go toward the next drum.');
  B.enemy('stack',150).enemy('boomtick',155);
  /* a drum, and a blue ledge in mid-air that only a high bounce reaches; it is there for one bar in two */
  B.sign(157,'Land on the blue as it comes, and be off it before it goes.');
  B.fill(161,0,162,0,HARD).row(161,1,'JJ').row(166,6,'UUUU').drop(167,10).coins(166,8,4);
  B.row(181,5,'B?B').row(182,9,'I').enemy('boomtick',188).enemy('saw',192,2.5,{rx:6,sp:1.2}).conveyor(191,199,1,1);
  /* for Rocko: coins on a bed of spikes; for Nutmeg: a Spikit pacing a shelf of coins */
  B.spikes(203,207).coins(203,3,5);
  B.row(211,6,'======').coins(211,7,6).enemy('spikit',214,7);
  B.door(198,2,'bk');
  B.goal(218);
  /* backstage: a drum kit, and the drop on the shelf over the bass drum */
  w32Hut(B,241,265,15);
  B.door(244,2,'bk').coinBox(247,3,249,4).row(252,1,'J').row(255,1,'J').row(258,1,'JJ');
  B.row(256,9,'=====').drop(258,10).coins(256,10,2).coins(260,10,1);
  return B.L;
}
/* 32-3: The Thump Stacks, at night. Speaker stacks as tall as houses with the bass between them, and the speakers
   in the floor are the only way up: wait on a post for yours to thump, ride it to the roofs, and cross a bridge of
   colours strung between the stacks in mid-air. Speakers blow along the street; microphones hover and shoot.
   Drops: in the first thump's column; on a shelf at the very top, over the high roof; in the speaker shop. */
function w32l3(){
  const B=LevelBuilder(266,'boom',20);
  B.room(0,236).room(241,265,0,19,true).beat(2);
  B.ground(0,32).fill(34,0,44,9,GROUND).fill(51,0,53,5,HARD).fill(58,0,70,11,GROUND).ground(71,113).fill(117,0,119,2,HARD).fill(137,0,150,9,GROUND).ground(151,236);
  B.coins(6,3,3).row(10,5,'?M?').enemy('boomtick',17);
  B.sign(22,'Speakers in the floor thump on every other bar. Wait for yours, and ride it up.');
  w32Thump(B,30,2,8,'blue'); B.coinCol(30,5,4);
  /* the first stack, an amp on its roof, then a post in the bass with a speaker of its own */
  B.enemy('boomamp',40,14).coins(36,11,3);
  w32Thump(B,52,6,8,'red'); B.drop(52,12);
  B.enemy('boomnote',64,12,{hop:2}).coins(60,13,3);
  /* for Pogo: a slab of keyboard over the second stack */
  B.row(67,18,'==').coins(67,19,2);
  B.row(75,5,'B?B').enemy('boomtick',80);
  B.sign(83,'Speakers blow too. Keep running into the wind.');
  w32Blow(B,94,2,-1,8); B.coins(87,3,5).enemy('drone',99,6,{ry:2});
  B.checkpoint(104).row(108,5,'?M?');
  /* a bridge of colours in mid-air, between a speaker on a post and the next stack */
  B.sign(112,'Up with the blue, then across on the beat.');
  w32Thump(B,118,3,7,'blue'); B.row(122,9,'UUU').row(127,9,'RRR').row(132,9,'UUU');
  B.coins(122,11,3).coins(127,11,3).coins(132,11,3);
  /* on the high roof, a speaker that throws you to the very top */
  w32Thump(B,145,10,7,'red'); B.row(146,17,'===').drop(148,18).coins(146,18,2).enemy('boomtick',141,10);
  B.enemy('drone',160,6,{ry:2}).enemy('boomtick',166).enemy('boomamp',172,7).enemy('boomamp',177,8);
  /* a wall only a thump gets you over */
  w32Thump(B,183,2,9,'blue'); B.fill(186,2,187,10,HARD).coins(186,11,2);
  /* for Blorp: a lone pillar; for Tumble: a cracked cabinet */
  B.fill(194,2,194,13,HARD).coins(194,14,1);
  B.fill(198,2,201,4,HARD).clear(199,2,201,3).cracked(198,2,198,3).coinBox(199,2,200,3).row(197,8,'I');
  B.warp(205,2,'in').warp(212,3,'out',true);
  B.goal(218);
  /* the speaker shop: two speakers in the floor, one up to a shelf, the shelf up to the drop */
  w32Hut(B,241,265,19);
  B.warp(243,2,'in',true).coinBox(247,3,249,4);
  w32Thump(B,252,2,6,'blue'); B.row(253,7,'====').coins(253,8,2);
  w32Thump(B,256,8,6,'red'); B.row(257,13,'===').drop(258,14);
  B.warp(261,2,'out');
  return B.L;
}
/* 32-4: The Tempo Run, in the small hours. A street that speeds up: the beat is a change every two seconds at the
   start, quicker past the first bridge and quicker still near the end, and the metronomes, the notes and the stage
   lights all speed up with it. Bridges of colour with no posts at every tempo, a rise and fall of colours over the
   bass, tape that runs against you, and a beam along the floor to be run past.
   Drops: over the rise and fall; at the top of the stairs on the beat; in the rehearsal room. */
function w32l4(){
  const B=LevelBuilder(270,'boom');
  B.room(0,238).room(243,269,0,15,true);
  w32Tempo(B,[[0,2],[96,1.7],[170,1.4]]);
  B.ground(0,34).ground(47,80).ground(96,124).ground(141,174).ground(190,238);
  B.coins(6,3,3).row(10,5,'?M?').enemy('boomtick',16);
  B.sign(20,'This street speeds up as you go. Listen to the ticks!');
  /* for Blorp: a lone pillar behind the start, with nothing to kick off but itself */
  B.fill(1,2,1,12,HARD).coins(1,13,1);
  B.row(35,2,'RRRUUURRRUUU').coins(35,4,3).coins(38,4,3).coins(41,4,3).coins(44,4,3);
  B.row(51,5,'B?B').enemy('boomnote',56,2,{hop:2});
  /* two stage lights to step between */
  w32Lz(B,61,8,'d',6,'red'); w32Lz(B,65,8,'d',6,'blue'); B.coins(62,3,2).coins(66,3,2);
  B.conveyor(70,78,1,-1).enemy('saw',71,2.5,{rx:6,sp:1.4}).coins(72,5,4);
  /* a rise and fall of colours over the bass */
  B.row(81,2,'UUU').row(84,3,'RRR').row(87,4,'UUU').row(90,3,'RRR').row(93,2,'UUU').drop(88,8);
  B.checkpoint(100).row(104,5,'?M?').enemy('boomtick',110).enemy('boomnote',116,2,{hop:2});
  B.sign(120,'Quicker now.');
  B.row(125,2,'RRRRUUUURRRRUUUU').coins(125,4,4).coins(133,4,4);
  /* the beam along the floor */
  B.sign(142,'When the beam on the floor goes out, run.');
  B.laser(145,2,'r',6,2,0,{sw:'red',col:'#ff4f7b'}).fill(152,2,152,2,HARD).coins(147,3,4);
  /* stairs on the beat to a slab with a drop */
  B.row(155,4,'RR').row(158,6,'UU').row(161,8,'RR').row(164,10,'===').drop(165,11).coins(155,6,2).coins(158,8,2);
  B.enemy('boomtick',168);
  B.sign(171,'Quicker still!');
  B.row(175,2,'RRRUUURRRUUURRR').coins(175,4,3).coins(181,4,3).coins(187,4,3);
  B.row(194,5,'B?B').row(195,9,'I').enemy('boomtick',199).enemy('boomnote',204,2,{hop:2});
  B.warp(207,2,'in').warp(212,3,'out',true);
  /* for Nutmeg: a Spikit on a shelf of coins */
  B.row(212,6,'=====').coins(212,7,5).enemy('spikit',214,7);
  B.goal(220);
  /* the rehearsal room: stairs on the beat to the drop */
  w32Hut(B,243,269,15);
  B.warp(245,2,'in',true).coinBox(248,3,249,4);
  B.row(251,4,'RRR').row(254,6,'UUU').row(257,8,'RRR').row(260,10,'===').drop(261,11).coins(251,6,3).coins(254,8,3);
  B.warp(265,2,'out');
  return B.L;
}
/* 32-5: The Rooftop Gig, the encore, with every light in the street on. Across the roofs to the stage: stage lights
   that shine down in time with the blocks, a speaker that thumps the hero onto a high roof, a bridge of colours in
   mid-air, a microphone cable to swing on over the bass, a row of four lights, the beam along the floor, drums and
   both colours over the widest pit, and a last thump up onto the stage itself.
   Drops: over the drums and colours; on the lighting rig over the stage; in the encore room. */
function w32l5(){
  const B=LevelBuilder(282,'boom',18);
  B.room(0,242).room(247,281,0,17,true).beat(2);
  B.ground(0,30).ground(42,68).fill(69,0,70,9,HARD).fill(83,0,90,9,GROUND).ground(105,147).ground(170,242);
  B.coins(6,3,3).row(10,5,'?M?').enemy('boomtick',17);
  B.sign(14,'The rooftop gig! The stage lights keep the beat: red light while red is solid.');
  w32Lz(B,22,10,'d',8,'red'); w32Lz(B,26,10,'d',8,'blue'); B.coins(23,3,2).coins(27,3,2);
  B.row(31,2,'RRR').fill(34,0,34,2,HARD).row(35,2,'UUU').fill(38,0,38,2,HARD).row(39,2,'RRR');
  B.coins(31,4,3).coins(35,4,3).coins(39,4,3);
  B.row(46,5,'B?B').enemy('boomnote',51,2,{hop:2}).enemy('drone',57,6,{ry:2});
  /* a thump up onto the high roof, and a bridge of colours in mid-air off the end of it */
  w32Thump(B,65,2,8,'red'); B.coinCol(65,5,4);
  B.row(71,9,'UUUURRRRUUUU').coins(71,11,4).coins(75,11,4).coins(79,11,4);
  /* for Pogo: a slab of keyboard over the roof */
  B.row(85,16,'==').coins(85,17,2);
  /* a microphone cable over the bass, and the street below */
  B.sign(87,'Swing on the cable, and let go over the street.',10);
  B.vine(97,15,6).coins(95,8,5);
  B.checkpoint(108).row(112,5,'?M?').enemy('boomtick',117);
  /* four lights in a row */
  B.sign(120,'Four lights. Step through with the beat.');
  w32Lz(B,123,9,'d',7,'red'); w32Lz(B,127,9,'d',7,'blue'); w32Lz(B,131,9,'d',7,'red'); w32Lz(B,135,9,'d',7,'blue');
  B.coins(124,3,2).coins(128,3,2).coins(132,3,2);
  /* the beam along the floor */
  B.laser(138,2,'r',6,2,0,{sw:'blue',col:'#4d96ff'}).fill(145,2,145,2,HARD).coins(140,3,4);
  /* drums and colours over the widest pit */
  B.fill(150,0,151,0,HARD).row(150,1,'JJ').row(155,4,'RRRUUU').fill(161,0,161,4,HARD).fill(165,0,166,0,HARD).row(165,1,'JJ');
  B.coins(155,6,3).coins(158,6,3).drop(158,9);
  /* the stage: a thump up on to it, and another up to the lighting rig */
  B.enemy('boomnote',172,2,{hop:2});
  w32Thump(B,177,2,9,'blue'); B.fill(180,2,194,10,GROUND).coinCol(177,5,4);
  w32Thump(B,186,11,5,'red'); B.row(188,15,'===').drop(189,16).coins(188,16,1).coins(190,16,1);
  B.enemy('boomtick',191,11);
  /* for Blorp: a lone pillar; for Rocko: coins on spikes */
  B.fill(199,2,199,13,HARD).coins(199,14,1);
  B.spikes(202,204).coins(202,3,3).row(203,9,'L');
  B.warp(208,2,'in').enemy('fizzle',212).warp(216,3,'out',true);
  B.goal(224);
  /* the encore room: a drum, a light and a thump, and the drop on the high ledge */
  w32Hut(B,247,281,17);
  B.warp(249,2,'in',true).coinBox(252,3,254,4).row(257,1,'JJ');
  w32Lz(B,262,10,'d',8,'red');
  w32Thump(B,267,2,8,'blue'); B.row(268,10,'====').drop(270,11).coins(268,11,2);
  B.warp(277,2,'out');
  return B.L;
}

/* ---------- the island on the map ---------- */
/* the giant boombox: its two cones are its eyes, its tape door its mouth */
function w32mpBox(){ const c='#7a5cf0', l='#a890ff', d='#4a35b0', k='#1c1233', s='#c9d2e2'; return [
  [-11,1,-4,22,12,8,c],[-11,12.4,-4,22,0.8,8.1,l],[-11,1,4,22,0.8,0.2,d],[-10,0,-3,3,1,6,k],[7,0,-3,3,1,6,k],
  [-9.6,2.6,4,7.2,7.2,0.3,k],[-8.8,1.8,4,5.6,8.8,0.3,k],[2.4,2.6,4,7.2,7.2,0.3,k],[3.2,1.8,4,5.6,8.8,0.3,k],
  [-1.8,2.4,4,3.6,3.4,0.3,'#fff3d6'],[-1.4,3,4.3,0.9,0.9,0.15,k],[0.5,3,4.3,0.9,0.9,0.15,k],[-1.8,6.4,4,3.6,1.2,0.3,k],
  [-1.6,8.4,4,0.9,0.9,0.4,'#ffe14d'],[-0.4,8.4,4,0.9,0.9,0.4,'#ff4f7b'],[0.8,8.4,4,0.9,0.9,0.4,'#3fe0c8'],[-1.8,10,4,3.6,1.6,0.3,s],
  [-8,13.2,-1,1.2,4,2,d],[6.8,13.2,-1,1.2,4,2,d],[-8,16.6,-1,16,1.2,2,l],[9.4,13.2,-3,0.5,9,0.5,s],[9.1,22,-3.3,1.1,1.1,1.1,'#ff4f7b']]; }
function w32mpBoxGlow(){ return [[-8.2,3.6,4.3,4.4,5.2,0.2,'#ff4fa8'],[-7,4.8,4.5,2,2.8,0.2,'#ffd0ec'],[3.8,3.6,4.3,4.4,5.2,0.2,'#3ff0e0'],[5,4.8,4.5,2,2.8,0.2,'#d6fffa'],
  [-1.6,6.7,4.3,0.5,0.6,0.1,'#7dffb0'],[-0.8,6.7,4.3,0.5,0.8,0.1,'#ffe14d'],[0,6.7,4.3,0.5,0.5,0.1,'#ff4f7b'],[0.8,6.7,4.3,0.5,0.7,0.1,'#7dffb0']]; }
defWorld({n:32,name:'Boombox Boulevard',theme:'boom',levels:[w32l1,w32l2,w32l3,w32l4,w32l5],
  map:{
    /* every third row is a keyboard, ivory and black; the rest is dance floor, with squares lit here and there */
    ground:(h,p,x,z)=>[x!==undefined&&((z%3)+3)%3===0?['#f4f0ff','#241d58']:p<0.14?['#ff4fa8','#3fd0e0']:p<0.26?['#ffd23e','#7a5cf0']:['#4a3aa8','#3a2c8c'],['#2c2466','#241d58']],
    scatter(M,c){ const r=c.r, P=w32Party;
      if(r<0.07&&c.clear(2.2)) M.put(M.land,w32dStack(c.R),c.x,c.y,c.z,0.55);
      else if(r<0.11) M.spin(M.part(w32dDiscFlat(),c.x,c.y+0.05,c.z,0.36),'y',1+c.r2*1.5);
      else if(r<0.17&&c.clear(1.6)){ const col=pick(c.R,P); M.put(M.land,w32dLamp(),c.x,c.y,c.z,0.6); M.glow.push([c.x+0.1,c.y+0.6,c.z-0.09,0.24,0.2,0.18,col]); if(c.r2<0.5) M.lamp(c.x+0.2,c.y+0.75,c.z+0.2,col,1.1,5); }
      else if(r<0.24) M.put(M.land,w32dTape(pick(c.R,['#5a48c8','#c8409a','#2f9ab8','#d9902e'])),c.x,c.y,c.z,0.55);
      else if(r<0.33) M.put(M.land,w32dBox(pick(c.R,['#7a5cf0','#ff4fa8','#2fb8c8','#ffb02e'])),c.x,c.y,c.z,0.5);
      else if(r<0.41) M.put(M.land,w32dSpeaker(pick(c.R,['#7a5cf0','#d04aa0','#2fa8c0']),pick(c.R,P)),c.x,c.y,c.z,0.5);
      else if(r<0.47) M.put(M.land,w32dDrum(pick(c.R,['#ff8f3c','#ff4fa8','#3fd0e0'])),c.x,c.y,c.z,0.7);
      if(r>0.88) M.mote({kind:0,x:c.x,y:c.y+0.3,z:c.z,col:pick(c.R,P),size:0.07,span:1.2+c.r2,rate:0.25+c.r2*0.2}); },
    /* the giant boombox, cones glowing, notes rising from it, and a record turning either side */
    landmark(M,x,y,z){ M.put(M.land,w32mpBox(),x,y,z,1); M.put(M.glow,w32mpBoxGlow(),x,y,z,1);
      for(let i=0;i<7;i++) M.mote({kind:0,x:x-1.2+i*0.4,y:y+1.7,z:z-0.1+(i%2)*0.3,col:w32Party[i%5],size:0.1,span:2.2+(i%3)*0.4,rate:0.26+i*0.03,ph:i*0.37});
      M.spin(M.part(w32dDiscFlat(),x-1.25,y+0.06,z+1.2,0.4),'y',1.6); M.spin(M.part(w32dDiscFlat(),x+1.25,y+0.06,z+1.2,0.4),'y',-1.9);
      M.lamp(x-0.75,y+0.8,z+1.1,0xff4fa8,1.4,6); M.lamp(x+0.75,y+0.8,z+1.1,0x3ff0e0,1.4,6); }
  }});
