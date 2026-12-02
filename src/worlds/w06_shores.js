/* ================= World 6: Sprinkle Shores ================= */
/* A sunny beach of pastel sand with sprinkles in it, where the Salty Coast begins: palm trees, striped beach huts,
   parasols and deckchairs, sandcastles, rock pools, ice-cream carts and a long pier with a pavilion at its end. The sea
   in the pits is real water, so a fall is only ever a swim, and Splosh, freed at the end of the Sunny Side, can show
   off. New here: doors (the beach huts), parasols to bounce on, pedalos that ride the waves, blowholes that blow
   bubbles to ride, beach balls to bounce between, and a tide that comes in. From a hazy morning in 6-1, through noon,
   a breezy afternoon and a pink sunset, to a moonlit night on the pier in 6-5. Its own creatures are Sandy, who hides
   as a sandcastle, and Gully the gull, who drops clams. */

/* ---------- the tune ---------- */
/* @song */
/* G major, a calypso. A steel pan (a triangle with a sine an octave up) carries the old tune, a marimba ripples the
   chords, a ukulele chops on the off-beats, the bass leans on the three-three-two, and congas, shaker and claps keep
   it rolling. The middle eight climbs through C and G to an A7 and comes home on D7. */
SONGS.shores=(()=>{
  const h='D6 . B5 D6 . B5 G5 .  B5 - . G5 - . D5 .  E6 . C6 E6 . C6 G5 .  C6 - . G5 - . E5 .  F#5 . A5 D6 . A5 F#5 .  A5 - . C6 - . A5 F#5 ';
  const a=h+'G5 . B5 D6 . G6 D6 .  B5 - - . D5 G5 B5 . ';
  const a2=h+'G5 B5 D6 G6 . D6 B5 .  G5 - - . F#5 G5 B5 D6 ';
  const b='E6 - - C6 E6 - G6 .  E6 . C6 . G5 - . .  D6 - - B5 D6 - G6 .  D6 . B5 . G5 - . .  C#6 - - A5 C#6 - E6 .  G6 . E6 . C#6 - A5 .  D6 . F#6 . A6 - F#6 .  D6 - C6 - A5 F#5 A5 C6 ';
  const a3=h+'G5 B5 D6 G6 . D6 B5 .  G5 - - . . D5 G5 B5 ';
  const ch='G G C C D D7 G G  G G C C D D7 G G7  C C G G A7 A7 D D7  G G C C D D7 G G';
  /* a soft answering line under the middle eight only, a sixth below the pan */
  const bar='. . . . . . . .  ', cb='G5 - - E5 G5 - - .  G5 - E5 - C5 - - .  F#5 - - D5 F#5 - - .  B4 - D5 - G5 - - .  E5 - - C#5 E5 - - .  E5 - C#5 - A4 - - .  F#5 - A5 - C6 - - .  A5 - - F#5 D5 - - . ';
  const A='kr r c kr . c b r ', Bp='kr r c krp . c b rp ', F='kr r c kr c c bp bp ', Fx='kr c c kr c c bx b ';
  const drums=(A+Bp).repeat(3)+A+F+(A+Bp).repeat(3)+A+Fx;
  return song({key:'G major',bpm:126,sw:0.06,ec:0.75,fb:0.26},
    [{w:'triangle',v:0.13,h:2,g:0.9,e:1,pan:-0.15},a+a2+b+a3],
    [{w:'sine',v:0.06,h:4,g:0.35,pan:0.32},musArp(ch,8,'. 3 5 . 3 5 . 3','G3')],
    [{w:'square',v:0.02,det:8,lp:[3.2,1.1],g:0.3,r:0.2,pan:0.18},musChord(ch,8,'. x . x x . x .','G3')],
    [{w:'sine',v:0.08,vib:10,a:0.03,s:0.6,g:0.95,e:1,pan:-0.3},bar.repeat(16)+cb+bar.repeat(8)],
    [{w:'triangle',v:0.26,g:0.85},musArp(ch,8,'1 - . 5 - . 1 .','E2')],
    [{dr:1,v:0.9},drums]);
})();
/* @endsong */

/* ---------- small helpers ---------- */
const w06Sprinkles=['#ff8fc7','#7fd8ff','#b58cff','#ffe14d','#7ee0a8','#ff7a59'];
const w06HutCols=[['#ff8fc7','#ffffff'],['#5fd0ff','#ffffff'],['#ffd23e','#ffffff'],['#7ee0a8','#ffffff'],['#b58cff','#ffffff'],['#ff7a59','#fff2d6']];
/* the highest solid tile under (x, y), for standing a pole on */
function w06Floor(x,y){ for(let k=y-1;k>=0;k--){ const t=tileAt(x,k); if(SOLID[t]||t===SEMI) return k+1; } return 1.3; }

/* ---------- models (eighths of a tile unless they say otherwise) ---------- */
/* a palm: a leaning ringed trunk, a shock of fronds and coconuts */
function w06dPalm(R){ const t='#c9975a',t2='#b07f48',g='#3fbf6a',g2='#62d98a', b=[]; let x=0;
  const n=6+((R()*3)|0), lean=(R()-0.5)*1.2;
  for(let i=0;i<n;i++){ b.push([x-1,i*3,-1,2,3,2,i%2?t:t2]); x+=lean*(i>1?0.6:0.2); }
  const top=n*3;
  for(const q of [[1,0],[-1,0],[0,1],[0,-1],[0.7,0.7],[-0.7,-0.7],[0.7,-0.7],[-0.7,0.7]]) for(let k=0;k<4;k++)
    b.push([x-1.2+q[0]*(1.5+k*2.5),top-0.4-k*k*0.5,-1.2+q[1]*(1.5+k*2.5),2.6,1,2.6,k%2?g:g2]);
  b.push([x-1.6,top,-1.6,3.2,1.4,3.2,g],[x-0.2,top-1.7,1,1.5,1.5,1.5,'#8a5a2b'],[x-1.7,top-1.5,-0.3,1.5,1.5,1.5,'#7a4a20']);
  return b; }
/* a striped beach parasol, and a deckchair in its shade */
function w06dParasol(c){ return [[-0.4,0,-0.4,0.8,11,0.8,'#fff2c2'],[-6,10,-6,12,1,12,c],[-4.5,11,-4.5,9,1,9,WHITE],[-3,12,-3,6,1,6,c],[-1.2,13,-1.2,2.4,0.8,2.4,WHITE],
  [-6.2,9.4,-6.2,1.4,0.8,12.4,WHITE],[4.8,9.4,-6.2,1.4,0.8,12.4,WHITE],[-1,9.4,5.4,2,0.8,0.8,WHITE]]; }
function w06dChair(c){ const k='#c9975a'; return [[-2.6,0,-1.4,0.5,2.2,0.5,k],[2.2,0,-1.4,0.5,1.4,0.5,k],[-2.6,0,1.2,0.5,2.2,0.5,k],[2.2,0,1.2,0.5,1.4,0.5,k],
  [-2.4,1.4,-1.2,4.8,0.3,2.6,c],[-2.8,1.6,-1.2,0.6,3.6,2.6,c],[-2.85,2.2,-1.25,0.3,0.6,2.7,WHITE],[-2.4,1.75,-1.25,4.6,0.3,0.2,WHITE],[-2.4,1.75,1.35,4.6,0.3,0.2,WHITE]]; }
/* a sandcastle with a pennant */
function w06dSandcastle(){ const s='#f0cf85',d='#d9b060'; return [[-4,0,-3,8,3,6,s],[-5,0,-4,2.4,5,2.4,s],[2.6,0,-4,2.4,5,2.4,s],[-5,0,1.6,2.4,5,2.4,s],[2.6,0,1.6,2.4,5,2.4,s],
  [-5,5,-4,0.8,0.8,0.8,d],[-3.4,5,-4,0.8,0.8,0.8,d],[2.6,5,-4,0.8,0.8,0.8,d],[4.2,5,-4,0.8,0.8,0.8,d],[-1.5,3,-1.5,3,3,3,s],[-0.2,6,-0.2,0.4,3.4,0.4,'#a5642f'],[0.2,7.8,-0.2,2.2,1.4,0.3,'#ff4f7b'],[-1,0,3,2,2,0.15,d]]; }
/* a bucket and spade */
function w06dBucket(c){ return [[-1.6,0,-1.6,3.2,3,3.2,c],[-1.9,2.6,-1.9,3.8,0.6,3.8,shade(c,1.15)],[-1.2,0.6,1.62,2.4,0.4,0.1,WHITE],[-1.7,3.2,-0.2,0.3,1.6,0.4,'#3a3a4a'],[1.4,3.2,-0.2,0.3,1.6,0.4,'#3a3a4a'],[-1.7,4.6,-0.2,3.4,0.3,0.4,'#3a3a4a'],
  [2.4,0,0.4,0.5,4.6,0.5,'#c9975a'],[2,0,0.2,1.3,1.6,0.9,'#ffe14d']]; }
