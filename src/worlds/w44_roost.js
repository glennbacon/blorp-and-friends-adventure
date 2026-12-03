/* ================= World 44: The Glitter Roost ================= */
/* Madam Magpie's nest, high in a night with no stars left in it: woven twigs and branches the size of roads, heaps of
   stolen shiny things (coins, spoons, rings, pocket watches, mirrors, crowns, a chandelier), feathers and eggs, and the
   jars and cages she keeps the stars in, which are all the light there is. The wind never stops. The last gauntlet:
   twig rails, the jeweller's balance, padlocks, stolen umbrellas, boost pads, bubble lifts, frozen monsters as steps,
   clocks that keep the beat, and stretches lit by nothing but star jars. Her fledglings, the Pinchers and Snatchers,
   are everywhere. At the top of the heap, the Madam herself; when she falls, the stars go home. */

/* ---------- the tune ---------- */
/* @song */
/* B minor, a cat burglar's tango: a music box carries the tune (it was stolen too), a harpsichord picks out the
   chords, strings hold them underneath, and a plucked bass and the drums keep a habanera, long-short-short, on tiptoe.
   The middle section steps out into G and D like a thief into a lit room, and F sharp drags it back to the dark. */
SONGS.roost=(()=>{
  const h='B4 . D5 F#5 E5 D5 C#5 D5  B4 - - . F#4 . B4 .  G4 . B4 D5 C#5 B4 A4 B4  C#5 - A4 . E4 . A4 . ';
  const a=h+'E5 . G5 B5 A5 G5 F#5 E5  F#5 - C#5 . A#4 . F#4 .  B4 . C#5 D5 E5 F#5 E5 D5  B4 - - - . . F#4 A4 ';
  const a2=h+'E5 . G5 B5 A5 G5 F#5 E5  A#4 - C#5 . E5 - D5 C#5  D5 . B4 . F#4 . B4 D5  F#5 - - - E5 D5 C#5 A4 ';
  const b='B5 - - A5 G5 - D5 .  B4 . D5 . G5 - A5 B5  A5 - - F#5 D5 - A4 .  F#4 . A4 . D5 - E5 F#5  G5 - - F#5 E5 - B4 .  G4 . B4 . E5 - F#5 G5  F#5 - E5 - C#5 - A#4 -  C#5 - E5 - F#5 - - . ';
  const ch='Bm Bm G A  Em F# Bm Bm  Bm Bm G A  Em F# Bm D  G G D D  Em Em F# F#7  Bm Bm G A  Em F# Bm Bm';
  const d='k . . k s . r r ', d2='k . . k s . t T ', f='k . . k s s m l ', sec='kx . . k s . r r '+d+d+d2+d+d+d+f;
  return song({key:'B minor',bpm:132,sw:0.08,ec:0.75,fb:0.3},
    [{w:'sine',v:0.12,h:4,g:0.7,e:1,r:0.35,pan:0.1},a+a2+b+a2],
    [{w:'square',v:0.026,g:0.4,lp:[7,1.3],pan:-0.35,r:0.25},musArp(ch,8,'1 5 8 5 3^ 5 8 5','B3')],
    [{w:'sawtooth',v:0.013,g:0.95,s:0.85,a:0.2,lp:[2.5,2.5],r:0.6,pan:0.3},musChord(ch,8,'x - - - x - - -','D4')],
    [{w:'triangle',v:0.24,g:0.55},musArp(ch,8,'1 . . 1 5 . 8 .','F#2')],
    [{dr:1,v:0.8},sec+sec+sec+sec]);
})();
/* her own fight: Madam Magpie. B minor on a grid of sixteenths, sly and grand at once: a wavering, singing lead that
   tiptoes up the chord and slips in a chromatic grace note, high plucked glitter falling like stolen stars, a held
   organ, a bass that struts in threes, and a habanera of kick and snare. The middle section turns to D major and
   preens down a stately bass line, timpani rolling, before F#7 slinks back into the minor. */
SONGS.roostBoss=(()=>{
  const h='B4 . . D5 F#5 . . F5  F#5 - - E5 D5 - B4 .  G4 . . B4 E5 . . D#5  E5 - C#5 . A#4 - F#4 . ';
  const a=h+'B4 . . D5 F#5 . . A5  B5 - - A5 F#5 - D5 .  D5 - G5 - B5 - - A5  A#5 - - - C#6 - A#5 . ';
  const a2=h+'D6 - - B5 G5 - - D5  E5 - G5 - B5 - - G5  F#5 . A#5 . C#6 - A#5 .  B5 - - F#5 B4 - . . ';
  const b='F#5 - - - A5 - - -  A5 - - - E5 - C#5 -  D5 - - - F#5 - B5 -  A5 - - - F#5 - - .  G5 - - - B5 - D6 -  D6 - - - A5 - F#5 -  E5 - G5 - B5 - - -  C#6 - A#5 - F#5 - E5 - ';
  const cA='Bm Bm Em F#7 Bm Bm G F#7  Bm Bm Em F#7 G Em F#7 Bm', cB='D A Bm F#m G D Em F#7', cA2=cA.split(/\s+/).slice(8).join(' ');
  const gl='. . . . . . . . . . . . 1 3 5 8 . . . . . . . . 8 . 5 . 3 . . . ', glB='5 . 8 . 3^ . 8 . 5 . 8 . 3^ . 8 . ';
  const dA='k . h . s . h . k . h k s . h h ', dX='kx . h . s . h . k . h k s . h h ', dF='k . h . s . s s m . m . l . l . ';
  const dB='l . . . p . . . l . l . p . . . ', dY='lx . . . p . . . l . l . p . . . ', dG='l . m . l . m . s s s s m m l l ';
  return song({key:'B minor',bpm:152,spb:4,ec:0.75,fb:0.34},
    [{w:'sine',v:0.11,h:2,vib:18,vr:5.2,s:0.7,a:0.015,g:0.9,e:1,r:0.35},musX2(a+a2+b+a2)],
    [{w:'triangle',v:0.05,h:3,g:0.35,lp:[8,2],e:1,pan:0.4,r:0.3},musArp(cA,16,gl,'F#4')+' '+musArp(cB,16,glB,'F#4')+' '+musArp(cA2,16,gl,'F#4')],
    [{w:'square',v:0.01,a:0.06,s:0.8,g:1,lp:[2,2.5],r:0.6,pan:-0.25},musChord(cA,16,'x - - - - - - . x - - . x - - .','F#3')+' '+musChord(cB,16,'X - - - - - - - - - - - - - - -','F#3')+' '+musChord(cA2,16,'x - - - - - - . x - - . x - - .','F#3')],
    [{w:'sawtooth',v:0.055,g:0.5,lp:[5,1.2]},musArp(cA,16,'1 . . 1 . . 5 . 1 . . 8 . . 5 .','B1')+' '+musArp(cB,16,'1 - - - 5 - - - 8 - - - 5 - - -','B1')+' '+musArp(cA2,16,'1 . . 1 . . 5 . 1 . . 8 . . 5 .','B1')],
    [{dr:1,v:0.9},(dX+dA.repeat(6)+dF).repeat(2)+dY+dB.repeat(6)+dG+dX+dA.repeat(6)+'k . h . s . s s m m m m l l x . ']);
})();
/* @endsong */

/* ---------- models ---------- */
const w44C={ink:'#16162a',ink2:'#24243c',white:'#f2f2f8',sheen:'#2f4fb8',sheen2:'#3fa0a8',gold:'#ffc928',goldL:'#fff0a8',goldD:'#b8860b',
  silver:'#c9d2e2',silverL:'#f2f6ff',silverD:'#8a94ab',twig:'#7a5434',twigL:'#9c7248',twigD:'#4e3420',straw:'#c9a46a',
  ruby:'#ff4f7b',emerald:'#3fd6a0',sapph:'#5aa8ff',chain:'#5a4a30',leg:'#2e2e3e'};
/* things she pinched, lying about the nest (eighths of a tile, standing on their feet, facing the camera) */
function w44dSpoon(){ const c=w44C; return [[-0.4,0,-0.3,0.8,8,0.6,c.silver],[-0.6,8,-0.4,1.2,1,0.8,c.silverD],[-1.6,9,-0.6,3.2,3.6,1.2,c.silver],[-1.2,9.6,0.6,2.4,2.4,0.2,c.silverL],[-1,12.6,-0.4,2,0.8,0.8,c.silver]]; }
function w44dRing(g){ const c=w44C; return [[-2.6,0,-0.6,5.2,1,1.2,c.gold],[-2.6,4,-0.6,5.2,1,1.2,c.gold],[-2.6,1,-0.6,1,3,1.2,c.gold],[1.6,1,-0.6,1,3,1.2,c.gold],[-1,5,-1,2,1.2,2,c.goldD],[-0.8,6.2,-0.8,1.6,1.4,1.6,g],[-0.4,6.8,0.85,0.6,0.6,0.1,'#ffffff']]; }
function w44dWatch(){ const c=w44C; return [[-3,0.4,-0.9,6,6,1.8,c.gold],[-2.4,0,-0.9,4.8,7,1.8,c.gold],[-3.4,1,-0.9,6.8,4.8,1.8,c.gold],[-2.4,1,0.9,4.8,4.8,0.2,'#fff8e8'],[-0.2,3.3,1.1,0.4,1.9,0.1,INK],[-0.2,3.3,1.1,1.5,0.4,0.1,INK],
  [-0.6,7,-0.5,1.2,0.8,1,c.goldD],[-1.2,7.8,-0.3,2.4,0.5,0.6,c.gold],[-1.2,9.2,-0.3,2.4,0.5,0.6,c.gold],[-1.2,7.8,-0.3,0.5,1.9,0.6,c.gold],[0.7,7.8,-0.3,0.5,1.9,0.6,c.gold]]; }
function w44dCoins(R){ const c=w44C, b=[], n=2+((R()*4)|0); for(let i=0;i<n;i++) b.push([-1.8+(R()-0.5)*0.6,i*0.7,-1.8,3.6,0.7,3.6,i%2?c.gold:c.goldD]); b.push([1.9,0,-1.2,0.7,3.4,3.4,c.gold],[2.5,1.2,-0.2,0.2,1,1.2,c.goldL]); return b; }
function w44dMirror(){ const c=w44C; return [[-0.5,0,-0.4,1,5,0.8,c.goldD],[-3,5,-0.7,6,7.4,1.4,c.gold],[-2.4,5.6,0.7,4.8,6.2,0.2,'#a8d8ff'],[-1.8,9.6,0.9,1,1.4,0.1,'#ffffff'],[-1,12.4,-0.5,2,0.8,1,c.goldD]]; }
function w44dCrown(g){ const c=w44C; return [[-2.6,0,-2.6,5.2,2,5.2,c.gold],[-2.6,2,-2.6,1,1.6,1,c.gold],[1.6,2,-2.6,1,1.6,1,c.gold],[-2.6,2,1.6,1,1.6,1,c.gold],[1.6,2,1.6,1,1.6,1,c.gold],[-0.5,2,2.2,1,2.2,0.4,c.gold],[-0.5,2,-2.6,1,2.2,0.4,c.gold],
  [-0.6,0.6,2.6,1.2,0.9,0.2,g],[-2.8,0.6,-0.6,0.2,0.9,1.2,g],[-0.4,4.2,2.2,0.8,0.6,0.4,c.goldL]]; }