function w06dBall(){ return [[-2,0,-2,4,4,4,WHITE],[-2.05,0,-0.7,4.1,4,1.4,'#ff4f7b'],[-0.7,0,-2.05,1.4,4,4.1,'#2fd6c3'],[-0.7,3.6,-0.7,1.4,0.5,1.4,'#ffe14d']]; }
function w06dStarfish(c){ return [[-2.2,0,-0.6,4.4,0.6,1.2,c],[-0.6,0,-2.2,1.2,0.6,4.4,c],[-0.9,0.3,-0.9,1.8,0.6,1.8,shade(c,1.15)]]; }
function w06dShell(c){ return [[-1.2,0,-1,2.4,1.2,2,c],[-0.8,1.2,-0.7,1.6,0.6,1.4,shade(c,1.12)],[-1.2,0.2,1,0.5,0.8,0.1,WHITE],[0.7,0.2,1,0.5,0.8,0.1,WHITE]]; }
/* a beach hut seen from the beach: striped boards, a peaked roof, a door */
function w06dCabin(c){ const w=WHITE, b=[[-6,0,-5,12,11,10,w],[-7,11,-6,14,1.4,12,c],[-5.5,12.4,-4.5,11,1.4,9,c],[-4,13.8,-3,8,1.4,6,c],[-2,0,5,4,7,0.3,shade(c,0.8)],[0.8,3.4,5.3,0.6,0.6,0.15,'#ffe14d']];
  for(let x=-6;x<6;x+=4) b.push([x,0,5,2,11,0.12,c]); return b; }
/* the front of a beach hut, for a door in the lane to stand in: it sits just behind the door, its face at z 0 */
function w06dHutFace(c,l){ const b=[[-10,0,-14,20,22,14,l],[-10.6,0,-14,0.6,22,14.2,shade(c,0.85)],[10,0,-14,0.6,22,14.2,shade(c,0.85)]];
  for(let x=-10;x<10;x+=4) b.push([x,0,0,2,22,0.15,c]);
  b.push([-12,22,-15,24,1.6,16,c],[-10,23.6,-14,20,1.6,14,shade(c,1.08)],[-7.5,25.2,-12,15,1.6,12,c],[-5,26.8,-10,10,1.6,10,shade(c,1.08)],[-2.5,28.4,-8,5,1.4,8,c],[-12,21.6,1,24,0.6,0.4,WHITE]);
  b.push([-8.6,16.6,0.1,3.2,3,0.2,'#bfeaff'],[5.4,16.6,0.1,3.2,3,0.2,'#bfeaff'],[-8.8,16.4,0.12,3.6,0.4,0.2,WHITE],[5.2,16.4,0.12,3.6,0.4,0.2,WHITE],[-11,0,-1,22,0.8,2,'#c9975a']);
  return b; }
function w06dBoard(c){ return [[-1.5,0,-0.5,3,11,1,c],[-1,11,-0.5,2,1.4,1,c],[-0.3,0,0.5,0.6,12,0.12,WHITE]]; }
function w06dDuneGrass(){ const g='#9bd95a',d='#7cc244'; return [[-1.8,0,0,0.8,3,0.8,d],[-0.5,0,0.3,0.8,4.4,0.8,g],[0.8,0,-0.2,0.8,3.4,0.8,d],[1.9,0,0.2,0.7,2.2,0.7,g]]; }
/* an ice-cream cart: a striped box on wheels with a parasol and three cones on the counter */
function w06dCart(){ const p='#ff8fc7',w=WHITE, b=[[-5,2,-3,10,6,6,w],[-5,2,3,10,6,0.2,p],[-5.05,4,-3.05,10.1,1,6.1,p],[-5.2,8,-3.2,10.4,0.6,6.4,'#7fd8ff'],[-4.6,0,-2.6,3,3,0.8,'#3a3a4a'],[1.6,0,-2.6,3,3,0.8,'#3a3a4a'],
  [-6.6,6,-0.4,1.6,0.6,0.8,'#c9975a'],[-0.3,8.6,-0.3,0.6,7,0.6,'#e8e0cc'],[-5,15,-5,10,1,10,p],[-3.6,16,-3.6,7.2,1,7.2,w],[-2,17,-2,4,0.8,4,p]];
  [['#fff2c2',-3.6],['#ff8fc7',-0.6],['#8a5a2b',2.4]].forEach(q=>b.push([q[1]+0.4,8.6,-0.6,1,1.4,1,'#e8b878'],[q[1],10,-1,1.8,1.6,1.8,q[0]]));
  return b; }
/* a lifebuoy on a post */
function w06dBuoy(){ const r='#ff4f4f'; return [[-0.5,0,-0.5,1,10,1,'#c9975a'],[-3,4,0.6,6,1.4,0.9,r],[-3,8.6,0.6,6,1.4,0.9,WHITE],[-3,5.4,0.6,1.4,3.2,0.9,WHITE],[1.6,5.4,0.6,1.4,3.2,0.9,r]]; }
/* a lamp post with a round globe, for the night */
function w06dLamp(){ const k='#4a5a8a'; return [[-0.5,0,-0.5,1,13,1,k],[-1.4,0,-1.4,2.8,1,2.8,k],[-1.2,12.6,-1.2,2.4,0.5,2.4,k],[-1.1,16.4,-1.1,2.2,0.5,2.2,k]]; }
/* the wooden posts under a pier, in tiles: one leg from the sea bed to a deck */
function w06dPiling(h,wet){ const b=[[-0.2,0,-0.2,0.4,h,0.4,'#9a7448'],[-0.22,h-0.5,-0.22,0.44,0.15,0.44,'#7a5a38']]; if(wet) b.push([-0.22,0.5,-0.22,0.44,0.5,0.44,'#5a7a6a']); return b; }
/* a rock with a hole in it that blows bubbles: sits round the foot of a bubble lift */
function w06dBlowhole(){ const r='#b8a890',d='#8f8068',l='#d8ccb4'; return [[-12,0,-6,6,5,10,r],[6,0,-6,6,5,10,r],[-12,0,-6,24,2.4,10,d],[-10,5,-4,4,2,7,l],[7,5,-4,4,1.6,7,l],[-6,2,-6,12,1,3,r],[-13,0,3,5,3,1,d],[8,0,3,5,3.4,1,d]]; }
/* the scalloped edge that hangs under a parasol block, and its pole: x is the block's left edge */
function w06dValance(w,c){ const b=[]; for(let i=0;i<w*2;i++) b.push([i*4,-1.6,-4,4,1.6,8.2,i%2?WHITE:c],[i*4+1,-2.4,-4,2,0.8,8.2,i%2?WHITE:c]); return b; }

/* far away, in whole tiles: islands, a lighthouse, the far pier and its pavilion, boats and gulls */
function w06fLighthouse(){ const b=[[-5,0,-4,10,2.2,8,'#9aa3b8'],[-3,2.2,-2.5,6,1.2,5,'#aab3c8']];
  for(let k=0;k<6;k++) b.push([-1.6+k*0.08,3.4+k*2,-1.6+k*0.08,3.2-k*0.16,2,3.2-k*0.16,k%2?'#ff4f7b':WHITE]);
  b.push([-1.9,15.4,-1.9,3.8,0.5,3.8,'#3a3a4a'],[-1.4,17.7,-1.4,2.8,0.9,2.8,'#ff4f7b'],[-0.3,18.6,-0.3,0.6,0.6,0.6,'#3a3a4a']); return b; }
function w06fPavilion(){ const w='#fff6ea',p='#ff8fc7',m='#7fd8ff'; return [[-5,0,-4,10,3.2,8,w],[-5.3,3.2,-4.3,10.6,0.4,8.6,p],[-3.6,3.6,-3,7.2,1.4,6,w],[-3.8,5,-3.2,7.6,0.3,6.4,m],[-2.6,5.3,-2.2,5.2,1,4.4,p],[-1.6,6.3,-1.4,3.2,0.8,2.8,shade(p,1.1)],[-0.6,7.1,-0.6,1.2,0.6,1.2,p],[-0.1,7.7,-0.1,0.2,1.2,0.2,'#3a3a4a'],[0.1,8.4,-0.05,0.8,0.5,0.1,'#ffe14d'],
  [-5.5,3.2,-4.5,0.5,1.6,0.5,m],[5,3.2,-4.5,0.5,1.6,0.5,m],[-0.8,0,3.95,1.6,2.2,0.1,'#c96a8a']]; }
function w06fPavGlow(){ const b=[]; for(let i=0;i<4;i++) b.push([-4.2+i*2.3,1.1,4.02,1.2,1.4,0.05,'#ffe6a8']); b.push([-3,4,3.02,6,0.6,0.05,'#ffd27a']); return b; }
function w06fBoat(c){ return [[-1.6,0,-0.6,3.2,0.7,1.2,'#fff2c2'],[-1.2,-0.3,-0.4,2.4,0.3,0.8,'#b07f48'],[-0.1,0.7,-0.1,0.2,3.4,0.2,'#8a5a2b'],[0.1,1,-0.05,1.7,2.8,0.1,c],[-1.3,1.2,-0.05,1.2,2,0.1,WHITE]]; }
function w06fHut(c){ return [[-0.7,0,-0.6,1.4,1.3,1.2,WHITE],[-0.7,0,0.61,0.35,1.3,0.02,c],[0.35,0,0.61,0.35,1.3,0.02,c],[-0.85,1.3,-0.75,1.7,0.2,1.5,c],[-0.55,1.5,-0.55,1.1,0.2,1.1,c],[-0.25,0,0.62,0.5,0.8,0.02,shade(c,0.75)]]; }
/* Gully's clam */
function w06mClam(){ const c='#ffc2d6',d='#e890b0'; return [[-2.2,-1.2,-1.8,4.4,1.2,3.6,c],[-1.8,0,-1.6,3.6,1,3.2,d],[-1.2,1,-1.2,2.4,0.5,2.4,c],[-2.25,-0.2,-1.85,4.5,0.3,3.7,WHITE]]; }