function w44dEgg(R){ const c=['#bfe0e6','#d6ecd8','#e8e0d0'][(R()*3)|0], b=[[-2,0.4,-2,4,4.4,4,c],[-1.6,0,-1.6,3.2,5.6,3.2,c],[-1.2,5.6,-1.2,2.4,0.8,2.4,c]]; for(let i=0;i<5;i++) b.push([-2.05+R()*3.6,0.8+R()*4,2.02,0.6,0.5,0.1,'#6a5040']); return b; }
function w44dFeather(R){ const c=w44C, b=[[-0.3,0,-0.3,0.6,16,0.6,'#e8e8f0']], lean=R()<0.5?-1:1;
  for(let i=0;i<7;i++){ const w=3.2-Math.abs(i-3)*0.5; b.push([-w/2+lean*i*0.2,3+i*1.8,-0.3,w,1.8,0.5,i<2?c.white:i<5?c.ink:c.sheen]); } return b; }
function w44dTwigs(R){ const c=w44C, b=[]; for(let i=0;i<4;i++){ const h=4+R()*8, x=(R()-0.5)*4; b.push([x,0,-0.4+(R()-0.5)*2,0.7,h,0.7,pick(R,[c.twig,c.twigL,c.twigD])]); if(R()<0.6) b.push([x,h*0.6,-0.4,2+R()*2,0.5,0.5,c.twigL]); } b.push([-3,0,-1.5,6,0.8,3,c.straw]); return b; }
function w44dStraw(R){ const c=w44C; return [[-2,0,-0.5,4,0.4,1,pick(R,[c.straw,c.twigL])],[-1,0.4,-0.3,3,0.3,0.6,c.twig]]; }
/* a jar of stars: glass edges, a gold lid and a ribbon; what shines inside is drawn apart, as a light */
function w44dJar(){ const c=w44C, g='#9cc0e0'; return [[-2.6,0,-2.6,5.2,0.8,5.2,c.silverD],[-2.6,0.8,-2.6,0.6,5.4,0.6,g],[2,0.8,-2.6,0.6,5.4,0.6,g],[-2.6,0.8,2,0.6,5.4,0.6,g],[2,0.8,2,0.6,5.4,0.6,g],
  [-2.8,6.2,-2.8,5.6,1,5.6,c.gold],[-0.8,7.2,-0.8,1.6,0.8,1.6,c.goldD],[-2.7,5.4,-2.7,5.4,0.4,5.4,'#c84a6a']]; }
function w44dJarStar(){ return [[-2,0.8,-2,4,4.6,4,'#d9a640'],[-0.5,1.5,2.05,1,4,0.2,'#fffbe0'],[-1.6,3,2.05,3.2,1,0.2,'#fffbe0'],[-1,2.2,2.05,2,2.6,0.2,'#fff3a0']]; }
/* trinkets for the Madam to drop */
function w44tSpoon(){ const c=w44C; return [[-0.4,-3,-0.3,0.8,4.4,0.6,c.silver],[-1.4,1.4,-0.5,2.8,2.8,1,c.silver],[-1,1.8,0.5,2,2,0.2,c.silverL]]; }
function w44tRing(){ const c=w44C; return [[-2,-2,-0.5,4,0.9,1,c.gold],[-2,1.1,-0.5,4,0.9,1,c.gold],[-2,-1.1,-0.5,0.9,2.2,1,c.gold],[1.1,-1.1,-0.5,0.9,2.2,1,c.gold],[-0.8,2,-0.8,1.6,1.4,1.6,w44C.ruby]]; }
function w44tCoin(){ const c=w44C; return [[-2.2,-1.6,-0.4,4.4,3.2,0.8,c.gold],[-1.6,-2.2,-0.4,3.2,4.4,0.8,c.gold],[-1,-1,0.4,2,2,0.2,c.goldL]]; }
function w44tCrown(){ return w44dCrown(w44C.ruby).map(b=>[b[0],b[1]-2,b[2],b[3],b[4],b[5],b[6]]); }

/* ---------- creatures ---------- */
/* Pinchers, her fledglings on the wing (Swoops here): black and white, a little blue, and a ring in the beak */
function w44mPincher(){ const c=w44C; return [[-2.2,0.8,-3.2,4.4,3.6,6,c.ink],[-1.8,0.6,0.2,3.6,2.4,2.6,c.white],[-1.8,2,2.4,3.6,3.2,2.6,c.ink],[-0.6,2.8,5,1.2,0.9,2.6,'#3a3a4a'],
  [1.8,3.6,3.4,0.15,1.2,1.2,'#ffffff'],[1.9,3.9,3.9,0.12,0.6,0.6,INK],[-1.95,3.6,3.4,0.15,1.2,1.2,'#ffffff'],[-2.02,3.9,3.9,0.12,0.6,0.6,INK],
  [-0.6,1.6,-7.4,1.2,1,4.4,c.ink],[-0.5,1.8,-9.6,1,0.7,2.4,c.sheen],[-1.2,0,-0.6,0.8,0.9,1.2,c.leg],[0.4,0,-0.6,0.8,0.9,1.2,c.leg],[-0.9,2.3,7.2,1.8,1.6,0.4,c.gold]]; }
function w44mPincherWing(sx){ const c=w44C; return sx>0?[[0,-0.5,-2,4,1,4,c.ink],[0.4,-0.3,-1,2.4,0.8,2,c.white],[4,-0.3,-1.4,2.6,0.7,3,c.sheen],[6.6,-0.2,-0.8,1.4,0.5,1.8,c.ink]]
  :[[-4,-0.5,-2,4,1,4,c.ink],[-2.8,-0.3,-1,2.4,0.8,2,c.white],[-6.6,-0.3,-1.4,2.6,0.7,3,c.sheen],[-8,-0.2,-0.8,1.4,0.5,1.8,c.ink]]; }
/* Snatchers, the fledglings on foot: a fluffy head, an open beak, and no manners */
function w44mSnatch(){ const c=w44C; return [[-1.4,0,-0.4,0.8,1.4,0.8,c.leg],[0.6,0,-0.4,0.8,1.4,0.8,c.leg],[-1.8,0,0,1.4,0.4,1.4,c.leg],[0.4,0,0,1.4,0.4,1.4,c.leg],
  [-3,1.4,-2.8,6,4.2,5.2,c.ink],[-2.4,1.2,-0.4,4.8,3.4,3,c.white],[-2.6,5.4,-2,5.2,3.4,4.2,c.ink],[-2.4,8.6,-1.6,1,0.8,1,c.ink],[-0.6,8.8,-1.4,1,1.3,1,c.ink],[1.2,8.6,-1.4,1,0.8,1,c.ink],
  [-2,6.6,2.2,1.4,1.5,0.2,'#ffffff'],[0.6,6.6,2.2,1.4,1.5,0.2,'#ffffff'],[-1.5,6.8,2.35,0.7,0.9,0.1,INK],[1.1,6.8,2.35,0.7,0.9,0.1,INK],
  [-0.8,5.7,2.2,1.6,0.8,2.2,'#3a3a4a'],[-0.6,5,2.2,1.2,0.5,1.8,'#2a2a3a'],[-3.6,2.6,-1.6,0.8,2.6,3,c.sheen],[2.8,2.6,-1.6,0.8,2.6,3,c.sheen],
  [-0.8,2.2,-5,1.6,0.8,2.4,c.ink],[-0.6,2.6,-6.4,1.2,0.6,1.6,c.sheen]]; }
/* a captive star in a jar of its own (the Wisp here): it circles, and it lights the dark */
function w44mStarJar(){ const g='#bfe0ff'; return [[-2.2,0,-2.2,4.4,0.5,4.4,g],[-2.2,0.5,-2.2,0.4,5,0.4,g],[1.8,0.5,-2.2,0.4,5,0.4,g],[-2.2,0.5,1.8,0.4,5,0.4,g],[1.8,0.5,1.8,0.4,5,0.4,g],[-2.4,5.5,-2.4,4.8,0.8,4.8,'#ffc928'],
  [-1.4,1.2,-1.4,2.8,3.6,2.8,'#ffe07a'],[-0.4,0.8,-0.4,0.8,4.4,0.8,'#fffbe0'],[-1.8,2.6,-0.4,3.6,0.8,0.8,'#fffbe0'],[-1,2.4,1.42,0.6,0.8,0.1,INK],[0.4,2.4,1.42,0.6,0.8,0.1,INK]]; }
/* the umbrellas she took from every hallstand in the world, flying in flocks (the kites here) */
function w44mBrolly(c){ const l=shade(c,1.25), d=shade(c,0.72), b=[];
  [[0.8,3.4],[2.4,2.6],[3.8,1.8],[5,1]].forEach((q,i)=>b.push([-q[0],q[1],-q[0]*0.5,q[0]*2,0.9,q[0],i%2?c:l]));
  for(const x of [-5,-2.6,0.2,2.6]) b.push([x,0.4,-0.5,2.4,0.7,1,d]);
  b.push([-0.25,-5,-0.25,0.5,9,0.5,'#3a2a20'],[-0.25,-5.4,-0.25,1.8,0.5,0.5,'#3a2a20'],[1.1,-5.4,-0.25,0.5,1.4,0.5,'#3a2a20'],[-0.3,4.3,-0.3,0.6,0.8,0.6,'#ffc928'],
    [-1.6,1.9,1.92,0.7,0.8,0.12,INK],[0.9,1.9,1.92,0.7,0.8,0.12,INK],[-0.6,1.9,1.92,1.2,0.3,0.12,'#ffb3c7']);
  return b; }
/* a Spooner, the Flinger here: a fledgling with a stolen spoon, which it throws and catches again */
function w44mSpooner(){ const c=w44C; return [[-2.6,1,-2.4,5.2,4.6,4.8,c.ink],[-2,1.2,2.4,4,2.8,0.3,c.white],[-2.4,5.6,-2,4.8,3,4,c.ink],[-1.6,8.6,-1,1,0.8,1,c.ink],[0.4,8.6,-1.2,0.9,1.1,1,c.ink],
  [-2,6.6,2,1.4,1.4,0.2,'#ffffff'],[0.6,6.6,2,1.4,1.4,0.2,'#ffffff'],[-1.5,6.8,2.15,0.7,0.8,0.1,INK],[1.1,6.8,2.15,0.7,0.8,0.1,INK],[-2.1,8.1,2.1,1.6,0.35,0.1,INK],[0.5,8.1,2.1,1.6,0.35,0.1,INK],
  [-0.7,5.6,2,1.4,0.8,2,'#3a3a4a'],[-3.4,2.2,-1.4,0.8,2.6,2.8,c.sheen],[2.6,2.2,-1.4,0.8,2.6,2.8,c.sheen],[-1.6,0,-0.6,1.2,1,1.6,c.leg],[0.4,0,-0.6,1.2,1,1.6,c.leg],
  [3.2,3.6,0.2,0.6,4,0.6,c.silver],[2.6,7.4,-0.2,1.8,2.2,1.2,c.silver],[2.9,7.8,1,1.2,1.4,0.2,c.silverL],[-0.6,2.4,-4.6,1.2,0.8,2.4,c.ink],[-0.5,2.8,-5.8,1,0.6,1.4,c.sheen]]; }