/* the gulls' bodies: Gully, the world's own, faces +x with his wings along z so they flap toward and away from us */
function w06mGull(){ const w=WHITE,g='#c8d0dc',k='#2c2447',y='#ffb02e'; return [[-3,1.4,-1.6,6,3,3.2,w],[-2.6,1,-1.3,5,0.6,2.6,'#eef2f6'],[1.8,3.2,-1.3,2.8,2.6,2.6,w],[-3,4.2,-1.65,4.6,0.4,3.3,g],[-4.8,2.4,-1,2,1.2,2,'#9aa4b4'],[-5.6,2.8,-0.6,1,0.6,1.2,k],
  [4.6,3.8,-0.45,1.8,0.7,0.9,y],[5.6,3.5,-0.45,0.8,0.4,0.9,'#ff4f4f'],[3.2,4.6,1.32,0.7,0.7,0.12,k],[3.2,4.6,-1.44,0.7,0.7,0.12,k],[3.5,5.0,1.35,0.3,0.3,0.1,WHITE],
  [-0.6,0,-0.9,0.4,1.4,0.4,y],[-0.6,0,0.5,0.4,1.4,0.4,y],[-0.9,0,-1.2,1,0.25,0.9,y],[-0.9,0,0.3,1,0.25,0.9,y]]; }
function w06mGullWing(s){ const g='#c8d0dc',k='#3a3a4a',z=s>0?0:-6.4; return [[-2,-0.3,z,4,0.6,6.4,g],[-1.4,-0.25,s>0?6.4:-8.6,2.6,0.5,2.2,k],[-2.1,-0.35,s>0?0:-0.4,4.2,0.6,0.4,'#e8ecf2']]; }
/* Sandy: a sandcastle with eyes in its doorway and a flag on top; crab legs when it gets up */
function w06mSandy(){ const s='#f4d48e',d='#d9b060',l='#fff0c0',k='#2c2447'; return [[-3.6,0,-3,7.2,3.6,6,s],[-3.6,3.6,-3,2,2.2,2,s],[1.6,3.6,-3,2,2.2,2,s],[-3.6,3.6,1,2,2.2,2,s],[1.6,3.6,1,2,2.2,2,s],[-1.4,3.6,-1.4,2.8,2.8,2.8,s],
  [-3.6,5.8,-3,0.8,0.7,0.8,d],[2.8,5.8,-3,0.8,0.7,0.8,d],[-3.6,5.8,2.2,0.8,0.7,0.8,d],[2.8,5.8,2.2,0.8,0.7,0.8,d],[-3.7,3.4,-3.1,7.4,0.4,6.2,l],
  [-0.2,6.4,-0.2,0.4,3.4,0.4,'#a5642f'],[0.2,8.4,-0.2,2.4,1.4,0.3,'#ff8fc7'],[0.2,8.4,-0.25,1.2,1.4,0.1,'#7fd8ff'],
  [-2.2,0,2.96,4.4,2.8,0.12,d],[-1.9,1,3.02,1.5,1.5,0.15,WHITE],[0.4,1,3.02,1.5,1.5,0.15,WHITE],[-1.5,1.2,3.1,0.8,0.9,0.15,k],[0.8,1.2,3.1,0.8,0.9,0.15,k],
  [-3.4,0.6,3.02,0.6,0.6,0.1,'#ff8fc7'],[2.6,1.8,3.02,0.6,0.6,0.1,'#7fd8ff'],[1.8,0.4,3.02,0.6,0.6,0.1,'#b58cff'],[-2.8,2.6,3.02,0.6,0.6,0.1,'#ffe14d']]; }
function w06mSandyLegs(){ const c='#ff9a7a',d='#e0664e', b=[]; for(const z of [-2.6,1.8]) for(const x of [-3.2,-1.2,0.8,2.6]) b.push([x,-2.6,z,0.7,2.8,0.8,c],[x-0.2,-2.8,z-0.1,1.1,0.5,1,d]);
  b.push([-5,0.4,1.2,1.8,1.4,1.6,c],[3.2,0.4,1.2,1.8,1.4,1.6,c],[-5.4,1.6,1.3,1,1,1.4,d],[4.4,1.6,1.3,1,1,1.4,d]); return b; }
/* a flying fish for the Snappers: silver-blue, with fins spread like wings */
function w06mFlyfish(){ const b=mSnapper('#9fd8f0','#3f8fd0'); b.push([-3.6,2.6,-1,2,0.3,2.6,'#cfeeff'],[1.6,2.6,-1,2,0.3,2.6,'#cfeeff'],[-3.6,2.6,-1.1,2,0.3,0.6,'#7fc0e8'],[1.6,2.6,-1.1,2,0.3,0.6,'#7fc0e8']); return b; }

/* a pastel boardwalk for the one-way ledges, and a parasol for the bouncy blocks */
SEMI_LOOKS.shoresBoards=function(g,part){
  const c=['#fff2e0','#ffe0ec','#e0f4ff'];
  if(part===0){ for(let y=0;y<16;y+=4){ PX(g,c[(y/4)%3],0,y,16,4); PX(g,'#d8c4a8',0,y+3,16,1); } PX(g,'#b89a7a',3,1); PX(g,'#b89a7a',12,5); PX(g,'#b89a7a',7,9); PX(g,'#b89a7a',10,13); return; }
  PX(g,'#fff2e0',0,0,16,16); PX(g,'#ffffff',0,0,16,1); PX(g,'#d8c4a8',0,7,16,1); PX(g,'#ff8fc7',0,3,16,2); PX(g,'#ffc0dc',0,3,16,1); PX(g,'#b89a7a',2,1); PX(g,'#b89a7a',13,1);
  if(part===2){ PX(g,INK,6,1,1,2); PX(g,INK,9,1,1,2); } };
SEMI_UNDER.shoresBoards='#d8c4a8';
BOUNCE_LOOKS.shoresParasol=function(g,part,c){
  if(part===0){ for(let x=0;x<16;x+=4){ PX(g,c[0],x,0,2,16); PX(g,WHITE,x+2,0,2,16); } PX(g,c[1],6,6,4,4); PX(g,WHITE,7,7,2,2); return; }
  for(let x=0;x<16;x+=4){ PX(g,c[0],x,0,2,16); PX(g,WHITE,x+2,0,2,16); } PX(g,c[1],0,0,16,2); PX(g,c[2],0,13,16,3);
  for(let x=0;x<16;x+=4){ PX(g,(x/4)%2?WHITE:c[0],x,12,4,1); PX(g,(x/4)%2?WHITE:c[0],x+1,13,2,2); } };

/* ---------- Sandy, the world's own creature ---------- */
/* Sandy sits on the beach looking for all the world like somebody's sandcastle, and while it sits it cannot be touched
   at all. When a hero comes within three tiles it shivers (sand trickles off it), stands up on crab legs and scuttles
   after him for a few seconds, turning at walls and ledges, and then digs itself in again wherever it is. Up on its
   legs it can be stomped. */
defEnemy('shoresSandy',{w:0.9,h:0.9,stomp:true,solo:true,
  init(e){ e.st=0; e.stT=0; e.dir=-1; e.cool=0; },
  mesh(){ const g=new T.Group(), u=g.userData; u.body=vmesh('w06Sandy',w06mSandy); u.legs=vmesh('w06SandyLegs',w06mSandyLegs); u.legs.visible=false; g.add(u.body,u.legs); return g; },
  box:e=>e.st<2?null:[e.y,e.h],
  tick(e,dt){ const p=player; e.stT-=dt; e.cool-=dt;
    if(e.st===0){ e.vx=0; walk(e,dt); if(e.cool<=0&&!p.dead&&Math.abs(p.x-e.x)<3.2&&Math.abs(p.y-e.y)<2.2){ e.st=1; e.stT=0.6; if(onScreen(e)){ soundAt(e.x); sfx.crumble(); } } return; }
    if(e.st===1){ e.vx=0; walk(e,dt); if(Math.random()<dt*14) dust(e.x+(Math.random()-0.5)*0.7,e.y+0.6,1,0); if(e.stT<=0){ e.st=2; e.stT=3.2; e.dir=p.x<e.x?-1:1; e.vx=e.dir*3.1; if(onScreen(e)){ soundAt(e.x); sfx.pop(); } } return; }
    if(e.st===2){ if(e.onGround&&Math.abs(p.x-e.x)>0.6&&e.stT<2.6&&e.stT>0.4) e.dir=p.x<e.x?-1:1;
      e.vx=e.dir*3.1; if(ledgeAhead(e)){ e.dir=-e.dir; e.vx=-e.vx; }
      if(walk(e,dt)) e.dir=-e.dir;
      if(e.stT<=0){ e.st=3; e.stT=0.5; } return; }
    e.vx=0; walk(e,dt); if(e.stT<=0){ e.st=0; e.cool=1.6; } },
  anim(e,m,dt,time){ const u=m.userData;
    u.legs.visible=e.st===2||e.st===3;
    const sink=e.st===0?-0.22:e.st===1?-0.22+Math.max(0,0.6-e.stT)*0.5:e.st===3?0.08-Math.min(1,(0.5-e.stT)*2)*0.3:0.1+Math.abs(Math.sin(time*18+e.x))*0.04;
    u.body.position.y=sink; u.legs.position.y=0.36;
    if(e.st===1){ m.position.x=e.x+Math.sin(time*60)*0.04; m.rotation.z=Math.sin(time*45)*0.04; } else m.rotation.z=e.st===2?Math.sin(time*20+e.x)*0.06:0;
    m.rotation.y=e.st===2?e.dir*0.35:0; }});