/* what a Spooner throws: a silver spoon, turning end over end */
function w44mSpoonRang(){ const c=w44C; return [[-3.2,-0.4,-0.5,4,0.8,1,c.silver],[0.6,-1.2,-0.6,2.6,2.4,1.2,c.silver],[0.9,-0.8,0.6,2,1.6,0.2,c.silverL],[-3.4,-0.5,-0.55,1,1,1.1,c.silverD]]; }
/* a Coffer, the Clonk here: a strongbox full of her loot, bound in gold, that drops on whoever walks under */
function w44mCoffer(){ const c=w44C, w='#6a3a24', wl='#8a5232', wd='#4a2616'; return [[-8,0,-5,16,11,10,w],[-8,11,-5,16,4,10,wl],[-7.4,15,-4.4,14.8,1,8.8,wl],[-8,10.6,-5.05,16,0.8,10.1,wd],
  [-8.1,0,-5.1,1.6,16,10.2,c.gold],[6.5,0,-5.1,1.6,16,10.2,c.gold],[-1,0,-5.1,2,16,10.2,c.goldD],[-1.6,7.6,5.05,3.2,3.2,0.4,c.gold],[-0.5,8,5.4,1,1.4,0.2,INK],
  [-6,4.4,5,3.4,2.6,0.3,'#ffffff'],[2.6,4.4,5,3.4,2.6,0.3,'#ffffff'],[-4.8,4.8,5.3,1.6,1.6,0.15,INK],[3.8,4.8,5.3,1.6,1.6,0.15,INK],[-6.2,7.4,5,4,0.8,0.5,wd],[2.2,7.4,5,4,0.8,0.5,wd],
  [-4,1.4,5,8,1.2,0.3,INK],[-3,2.6,5.2,1.2,0.8,0.15,c.goldL],[1.8,2.6,5.2,1.2,0.8,0.15,c.goldL],[-5,15.6,-2,2,1.2,2,c.goldL],[2,15.8,0,1.6,1,1.6,c.ruby],[-1,15.6,2,1.4,0.9,1.4,c.silverL]]; }
/* Madam Magpie: glossy black, white across the belly, blue on the crown, and pearls and a tiara because she is worth it */
function w44bMagpie(){ const c=w44C, k=c.ink, b=[[-2,0,-0.4,0.8,2.6,0.8,c.leg],[1.2,0,-0.4,0.8,2.6,0.8,c.leg],[-2.6,0,0,1.8,0.5,1.8,c.leg],[0.8,0,0,1.8,0.5,1.8,c.leg],
  [-3.6,2.4,-3.8,7.2,5.4,6,k],[-3.2,2,-1.2,6.4,4.8,3.6,c.white],[-3,7.4,-2.6,6,1.4,4.6,k],[-2.4,8.2,-2,4.8,4,4.4,k],[-2.2,12.2,-1.6,4.4,0.5,3.6,c.sheen],[-2.5,9,-1.8,0.2,2.8,3,c.sheen],[2.3,9,-1.8,0.2,2.8,3,c.sheen],
  [-1.9,10,2.4,1.3,1.4,0.2,'#ffffff'],[0.6,10,2.4,1.3,1.4,0.2,'#ffffff'],[-1.5,10.2,2.55,0.6,0.9,0.1,INK],[1,10.2,2.55,0.6,0.9,0.1,INK],[-2.1,11.4,2.5,1.6,0.35,0.1,INK],[0.5,11.4,2.5,1.6,0.35,0.1,INK],
  [-0.7,8.8,2.4,1.4,1.1,2.4,'#2e2e3e'],[-0.4,9,4.8,0.8,0.6,1,'#46465a'],[-2.6,8.6,2.1,0.8,0.6,0.3,'#ff8fb0'],[1.8,8.6,2.1,0.8,0.6,0.3,'#ff8fb0'],
  [-1.8,12.6,-0.4,3.6,0.5,2,c.gold],[-1.6,13.1,0.8,0.6,0.9,0.4,c.gold],[-0.3,13.1,0.8,0.6,1.5,0.4,c.gold],[1,13.1,0.8,0.6,0.9,0.4,c.gold],[-0.25,13.6,1.2,0.5,0.6,0.2,c.ruby],
  [-1,4.2,-9,2,1,5.4,k],[-0.8,4.8,-12.4,1.6,0.8,3.6,c.sheen],[-0.6,5.4,-14,1.2,0.6,1.8,c.sheen2]];
  for(let i=0;i<7;i++) b.push([-2.7+i*0.8,7.6-(i===0||i===6?0.45:i===1||i===5?0.15:0),2.3,0.6,0.6,0.4,'#fff4ec']);
  return b; }
function w44bWing(){ const c=w44C; return [[0,-1.4,-3.2,5,1.6,5.6,c.ink],[0.6,-0.9,-0.6,3.4,1.1,3.2,c.white],[5,-1.1,-3,4,1.2,5,c.sheen],[9,-0.9,-2.6,3,1,4,c.ink],[11.6,-0.8,-2.2,1.6,0.8,3.2,c.sheen2]]; }
/* the hand mirror she admires herself in, between swoops */
function w44bMirror(){ const c=w44C; return [[-0.3,-2.6,-0.3,0.6,2.8,0.6,c.goldD],[-1.6,0,-0.4,3.2,3.8,0.8,c.gold],[-1.2,0.4,0.4,2.4,3,0.15,'#a8d8ff'],[-0.9,2.2,0.55,0.6,0.8,0.1,'#ffffff']]; }

/* Snatcher: a fledgling on foot. It walks its beat, turning at ledges; when the hero is ahead of it and close, on its
   own level, it squats for half a second and lunges in a long low hop, then has to get its breath back. A hero who
   carries a key and is caught by one loses the key instead of his power-up: it is snatched and goes straight back to
   the hook it hung on, and the Snatcher hops off cawing. */
function w44Snatch(e){ const p=player; if(p.inv>0||p.star>0||p.dash>0||p.roll||p.dead||p.warp) return false;
  const k=keys.find(q=>q.got&&!q.used); if(!k) return false;
  if(!(Math.abs(p.x-e.x)<(p.w+e.w)/2-0.06&&p.y<e.y+e.h&&p.y+p.h>e.y)||(p.vy<0&&p.y>e.y+e.h*0.4)) return false;
  k.got=false; G.keysGot=Math.max(0,G.keysGot-1); p.inv=1.2; p.vx=sgn(p.x-e.x||1)*6; p.vy=Math.max(p.vy,6); p.onGround=false;
  e.st=3; e.stT=1.4; e.vx=0; e.face=sgn(e.x-p.x||1); e.loot=1.4;
  soundAt(e.x); sfx.caw(); popup(e.x,e.y+1.8,'Snatched!','#ffe680'); sparkle(e.x,e.y+1,'#fff0a8',10,3); return true; }
defEnemy('roostSnatch',{w:0.85,h:0.95,stomp:true,
  init(e){ e.vx=-1.6; e.st=0; e.stT=0; e.face=-1; e.loot=0; },
  mesh:()=>G1('w44snatch',w44mSnatch),
  tick(e,dt){ const p=player, dx=p.x-e.x; e.stT-=dt; e.loot=Math.max(0,e.loot-dt);
    if(keys.length) w44Snatch(e);
    if(e.st===0){ if(e.vx) e.face=sgn(e.vx);
      if(e.onGround&&e.stT<=0&&!p.dead&&Math.abs(dx)<4.6&&Math.abs(dx)>0.9&&Math.abs(p.y-e.y)<1.4&&sgn(dx)===e.face){ e.st=1; e.stT=0.5; e.vx=0; if(onScreen(e)){ soundAt(e.x); sfx.caw(); } }
      else { if(ledgeAhead(e)) e.vx=-e.vx; walk(e,dt); } }
    else if(e.st===1){ e.vx=0; walk(e,dt); if(e.stT<=0){ e.st=2; e.vx=e.face*6.4; e.vy=7.5; e.onGround=false; e.stT=0.15; } }
    else if(e.st===2){ walk(e,dt); if(e.onGround&&e.stT<=0){ e.st=3; e.stT=0.9; e.vx=0; } }
    else { e.vx=0; walk(e,dt); if(e.stT<=0){ e.st=0; e.vx=e.face*1.6; e.stT=1.3; } } },
  anim(e,m,dt,time){ m.rotation.y=e.face*0.9; const sq=e.st===1?0.78+Math.sin(time*40)*0.03:e.st===3?0.92:1; m.scale.set(1/Math.sqrt(sq),sq,1/Math.sqrt(sq));
    m.rotation.z=e.st===0?Math.sin(time*12+e.x)*0.08:0; m.rotation.x=e.st===2?0.45:0;
    if(e.loot>0&&Math.random()<dt*12) spawnPart(e.x+e.face*0.3,e.y+0.8,0.4,'#ffe680',0,1.5,0,0.4,0.08,-1,true); }});

/* ---------- Madam Magpie ---------- */
/* She circles overhead dropping what she has pinched; then a caw, and a long swoop down across the floor that must be
   jumped. A swoop always ends in a landing, and she cannot help preening in her mirror: that is when she can be
   stomped. Three moods as her hit points fall: the second adds the dark (she spreads her wings over the star jars), the
   third a row of falling crowns with gaps to stand in. When she is beaten the stars go home to the sky. */
function w44Drop(e,vx){ const r=Math.random(), m=r<0.34?[w44tSpoon,'w44tSpoon','#e2e8f6']:r<0.67?[w44tRing,'w44tRing','#ffc928']:[w44tCoin,'w44tCoin','#ffe07a'];
  throwAt(e.x+(Math.random()-0.5)*0.8,e.y+0.4,vx,-1,m[0],m[1],{g:15,r:0.36,col:m[2]}); if(onScreen(e,2)){ soundAt(e.x); sfx.spit(); } }