/* ---------- Gully, the world's own gull ---------- */
/* Gully perches on a post. When a hero comes within six tiles and is below him, he squawks, flaps up, flies over the
   hero's head and, with a second squawk, drops a clam straight down where the hero is; then he flies home to his post
   and settles. A stomp, on the post or in the air, sends him off. */
defEnemy('shoresGull',{w:0.9,h:0.7,stomp:true,fly:true,
  init(e,d){ e.ox=d.x; e.oy=d.y; e.st=0; e.stT=0.4; e.dir=-1; e.tx=d.x; e.ty=d.y; e.dropped=false; },
  mesh(){ const g=new T.Group(), u=g.userData; u.body=vmesh('w06Gull',w06mGull); u.wl=vmesh('w06GullWL',()=>w06mGullWing(-1)); u.wr=vmesh('w06GullWR',()=>w06mGullWing(1));
    u.wl.position.set(-0.4*S8,4.4*S8,-1.6*S8); u.wr.position.set(-0.4*S8,4.4*S8,1.6*S8); g.add(u.body,u.wl,u.wr); return g; },
  tick(e,dt){ const p=player; e.stT-=dt;
    if(e.st===0){ e.x=e.ox; e.y=e.oy; e.dir=p.x<e.x?-1:1;
      if(e.stT<=0&&!p.dead&&Math.abs(p.x-e.x)<6&&p.y<e.oy+0.5&&p.y>e.oy-7){ e.st=1; e.stT=0.5; if(onScreen(e)){ soundAt(e.x); sfx.caw(); } } return; }
    if(e.st===1){ e.y=e.oy+Math.max(0,0.5-e.stT)*1.6; if(e.stT<=0){ e.st=2; e.stT=3; e.dropped=false; } return; }
    if(e.st===2){ /* over the hero's head, four and a half tiles up, but no lower than the post */
      e.tx=p.x; e.ty=Math.max(e.oy+0.8,p.y+4.5); const dx=e.tx-e.x;
      e.x+=clamp(dx,-1,1)*5.2*dt; e.y+=clamp(e.ty-e.y,-1,1)*3.2*dt; if(Math.abs(dx)>0.1) e.dir=dx<0?-1:1;
      if(!e.dropped&&Math.abs(dx)<0.35&&e.y>p.y+2.5){ e.dropped=true; e.stT=Math.min(e.stT,0.8); if(onScreen(e)){ soundAt(e.x); sfx.caw(); }
        throwAt(e.x,e.y-0.2,0,0,w06mClam,'w06Clam',{g:20,r:0.33,col:'#ffc2d6'}); }
      if(e.stT<=0){ e.st=3; } return; }
    /* home again */
    const dx=e.ox-e.x, dy=e.oy-e.y; e.dir=dx<0?-1:1;
    e.x+=clamp(dx,-1,1)*4.6*dt; e.y+=clamp(dy,-1,1)*3*dt;
    if(Math.abs(dx)<0.08&&Math.abs(dy)<0.08){ e.st=0; e.stT=2.2; } },
  anim(e,m,dt,time){ const u=m.userData, f=e.st===0?0.15+Math.sin(time*2+e.ox)*0.05:Math.sin(time*14)*0.7;
    u.wl.rotation.x=f; u.wr.rotation.x=-f; m.rotation.y=e.dir<0?Math.PI-0.35:0.35; m.rotation.z=e.st===0?Math.sin(time*1.7+e.ox)*0.03:0; }});

/* ---------- the theme ---------- */
THEMES.shores={ music:'shores', air:'birds',
  /* 6-1: a hazy morning, the sun low and pink over the sea */
  sky:['#7fb8ea','#cfe6f6','#ffe2d2'], skyMid:0.5, glowCol:0xffe0c8, sunGlow:0.85, cloud:0.32, cloudCol:'#fff4ee', cloudShade:'#e8cfd6', cloudY:0.66,
  fog:0xf2e6e8, fogNear:14, fogFar:130,
  hemiSky:0xfff6f0, hemiGround:0xe6d2b0, hemiI:0.64, sunI:0.62, sunCol:0xffe6d6, sunDir:[-0.62,0.52,0.5],
  top:'#ffe6a8', topS:['#fff0c4','#f7dc94','#ffeab2','#f2d488','#fff0c4','#f7dc94','#ffeab2','#f2d488','#ff8fc7','#7fd8ff','#b58cff','#ffe14d','#fff0c4','#f7dc94'],
  dirt:'#eec27a', dirtS:['#e2b468','#f6d08c','#d8a85a'], cap:'#ffe6a8', capL:'#fff6d6', capD:'#cf9e4c',
  brick:['#ff9a7a','#d0604a','#ffcab4'], hard:['#f0d9a8','#fff3d6','#b89a62'], pipe:['#2fd6c3','#a5f7ea','#1b9c8f','#0e5c55'],
  semi:'shoresBoards', plat:['#ff8fc7','#d05a8a'], dust:'#fff0c9', back:-6, fringe:['#9bd95a','#7cc244','#b4e86e','#fff0c4'],
  liquid:{kind:'water',a:'#3fb4e6',b:'#e6fbff',op:0.8,far:150,glint:'#ffffff'}, pool:{kind:'water',a:'#4cc8e8',b:'#e6fdff',op:0.62},
  bounce:{kind:'shoresParasol',cols:['#ff6fa8','#ffe14d','#d04a80']}, bounceCol:'#fff0c9', crack:['#f2d698','#fff0c4','#c9a05a'],
  bumper:['#ff4f6b','#ffffff','#2fd6c3'], door:['#ffffff','#5fd0ff','#ffe14d'], rope:['#f2e2bc','#c9a870','#ff4f4f'],
  cart:['#ff8fc7','#fff2d6','#2fd6c3'], rail:['#e6fbff','#c9975a'], kiteCols:['#ff4f6b','#ffe14d','#2fd6c3','#b58cff','#ff8a2e'],
  disc:['#ffe0b0','#fff4dc','#f0a080'], bloom:0.9, hi:0.16, rays:0.35, sat:1.06, dof:0.5,
  grade:{shadow:[0.98,0.96,1.04],high:[1.04,1.01,0.98]},
  skins:{snapper:w06mFlyfish},
  looks:[null,
    /* 6-2: bright noon, high sun and deep blue */
    {sky:['#1f8fe8','#7fd4ff','#fff3cf'],fog:0xc6ecff,fogNear:18,fogFar:170,hemiSky:0xffffff,hemiGround:0xd9c9a0,hemiI:0.66,sunI:0.74,sunCol:0xfff6e0,sunDir:[-0.28,0.88,0.4],
      glowCol:0xfff1b8,sunGlow:0.8,cloud:0.22,cloudCol:'#ffffff',cloudShade:'#d6e8f6',spokes:0.3,disc:['#ffe14d','#fff3a0','#e08a12'],rays:0.25,
      liquid:{kind:'water',a:'#1fa9e6',b:'#c9f6ff',op:0.8,far:150,glint:'#ffffff'},grade:{shadow:[0.96,0.98,1.04],high:[1.04,1.02,0.98]}},
    /* 6-3: a breezy afternoon, cloud decks rolling in off the sea */
    {sky:['#2f7fd8','#8cc6f0','#fff0d0'],fog:0xd6e6f0,fogFar:150,sunCol:0xfff0d6,sunDir:[-0.5,0.64,0.5],hemiGround:0xd6c8a8,
      cloud:0.88,cloudY:0.58,cloudCol:'#ffffff',cloudShade:'#b8cce4',sunGlow:0.7,disc:['#ffe86a','#fff6c0','#e8a028'],air:'wind',
      liquid:{kind:'water',a:'#2c98d6',b:'#d6f2ff',op:0.82,far:150,glint:'#ffffff'}},
    /* 6-4: sunset, the sky gone pink and gold and the sea gone violet */
    {sky:['#5a3a9c','#ff8a7a','#ffd08a'],fog:0xffc0a8,fogFar:140,sunCol:0xffb080,hemiSky:0xffe0d0,hemiGround:0xd8a890,hemiI:0.6,sunI:0.64,glowCol:0xff9a60,sunGlow:1,sunDir:[-0.74,0.36,0.5],
      disc:['#ff8a3d','#ffd27a','#c0420f'],cloud:0.45,cloudCol:'#ffc8b0',cloudShade:'#c06a9a',rays:0.6,
      liquid:{kind:'water',a:'#6a5ac0',b:'#ffc0a8',op:0.82,far:150,glint:'#ffe0a0'},grade:{shadow:[1.0,0.92,1.04],high:[1.08,1.0,0.92]}},
    /* 6-5: a moonlit night on the pier, every lamp lit */
    {sky:['#0e1440','#26357a','#5a5aa0'],skyMid:0.5,fog:0x3a4478,fogNear:16,fogFar:140,sunCol:0xb8c8ff,hemiSky:0x9aa8e0,hemiGround:0x5a5a80,hemiI:0.52,sunI:0.46,sunDir:[-0.5,0.6,0.5],
      glowCol:0xc8d8ff,sunGlow:0.55,disc:['#f4f6ff','#ffffff','#b8c4e0'],stars:0.95,shoot:1,cloud:0.3,cloudCol:'#5a6aa8',cloudShade:'#2a3468',rays:0.2,air:'crickets',lit:true,
      liquid:{kind:'water',a:'#1c3c8a',b:'#a8c8ff',op:0.86,far:150,glint:'#ffe6a8'},bloom:1.05,hi:0.12,grade:{shadow:[0.9,0.94,1.14],high:[1.04,1.0,1.02]}}],

  /* The far view: the beach running back from the lane to the water's edge, a row of huts and parasols along it, then
     the open sea with islands, a red-and-white lighthouse, sailing boats, and the long pier with its pavilion. Gulls go
     over. In the lane, a hut stands behind every door, a pole under every parasol, a rock round every blowhole and
     pilings under every pier. */
  scenery(S,R){
    const W=S.W, far=S.far, soft=S.soft, lit=!!TH.lit, Lv=S.L;
    /* the beach in long strips, down to wet sand and the water's edge */
    for(let x=-80;x<W+80;x+=16){ far.push([x,-8,-11.5,16.05,9.75,5.5,x%32?'#ffe6a8':'#ffe2a0'],[x,-8,-14,16.05,9.55,2.5,'#f2cf8c'],[x,-8,-16,16.05,9.4,2,'#e0b878']);
      for(let k=0;k<4;k++) far.push([x+R()*15,1.75,-6.5-R()*4.5,0.14,0.03,0.14,pick(R,w06Sprinkles)]);
      for(let k=0;k<2;k++) soft.push([x+R()*14,1.32,-16.4-R()*3,1+R()*3,0.02,0.2,lit?'#c8d8ff':'#ffffff']); }
    /* huts, parasols and palms along the top of the beach */
    for(let x=-60;x<W+60;){ const k=R();
      if(k<0.35){ const n=2+((R()*4)|0); for(let i=0;i<n;i++) put(far,w06fHut(pick(R,w06HutCols)[0]),x+i*1.9,1.75,-10.6); x+=n*1.9+3+R()*6; }
      else if(k<0.6){ put(far,scaled(w06dParasol(pick(R,['#ff4f7b','#2fd6c3','#ffb347','#b58cff'])),0.16),x,1.75,-9-R()*3); x+=3+R()*5; }
      else { put(far,scaled(w06dPalm(R),0.13),x,1.75,-10-R()*2); x+=3+R()*6; } }
    /* islands out at sea, near ones green and sandy, far ones blue with distance */
    for(let x=-90;x<W+90;x+=34+R()*40){ const z=-80-R()*40; hill(far,x,5+R()*6,z,30+R()*20,pick(R,['#9cc8c8','#a6cccc','#94bcc6']),R,false); }
    for(let x=-60;x<W+60;x+=40+R()*50){ const z=-40-R()*22, w=12+R()*14, top=2.5+R()*5;
      hill(far,x,top,z,w,pick(R,['#5fcf8a','#52c27e','#6ddb96']),R,false); far.push([x-w*0.6,0.4,z-3,w*1.2,1.2,6,'#ffe6a0']);
      for(let k=0;k<2+R()*3;k++){ const px=x+(R()-0.5)*w*0.5; put(far,scaled(w06dPalm(R),0.14),px,top-0.6,z+R()); } }
    /* the lighthouse on its rock, and the pier striding out to its pavilion */
    { const x=W*0.4+R()*40, z=-56; put(far,w06fLighthouse(),x,0.4,z); S.glowFar.push([x-0.9,15.9,z-0.9,1.8,1.7,1.8,lit?'#fff3a0':'#fff8d8']);
      if(lit) S.addShaft(x,17,z,1.6,22,'#fff3c8',-1.2); }
    for(let px=60+R()*20;px<W+40;px+=150+R()*60){ const z0=-15, z1=-46;
      for(let z=z0;z>z1;z-=2.4) far.push([px-1.4,-1,z,0.3,4.6,0.3,'#9a7448'],[px+1.1,-1,z,0.3,4.6,0.3,'#9a7448']);
      far.push([px-1.6,3.6,z1,3.2,0.35,z0-z1,'#c9a878'],[px-1.65,3.95,z1,0.15,0.6,z0-z1,WHITE],[px+1.5,3.95,z1,0.15,0.6,z0-z1,WHITE]);
      for(let z=z0;z>z1;z-=6){ far.push([px-1.6,3.95,z,0.15,1.6,0.15,'#4a5a8a'],[px+1.45,3.95,z,0.15,1.6,0.15,'#4a5a8a']); if(lit) S.glowFar.push([px-1.75,5.5,z-0.1,0.45,0.45,0.45,'#ffe6a8'],[px+1.3,5.5,z-0.1,0.45,0.45,0.45,'#ffe6a8']); }
      put(far,w06fPavilion(),px,3.95,z1-3.5); if(lit) put(S.glowFar,w06fPavGlow(),px,3.95,z1-3.5);
      if(lit) for(let k=0;k<12;k++) S.glowFar.push([px-5+k*0.85,7.8-Math.abs(k-5.5)*0.35,z1-3.5+3.2,0.25,0.25,0.25,pick(R,['#ff8fc7','#ffe14d','#7fd8ff','#ffffff'])]); }
    for(let x=-50;x<W+50;x+=10+R()*12) S.addCloud(x,9+R()*8,-34-R()*44,R,TH.cloudCol&&mixc(TH.cloudCol,'#ffffff',0.4),0.4+R()*0.4);
    skyDisc(TH.disc,null,14.5);
    /* sails crossing the bay */
    for(let i=0;i<Math.ceil(W/50);i++){ const c=pick(R,['#ff4f7b','#ffe14d','#2fd6c3','#ffffff','#b58cff']), m=new T.Mesh(geo('w06Boat'+c,()=>w06fBoat(c),1),MAT.vox), z=-20-R()*24, v=(R()<0.5?-1:1)*(0.3+R()*0.5), x0=R()*W, span=W+80;
      world.add(m); if(v<0) m.rotation.y=Math.PI;
      critters.push({tick(dt,time){ m.position.set(((x0+time*v)%span+span)%span-40,L.liquidY+Math.sin(time*1.3+z)*0.06,z); m.rotation.z=Math.sin(time*1.1+z)*0.05; }}); }
    /* gulls going over */
    if(!lit) for(let i=0;i<Math.ceil(W/40);i++){ const g=new T.Group(), wl=new T.Mesh(geo('w06FarGullL',()=>[[-5,0,-1,5,0.6,2,WHITE],[-6.4,0,-0.6,1.4,0.5,1.2,'#3a3a4a']]),MAT.soft), wr=new T.Mesh(geo('w06FarGullR',()=>[[0,0,-1,5,0.6,2,WHITE],[5,0,-0.6,1.4,0.5,1.2,'#3a3a4a']]),MAT.soft);
      g.add(new T.Mesh(geo('w06FarGull',()=>[[-1,-0.6,-2.4,2,1.4,5,WHITE],[-0.5,-0.2,2.6,1,0.6,1,'#ffb347']]),MAT.soft),wl,wr);
      const z=-9-R()*14, y0=9+R()*4, v=1.6+R()*1.4, ph=R()*9, span=W+60, x0=R()*W; g.rotation.y=Math.PI/2; world.add(g);
      critters.push({tick(dt,time){ g.position.set(((x0+time*v)%span+span)%span-30,y0+Math.sin(time*0.7+ph)*0.8,z); const f=Math.sin(time*7+ph)*0.6; wl.rotation.z=-f; wr.rotation.z=f; }}); }
    /* what the level asked for: huts behind its doors, poles under its parasols, rocks round its blowholes, pilings
       under its piers */
    let hi=0;
    for(const w of Lv.warps) if(w.door){ const c=w06HutCols[(hi++)%w06HutCols.length], fx=Math.floor(w.x); if([2,3].some(k=>SOLID[tileAt(fx,w.y+k)])) continue; put(S.near,w06dHutFace(c[0],c[1]),w.x*8,w.y*8,-7.7); }
    for(const q of (Lv.poles||[])){ const x=q[0], y=q[1], w=q[2], f=w06Floor(Math.floor(x+w/2),y), c=TH.bounce.cols[0];
      S.near.push([(x+w/2)*8-0.5,f*8,-0.5,1,(y-f)*8,1,'#fff2c2']); put(S.near,w06dValance(w,c),x*8,y*8,0); }
    for(const q of (Lv.holes||[])) put(S.near,w06dBlowhole(),(q[0]+1)*8,q[1]*8,-1.5);
    for(const q of (Lv.piers||[])){ const x0=q[0], x1=q[1], y=q[2]; for(let x=x0+0.5;x<=x1+0.6;x+=3){ const f=w06Floor(Math.floor(x),y); put(far,w06dPiling(y-f+(f<1.5?1.3:0),f<1.5),x,f<1.5?0:f,-1.35); }
      far.push([x0,y-0.55,-1.45,x1-x0+1,0.3,0.25,'#7a5a38']);
      if(lit&&x1-x0>=7) for(let x=x0+1;x<=x1;x+=7){ put(S.near,w06dLamp(),x*8,(y+1)*8,-11); S.glow.push([x*8-1,(y+1)*8+13.1,-12,2,3.3,2,'#fff0c0']); lamps.push({x,y:y+2.9,z:-1.4,col:0xffe0a0,power:1.5,reach:7.5}); } }
    /* the pavilion at the end of the pier, behind the flag */
    if(Lv.pavilion){ const x=Lv.pavilion, y=Lv.goal?Lv.goal.y-1:2; put(far,w06fPavilion(),x,y,-9); if(lit) put(S.glowFar,w06fPavGlow(),x,y,-9); far.push([x-8,y-0.3,-14,16,0.35,9,'#c9a878']); }
    /* sand on the breeze, spray off the sea, and at night only a few motes of light */
    if(lit) S.addWeather('firefly',{n:30,cols:['#fff0c0','#c8d8ff']});
    else if(TH.air==='wind') S.addWeather('sand',{n:70,vel:[-3.2,0.1,0],cols:['#fff0c4','#ffe6a8','#ffffff']});
    else S.addWeather('dust',{n:50,size:[0.09,0.09],vel:[-0.8,0.15,0],sway:[0.6,0.4,0.8],cols:['#ffffff','#fff6ea','#e6fbff'],op:0.85});
    for(let x=14;x<W;x+=18+R()*18) S.addShaft(x,5+R()*3,-4-R()*2,2+R()*2,9,lit?'#b8c8ff':'#fff4e0',-0.4);
  },
  /* On the sand: palms, parasols with deckchairs, huts and ice-cream carts at the back; sandcastles, buckets, beach
     balls, surfboards, lifebuoys and dune grass nearer; shells and starfish on the lip. Lamps at night. Under water,
     shells and starfish only. */
  decor(S,D,R){
    const r=R(), y=D.ty*8, lit=!!TH.lit;
    if(D.wet){ if(r<0.3) put(S.near,w06dShell(pick(R,['#ffc2d6','#fff2c2','#c9b8ff'])),D.jx(),y,D.zb(1.2,5)); else if(r<0.5) put(S.near,w06dStarfish(pick(R,['#ff8fa8','#ffb347'])),D.jx(),y,D.zb(1.2,5)); return; }
    if([3,4,5,6].some(k=>tileAt(D.x,D.ty+k)===GROUND)) return;
    if(r<0.08&&D.free(6)&&D.open) put(S.flora,w06dPalm(R),D.jx(),y,D.zb(3,5.4),0.5);
    else if(r<0.12&&D.free(4)&&D.open){ const x=D.jx(), z=D.zb(2.6,4.4), c=pick(R,['#ff4f7b','#2fd6c3','#ffb347','#b58cff']); put(S.near,w06dParasol(c),x,y,z); if(R()<0.7) put(S.near,w06dChair(pick(R,['#ff8fc7','#7fd8ff','#ffe14d'])),x+3,y,z+2.4); }
    else if(r<0.14&&D.free(4)&&D.open) put(S.near,w06dCabin(pick(R,w06HutCols)[0]),D.jx(),y,D.zb(4.4,5.2));
    else if(r<0.155&&D.free(3)&&D.open) put(S.near,w06dCart(),D.jx(),y,D.zb(3,4.6));
    else if(lit&&r<0.2&&D.free(3)&&D.open){ const x=D.jx(), z=D.zb(1.6,2.8); put(S.near,w06dLamp(),x,y,z); S.glow.push([x-1,y+13.1,z-1,2,3.3,2,'#fff0c0']); lamps.push({x:x/8,y:D.ty+1.9,z:z/8,col:0xffe0a0,power:1.3,reach:6.5}); }
    else if(r<0.22) put(S.near,w06dSandcastle(),D.jx(),y,D.zb(1.5,4));
    else if(r<0.25) put(S.near,w06dBucket(pick(R,['#ff4f7b','#2fd6c3','#ffe14d','#b58cff'])),D.jx(),y,D.zb(1.3,3.5));
    else if(r<0.28) put(S.near,w06dBall(),D.jx(),y,D.zb(1.3,3.5));
    else if(r<0.3&&D.free(3)&&D.open) put(S.near,w06dBoard(pick(R,['#ff8fc7','#5fd0ff','#ffd23e'])),D.jx(),y,D.zb(2,4.5));
    else if(r<0.32&&D.free(2)&&D.open) put(S.near,w06dBuoy(),D.jx(),y,D.zb(1.8,3.5));
    else if(r<0.44) put(S.flora,w06dDuneGrass(),D.jx(),y,D.zb(1.2,5.4),1.6);
    else if(r<0.5) put(S.near,dRock(pick(R,['#e0c9a0','#cdb68c'])),D.jx(),y,D.zb(1.2,5));
    const f=R();
    if(f<0.12) put(S.near,w06dStarfish(pick(R,['#ff8fa8','#ffb347','#ff6b6b'])),D.jx(),y,D.zf());
    else if(f<0.22) put(S.near,w06dShell(pick(R,['#ffc2d6','#fff2c2','#c9b8ff'])),D.jx(),y,D.zf());
    if(R()<0.12) put(S.near,w06dShell(pick(R,['#ffc2d6','#fff2c2'])),D.jx(),y,D.zb(1.1,5.6));
  }
};