defBoss('magpie','Madam Magpie','Madam Magpie drops her mirror, and the last jar with it. The lid pops, and every star she ever pinched goes home to the sky.',{
  fly:true, tune:'roostBoss',
  init(e,d){ bossInit(e,d); e.w=2; e.h=2.6; e.st='circle'; e.stT=2; e.y=7.7; e.hy=7.7; e.orb=1.2; e.dir=-1; e.dark=0; e.sx=0; e.ex=0; e.sy=9; e.ang=0; e.spiky=true; e.c0=0; e.c1=0; e.c2=0; e.c3=0; e.c4=0; },
  mesh(){ const g=new T.Group(), bird=new T.Group(), tilt=new T.Group(), s=1.8, k=S8*s, mk=(n,f)=>{ const q=vmesh(n,f); q.scale.setScalar(s); return q; };
    const body=mk('w44mag',w44bMagpie), wl=mk('w44magWL',()=>mirrored(w44bWing())), wr=mk('w44magWR',w44bWing), mir=mk('w44magMir',w44bMirror);
    wl.position.set(-3.2*k,7.2*k,-0.6*k); wr.position.set(3.2*k,7.2*k,-0.6*k); mir.position.set(3*k,9*k,4*k); mir.visible=false;
    tilt.add(body,wl,wr,mir); bird.add(tilt); g.add(bird); Object.assign(g.userData,{bird,tilt,wl,wr,mir}); return g; },
  box:e=>e.st==='swoop'?[e.y+0.2,1.3]:e.st==='preen'||e.st==='land'?[e.y,e.h]:[e.y+0.8,2],
  tick(e,dt){ const p=player, rage=(e.hp0-e.hp)/e.hp0, mood=rage<0.34?0:rage<0.67?1:2;
    e.inv=Math.max(0,e.inv-dt); e.stT-=dt; e.dark=Math.max(0,e.dark-dt);
    if(!G.bossSeen){ e.y=e.hy+Math.sin(e.t*1.6)*0.3; e.spiky=true; bossDark=0; return; }
    if(e.st==='walk') e.st='circle';
    if(e.st==='circle'){ e.dir=p.x<e.x?-1:1; e.ang+=dt*(1.1+rage*0.6); const want=clamp(p.x+Math.sin(e.ang)*4,e.x0+1,e.x1-1);
      e.x=clamp(e.x+clamp(want-e.x,-1,1)*(3+rage*2)*dt,e.x0,e.x1); e.y+=(7.7+Math.sin(e.ang*1.7)*0.3-e.y)*Math.min(1,dt*3);
      e.orb-=dt; if(e.orb<=0&&!p.dead){ e.orb=1.3-rage*0.45; w44Drop(e,clamp((p.x-e.x)*0.45,-3,3)); }
      if(e.stT<=0){ const turn=e.n++, k=(turn>>1)%(mood+1);
        if(turn&1){ e.st='aim'; e.stT=0.75-rage*0.15; soundAt(e.x); sfx.caw(); }
        else if(k===0){ e.st='pour'; e.stT=1.6; e.orb=0; }
        else if(k===1){ e.st='spread'; e.stT=0.9; soundAt(e.x); sfx.dark(); }
        else { e.st='call'; e.stT=1; e.c0=p.x; e.c1=p.x-3.3; e.c2=p.x+3.3; e.c3=p.x-6.6; e.c4=p.x+6.6; sfx.bleep(); } } }
    else if(e.st==='pour'){ e.x=clamp(e.x+clamp(p.x-e.x,-1,1)*(3.4+rage*2)*dt,e.x0,e.x1); e.y+=(7.7-e.y)*Math.min(1,dt*3); e.orb-=dt;
      if(e.orb<=0&&!p.dead){ e.orb=0.3; w44Drop(e,(Math.random()-0.5)*4); }
      if(e.stT<=0){ e.st='circle'; e.stT=1.2; } }
    else if(e.st==='spread'){ e.y+=(8.3-e.y)*Math.min(1,dt*3); if(e.stT<=0){ e.dark=5; e.st='circle'; e.stT=1.6; } }
    else if(e.st==='call'){ for(let i=0;i<5;i++){ const c=e['c'+i]; if(c>e.x0-1&&c<e.x1+1&&Math.random()<dt*24) spawnPart(c+(Math.random()-0.5)*0.6,2.1,0.2,'#ffe9a0',0,2+Math.random()*2,0,0.3,0.1,0,true); }
      if(e.stT<=0){ for(let i=0;i<5;i++){ const c=e['c'+i]; if(c>e.x0-1&&c<e.x1+1) throwAt(c,13,0,-15,w44tCrown,'w44tCrown',{g:0,r:0.42,col:'#ffc928',scale:1.5}); }
        sfx.zap(); flash(0.15); e.st='circle'; e.stT=1.5; } }
    else if(e.st==='aim'){ e.y+=(8-e.y)*Math.min(1,dt*4);
      if(e.stT<=0){ e.st='swoop'; e.stT=0; e.sx=e.x; e.sy=e.y; e.dir=p.x<e.x?-1:1; e.ex=clamp(p.x+e.dir*6,e.x0,e.x1); if(Math.abs(e.ex-e.sx)<6) e.ex=clamp(e.sx-e.dir*8,e.x0,e.x1); soundAt(e.x); sfx.glide(); } }
    else if(e.st==='swoop'){ const u=Math.min(1,-e.stT/(1.5-rage*0.35)), q=2*u-1; e.x=lerp(e.sx,e.ex,u); e.y=2.1+(e.sy-2.1)*q*q*(u<0.5?1:0.22); if(u>=1){ e.st='land'; e.stT=0.35; } }
    else if(e.st==='land'){ e.y+=(2-e.y)*Math.min(1,dt*10); if(e.stT<=0){ e.y=2; e.st='preen'; e.stT=2.3-rage*0.6; } }
    else if(e.st==='preen'){ e.y=2; if(e.stT<=0){ e.st='rise'; e.stT=0.8; soundAt(e.x); sfx.flutter(); } }
    else if(e.st==='rise'){ e.y+=(7.7-e.y)*Math.min(1,dt*3.2); if(e.stT<=0){ e.st='circle'; e.stT=1.4-rage*0.4; } }
    e.spiky=!(e.st==='preen'||e.st==='land');
    bossDark=e.dark>0?Math.min(1,e.dark,(5-e.dark)*2):0; },
  hurt(e){ e.st='rise'; e.stT=0.9; e.dark=Math.min(e.dark,0.5); soundAt(e.x); sfx.caw(); burst(e.x,e.y+2,'#16162a',8,5,0.18,0.7); burst(e.x,e.y+2,'#f2f2f8',5,4,0.14,0.6); },
  down(e){ finale=0; e.dark=0; bossDark=0; sfx.dawn(); },
  anim(e,m,dt,time){ const u=m.userData, sw=e.st==='swoop', sit=e.st==='preen'||e.st==='land';
    m.position.y=e.y+(sit||sw?0:Math.sin(time*3)*0.15);
    const face=sw?(e.ex>e.sx?1:-1):(player.x>e.x?1:-1);
    u.bird.rotation.y+=(face*(sw?1.3:0.75)-u.bird.rotation.y)*Math.min(1,dt*8);
    u.tilt.scale.set(1,sw?0.75:1,1); const su=sw?Math.min(1,-e.stT/(1.5-(e.hp0-e.hp)/e.hp0*0.35)):0; u.tilt.rotation.x+=((sw?(su<0.5?0.55:-0.35):0)-u.tilt.rotation.x)*Math.min(1,dt*10);
    u.bird.rotation.z=e.st==='preen'?Math.sin(time*5)*0.1:e.st==='aim'?Math.sin(time*40)*0.05:0;
    const f=e.st==='spread'?-1.15+Math.sin(time*20)*0.05:sit?0.45+Math.sin(time*2.5)*0.05:sw?-0.15:e.st==='aim'?-0.7+Math.sin(time*30)*0.1:Math.sin(time*9)*0.65;
    u.wl.rotation.z=f; u.wr.rotation.z=-f; u.mir.visible=e.st==='preen'; if(u.mir.visible) u.mir.rotation.z=Math.sin(time*3)*0.2;
    if(e.st==='preen'){ bossStars(e,time); if(Math.random()<dt*6) spawnPart(e.x+face*0.9,e.y+2.6,0.9,'#ffffff',0,0.5,0,0.3,0.08,-0.3,true); }
    if(sw&&Math.random()<dt*30) spawnPart(e.x,e.y+0.8,0,pick(Math.random,['#ffe9a0','#ffffff','#bfe6ff']),0,0,0,0.5,0.1,0,true);
    if(e.st==='spread'&&Math.random()<dt*20) spawnPart(e.x+(Math.random()-0.5)*5,e.y+1.6,0.3,'#2f4fb8',0,-0.5,0,0.5,0.12,0);
    bossBlink(e,m,time); }});

/* ---------- the far view, in pieces ---------- */
/* a heap of glitter: steps of gold and silver, and glints all over its face */
function w44Heap(S,x,y,z,w,R){ const cols=['#d8a83a','#c9d2e2','#ffc928','#a8b0c8','#e8c060','#b88a2a','#9a7a3a'];
  for(let i=0;i<6;i++){ const ww=w*(1-i/6.5), h=w*0.12;
    S.far.push([x-ww/2,y+i*h-(i?0:30),z-ww/3,ww,h+(i?0:30),ww*0.66,pick(R,cols)]);
    for(let j=0;j<3;j++){ const bw=ww*(0.2+R()*0.3); S.far.push([x-ww/2+R()*(ww-bw),y+i*h,z-ww/3+R()*ww*0.2,bw,h*(1.1+R()*0.6),ww*0.6,pick(R,cols)]); } }
  for(let i=0;i<Math.round(w*0.9);i++){ const a=R(), ww=w*(1-a*0.85); S.glowFar.push([x+(R()-0.5)*ww*0.9,y+a*w*0.68+0.2,z+ww*0.33+0.05,0.22,0.22,0.1,pick(R,['#fffbe0','#ffe9a0','#bfe6ff','#ffb0d0','#c8ffe0'])]); } }
/* a cage hung on a chain, with a jar of stars in it */
function w44Cage(S,x,y,z,s,len){ const c=w44C, f=S.far;
  f.push([x-0.06*s,y+2.2*s,z-0.06*s,0.12*s,len,0.12*s,c.chain],[x-0.9*s,y,z-0.9*s,1.8*s,0.22*s,1.8*s,c.gold],[x-0.9*s,y+1.9*s,z-0.9*s,1.8*s,0.2*s,1.8*s,c.gold],[x-0.4*s,y+2.1*s,z-0.4*s,0.8*s,0.3*s,0.8*s,c.goldD]);
  for(const q of [[-0.9,-0.9],[0.75,-0.9],[-0.9,0.75],[0.75,0.75],[-0.08,0.75]]) f.push([x+q[0]*s,y+0.22*s,z+q[1]*s,0.15*s,1.7*s,0.15*s,c.gold]);
  S.glowFar.push([x-0.5*s,y+0.3*s,z-0.5*s,1*s,1.2*s,1*s,'#ffd86a'],[x-0.15*s,y+0.5*s,z+0.5*s+0.02,0.3*s,0.8*s,0.05,'#fffbe0'],[x-0.4*s,y+0.75*s,z+0.5*s+0.02,0.8*s,0.3*s,0.05,'#fffbe0']);
  S.cages.push([x,y+0.8*s,z+0.6*s]); }
/* the chandelier she took from a palace: no candles lit, but every crystal drop catches the star light */
function w44Chand(S,x,y,z,s,len){ const c=w44C, f=S.far;
  f.push([x-0.08*s,y+1.2*s,z-0.08*s,0.16*s,len,0.16*s,c.chain],[x-0.5*s,y,z-0.5*s,1*s,1.4*s,1*s,c.gold],[x-3*s,y+0.4*s,z-0.25*s,6*s,0.3*s,0.5*s,c.gold],[x-0.25*s,y+0.4*s,z-3*s,0.5*s,0.3*s,6*s,c.gold],[x-2*s,y+1*s,z-0.2*s,4*s,0.25*s,0.4*s,c.goldD],[x-0.7*s,y-0.6*s,z-0.7*s,1.4*s,0.6*s,1.4*s,c.goldD]);
  for(const q of [[-3,-0.2],[2.6,-0.2],[-0.2,-3],[-0.2,2.6],[-1.7,-0.2],[1.3,-0.2]]) f.push([x+q[0]*s,y+0.7*s,z+q[1]*s,0.4*s,0.9*s,0.4*s,'#f4ecd8']);
  for(let i=0;i<10;i++){ const a=i/10*6.283; S.soft.push([x+Math.cos(a)*2.4*s,y-0.7*s-(i%2)*0.6*s,z+Math.sin(a)*2.4*s,0.24*s,0.7*s,0.24*s,'#d8f0ff']); } }
/* a far magpie, flying: in tiles, facing +x; its wings are drawn apart to flap */
function w44Flier(){ const c=w44C; return [[-1.5,-0.8,-1,3,1.8,2,c.ink],[1.2,-0.2,-0.6,1.6,1.4,1.2,c.ink],[2.8,0.1,-0.3,1,0.5,0.6,'#3a3a4a'],[-4.8,-0.5,-0.3,3.4,0.6,0.6,c.ink],[-0.8,-0.9,1,2,1,0.2,c.white]]; }
function w44FlierWing(){ const c=w44C; return [[-1,0,0,2.2,0.3,4.6,c.ink],[-0.7,0.05,0.6,1.6,0.3,1.8,c.white],[-0.8,0.05,3.2,1.8,0.3,1.4,c.sheen]]; }
/* Star jars along the lane: wherever there is ground, one every so often, and more of them in a dark level, fewer in
   the stretches the level marks with set('roostDim',[[x0,x1],...]). Each is a lamp. */
function w44Lights(S,R){
  const Lv=S.L, dk=Lv.dark===undefined?(TH.dark||0):Lv.dark, dim=Lv.roostDim||[], inDim=x=>dim.some(q=>x>=q[0]&&x<=q[1]);
  const cp=Lv.checkpoint?Lv.checkpoint.x:-99, gx=Lv.goal?Lv.goal.x:-99, step=dk>0?6:10;
  for(let x=4;x<S.W-2;x+=step+((R()*4)|0)+(inDim(x)?6:0)){
    if(Math.abs(x+0.5-cp)<3||(x>gx-2&&x<gx+14)||Lv.signs.some(s=>Math.abs(s.x-x-0.5)<1.5)) continue;
    for(let ty=2;ty<S.H-3;ty++){ if(tileAt(x,ty-1)!==GROUND||tileAt(x,ty)!==AIR||tileAt(x,ty+1)!==AIR||tileAt(x,ty+2)!==AIR) continue;
      put(S.near,w44dJar(),x*8+4,ty*8,-15); put(S.glow,w44dJarStar(),x*8+4,ty*8,-15);
      lamps.push({x:x+0.5,y:ty+1,z:-1.4,col:0xffdc8a,power:inDim(x)?1.6:1.3,reach:inDim(x)?9:8}); S.jars.push([x+0.5,ty+0.6,-1.85]); break; } }
}