/* ---------- the levels ---------- */
/* parasols: a run of bouncy blocks on a pole; a blowhole's bubble lift; one-way pier planks with pilings under them */
function w06Parasol(B,x,y,w){ w=w||2; B.bounce(x,x+w-1,y); const L=B.L; (L.poles=L.poles||[]).push([x,y,w]); return B; }
function w06Blow(B,x,y,rise,speed,gap){ B.bubbles(x,y,rise,speed,gap); const L=B.L; (L.holes=L.holes||[]).push([x,y]); return B; }
function w06Pier(B,x0,x1,y){ B.fill(x0,y,x1,y,SEMI); const L=B.L; (L.piers=L.piers||[]).push([x0,x1,y+1]); return B; }

/* 6-1: Sprinkle Sands. A hazy morning walk along the beach: the sea that only ever means a swim, a first Sandy, and a
   row of beach huts whose doors are the way on (up onto a high ledge), a way up to a perch, and a way into a secret
   cabana. Then a lagoon with a jellyfish, the checkpoint, a first parasol to bounce on, Gully on his post, Snappers
   between the pier planks, and the flag. */
function w06l1(){
  const B=LevelBuilder(232,'shores');
  B.room(0,201).room(206,231,0,15,true);
  B.ground(0,32).ground(38,88).ground(89,112,5).ground(113,140).ground(147,157).ground(172,201);
  B.coins(7,3,3).row(11,5,'?M?').enemy('snippy',17);
  B.sign(22,'Splosh swims like a fish. Try him in the water!');
  B.arc(32,4,7);
  B.sign(41,'Not every sandcastle is a sandcastle...').enemy('shoresSandy',46);
  B.row(49,5,'B?B?B').row(51,9,'I');
  /* the huts: the first goes up onto the tower, the second to the cabana, the third to the perch */
  B.sign(55,'A door! Stand in front and press {down}.');
  B.door(58,2,'a').door(61,2,'b').door(64,2,'c');
  B.fill(67,2,72,9,HARD).door(69,10,'a').coins(70,10,2);
  /* for Tumble: a cracked niche in the foot of the tower */
  B.clear(68,2,70,3).cracked(67,2,67,3).coinBox(68,2,70,3);
  B.fill(80,12,82,12,HARD).door(81,13,'c').drop(82,13).enemy('snippy',78);
  /* the lagoon: a jellyfish, a Puffer, the first drop on the bottom; for Splosh, a ledge high over the water */
  B.stairs(86,3).clear(91,1,108,4).water(91,1,108,4);
  B.coins(93,2,3).enemy('jelly',96,2.8,{ry:0.8}).drop(100,1).enemy('puffer',104,2.5,{rx:3});
  B.row(98,11,'===').coins(98,12,3);
  B.stairs(113,3,-1);
  B.checkpoint(120);
  B.row(123,5,'?M?').enemy('snippy',130);
  /* for Blorp: a lone pillar */
  B.row(133,5,'?H?').fill(134,6,134,13,HARD).coinCol(134,14,2);
  B.enemy('snapper',143.5,2,{rise:4});
  /* the first parasol, and Gully on his post */
  B.sign(148,'A parasol! Land on it to bounce. Hold {jump} to bounce high.');
  w06Parasol(B,151,5,2).coins(151,12,2).coins(151,14,2);
  B.fill(156,2,156,4,HARD).enemy('shoresGull',156,5);
  /* pier planks over the sea, a Snapper leaping in the gap; for Pip, coins far out */
  w06Pier(B,158,163,3); w06Pier(B,168,171,3);
  B.enemy('snapper',165.5,2,{rise:4.5,phase:0.6}).coins(160,9,8);
  B.row(174,5,'?B?').enemy('shoresSandy',178);
  B.goal(183);
  /* the secret cabana: a bounce up to the third drop */
  B.fill(202,2,205,15,GROUND).ground(202,231).fill(206,2,206,15,HARD).fill(231,2,231,15,HARD);
  B.door(209,2,'b').coinBox(212,3,215,4).row(218,2,'J').coinCol(218,5,3).row(221,9,'====').drop(223,10).coins(221,10,2).row(226,5,'?L?');
  return B.L;
}