THEMES.roost={ music:'roost', air:'wind', kind:'rim',
  sky:['#05041a','#140c38','#3a1d4a'], skyMid:0.55, stars:0, shoot:0, neb:['#3a2a7a','#6a2a5a'], nebI:0.22, glowCol:0xffd27a, sunGlow:0,
  cloud:0.35, cloudCol:'#2a2450', cloudShade:'#120e2a', cloudY:0.18,
  fog:0x1c1636, fogNear:18, fogFar:150,
  hemiSky:0xc0b0f0, hemiGround:0x4a3828, hemiI:0.8, sunI:0.55, sunCol:0xffd8a0, sunDir:[-0.4,0.7,0.55],
  top:'#7a5838', topS:['#8a6440','#6a4a2c','#9c7248','#5c3e26','#b08a5a'], dirt:'#4e3420', dirtS:['#5c3e26','#40291a','#6a4a2e','#7a5434'], cap:'#b08a5a', capL:'#d8b480', capD:'#3a2616',
  brick:['#7a4fd0','#4a2a8a','#b08af0'], hard:['#aeb6cc','#e2e8f6','#6a7290'], pipe:['#d8a83a','#ffe08a','#8a6420','#3a2a10'],
  semi:'roostTwig', plat:['#c9d2e2','#6a7290'], dust:'#c9a46a', back:-6, fringe:['#9c7248','#c9a46a','#7a5434','#ffc928'],
  liquid:{kind:'void',a:'#06061a',b:'#4a3f8a'},
  bounce:{kind:'cap',cols:['#7a4fd0','#b08af0','#4a2a8a']}, bounceCol:'#b08af0',
  cart:['#c9d2e2','#ffc928','#3a2a55'], rail:['#9c7248','#4e3420'], scale:['#ffc928','#9a6a10'], crack:['#b8a070','#e0cc98','#7a6438'], heapCol:'#7a5434',
  kiteCols:['#ff4f7b','#3fa0ff','#ffd23e','#9a6af0','#3fd6a0'], wispCol:0xffe29a, laser:'#ff4f7b',
  bloom:1, hi:0.16, rays:0, vig:0.5, sat:1.08, con:1.05, grade:{shadow:[0.92,0.92,1.12],high:[1.08,1.02,0.92]},
  skins:{swoop:w44mPincher,swoopWL:()=>w44mPincherWing(-1),swoopWR:()=>w44mPincherWing(1),wisp:w44mStarJar,kite:w44mBrolly,flinger:w44mSpooner,rang:w44mSpoonRang,clonk:w44mCoffer},
  rope:['#c9a23a','#8a6a20','#ffc928'], door:['#ffc928','#a8d8ff','#fff0a8'], bumper:['#2f4fb8','#f2f2f8','#ffc928'], stackCols:['#16162a','#2f4fb8','#f2f2f8'],
  looks:[null,
    /* the jeweller's counter: colder, silver light off a sea of cutlery */
    {sky:['#060a1e','#18244a','#46587a'],neb:['#2a4a8a','#4a3a8a'],nebI:0.2,fog:0x202a48,fogNear:20,fogFar:160,hemiSky:0xc8d4f0,hemiGround:0x3a3a50,hemiI:0.84,sunCol:0xe8eeff,sunI:0.6,
      cloudCol:'#2a3458',cloudShade:'#101830',grade:{shadow:[0.9,0.95,1.14],high:[1.02,1.04,1.06]}},
    /* under the heap: the jar cellar, dark, warm where the jars are */
    {kind:'cellar',air:'drips',dark:0.5,darkAmb:0x2a2030,sky:['#050308','#0e0a10','#1a1218'],neb:null,cloud:0,fog:0x1a1210,fogNear:12,fogFar:80,
      hemiSky:0xffd8a8,hemiGround:0x3a2418,hemiI:0.72,sunI:0.4,sunCol:0xffc070,grade:{shadow:[1.0,0.92,0.94],high:[1.1,1.0,0.86]}},
    /* the clock heap, higher up, where the wind is worst: teal at the edge of the world */
    {sky:['#04061a','#122048','#24566a'],neb:['#1f5a7a','#3a2a7a'],nebI:0.26,fog:0x18264a,fogNear:20,fogFar:170,hemiSky:0xb8e0f0,hemiGround:0x3a3a48,hemiI:0.82,sunCol:0xd8f0ff,
      cloud:0.5,cloudCol:'#203a5a',cloudShade:'#0c1428',cloudY:0.12,grade:{shadow:[0.9,0.96,1.12],high:[1.04,1.04,1.0]}},
    /* the top of the heap: the blackest sky of all, and a sullen red at its rim */
    {kind:'top',sky:['#020108','#1a0820','#5a1a3a'],neb:['#4a1a5a','#6a1a2a'],nebI:0.2,fog:0x200a24,fogNear:20,fogFar:160,hemiSky:0xc8a8d8,hemiGround:0x3a2428,hemiI:0.8,sunCol:0xffc8a0,
      cloud:0.6,cloudCol:'#3a1a3a',cloudShade:'#120610',cloudY:0.14,grade:{shadow:[0.94,0.9,1.12],high:[1.1,1.0,0.92]}}],
  /* Out on the nest: the great tree far off, heaps of glitter, cages of stars hung from branches, a chandelier, the
     woven rim of the nest behind the lane and clouds far below it; magpies cross the sky, and feathers and glitter go
     by on the wind. Under the heap: a wall of woven twigs, shelves of jars, and roots hanging down. */
  scenery(S,R){
    const W=S.W, H=S.H, far=S.far, c=w44C, k=TH.kind||'rim', Lv=S.L, top=H-16;
    S.jars=[]; S.cages=[];
    const twigs=[c.twig,c.twigD,'#6a4a2c','#5a3c24',c.twigL];
    if(k!=='cellar'){
      /* the tree the nest is in, a long way back: a trunk and great limbs, black on black */
      for(let x=-90;x<W+90;x+=80+R()*60){ const z=-112-R()*30; far.push([x-5,-70,z,10,100+top,10,'#120e22']);
        for(let i=0;i<5;i++){ const y=-12+i*10+R()*4+top, d=R()<0.5?-1:1, len=22+R()*26; for(let s=0;s<len;s+=4) far.push([x+d*s-(d<0?4.4:0),y+s*0.38,z+2,4.4,2.6,6,'#16112a']); } }
      /* heaps of glitter, far and nearer */
      for(let x=-70;x<W+70;x+=30+R()*30) w44Heap(S,x,-9+R()*3,-62-R()*34,9+R()*9,R);
      for(let x=-30;x<W+30;x+=40+R()*34) w44Heap(S,x,-5.5+R()*2,-32-R()*8,4.5+R()*3.5,R);
      /* branches over the lane with cages hung from them, and one chandelier */
      for(let x=-20;x<W+20;x+=17+R()*16){ const z=-16-R()*14, ty=H+2+R()*3, cy=5+top*0.6+R()*(4+top*0.3);
        for(let s=-3;s<10;s+=3) far.push([x+s,ty+s*0.12,z-0.6,3.2,1,1.2,'#2a1c14']);
        w44Cage(S,x+4,cy,z,1.3,ty-cy-2.8); }
      { const x=W*(0.25+R()*0.5), z=-34, ty=H+6; w44Chand(S,x,ty-9-R()*2,z,2.2,12); }
      /* the woven rim of the nest, behind the lane: courses of twigs, stakes through them, and twigs sticking out */
      for(let y=-16;y<0.8;y+=0.95) for(let x=-50;x<W+50;){ const len=4+R()*9; far.push([x,y+R()*0.25,-9.6-R()*2.6,len,0.45+R()*0.3,0.9,pick(R,twigs)]); x+=len-1-R()*2; }
      for(let x=-48;x<W+48;x+=3+R()*4) far.push([x,-16,-9.2-R()*2,0.5+R()*0.3,16.8+R()*2.4,0.6,pick(R,twigs)]);
      for(let x=-40;x<W+40;x+=7+R()*9){ const d=R()<0.5?-1:1, z=-10-R()*3; let px=x, py=0; for(let s=0;s<3+R()*4;s++){ far.push([px,py,z,1.6,0.4,0.4,pick(R,twigs)]); px+=d*1.3; py+=0.45; } }
      /* now and then something shiny caught in the weave */
      for(let x=-30;x<W+30;x+=9+R()*12){ const y=-2-R()*8, z=-8.6-R(); far.push([x,y,z,1.2,1.2,0.3,pick(R,['#ffc928','#c9d2e2','#e8c060'])]); S.glowFar.push([x+0.4,y+0.6,z+0.32,0.3,0.3,0.05,'#fffbe0']); }
      /* clouds far below */
      for(let x=-60;x<W+60;x+=16+R()*16) S.addCloud(x,-10-R()*8,-28-R()*46,R,'#2a2850');
      /* magpies crossing the sky */
      for(let i=0;i<Math.ceil(W/55)+1;i++){ const g=new T.Group(), b=new T.Mesh(geo('w44flier',w44Flier,1),MAT.vox), w1=new T.Mesh(geo('w44flierW',w44FlierWing,1),MAT.vox), w2=new T.Mesh(geo('w44flierW',w44FlierWing,1),MAT.vox);
        w2.scale.z=-1; g.add(b,w1,w2); const z=-46-R()*40, y0=11+top+R()*6, dir=R()<0.5?-1:1, sp=3+R()*3, ph=R()*9, s=0.5+R()*0.4, span=W+160; let x=R()*span-80;
        g.scale.setScalar(s); g.rotation.y=dir>0?0:Math.PI; g.position.set(x,y0,z); world.add(g);
        critters.push({tick(dt,time){ x+=dir*sp*dt; if(x>W+80) x=-80; else if(x<-80) x=W+80; g.position.x=x; g.position.y=y0+Math.sin(time*0.7+ph)*1.2; const f=Math.sin(time*7+ph)*0.8; w1.rotation.x=f; w2.rotation.x=-f; }}); }
      S.addWeather('leaf',{n:22,size:[0.22,0.08],vel:[2.4,-0.4,0],cols:['#f2f2f8','#16162a','#2f4fb8','#f2f2f8']});
      S.addWeather('star',{n:24,size:[0.06,0.06],vel:[1.4,-0.2,0],cols:['#ffc928','#ffe07a','#d8a83a']});
      S.addWeather('leaf',{n:8,z:6,size:[0.3,0.1],box:[46,18,4],vel:[3,-0.5,0],cols:['#f2f2f8','#16162a']});
    } else {
      /* under the heap: a wall of woven twigs, shelves of jars and eggs, roots and cages hanging, and dust */
      const tp=H+14;
      far.push([-30,-14,-11.5,W+60,tp+14,2,'#1e140c']);
      for(let y=-12;y<tp;y+=1.5) for(let x=-30;x<W+30;){ const len=4+R()*8; far.push([x,y+R()*0.3,-9.8-R()*0.6,len,0.8+R()*0.4,0.8,pick(R,['#3a2616','#2e1e12','#46301c','#2a1a10'])]); x+=len-0.8-R()*1.5; }
      for(let x=-24;x<W+24;x+=14+R()*10){ const y=6+R()*5; far.push([x,y,-9,7,0.4,1.6,'#5a3c24'],[x+0.3,y-1.6,-8.6,0.4,1.6,0.4,'#3a2616'],[x+6.3,y-1.6,-8.6,0.4,1.6,0.4,'#3a2616']);
        for(let i=0;i<3;i++){ const jx=x+0.8+i*2.2; if(R()<0.65){ far.push([jx,y+0.4,-8.8,1.2,0.2,1.2,'#8a94ab'],[jx,y+1.8,-8.8,1.2,0.25,1.2,'#ffc928']); S.glowFar.push([jx+0.15,y+0.5,-8.65,0.9,1.2,0.9,pick(R,['#b8862a','#a87a26','#c08a30'])],[jx+0.45,y+0.85,-7.74,0.3,0.4,0.05,'#fff3a0'],[jx+0.35,y+0.95,-7.74,0.5,0.2,0.05,'#fff3a0']); S.cages.push([jx+0.6,y+1,-8.2]); }
          else far.push([jx+0.1,y+0.4,-8.6,1,1.3,0.8,pick(R,['#bfe0e6','#d6ecd8','#e8e0d0'])]); } }
      for(let x=-20;x<W+20;x+=9+R()*10) far.push([x,H-4-R()*6,-7.5-R()*1.5,0.3,12,0.3,pick(R,['#5a3c24','#46301c'])]);
      for(let x=10;x<W;x+=26+R()*20) w44Cage(S,x,7+R()*3,-6.6,0.9,H);
      for(let x=10;x<W;x+=22+R()*18) S.addShaft(x,1.5,-5,2.2+R()*1.4,10,'#ffcf70',-0.25);
      S.addWeather('dust',{n:50,cols:['#c9a46a','#8a6440'],op:0.5});
      S.addWeather('star',{n:24,size:[0.05,0.05],cols:['#ffe9a0','#fff3a0']});
      /* the dark stretches: darker where the level says, with the light coming back at their ends */
      if(Lv.roostDim){ const d0=Lv.dark===undefined?(TH.dark||0):Lv.dark;
        critters.push({tick(){ let u=0; for(const q of Lv.roostDim) u=Math.max(u,clamp(Math.min(player.x-q[0],q[1]-player.x)/5+0.5,0,1)); Lv.dark=d0+(0.8-d0)*u; }}); }
    }
    w44Lights(S,R);
    /* when the Madam falls: every jar and cage in sight opens, and the stars go up */
    if(Lv.boss){ const fb=[];
      for(const q of S.jars.concat(S.cages)) for(let i=0;i<5;i++){ const s=0.18+R()*0.2; fb.push([q[0]+(R()-0.5)*1.4,q[1]+R()*1.6,q[2]+(R()-0.5)*0.8,s,s,s,pick(R,['#fff3a0','#ffffff','#ffe07a','#bfe6ff'])]); }
      const up=new T.Mesh(tmpGeo(voxGeo(fb,1)),MAT.glow); up.visible=false; world.add(up); let rise=0, popped=false;
      critters.push({tick(dt,time){ if(finale<0) return; if(!popped){ popped=true; for(const q of S.jars) if(Math.abs(q[0]-player.x)<20) burst(q[0],q[1],'#fff3a0',8,5,0.12,0.8,true); }
        up.visible=true; rise=Math.min(60,rise+dt*(1.2+rise*0.35)); up.position.y=rise; up.position.x=Math.sin(time*1.3)*0.3; }}); }
  },
  /* on the twigs: feathers stuck upright, pocket watches, spoons, hand mirrors, crowns, eggs, coins and rings, and
     twigs and straw everywhere */
  decor(S,D,R){
    const r=R(), y=D.ty*8, c=w44C;
    if(D.wet) return;
    if(r<0.05&&D.free(5)&&D.open) put(S.flora,w44dFeather(R),D.jx(),y,D.zb(2.4,5),0.4);
    else if(r<0.085&&D.free(3)&&D.open) put(S.near,w44dWatch(),D.jx(),y,D.zb(2.2,4.8));
    else if(r<0.12&&D.free(3)&&D.open) put(S.near,w44dSpoon(),D.jx(),y,D.zb(1.8,5));
    else if(r<0.145&&D.free(3)&&D.open) put(S.near,w44dMirror(),D.jx(),y,D.zb(2.4,4.8));
    else if(r<0.18) put(S.near,w44dCrown(pick(R,[c.ruby,c.emerald,c.sapph])),D.jx(),y,D.zb(1.5,5));
    else if(r<0.24) put(S.near,w44dEgg(R),D.jx(),y,D.zb(1.4,5));
    else if(r<0.3) put(S.near,w44dCoins(R),D.jx(),y,D.zb(1.3,5.2));
    else if(r<0.36) put(S.near,w44dRing(pick(R,[c.ruby,c.emerald,c.sapph,'#ffffff'])),D.jx(),y,D.zb(1.3,5));
    else if(r<0.5) put(S.flora,w44dTwigs(R),D.jx(),y,D.zb(1.3,5.4),0.5);
    const f=R();
    if(f<0.2) put(S.near,w44dStraw(R),D.jx(),y,D.zf());
    else if(f<0.26) put(S.near,[[-0.8,0,-0.8,1.6,0.4,1.6,c.gold],[-0.4,0.4,-0.4,0.8,0.1,0.8,c.goldL]],D.jx(),y,D.zf());
  }
};
/* one-way ledges are bundles of twigs, bound with gold thread */
SEMI_LOOKS.roostTwig=function(g,part){
  PX(g,'#7a5434',0,0,16,16);
  if(part===0){ for(let y=0;y<16;y+=3){ PX(g,'#9c7248',0,y,16,1); PX(g,'#4e3420',0,y+2,16,1); } PX(g,'#ffc928',5,0,1,16); PX(g,'#ffc928',11,0,1,16); return; }
  PX(g,'#9c7248',0,0,16,2); PX(g,'#4e3420',0,7,16,1); PX(g,'#5c3e26',0,5,16,1); PX(g,'#c9a46a',3,2,4,1); PX(g,'#c9a46a',10,3,3,1); PX(g,'#ffc928',5,0,1,8); PX(g,'#ffc928',11,0,1,8);
  if(part===2){ PX(g,INK,6,3,1,2); PX(g,INK,9,3,1,2); PX(g,'#ffb3c7',4,5,2,1); PX(g,'#ffb3c7',10,5,2,1); } };
SEMI_UNDER.roostTwig='#4e3420';


/* ---------- the levels ---------- */
/* 44-1: The Slipping Heap. Out on the rim at midnight, over heaps of loot that will not keep still: the coins and
   spoons slide like belts, back against the hero on the first heap and on toward the edge on the second; crowns stuck
   in the weave are ledges that crumble under a hero's weight; a cascade of sliding steps runs down at him; and two
   heaps hang over the last drop, sliding opposite ways. The second drop hangs over the crowns; the third is through a
   mirror, in her dressing room. For Blorp a pillar at the start, for Pogo a high ledge, for Pip coins over the drop,
   for Tumble a cracked strongbox. */
function w44l1(){
  const B=LevelBuilder(260,'roost');
  B.room(0,229).room(234,259,0,15,true);
  B.ground(0,30).ground(35,52).ground(57,70).ground(84,96).ground(100,124).ground(131,150).ground(167,229);
  /* for Blorp: a lone pillar at the edge of the nest */
  B.fill(1,2,1,12,HARD).coinCol(1,13,2);
  B.sign(4,'Madam Magpie\'s nest. Her loot slides about underfoot, and her crowns crumble.');
  B.coins(8,3,3).row(12,5,'?M?').enemy('roostSnatch',22);
  /* the first heap slides back against the hero, over gaps of four */
  B.conveyor(35,52,1,-1).row(40,5,'B?B').enemy('roostSnatch',48);
  /* the second slides on toward the edge, and the first drop rides it */
  B.conveyor(57,70,1,1).drop(64,3).coins(60,3,2);
  /* crowns in the weave, which crumble: the second drop hangs over them */
  B.row(73,4,'KK').row(77,5,'KK').row(81,4,'KK').drop(79,9).enemy('swoop',86,10,{span:9});
  B.row(88,5,'?B?').enemy('flinger',94);
  B.checkpoint(103);
  B.row(107,5,'?M?').row(111,6,'I');
  /* the cascade: steps of loot that all slide down toward the hero */
  B.fill(113,2,116,2,HARD).conveyor(113,116,3,-1).fill(117,2,120,4,HARD).conveyor(117,120,5,-1).fill(121,2,124,6,HARD).conveyor(121,124,7,-1);
  B.enemy('roostSnatch',122,8).coins(118,7,2).coins(122,9,2);
  /* for Pogo: a ledge high over the road */
  B.row(135,8,'===').coins(135,9,3);
  B.enemy('roostSnatch',141).enemy('clonk',146,8);
  /* two heaps hung over the drop, sliding opposite ways */
  B.row(153,4,'>>>>').row(160,5,'<<<<').enemy('swoop',163,11,{span:8});
  /* for Pip: coins far out over the drop */
  B.coins(153,10,10);
  B.row(171,5,'?B?').enemy('roostSnatch',176);
  /* for Tumble: a strongbox with a cracked side and coins in it */
  B.fill(180,2,184,4,HARD).clear(181,2,183,3).cracked(180,2,180,3).coinBox(181,2,183,3);
  /* her dressing mirror: a way through to the third drop */
  B.sign(187,'A mirror is a doorway. Stand at one and press {down}.');
  B.door(190,2,'w44a').enemy('roostSnatch',196);
  B.door(198,2,'w44b',true);
  B.goal(205);
  /* the dressing room: a heap that slides, crowns up to the drop, and the mirror home */
  B.fill(230,2,233,15,GROUND).ground(230,259).fill(234,2,234,15,HARD).fill(259,2,259,15,HARD);
  B.door(236,2,'w44a',true).conveyor(238,248,1,-1).coins(239,3,8).row(246,5,'KK').row(249,8,'KK').row(252,11,'HH').drop(252,12).coins(253,12,1).door(256,2,'w44b');
  return B.L;
}
/* 44-2: The Hall of Mirrors, under the jeweller's cold silver light. Ideas: mirrors that are doorways, and keys
   that must be carried past Snatchers. In the first hall the high mirror goes on and the low one goes back outside; a
   key hangs on its chain over the Snatchers' floor, for the padlock in the far wall. Out on the counter, a key hangs
   over the drop, to be caught in the leap; behind its gate a mirror climbs to a shelf with the next key, and the last
   key, high over the crowns, opens the cage that holds the second drop. The third is behind a mirror in a strongroom.
   For Blorp a hanging pillar, for Pogo a high ledge, for Nutmeg a Spikit on a ledge of coins, for Tumble a low tunnel. */
function w44l2(){
  const B=LevelBuilder(262,'roost');
  B.room(0,233).room(238,261,0,15,true);
  B.ground(0,96).ground(103,140).ground(146,233);
  B.sign(4,'A Snatcher who catches you takes your key, and it flies back to its hook.');
  B.coins(8,3,3).row(11,5,'?M?').enemy('roostSnatch',19);
  /* the first hall: walled to the sky, the way in a mirror; the low mirror inside only leads back out */
  B.fill(30,2,30,15,HARD).fill(47,2,47,15,HARD).fill(64,5,64,15,HARD).locks(64,2,64,4);
  B.door(24,2,'w44h3').door(27,2,'w44h1').door(32,2,'w44h1').door(45,2,'w44h3');
  B.row(35,5,'===').row(39,8,'===').row(42,11,'====').door(44,12,'w44h2').enemy('flinger',38).coins(39,9,3);
  /* the second chamber: the key on its chain over the Snatchers */
  B.door(49,2,'w44h2',true).row(51,5,'===').row(55,8,'===').key(57,11).coinCol(57,12,2).enemy('roostSnatch',54).enemy('roostSnatch',61);
  /* out on the counter */
  B.row(70,5,'?B?').drop(74,3).enemy('swoop',79,10,{span:9}).enemy('roostSnatch',84);
  /* for Blorp: a pillar hung from nothing, high enough to walk under */
  B.fill(88,6,88,13,HARD).coinCol(88,14,2);
  B.row(99,4,'K').enemy('roostSnatch',110);
  B.checkpoint(106);
  B.row(112,5,'?M?');
  /* for Pogo: a ledge high over the road */
  B.row(117,9,'===').coins(117,10,3);
  /* for Nutmeg: a Spikit pacing a ledge of coins */
  B.row(128,6,'HHHHH').enemy('spikit',130,7).coins(128,7,5);
  B.enemy('roostSnatch',137);
  /* a key on its chain over the drop: catch it in the leap */
  B.key(143,7).coinCol(143,9,3);
  B.fill(156,5,156,15,HARD).locks(156,2,156,4).enemy('roostSnatch',151);
  /* behind the first gate: a mirror up to the shelf and the next key, and Snatchers below */
  B.door(159,2,'w44k').fill(166,9,175,9,HARD).door(174,10,'w44k',true).key(169,10).coins(171,10,2);
  B.enemy('roostSnatch',164).enemy('roostSnatch',171);
  B.fill(176,5,176,15,HARD).locks(176,2,176,4);
  /* the cage with the second drop in it, and its key high over the crowns */
  B.locks(181,2,183,4).clear(182,3,182,3).drop(182,3);
  B.conveyor(186,195,1,-1).row(188,5,'KK').row(191,7,'KK').key(193,11).enemy('swoop',196,12,{span:8});
  /* for Tumble: a tunnel one tile high under a heap of coins */
  B.fill(199,3,203,4,HARD).coins(199,2,5).enemy('roostSnatch',206);
  B.door(209,2,'w44s').door(212,2,'w44t',true);
  B.goal(215);
  /* the strongroom */
  B.fill(234,2,237,15,GROUND).ground(234,261).fill(238,2,238,15,HARD).fill(261,2,261,15,HARD);
  B.door(240,2,'w44s',true).row(243,4,'K').row(246,6,'K').row(249,8,'K').row(252,10,'HH').drop(252,11).coins(253,11,1).coinBox(255,2,257,3).door(258,2,'w44t');
  return B.L;
}
/* 44-3: The Chandelier Cellar. Under the heap, in the dark, with her star jars to see by. Ideas: the chandeliers she
   stole, hung over the drop, to swing on from ring to ring; and long dim stretches where the jars are few and only her
   captive stars circle. A chandelier over the first drop, two in a row over the second with the trick drop in the air
   between them, then the long drop: three chandeliers and a crown to rest on. The third drop is under a cracked floor
   in a heap of coin. For Pip coins over the long drop, for Pogo a high ledge, for Tumble a cracked strongbox. */
function w44l3(){
  const B=LevelBuilder(232,'roost');
  B.set('dark',0.5).set('lightR',5).set('roostDim',[[100,118],[160,185]]);
  B.ground(0,26).ground(41,61).ground(89,121).ground(151,157).ground(158,159,4).ground(160,180,6).ground(181,231);
  B.sign(4,'Her chandeliers hang over the dark. Leap for a ring; {jump} lets go.');
  B.coins(8,3,3).row(12,5,'?M?').enemy('roostSnatch',21).enemy('wisp',17,7,{rx:1.4,sp:1.1});
  /* the first chandelier */
  B.vine(33,10,6).coins(32,3,3);
  B.drop(47,3).enemy('roostSnatch',52).row(55,5,'B?B').enemy('wisp',57,8,{rx:1.4,sp:1.2});
  /* two in a row, and a drop in the air between them */
  B.vine(66,10,6).vine(78,10,6).drop(72,9).enemy('swoop',84,12,{span:9});
  B.checkpoint(92);
  B.row(96,5,'?M?');
  /* the dim stretch: Spooners, Coffers and a captive star */
  B.enemy('flinger',104).enemy('clonk',109,8).enemy('wisp',113,6,{rx:1.4,sp:1.2}).enemy('roostSnatch',117);
  /* the long drop: three chandeliers and a crown to rest on */
  B.vine(126,10,6).row(132,3,'KK').vine(139,10,6).vine(147,11,6).enemy('swoop',143,13,{span:8});
  /* for Pip: coins out over it */
  B.coins(128,11,8);
  B.row(153,5,'?B?');
  /* the heap of coin: a cracked floor in it, and the third drop below */
  B.clear(162,2,176,4).cracked(166,5,167,5).drop(171,2).coinBox(163,2,169,3).row(174,4,'I').door(176,2,'w44c').enemy('roostSnatch',172,6);
  B.door(184,2,'w44c',true).enemy('wisp',176,9,{rx:1.4,sp:1.2});
  /* for Pogo: a ledge high over the road */
  B.row(190,9,'===').coins(190,10,3);
  /* for Tumble: a strongbox with a cracked side */
  B.fill(194,2,198,4,HARD).clear(195,2,197,3).cracked(194,2,194,3).coinBox(195,2,197,3);
  B.enemy('roostSnatch',203);
  B.goal(208);
  return B.L;
}
/* 44-4: The Clock Heap. High on the heap where she piles the clocks she has taken, and the wind is worst. Ideas: the
   clocks keep the beat, and their red and blue faces come and go under the hero's feet, over the drop and up a stair
   of them; and her stolen umbrellas fly in flocks on the wind, to be bounced on across the widest drop of all. The
   jeweller's balance hangs between. The first drop sits on the road, the second high over the clock stair, the third
   in a padlocked cage behind a mirror. For Pip coins over the umbrellas, for Pogo a high ledge, for Tumble a cracked
   strongbox, for Blorp a pillar hung over the road. */