/* 6-2: Rock Pool Ramble. Noon on the rocks at the end of the beach: a shelf of rock pools full of jellyfish and
   Puffers, blowholes whose bubbles carry you up, and the first frostberry, which turns a jellyfish into a block of
   ice to stand on. Then down to the sea, a blowhole out of the waves, and a pipe down to a grotto. */
function w06l2(){
  const B=LevelBuilder(250,'shores');
  B.room(0,219).room(224,249,0,15,true);
  B.ground(0,21).ground(22,124,5).ground(125,140).ground(159,219);
  B.coins(6,3,3).row(10,5,'?M?').enemy('snippy',16);
  B.stairs(19,3);
  /* the first pool: the first drop on the bottom; for Splosh, coins high over it */
  B.clear(26,1,37,4).water(26,1,37,4).coins(28,2,3).enemy('jelly',31,2.8,{ry:0.8}).drop(35,1).coins(30,12,3);
  /* a blowhole up to a high shelf */
  B.sign(40,'A blowhole! Ride a bubble up, and step off before it pops.',5);
  w06Blow(B,42,5,9).row(45,12,'HHHH').coins(45,13,4).row(45,9,'?L?');
  /* the frostberry, and a jellyfish to freeze under the ledge with the second drop */
  B.sign(50,'A frostberry! {run} throws snowballs. A frozen jellyfish is ice you can stand on.',5);
  B.row(52,9,'?N?');
  B.clear(57,1,70,4).water(57,1,70,4).row(62,9,'===').drop(63,10,'frost');
  B.enemy('jelly',63,4.3,{ry:1,sp:0.9}).enemy('jelly',59,2.4,{ry:0.6,sp:1.3}).enemy('puffer',67,2,{rx:2});
  B.fill(77,5,77,7,HARD).enemy('shoresGull',77,8).enemy('shoresSandy',84,5).row(88,9,'B?B');
  /* the big pool */
  B.clear(94,1,110,4).water(94,1,110,4).coins(96,2,4).coins(103,2,4).enemy('puffer',100,2.5,{rx:4}).enemy('jelly',106,3,{ry:1});
  /* for Rocko: coins on a bed of urchins */
  B.spikes(113,115,5).coins(113,6,3);
  B.checkpoint(119,5);
  B.row(121,9,'?M?');
  B.stairs(125,3,-1).enemy('snippy',132).row(134,5,'B?B');
  /* the sea, and a blowhole out of it up to a rock with a life on it */
  w06Blow(B,142,0,10).row(146,8,'HHHHH').coins(146,9,4).row(150,9,'L');
  B.enemy('puffer',149,0.4,{rx:4}).enemy('snapper',154.5,2,{rise:4});
  B.enemy('shoresSandy',166).row(170,5,'?B?').fill(176,2,176,4,HARD).enemy('shoresGull',176,5);
  /* for Pogo: a plank too high to jump to */
  B.row(180,8,'==').coins(180,9,2);
  B.warp(184,2,'in').enemy('snippy',189).warp(192,3,'out',true);
  B.goal(198);
  /* the grotto: a pool with the third drop at the bottom */
  B.fill(220,2,223,15,GROUND).ground(220,249).fill(224,2,224,15,HARD).fill(249,2,249,15,HARD);
  B.warp(226,2,'in',true).stairs(229,3).ground(232,244,5).clear(234,1,242,4).water(234,1,242,4).coins(235,2,4).drop(240,1).enemy('jelly',237,3,{ry:0.7}).warp(246,2,'out');
  return B.L;
}

/* 6-3: Pedalo Point. A breezy afternoon, the clouds coming in off the sea: pedalos that pedal themselves over the
   waves while flying fish leap across their path, a rope swing off the end of the pier, Gully after the pedalo, a
   second pedalo over the swell, parasols, and a boathouse behind a hut door. */
function w06l3(){
  const B=LevelBuilder(270,'shores');
  B.room(0,239).room(244,269,0,15,true);
  B.ground(0,34).ground(58,83).ground(108,135).ground(169,239);
  B.coins(6,3,3).row(10,5,'?M?').enemy('snippy',15);
  /* a parasol under a plank with coins on it */
  w06Parasol(B,22,5,2).row(20,11,'======').coins(20,12,6);
  /* the first pedalo, a flying fish leaping across its path, the first drop over the water; for Pip, coins up high */
  B.sign(29,'A pedalo! Step aboard, and it will carry you over the waves.');
  B.cart(35,2,3,[[20,0]]).coins(38,5,3).coins(41,11,8).drop(42,6).enemy('snapper',48.5,2,{rise:5,gap:2}).coins(51,5,3);
  B.fill(64,2,64,4,HARD).enemy('shoresGull',64,5).row(68,5,'B?B').enemy('shoresSandy',74);
  /* up onto the pier, and the rope swing off its end; the second drop hangs on the rope's way */
  B.stairs(80,4); w06Pier(B,84,93,5);
  B.sign(88,'Grab the rope! Press {jump} to let go.',6);
  B.vine(98,13,6).drop(100,7).coins(104,8,3);
  B.checkpoint(114);
  B.row(117,5,'?F?').enemy('snippy',121);
  /* for Tumble: a hut of driftwood with a cracked door */
  B.fill(124,2,128,4,HARD).clear(125,2,127,3).cracked(124,2,124,3).coinBox(125,2,127,3);
  /* the second pedalo over the swell, Gully on his post by the jetty */
  B.fill(132,2,132,4,HARD).enemy('shoresGull',132,5);
  B.cart(136,2,3,[[8,0],[4,3],[6,0],[4,-3],[8,0]]).arc(140,4,5).coins(150,8,4).enemy('snapper',156.5,2,{rise:5,gap:2.2}).arc(160,4,5);
  /* parasols up to a plank; for Pogo, coins higher still */
  w06Parasol(B,175,5,2); w06Parasol(B,181,7,2); B.row(185,11,'===').coins(185,12,3).row(178,14,'==').coins(178,15,2);
  B.door(192,2,'z').enemy('shoresSandy',198).row(201,5,'B?B');
  B.goal(212);
  /* the boathouse: a parasol up to the third drop */
  B.fill(240,2,243,15,GROUND).ground(240,269).fill(244,2,244,15,HARD).fill(269,2,269,15,HARD);
  B.door(247,2,'z').coinBox(250,3,252,4); w06Parasol(B,255,4,2); B.row(258,10,'===').drop(259,11).coins(258,11,1).row(263,5,'?L?');
  return B.L;
}

/* 6-4: Castle Sands. Sunset over the sandcastles: a castle whose cracked roof must be pounded through, beach balls to
   bounce across the water, walls of brick, and a great keep with three floors whose doors lead round and up, to the
   way out, to a hidden room, and (by a parasol) to the battlements. */
function w06l4(){
  const B=LevelBuilder(260,'shores');
  B.room(0,229).room(234,259,0,15,true);
  B.ground(0,55).ground(74,174).ground(187,229);
  B.coins(6,3,3).row(9,5,'?M?').enemy('snippy',15).enemy('shoresSandy',20);
  /* the first castle: up the steps, pound through the cracked roof, and out under the tower */
  B.sign(23,'Cracked sand gives way to a ground pound. Press {down} in the air!');
  B.stairs(26,4).fill(30,2,30,5,HARD).cracked(31,5,43,5).fill(44,4,45,15,HARD);
  B.coins(32,2,3).drop(37,2).enemy('shoresSandy',40);
  /* beach balls over the water */
  B.sign(51,'Beach balls! Bounce from one to the next.');
  B.bumper(58,3).bumper(62,4).bumper(66,4).bumper(70,3).enemy('snapper',64.5,2,{rise:3,gap:2.4}).coins(58,10,12);
  /* a sandcastle wall of bricks, and Gully on the gatepost */
  B.fill(80,2,81,4,BRICK).coins(80,5,2).row(85,5,'BmB').fill(90,2,90,5,HARD).enemy('shoresGull',90,6);
  /* for Rocko: coins on a bed of urchins; for Nutmeg, a Spikit on a ledge of coins */
  B.spikes(95,97).coins(95,3,3);
  B.row(101,6,'HHHHH').coins(101,7,5).enemy('spikit',103,7);
  B.checkpoint(110);
  B.row(113,5,'?O?').enemy('snippy',119);
  /* the keep: a door in, a door up, a door out; a door to a hidden room; a parasol up to the battlements */
  B.sign(124,'The keep! Doors of one colour go together.');
  B.fill(130,2,130,15,HARD).fill(160,2,160,15,HARD).fill(131,6,159,6,HARD).fill(131,11,159,11,HARD).clear(140,11,141,11);
  B.door(127,2,'p').door(133,2,'p').coins(137,2,4).enemy('shoresSandy',146).row(149,5,'?B?').door(157,2,'q');
  B.door(133,7,'q').enemy('snippy',146,7); w06Parasol(B,140,7,2); B.door(150,7,'s').door(157,7,'r');
  B.coins(134,12,4).drop(152,12).row(155,14,'L').coins(144,12,6);
  B.door(163,2,'r');
  /* beach balls over the last of the water, Gully on a post */
  B.bumper(177,4).bumper(181,5).bumper(185,4).coins(177,9,9);
  B.enemy('shoresSandy',193).fill(198,2,198,4,HARD).enemy('shoresGull',198,5);
  B.goal(205);
  /* the hidden room: pound the cracked floor for the third drop */
  B.fill(230,2,233,15,GROUND).ground(230,259).fill(234,2,234,15,HARD).fill(259,2,259,15,HARD);
  B.door(237,2,'s').stairs(240,3).fill(243,4,252,4,HARD).cracked(246,4,247,4).coins(244,2,2).drop(250,2).coins(248,5,4).row(254,5,'?L?');
  return B.L;
}

/* 6-5: Moonlit Pier. Night, and every lamp on the pier is lit. Along the beach in the moonlight, then up the pier's
   pilings from plank to plank, by a blowhole's bubbles and past Gully on the tallest post, while the tide comes in
   below and floods the beach; then along the deck, past a hut with a secret under the pier, to the pavilion at the end. */
function w06l5(){
  const B=LevelBuilder(234,'shores',46);
  B.room(0,204).room(209,233,0,15,true);
  B.ground(0,40).ground(48,72).ground(79,124).rise(0.2,27,40).set('pavilion',201);
  B.sign(3,'The tide is coming in tonight! Up the pier, and keep ahead of it.');
  B.coins(7,3,3).row(10,5,'?M?').enemy('snippy',16).row(22,5,'B?B').enemy('shoresSandy',30);
  B.enemy('snapper',44.5,2,{rise:4}).arc(41,4,7);
  B.fill(55,2,55,4,HARD).enemy('shoresGull',55,5).bumper(61,3).coins(61,8,3).enemy('shoresSandy',67);
  w06Pier(B,73,78,3); B.enemy('jelly',75.5,0.4,{ry:0.4});
  B.checkpoint(86);
  B.row(90,5,'?M?').enemy('snippy',94);
  /* up the pilings: plank, plank, plank, a blowhole's bubbles, and on up to the deck. The first drop on the way, the
     second on a plank off the bubbles' way */
  B.sign(97,'Climb the planks to the top of the pier!');
  w06Pier(B,100,103,4); w06Pier(B,106,108,7); w06Pier(B,101,104,10);
  w06Blow(B,107,11,10); w06Pier(B,103,104,18); B.drop(103,19);
  w06Pier(B,111,114,19); w06Pier(B,117,119,22); B.drop(118,23); w06Pier(B,111,113,25); w06Pier(B,116,118,28);
  /* for Blorp: the tallest post, with Gully on top */
  B.fill(122,2,122,24,HARD).enemy('shoresGull',122,25).coinCol(122,26,2);
  /* the deck: planks over the climb, then boards all the way to the pavilion */
  w06Pier(B,98,124,30); B.fill(125,30,204,30,HARD); (B.L.piers=B.L.piers||[]).push([125,204,31]);
  B.coins(127,32,3).enemy('snippy',132,31).row(136,35,'?F?').fill(141,31,141,32,HARD).enemy('shoresGull',141,33);
  B.door(147,31,'x').bumper(154,32).coins(154,37,2).enemy('shoresSandy',160,31).row(165,35,'B?B');
  B.goal(184,31);
  /* under the pier: a flooded room with the third drop */
  B.fill(205,2,208,45,GROUND).ground(205,233).fill(209,2,209,15,HARD).fill(233,2,233,15,HARD).fill(209,16,233,16,HARD);
  B.door(212,2,'x').stairs(215,3).ground(218,228,5).clear(220,1,226,4).water(220,1,226,4).coins(221,2,3).drop(225,1).row(222,9,'?L?');
  return B.L;
}

/* ---------- the island on the map ---------- */
/* a giant sandcastle for the landmark, its flags separate so they can flutter */
function w06dBigCastle(){ const s='#f4d48e',d='#d9b060',l='#fff0c0', b=[[-10,0,-9,20,6,18,s],[-10.2,5.6,-9.2,20.4,0.6,18.4,l]];
  for(const q of [[-10,-9],[6,-9],[-10,5],[6,5]]) b.push([q[0]-0.5,0,q[1]-0.5,5,11,5,s],[q[0]-0.6,10.6,q[1]-0.6,5.2,0.5,5.2,l],[q[0]-0.5,11,q[1]-0.5,1.4,1.2,1.4,d],[q[0]+3.1,11,q[1]-0.5,1.4,1.2,1.4,d],[q[0]-0.5,11,q[1]+3.1,1.4,1.2,1.4,d],[q[0]+3.1,11,q[1]+3.1,1.4,1.2,1.4,d]);
  b.push([-5,6,-5,10,8,10,s],[-5.2,13.6,-5.2,10.4,0.6,10.4,l],[-3,14,-3,6,5,6,s],[-3.2,18.6,-3.2,6.4,0.5,6.4,l],[-3,19,-3,1.2,1,1.2,d],[1.8,19,-3,1.2,1,1.2,d],[-3,19,1.8,1.2,1,1.2,d],[1.8,19,1.8,1.2,1,1.2,d],
    [-2,0,8.6,4,4.4,0.6,'#c9a05a'],[-1.5,0,8.8,3,3.6,0.6,'#8a6a3a'],[-12,0,-11,24,0.6,22,'#7fd8ff']);
  for(let i=0;i<14;i++) b.push([-9.5+(i%7)*3,1.5+((i/7)|0)*2.5,9.02,0.7,0.7,0.1,w06Sprinkles[i%6]]);
  return b; }
function w06dFlag(c){ return [[-0.25,0,-0.25,0.5,6,0.5,'#a5642f'],[0.25,3.6,-0.15,3.6,2.2,0.3,c],[0.25,4.3,-0.2,3.6,0.6,0.4,WHITE]]; }
defWorld({n:6,name:'Sprinkle Shores',theme:'shores',levels:[w06l1,w06l2,w06l3,w06l4,w06l5],
  map:{
    /* pale sand, pinker and paler by turns, with the lagoon in sea-blue */
    ground:(h,p)=>[h>=3?['#f2dc96','#ead08a']:p>0.72?['#ffe4d6','#ffdacb']:['#fff0c4','#ffe8b4'],['#e9bd6e','#dcae5d']],
    pond:['#9fe8ff','#3fb6e6','#2a86c8'],
    scatter(M,c){ const r=c.r;
      if(r<0.09&&c.clear(2)) M.put(M.flora,w06dPalm(c.R),c.x,c.y,c.z,0.36,0.35);
      else if(r<0.15&&c.clear(1.4)) M.put(M.land,w06dParasol(pick(c.R,['#ff4f7b','#2fd6c3','#ffb02e','#b58cff'])),c.x,c.y,c.z,0.62);
      else if(r<0.19&&c.clear(1.6)) M.put(M.land,w06dCabin(w06HutCols[(c.r2*6)|0][0]),c.x,c.y,c.z,0.45);
      else if(r<0.25) M.put(M.land,w06dStarfish(pick(c.R,['#ff8a5c','#ff6fa0','#ffc93e'])),c.x,c.y,c.z,0.7);
      else if(r<0.29) M.put(M.land,w06dSandcastle(),c.x,c.y,c.z,0.55);
      else if(r<0.32) M.put(M.land,w06dBall(),c.x,c.y,c.z,0.5);
      else if(r<0.4&&c.h>=3) M.put(M.flora,w06dDuneGrass(),c.x,c.y,c.z,0.9,1.4);
      /* sprinkles in the sand */
      for(let k=0;k<3;k++) if(c.R()<0.6) M.land.push([c.x-0.4+c.R()*0.8,c.y,c.z-0.4+c.R()*0.8,0.09,0.025,0.035,w06Sprinkles[(c.R()*6)|0]]);
      if(r>0.94) M.mote({kind:1,x:c.x,y:c.y+0.4+c.r2*0.5,z:c.z,col:'#ffffff',size:0.05,span:0.8,rate:0.2+c.r2*0.2}); },
    /* a giant sandcastle with flags flying from its towers, a parasol and a beach ball at its gate */
    landmark(M,x,y,z){ const k=0.95;
      M.put(M.land,w06dBigCastle(),x,y,z,k);
      [[-10,-9,'#ff8fc7'],[6,-9,'#7fd8ff'],[-10,5,'#ffe14d'],[6,5,'#b58cff']].forEach((q,i)=>M.bob(M.part(w06dFlag(q[2]),x+(q[0]+1.9)*k*S8,y+12.2*k*S8,z+(q[1]+1.9)*k*S8,k),0.04,1.6+i*0.3,0.12));
      M.bob(M.part(w06dFlag('#ff4f7b'),x,y+19.8*k*S8,z,k*1.3),0.05,1.4,0.15);
      M.put(M.land,w06dParasol('#2fd6c3'),x+1.3,y,z+1.1,0.7); M.put(M.land,w06dBall(),x-1.1,y,z+1.2,0.7);
      M.lamp(x,y+1.4,z+1.4,0xffe0b0,1.1,6); }
  }});