function w44l4(){
  const B=LevelBuilder(258,'roost');
  B.room(0,227).room(232,257,0,15,true).beat(2.4);
  B.ground(0,30).ground(45,70).ground(84,112).ground(132,160).ground(181,227);
  B.sign(4,'Her clocks keep time: red and blue swap on every tick.');
  B.coins(8,3,3).row(12,5,'?M?').enemy('roostSnatch',22);
  /* clock faces over the first drop */
  B.row(33,3,'RRR').row(37,4,'UUU').row(41,3,'RRR').coins(37,6,3);
  B.drop(56,3).enemy('flinger',62).enemy('swoop',52,10,{span:8}).row(58,5,'B?B');
  /* the jeweller's balance */
  B.scales(73,4,79,5,3,2.5).coins(73,6,3);
  B.enemy('roostSnatch',92).row(96,5,'?L?');
  B.checkpoint(100);
  B.row(104,5,'?M?');
  /* the umbrellas on the wind, and a crown to rest on */
  B.sign(109,'Stolen umbrellas ride the wind. Bounce on one.');
  B.flock(110,134,4,1.8,-1,0.5).row(121,4,'KK');
  /* for Pip: coins far out over it */
  B.coins(116,10,10);
  B.enemy('roostSnatch',140).enemy('clonk',144,8);
  /* for Pogo: a ledge high over the road */
  B.row(148,9,'===').coins(148,10,3);
  /* for Tumble: a strongbox with a cracked side */
  B.fill(152,2,156,4,HARD).clear(153,2,155,3).cracked(152,2,152,3).coinBox(153,2,155,3);
  /* the clock stair, and the second drop high over it */
  B.row(163,3,'RR').row(166,5,'UU').row(169,4,'RR').row(172,6,'UU').row(175,4,'RR').row(178,3,'UU').drop(172,10);
  /* for Blorp: a pillar hung from nothing, high enough to walk under */
  B.fill(188,6,188,13,HARD).coinCol(188,14,2);
  B.door(192,2,'w44p').enemy('roostSnatch',198);
  B.door(202,2,'w44q',true);
  B.goal(206);
  /* the clockmaker's cupboard: a key on its chain, and the cage with the third drop */
  B.fill(228,2,231,15,GROUND).ground(228,257).fill(232,2,232,15,HARD).fill(257,2,257,15,HARD);
  B.door(234,2,'w44p',true).row(238,4,'==').row(241,7,'==').key(242,10).coins(244,8,3).enemy('roostSnatch',247);
  B.locks(250,2,252,4).clear(251,3,251,3).drop(251,3).door(254,2,'w44q');
  return B.L;
}
/* 44-5: The Top of the Heap. The last climb to her nest, under the blackest sky. Ideas: a ride up the heap on a
   twig rail, and a boost along the rim over a drop too wide to walk; then her padlocked gate, kept by Snatchers, and
   the nest itself. The first drop rides over the rail, the second is up a stair of crowns that crumble, the third in
   her jewel box, through a mirror. For Pip coins over the boost, for Pogo a high ledge, for Tumble a cracked strongbox,
   for Nutmeg a Spikit on a ledge of coins. */
function w44l5(){
  const B=LevelBuilder(232,'roost');
  B.room(0,195).room(200,231,0,15,true);
  B.ground(0,24).ground(68,95).ground(105,142);
  B.sign(4,'The top of the heap. Madam Magpie is waiting.');
  B.coins(8,3,3).row(12,5,'?M?').enemy('roostSnatch',20);
  /* the twig rail up and over the heap */
  B.cart(25,2,3,[[10,0],[6,4],[8,0],[6,-4],[10,0]]).coins(42,8,3).drop(46,8).enemy('swoop',52,12,{span:8});
  B.row(74,5,'B?B').enemy('flinger',80).enemy('roostSnatch',86);
  /* her jewel box, through a mirror */
  B.door(77,2,'w44j');
  /* the boost along the rim, over a wide drop */
  B.boost(89,93,1).coins(98,8,4);
  /* for Pip: coins far out over the drop */
  B.coins(97,11,6);
  B.checkpoint(109);
  B.row(113,5,'?M?');
  /* a stair of crowns that crumble, and the second drop at its head */
  B.row(117,4,'KK').row(120,6,'KK').row(123,8,'KK').drop(126,11);
  /* for Nutmeg: a Spikit pacing a ledge of coins */
  B.row(127,6,'HHHH').enemy('spikit',129,7).coins(127,7,4);
  /* her gate, and its key on a chain over the Snatchers */
  B.key(131,6).enemy('roostSnatch',134).fill(138,5,138,15,HARD).locks(138,2,138,4);
  B.warp(140,2,'w44nest');
  /* the nest: walls to the sky, in by the pipe */
  B.fill(143,2,146,15,HARD).ground(143,195).fill(187,2,195,15,HARD);
  B.warp(148,2,'w44nest',true);
  B.boss(172,151,184,18,'magpie');
  /* the jewel box: a heap that slides, crowns, and a mirror back */
  B.fill(196,2,199,15,GROUND).ground(196,231).fill(200,2,200,15,HARD).fill(231,2,231,15,HARD);
  B.door(202,2,'w44j',true).conveyor(205,214,1,-1).coins(206,3,8).row(216,4,'KK').row(219,7,'KK').row(222,10,'HH').drop(222,11).coins(223,11,1).row(226,5,'L').door(228,2,'w44k');
  B.door(84,2,'w44k',true);
  return B.L;
}

/* ---------- the island on the map ---------- */
/* the heap of glitter, step on step of coin and cutlery, with the great jar of stars on top */
function w44mpHeap(){ const c=w44C, cols=[c.gold,c.goldD,c.silver,'#e8c060',c.silverD,'#d8a83a'], b=[];
  for(let i=0;i<7;i++){ const s=24-i*3.2, y=i*2.6; b.push([-s/2,y,-s/2,s,2.6,s,cols[i%6]]);
    const e=s/2-0.6; b.push([-e,y+2.6,e-0.8,1.4,1.2,1.4,cols[(i+2)%6]],[e-1.6,y+2.6,-e,1.2,1.6,1.2,c.ruby],[e-0.8,y+2.6,e-1.2,1,2.4,0.4,c.silverL],[-e+0.6,y+2.6,-e+0.4,1.6,0.6,1.6,c.gold]); }
  b.push([-2.6,18.2,-2.6,5.2,0.8,5.2,c.goldD]); return b; }
function w44mpJar(){ const g='#9cc0e0', c=w44C; return [[-4,19,-4,8,1,8,c.silverD],[-4,20,-4,1,12,1,g],[3,20,-4,1,12,1,g],[-4,20,3,1,12,1,g],[3,20,3,1,12,1,g],[-4.4,32,-4.4,8.8,1.6,8.8,c.gold],[-1.4,33.6,-1.4,2.8,1.4,2.8,c.goldD],[-4.2,30.6,-4.2,8.4,0.8,8.4,'#c84a6a']]; }
function w44mpGlow(){ return [[-2,21,-2,4,8.6,4,'#c8902a'],[-3.6,20,-3.6,7.2,0.4,7.2,'#ffe9a0']]; }
function w44mpStar(){ return [[-0.9,-4.6,-0.9,1.8,9.2,1.8,'#fffbe0'],[-3.4,-0.9,-0.9,6.8,1.8,1.8,'#fffbe0'],[-0.9,-0.9,-3.4,1.8,1.8,6.8,'#fffbe0'],[-1.8,-1.8,-1.8,3.6,3.6,3.6,'#fff3a0'],[-2.4,1.6,-0.5,1,1,1,'#ffe07a'],[1.4,-2.6,-0.5,1,1,1,'#ffe07a']]; }

defWorld({n:44,name:'The Glitter Roost',theme:'roost',levels:[w44l1,w44l2,w44l3,w44l4,w44l5],
  map:{
    /* woven twigs, and drifts of coin in the hollows */
    ground:(h,p)=>[p<0.18?['#d8a83a','#c99a30']:p<0.5?['#8a6440','#7e5a38']:['#7a5434','#6e4a2c'],['#5c3e26','#4e3420']],
    pond:['#ffd86a','#e0a830','#a06a10'],
    under:['#6b4a32','#4e3420','#2e1e12'],
    scatter(M,c){ const r=c.r;
      if(r<0.06&&c.clear(1.6)){ M.put(M.land,w44dJar(),c.x,c.y,c.z,0.8); M.put(M.glow,w44dJarStar(),c.x,c.y,c.z,0.8); if(c.r2<0.5) M.lamp(c.x,c.y+0.5,c.z+0.3,0xffdc8a,1,5); }
      else if(r<0.1&&c.clear(2)) M.put(M.flora,w44dFeather(c.R),c.x,c.y,c.z,0.7,0.4);
      else if(r<0.16) M.put(M.land,w44dSpoon(),c.x,c.y,c.z,0.8);
      else if(r<0.22) M.put(M.land,w44dEgg(c.R),c.x,c.y,c.z,0.9);
      else if(r<0.3) M.put(M.land,w44dCoins(c.R),c.x,c.y,c.z,1);
      else if(r<0.35) M.put(M.land,w44dCrown(pick(c.R,[w44C.ruby,w44C.emerald,w44C.sapph])),c.x,c.y,c.z,0.9);
      else if(r<0.42) M.put(M.land,w44dWatch(),c.x,c.y,c.z,0.8);
      else if(r<0.55) M.put(M.flora,w44dTwigs(c.R),c.x,c.y,c.z,0.8,0.4);
      if(r>0.92) M.mote({kind:1,x:c.x,y:c.y+0.5+c.r2*0.6,z:c.z,col:'#ffe9a0',size:0.05,span:0.6,rate:0.3}); },
    /* the heap of glitter, and on top of it the great jar, glowing, with a star turning inside and sparks round it */
    landmark(M,x,y,z){
      const k=1.3; M.put(M.land,w44mpHeap(),x,y,z,k); M.put(M.land,w44mpJar(),x,y,z,k); M.put(M.glow,w44mpGlow(),x,y,z,k);
      M.spin(M.part(w44mpStar(),x,y+25.5/8*k,z,k,MAT.glow),'y',0.8);
      M.lamp(x,y+3.3*k,z+0.8,0xffdc8a,2.2,11);
      for(let i=0;i<8;i++){ const a=i/8*6.283; M.mote({kind:1,x:x+Math.cos(a)*1.2,y:y+3.4+(i%3)*0.5,z:z+Math.sin(a)*0.9,col:i%2?'#fff3a0':'#ffffff',size:0.07,span:0.5,rate:0.4+i*0.05}); } }
  }});
