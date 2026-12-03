/* ================= World 45: The Colourless Keep ================= */
/* The Emperor's keep, afloat in a blank white-grey sky at the far end of the rainbow bridge. Everything in it has had
   the colour wrung out: grey stone, grey paper, grey clocks that all say four o'clock, rows of grey statues of the
   Emperor, filing cabinets stacked up into towers, and endless corridors of drawers. The only colours left are the
   ones he has bottled: jars of red, orange, yellow, green, blue and violet on his shelves, and the pipes that carry
   more of it away to the Wringer, the great machine that squeezed the rainbow dry. The picture itself is drained
   (its saturation runs 0.15 in 45-1, 0.3, 0.45, 0.6, and 0.35 for the Wringer), and comes back a step with every
   stomp on the Emperor, until the last one floods the sky with colour and puts the rainbow back.
   45-1 the grey gate over the cloud sea, 45-2 the filing halls, 45-3 the colour works, 45-4 the gallery of rogues,
   45-5 the roof of the keep and the Wringer. Its own creatures are the Drab, the Clerk, the Yawn and the Eraser, and
   the paint press redresses the Clonk. */

/* ---------- the tunes ---------- */
/* @song */
/* A minor, a clockwork minuet that keeps getting stuck: a music box hammers the same note five times over (humdrum,
   humdrum), a harpsichord ticks out the chords, an organ holds them, a bassoon goes oom-pah, and the drums are a
   tick and a tock. The middle section breaks out into C major with a bell an octave up, as if a colour had slipped
   through, and is filed away again. */
SONGS.keep=(()=>{
  const A='A4 A4 A4 A4 A4 - C5 B4  A4 A4 A4 A4 A4 - E4 .  D5 D5 D5 D5 F5 - E5 D5  E5 - B4 - G#4 - E4 . ';
  const A2='A4 A4 A4 A4 A4 - C5 E5  A5 - G5 F5 E5 - D5 C5  D5 D5 D5 D5 C5 B4 A4 G#4  A4 - - - . . E4 . ';
  const Bm='E5 - G5 - C6 - B5 A5  G5 - - - D5 - G5 .  A5 - C6 - E6 - D6 C6  B5 - - - G5 - E5 .  F5 - A5 - C6 - A5 F5  G5 - E5 - C5 - E5 G5  F5 - D5 - A5 - F5 D5  E5 - - - G#5 - B5 . ';
  const up=s=>s.replace(/([A-G][#b]?)(\d)/g,(m,n,o)=>n+(+o+1));
  const rest=n=>Array(n).fill('.').join(' ')+' ';
  const ch=['Am Am Dm E','Am F E7 Am','C G Am Em F C Dm E','Am Am Dm E','Am F E7 Am'].join(' ');
  const dA='kt . T . st . T . ', dF='kt . T . st T s s ', dS=dA+dA+dA+dF;
  const dB='kxh . h t sh . h T '+'kh . h t sh . h T '.repeat(6)+'kh . h t s s m l ';
  return song({key:'A minor',bpm:120,ec:0.75,fb:0.3},
    [{w:'triangle',v:0.13,h:4,g:0.6,e:1,r:0.3,pan:0.1},A+A2+Bm+A+A2],
    [{w:'sine',v:0.05,h:3,g:0.5,e:1,r:0.4,pan:0.3},rest(64)+up(Bm)+rest(64)],
    [{w:'square',v:0.022,g:0.35,lp:[7,1.3],pan:-0.3,r:0.2},musArp(ch,8,'1 5 8 5 3^ 5 8 5','A3')],
    [{w:'sawtooth',v:0.012,a:0.2,s:0.85,g:0.95,lp:[2.5,2.5],r:0.6,pan:0.25},musChord(ch,8,'x - - - x - - -','E4')],
    [{w:'triangle',v:0.24,g:0.55},musArp(ch,8,'1 . 5 . 1 . 5 .','A2')],
    [{dr:1,v:0.8},dS+dS+dB+dS+dS]);
})();
/* the last fight: Emperor Humdrum. D minor at a pompous gallop: the same five hammered D's as the keep's tune, now on
   a buzzing saw, over an organ that stabs in threes, a ticking arpeggio and a driving bass; the drums tick and tock
   under the kick. The middle section fights its way up through F and B-flat to a high G, the colours pushing back,
   before A7 drags it home to the grey. */
SONGS.keepBoss=(()=>{
  const A='D5 D5 D5 D5 D5 - F5 E5  D5 D5 D5 D5 D5 - A4 .  Bb4 - D5 - F5 - Bb5 A5  A5 - G5 F5 E5 - C#5 . ';
  const A2='D5 D5 D5 D5 D5 - F5 A5  G5 - Bb5 - D6 - Bb5 G5  A5 - G5 F5 E5 D5 C#5 E5  D5 - - - . . A4 . ';
  const B='F5 - A5 - C6 - A5 F5  E5 - G5 - C6 - G5 E5  F5 - A5 - D6 - A5 F5  E5 - C#5 - A5 - - .  Bb5 - - A5 G5 - F5 .  A5 - - G5 F5 - C6 .  Bb5 - D6 - G6 - D6 Bb5  A5 - C#6 - E6 - A5 . ';
  const ch=['Dm Dm Bb A','Dm Gm A7 Dm','F C Dm A Bb F Gm A7','Dm Dm Bb A','Dm Gm A7 Dm'].join(' ');
  const g='kh t sh T kh kh sh T ', c='kxh t sh T kh kh sh T ', f='kh t sh sh m m l l ', dS=c+g+g+f;
  const dB='kx o s o k k s o '+'k o s o k k s o '.repeat(6)+'s s s s m m l l ';
  return song({key:'D minor',bpm:160,ec:0.75,fb:0.3},
    [{w:'sawtooth',v:0.042,det:10,vib:8,g:0.85,lp:[6,3],e:1,r:0.15},A+A2+B+A+A2],
    [{w:'square',v:0.016,g:0.45,lp:[4,1.5],pan:-0.3,r:0.4},musChord(ch,8,'x . . x . . x .','A3')],
    [{w:'triangle',v:0.07,h:2,g:0.35,pan:0.35,e:1},musArp(ch,8,'1 3 5 8 5 3 5 8','D4')],
    [{w:'sawtooth',v:0.06,g:0.6,lp:[7,1.5]},musArp(ch,8,'1 1 8 1 1 8 1 5','D2')],
    [{dr:1,v:0.95},dS+dS+dB+dS+dS]);
})();
/* @endsong */

/* ---------- colours ---------- */
const w45C={ink:'#2a2a30',d1:'#4a4a50',d2:'#6a6a70',m:'#8e8e94',l1:'#b4b4ba',l2:'#d4d4d8',w:'#eeeef0',paper:'#f4f4f0',skin:'#c4c4c8'};
/* the rainbow, as the Emperor has it bottled: red, orange, yellow, green, blue, indigo, violet */
const w45Rain=['#ff3b3b','#ff9a2a','#ffe02a','#3ad04a','#2a8aff','#5a4aff','#c04aff'];
const w45RainNames=['Red','Orange','Yellow','Green','Blue','Indigo','Violet'];

/* ---------- props beside the lane (eighths of a tile) ---------- */
/* a filing cabinet of four drawers, sometimes with one pulled out and papers sticking up */
function w45dCabinet(R){ const c=pick(R,['#a4a4aa','#9a9aa0','#b0b0b6']), d=shade(c,0.7), b=[[-3.5,0,-3,7,15,6,c],[-3.6,15,-3.1,7.2,0.5,6.2,shade(c,1.15)]];
  const out=R()<0.35?((R()*4)|0):-1;
  for(let i=0;i<4;i++){ const y=0.5+i*3.6, z=i===out?5.4:3;
    b.push([-3.2,y,z,6.4,3.2,0.3,shade(c,1.06)],[-1.2,y+1.5,z+0.3,2.4,0.5,0.5,d],[-0.9,y+2.3,z+0.3,1.8,0.6,0.1,w45C.paper]);
    if(i===out) b.push([-3,y+0.3,3,6,2.8,2.4,shade(c,0.92)],[-2.6,y+3.1,3.3,5.2,1.2,1.8,w45C.paper]); }
  return b; }
/* a stack of paper, slightly askew */
function w45dPapers(R){ const b=[], n=3+((R()*5)|0); for(let i=0;i<n;i++){ const j=(R()-0.5)*0.8; b.push([-2.6+j,i*0.6,-3.2+j,5.2,0.6,6.4,i%3?w45C.paper:'#e4e4e0']); } b.push([-2.7,n*0.6,-1,1,0.2,2,w45C.d2]); return b; }
/* a clock on a post. Every clock in the keep says four o'clock: the minute hand up, the hour hand down to the right */
function w45dClock(){ const k=w45C.ink, b=[[-0.5,0,-0.5,1,12,1,w45C.d2],[-1.6,0,-1.6,3.2,0.8,3.2,w45C.d1],
    [-3.9,12.6,-0.8,7.8,6.4,1.2,w45C.d1],[-3.2,11.9,-0.8,6.4,7.8,1.2,w45C.d1],[-3.4,13.1,0.4,6.8,5.4,0.3,w45C.w],[-2.7,12.4,0.4,5.4,6.8,0.3,w45C.w],
    [-0.3,15.6,0.75,0.6,2.8,0.15,k],[0.2,14.8,0.75,1.2,0.6,0.15,k],[1.2,14.3,0.75,1,0.6,0.15,k],[-0.5,15.3,0.8,1,1,0.15,k]];
  for(const q of [[-0.3,18.1],[-0.3,12.6],[2.6,15.4],[-3.2,15.4]]) b.push([q[0],q[1],0.72,0.6,0.5,0.1,w45C.m]);
  return b; }
/* a little statue of the Emperor on a plinth: one of a great many, all the same */
function w45dStatue(){ const a=w45C.l1, l=w45C.l2, d=shade(w45C.l1,0.85); return [[-3,0,-3,6,3,6,l],[-3.4,3,-3.4,6.8,0.6,6.8,a],
  [-2.2,3.6,-1.8,4.4,7,3.6,a],[-2.4,9.8,-2,4.8,1,4,l],[-1.4,10.6,-1.2,2.8,3.2,2.4,a],[-0.4,11.4,1.2,0.8,1.2,0.6,d],[-1.2,10.6,1.2,2.4,0.5,0.4,l],
  [-1.6,13.8,-1.4,3.2,1,2.8,l],[-1.6,14.8,-1.4,0.8,0.8,0.8,l],[0.8,14.8,-1.4,0.8,0.8,0.8,l],[-0.4,14.8,0.6,0.8,0.8,0.8,l],[2.2,5,-0.8,1.2,4,1.6,d]]; }
/* a grey potted fern: even the plants have gone grey */
function w45dPlant(R){ const b=[[-2,0,-2,4,3,4,w45C.d2],[-2.3,3,-2.3,4.6,0.6,4.6,w45C.m]], g=['#9a9a9a','#8a8a8a','#a8a8a8'];
  for(let i=0;i<6;i++){ const a=i/6*6.283+R(), h=4+R()*4, x=Math.cos(a)*1.6, z=Math.sin(a)*1.6; b.push([x-0.4,3.4,z-0.4,0.8,h,0.8,pick(R,g)],[x+Math.cos(a)*0.8-0.5,3.4+h,z+Math.sin(a)*0.8-0.5,1,0.6,1,pick(R,g)]); }
  return b; }
/* an in-tray with papers waiting in it */
function w45dTray(){ return [[-3,0,-2.4,6,0.5,4.8,w45C.d2],[-3,0.5,-2.4,0.4,1.4,4.8,w45C.d2],[2.6,0.5,-2.4,0.4,1.4,4.8,w45C.d2],[-2.6,0.5,-2.2,5.2,1.2,4.4,w45C.paper],[-2.6,3.4,-2.4,6,0.4,4.8,w45C.d1],[-2.6,3.8,-2.2,5.2,0.8,4.4,w45C.paper],[-3,0.5,-2.4,0.4,3.3,0.4,w45C.d1],[2.6,0.5,-2.4,0.4,3.3,0.4,w45C.d1]]; }
/* a bottle of colour on a little stand: the stand is grey, the colour glows */
function w45dJarStand(){ return [[-2.4,0,-2.4,0.6,5,0.6,w45C.d1],[1.8,0,-2.4,0.6,5,0.6,w45C.d1],[-2.4,0,1.8,0.6,5,0.6,w45C.d1],[1.8,0,1.8,0.6,5,0.6,w45C.d1],[-2.8,5,-2.8,5.6,0.6,5.6,w45C.d2],[-0.8,9.8,-0.8,1.6,1,1.6,'#a07850']]; }
function w45dJarGlass(){ return [[-1.8,5.6,-1.8,3.6,3.4,3.6,'#ffffff'],[-0.9,9,-0.9,1.8,0.8,1.8,'#ffffff']]; }
/* a drum of grey paint, a dribble down its side */
function w45dDrum(){ return [[-2.6,0,-2.6,5.2,6,5.2,w45C.d2],[-2.7,1.2,-2.7,5.4,0.5,5.4,w45C.d1],[-2.7,4.2,-2.7,5.4,0.5,5.4,w45C.d1],[-2.2,6,-2.2,4.4,0.3,4.4,w45C.l1],[-1,4,2.62,1,2.3,0.15,w45C.l2],[-2.6,0,2.6,1.6,0.2,1.4,w45C.l2]]; }

/* ---------- the far view (in tiles) ---------- */
/* a floating rock: a flat top and steps that narrow underneath it */
function w45Rock(far,x,y,z,w){ for(let k=0;k<5;k++){ const ww=w*(1-k*0.18); far.push([x-ww/2,y-(k+1)*0.9,z-ww*0.33,ww,0.9,ww*0.66,k%2?'#8a8a90':'#7c7c82']); } far.push([x-w/2,y-0.2,z-w*0.33,w,0.25,w*0.66,'#b8b8bc']); }
/* a tower of filing cabinets, drawer on drawer, sometimes with a clock on top */
function w45Tower(S,x,y,z,w,h,R){ const far=S.far, c=pick(R,['#a4a4aa','#9a9aa0','#b0b0b6','#a8a8a8']), d=shade(c,0.72);
  far.push([x-w/2,y,z-w/2,w,h,w,c],[x-w/2-0.1,y+h,z-w/2-0.1,w+0.2,0.3,w+0.2,shade(c,1.14)]);
  for(let k=0.3;k<h-0.9;k+=1.3) far.push([x-w/2+0.12,y+k,z+w/2,w-0.24,1.1,0.06,shade(c,1.06)],[x-0.3,y+k+0.6,z+w/2+0.06,0.6,0.14,0.1,d],[x-0.22,y+k+0.85,z+w/2+0.06,0.44,0.16,0.03,w45C.paper]);
  if(R()<0.5) w45ClockFar(far,x,y+h+1.3,z,Math.min(1.2,w*0.5)); }
/* a clock face far away, at four o'clock like all the others */
function w45ClockFar(list,x,y,z,r){ const k=w45C.ink;
  list.push([x-r-0.12,y-r*0.7-0.12,z-0.12,2*r+0.24,1.4*r+0.24,0.12,w45C.d1],[x-r*0.7-0.12,y-r-0.12,z-0.12,1.4*r+0.24,2*r+0.24,0.12,w45C.d1],
    [x-r,y-r*0.7,z,2*r,1.4*r,0.1,w45C.w],[x-r*0.7,y-r,z,1.4*r,2*r,0.1,w45C.w],
    [x-0.06*r,y,z+0.1,0.12*r,0.82*r,0.04,k],[x,y-0.18*r,z+0.1,0.32*r,0.12*r,0.04,k],[x+0.26*r,y-0.34*r,z+0.1,0.28*r,0.12*r,0.04,k]); }
/* a statue of the Emperor far away */
function w45StatueFar(far,x,y,z,s){ far.push([x-0.5*s,y,z-0.5*s,s,0.45*s,s,w45C.l2],[x-0.34*s,y+0.45*s,z-0.3*s,0.68*s,1.1*s,0.6*s,w45C.l1],
  [x-0.21*s,y+1.55*s,z-0.2*s,0.42*s,0.5*s,0.4*s,w45C.l1],[x-0.24*s,y+2.05*s,z-0.22*s,0.48*s,0.18*s,0.44*s,w45C.l2]); }
/* a shelf of bottled colours: the only bright things in the whole view */
function w45Shelf(S,x,y,z,n,R){ S.far.push([x-0.3,y,z-0.5,n*0.9+0.5,0.16,1,w45C.d2],[x-0.2,y-0.6,z-0.2,0.15,0.6,0.15,w45C.d1],[x+n*0.9,y-0.6,z-0.2,0.15,0.6,0.15,w45C.d1]);
  const o=(R()*7)|0; for(let i=0;i<n;i++){ const c=w45Rain[(o+i)%7], h=0.7+R()*0.4; S.glowFar.push([x+i*0.9,y+0.16,z-0.3,0.6,h,0.6,c]); S.far.push([x+i*0.9-0.04,y+0.16+h,z-0.34,0.68,0.16,0.68,'#5a5a60']); } }
/* a pipe carrying colour away, with windows on it where the colour shows going past */
function w45PipeRun(S,x0,x1,y,z,R){ S.far.push([x0,y,z-0.4,x1-x0,0.8,0.8,'#7a7a80']);
  for(let x=x0;x<x1;x+=4) S.far.push([x,y-0.1,z-0.5,0.3,1,1,'#5a5a60']);
  for(let x=x0+2;x<x1-1;x+=7) S.glowFar.push([x,y+0.18,z+0.41,1.4,0.44,0.04,pick(R,w45Rain)]); }
/* the rainbow bridge, far off: the road the heroes came in by, its bands wrung pale */
function w45Bridge(S,W){ const far=S.far, cols=['#e8b8b8','#ecd0b0','#ece6b0','#b8dcb8','#b0c8ec','#c8b8e8'];
  for(let x=-90;x<W*0.45;x+=2){ const u=(x+90)/(W*0.45+90), y=-6+u*12, z=-70+u*20;
    for(let i=0;i<6;i++) far.push([x,y+i*0.42,z,2.05,0.42,1.2,cols[i]]); } }
/* The Wringer: a great mangle as big as a house. Two rollers squeeze whatever goes in at the hopper on top, a crank
   wheel turns them, and the chimney puffs grey. Pipes bring colour in from both sides; what comes out under the
   rollers is a grey sheet. */
function w45Wringer(S,x,y,z,s){ const far=S.far, gf=S.glowFar, a='#5a5a60', b='#6e6e74', l='#8e8e94', k='#3a3a40';
  far.push([x-7*s,y,z-4*s,14*s,3*s,8*s,a],[x-7.4*s,y+3*s,z-4.2*s,14.8*s,0.5*s,8.4*s,b],
    [x-6.6*s,y+3.5*s,z-1.2*s,1.4*s,10*s,2.4*s,b],[x+5.2*s,y+3.5*s,z-1.2*s,1.4*s,10*s,2.4*s,b],[x-6.8*s,y+13.5*s,z-1.4*s,13.6*s,1*s,2.8*s,a]);
  for(const cy of [6,9.4]){ far.push([x-5.2*s,y+(cy-1.3)*s,z-0.8*s,10.4*s,2.6*s,1.6*s,l],[x-5.2*s,y+(cy-0.8)*s,z-1.3*s,10.4*s,1.6*s,2.6*s,l]);
    for(let i=0;i<5;i++) far.push([x-5*s+i*2.2*s,y+(cy-1.35)*s,z+0.8*s,0.3*s,2.7*s,0.05,k]); }
  /* the grey sheet coming out under the rollers */
  far.push([x-4.6*s,y+3.6*s,z+0.6*s,9.2*s,0.2*s,3.4*s,w45C.l2],[x-4.6*s,y+3.6*s,z+3.8*s,9.2*s,0.6*s,0.2*s,w45C.l1]);
  /* the crank wheel */
  for(let i=0;i<8;i++){ const an=i/8*6.283; far.push([x+7*s+Math.cos(an)*2.4*s-0.3*s,y+8*s+Math.sin(an)*2.4*s-0.3*s,z+1.3*s,0.6*s,0.6*s,0.5*s,k]); }
  far.push([x+6.8*s,y+7.8*s,z+1.3*s,0.4*s,0.4*s,0.5*s,k],[x+7*s,y+5.6*s,z+1.4*s,0.25*s,4.8*s,0.3*s,k],[x+4.6*s,y+7.9*s,z+1.4*s,4.8*s,0.25*s,0.3*s,k]);
  /* the hopper, and the chimney */
  far.push([x-4*s,y+14.5*s,z-2.4*s,8*s,1.4*s,4.8*s,b],[x-5*s,y+15.9*s,z-3*s,10*s,1.6*s,6*s,l],[x+3*s,y+14.5*s,z-1*s,1.8*s,12*s,1.8*s,a],[x+2.7*s,y+26.5*s,z-1.3*s,2.4*s,0.8*s,2.4*s,k]);
  /* pipes bringing colour in from both sides, windows glowing */
  for(const sd of [-1,1]){ const px=x+sd*7*s, len=30; far.push([sd<0?px-len:px,y+11*s,z-0.5*s,len,1*s,1*s,'#7a7a80']);
    for(let i=1;i<6;i++) gf.push([px+sd*i*5-0.7,y+11.2*s,z+0.52*s,1.4,0.5*s,0.04,w45Rain[(i+(sd<0?0:3))%7]]); }
  /* a glimpse of colour in the hopper, about to be wrung grey */
  for(let i=0;i<6;i++) gf.push([x-4.2*s+i*1.45*s,y+17.5*s,z-1*s,1.2*s,0.6*s,2*s,w45Rain[i]]); }
/* the rainbow that comes back when the Emperor falls: seven bands in an arch, hidden until then */
function w45Rainbow(cx,base,z,r0){ const b=[], n=56;
  for(let i=0;i<7;i++){ const r=r0-i*1.5; for(let k=0;k<=n;k++){ const a=k/n*Math.PI, x=cx+Math.cos(a)*r, y=base+Math.sin(a)*r; b.push([x-0.9,y-0.75,z+i*0.05,1.8,1.5,0.4,w45Rain[i]]); } }
  return b; }
/* portraits of the four rogues, in heavy frames: King Grump, Queen Grizzle, Baron Blackout and Madam Magpie */
function w45Portrait(far,x,y,z,who){ const fr='#8a8478', bg=['#a06a5a','#5a6a9a','#3a3a48','#6a8a9a'][who];
  far.push([x-1.7,y,z,3.4,4.4,0.2,fr],[x-1.4,y+0.3,z+0.1,2.8,3.8,0.15,bg],[x-1.8,y-0.1,z+0.05,3.6,0.3,0.3,shade(fr,1.2)],[x-1.8,y+4.3,z+0.05,3.6,0.3,0.3,shade(fr,1.2)]);
  const f=z+0.27;
  if(who===0) far.push([x-0.8,y+0.9,f,1.6,1.6,0.05,'#f0b090'],[x-0.9,y+2.5,f,1.8,0.6,0.05,'#ffc828'],[x-0.9,y+3.1,f,0.4,0.4,0.05,'#ffc828'],[x+0.5,y+3.1,f,0.4,0.4,0.05,'#ffc828'],[x-0.5,y+1.1,f+0.02,1,0.25,0.03,'#7a2a2a'],[x-1.2,y+0.3,f,2.4,0.7,0.05,'#c83a3a']);
  else if(who===1) far.push([x-0.9,y+0.9,f,1.8,1.6,0.05,'#8a6a4a'],[x-1,y+2.3,f,0.5,0.5,0.05,'#8a6a4a'],[x+0.5,y+2.3,f,0.5,0.5,0.05,'#8a6a4a'],[x-0.6,y+2.6,f,1.2,0.5,0.05,'#e0e8ff'],[x-0.3,y+1.2,f+0.02,0.6,0.4,0.03,'#2a1a10'],[x-1.2,y+0.3,f,2.4,0.7,0.05,'#4a6ac8']);
  else if(who===2) far.push([x-0.7,y+0.9,f,1.4,1.5,0.05,'#5a5a68'],[x-1,y+2.4,f,2,0.25,0.05,'#101018'],[x-0.6,y+2.65,f,1.2,1,0.05,'#101018'],[x-0.5,y+1.6,f+0.02,0.3,0.3,0.03,'#ffffff'],[x+0.2,y+1.6,f+0.02,0.3,0.3,0.03,'#ffffff'],[x-1.2,y+0.3,f,2.4,0.7,0.05,'#101018']);
  else far.push([x-0.8,y+0.9,f,1.6,1.7,0.05,'#16162a'],[x+0.7,y+1.6,f,0.8,0.3,0.05,'#3a3a4a'],[x-0.8,y+0.9,f+0.02,1.6,0.6,0.03,'#f2f2f8'],[x-0.2,y+1.9,f+0.02,0.3,0.3,0.03,'#ffffff'],[x-1,y+2.7,f,0.8,0.4,0.05,'#ffc928'],[x-1.2,y+0.3,f,2.4,0.7,0.05,'#2f4fb8']); }

/* ---------- the world's own creatures ---------- */
/* The Drab, a Grumblob with all the colour wrung out of it: grey, heavy-lidded and bored. Head toward +z. */
function w45mDrab(){ const c='#9a9aa0', l='#b0b0b6', d='#6a6a70'; return [[-3.6,0.6,-3,7.2,5.4,6,c],[-3,6,-2.4,6,1,4.8,l],[-3,0,-1.5,2.2,0.8,3,d],[0.8,0,-1.5,2.2,0.8,3,d],
  ...eye(-2.6,3,3.05,2.2,1.8,1,0.8,0.6,0.2),...eye(0.4,3,3.05,2.2,1.8,1,0.8,0.6,0.2),[-2.7,4,3.5,2.4,0.9,0.3,'#8a8a90'],[0.3,4,3.5,2.4,0.9,0.3,'#8a8a90'],
  [-1.2,1.6,3.05,2.4,0.4,0.12,INK],[-3.7,5,-1,0.6,0.6,2,d],[3.1,5,-1,0.6,0.6,2,d]]; }
/* The Paint Press redresses the Clonk: a grey iron press with a slab of grey paint on its face. Its top is safe. */
function w45mPress(){ const c='#6a6a70', l='#8a8a90', d='#4a4a50', p='#b4b4ba'; return [[-8,2,-5,16,14,10,c],[-8,15,-5,16,1,10.1,l],[-8,0,-5.4,16,2.2,10.8,p],[-6,-0.2,-5,3,0.4,2,p],[2,-0.2,2,4,0.4,2,p],
  [-1.5,16,-1.5,3,6,3,d],[-8,8,5,16,1,0.2,d],[-8,5,5,1,11,0.2,l],[7,5,5,1,11,0.2,d],...eye(-5,9.5,5.1,4,3,2,1.6,1,0.4),...eye(1,9.5,5.1,4,3,2,1.6,1,0.4),[-5.2,12.6,5.2,4.4,1,0.3,d],[0.8,12.6,5.2,4.4,1,0.3,d],[-3,6,5.15,6,0.8,0.15,INK]]; }

/* The Clerk: a little grey clerk in an eyeshade with a rubber stamp. When the hero is just in front of him he lifts
   the stamp high (it shakes), and brings it down on the floor before him: whatever stands there is stamped. Then he
   has to pick it up again. He can be stomped at any time. Head toward +z; the stamp is a piece of its own. */
function w45mClerk(){ const s='#8e8e94', d=w45C.d1, f=w45C.skin; return [[-1.8,0,-1,1.4,2.4,2,d],[0.4,0,-1,1.4,2.4,2,d],[-2,0,-0.4,1.8,0.6,2.4,w45C.ink],[0.2,0,-0.4,1.8,0.6,2.4,w45C.ink],
  [-2.4,2.4,-1.6,4.8,4,3.2,s],[-0.8,3.2,1.6,1.6,3.2,0.2,w45C.w],[-0.3,3.6,1.75,0.6,2.6,0.15,w45C.ink],[-2.9,3,-1,0.6,3,2,s],[-2.9,4,-1.05,0.6,0.5,2.1,'#5a5a60'],
  [-2,6.4,-1.8,4,3.6,3.6,f],[-2.2,9.3,-1.6,4.4,0.5,5,'#7a7a80'],[-2.1,9.8,-1.7,4.2,0.6,3.4,'#9a9aa0'],
  ...eye(-1.6,7.6,1.85,1.3,1.1,0.6,0.6,0.35,0.1),...eye(0.3,7.6,1.85,1.3,1.1,0.6,0.6,0.35,0.1),[-1.7,8.6,1.9,1.5,0.2,0.2,w45C.ink],[0.2,8.6,1.9,1.5,0.2,0.2,w45C.ink],[-0.2,8.1,1.9,0.4,0.2,0.2,w45C.ink],
  [-0.8,6.8,1.85,1.6,0.3,0.1,'#6a5a5a']]; }
function w45mStamp(){ return [[-0.5,0,-0.5,1,3,1,'#6a5a50'],[-1,3,-1,2,1.2,2,'#7a6a60'],[-2.2,-1.6,-1.8,4.4,1.6,3.6,w45C.d2],[-2.3,-2.1,-1.9,4.6,0.5,3.8,w45C.ink],[-2.25,-1.4,1.82,4.5,1.2,0.1,w45C.l2]]; }
defEnemy('keepClerk',{w:0.8,h:1.3,stomp:true,
  init(e){ e.vx=-1.1; e.dir=-1; e.st=0; e.stT=0; },
  mesh(){ const g=new T.Group(), u=g.userData; u.body=vmesh('w45Clerk',w45mClerk); u.arm=new T.Group(); u.stamp=vmesh('w45Stamp',w45mStamp); u.arm.add(u.stamp); g.add(u.body,u.arm); return g; },
  onKill(e){ burst(e.x,e.y+0.6,'#d4d4d8',6,3,0.12,0.4); },
  tick(e,dt){ const p=player; e.stT-=dt;
    if(e.st===0){ if(e.vx) e.dir=sgn(e.vx); const ahead=(p.x-e.x)*e.dir;
      if(e.stT<=0&&!p.dead&&e.onGround&&ahead>0.2&&ahead<2.6&&Math.abs(p.y-e.y)<1.3){ e.st=1; e.stT=0.55; e.vx=0; if(onScreen(e)){ soundAt(e.x); sfx.rattle(); } }
      else { if(!e.vx) e.vx=e.dir*1.1; if(ledgeAhead(e)) e.vx=-e.vx; walk(e,dt); } }
    else if(e.st===1){ e.vx=0; walk(e,dt);
      if(e.stT<=0){ e.st=2; e.stT=0.9; const x0=e.x+e.dir*0.25, x1=e.x+e.dir*1.75, lo=Math.min(x0,x1), hi=Math.max(x0,x1);
        if(!p.dead&&p.x+p.w/2>lo&&p.x-p.w/2<hi&&p.y<e.y+1.2&&p.y+p.h>e.y) hurtPlayer();
        if(onScreen(e)){ soundAt(e.x); sfx.thud(); dust(e.x+e.dir*1,e.y,3,e.dir); puff(e.x+e.dir*1,e.y+0.1,'#d4d4d8',3,0.14,0.3); } } }
    else { e.vx=0; walk(e,dt); if(e.stT<=0){ e.st=0; e.stT=0.8; e.vx=e.dir*1.1; } } },
  anim(e,m,dt,time){ const u=m.userData, st=e.st; u.body.rotation.y=e.dir*1.2; u.arm.rotation.y=e.dir*1.2;
    const k=st===1?1-Math.max(0,e.stT)/0.55:0;
    if(st===0){ u.stamp.position.set(0,5*S8,3*S8); }
    else if(st===1){ u.stamp.position.set(0,(5+k*7)*S8+Math.sin(time*40)*0.03,(3-k*0.5)*S8); }
    else u.stamp.position.set(0,2.1*S8,7*S8);
    if(st===0) m.position.y+=Math.abs(Math.sin(time*8+e.x))*0.04; }});

/* The Yawn: a grey puff that drifts about with its mouth hanging open. Bump into it and you nod off for a moment:
   you are pushed back, and slow for a second or so. It does not hurt, and landing on it bounces you off. */
function w45mYawn(){ const c='#c8c8cc', l='#dcdce0', d='#a8a8ae'; return [[-5,1,-3.6,10,6,7.2,c],[-4,0,-3,8,8,6,c],[-5.6,2,-3,1.2,4,6,d],[4.4,2,-3,1.2,4,6,d],[-3,7,-2.4,6,1.6,4.8,l],[-1,8.4,-1,3,1,2,l],
  [-3.2,5.2,3.6,2.4,0.4,0.2,INK],[0.8,5.2,3.6,2.4,0.4,0.2,INK],[-3.4,5.5,3.6,0.4,0.4,0.2,INK],[3.2,5.5,3.6,0.4,0.4,0.2,INK],[-4.2,3.4,3.6,1.4,0.6,0.1,'#b8b0b4'],[2.8,3.4,3.6,1.4,0.6,0.1,'#b8b0b4']]; }
function w45mYawnMouth(){ return [[-1.6,-1.6,0,3.2,3.2,0.2,'#2a2028'],[-1.1,-1.5,0.1,2.2,0.8,0.15,'#9a7a80'],[-1.2,1.3,0.1,2.4,0.3,0.12,'#f0f0f0']]; }
function w45Yawned(){ tone('triangle',330,150,0.8,0.1); tone('sine',660,290,0.8,0.05,0.05); }
defEnemy('keepYawn',{w:1.3,h:1.1,fly:true,solo:true,
  init(e,d){ e.ox=d.x; e.oy=d.y; e.rx=d.rx===undefined?2:d.rx; e.sp=d.sp||0.6; e.ph=d.phase||0; e.zz=0; e.tt=0; e.gape=0; },
  mesh(){ const g=new T.Group(), u=g.userData; u.body=vmesh('w45Yawn',w45mYawn); u.mouth=vmesh('w45YawnM',w45mYawnMouth); u.mouth.position.set(0,2.6*S8,3.7*S8); g.add(u.body,u.mouth); return g; },
  tick(e,dt){ e.tt+=dt; const a=e.tt*e.sp+e.ph; e.x=e.ox+Math.sin(a)*e.rx; e.y=e.oy+Math.sin(a*2.3)*0.22; e.gape=Math.max(0,e.gape-dt);
    if(e.zz>0){ e.zz-=dt; const p=player, m=2; if(p.vx>m) p.vx=m; if(p.vx<-m) p.vx=-m;
      if(Math.random()<dt*5) spawnPart(p.x+0.3,p.y+p.h+0.3,0.3,'#ffffff',0.4,0.8,0,0.9,0.14,-0.3,true); } },
  touch(e){ const p=player;
    if(p.vy<0&&p.y>e.y+e.h*0.45){ stompBounce(e.y+e.h); e.gape=0.6; soundAt(e.x); sfx.puff(); return; }
    if(e.zz<=0.6){ soundAt(e.x); w45Yawned(); e.gape=1.2; }
    e.zz=1.4; p.vx=sgn(p.x-e.x)*3; },
  anim(e,m,dt,time){ const u=m.userData, k=0.6+0.4*Math.max(Math.sin(time*0.9+e.ox),e.gape>0?1:0); u.mouth.scale.set(0.8+k*0.3,0.4+k*0.9,1);
    m.rotation.y=Math.sin(time*0.7+e.ox)*0.25; const s=1+Math.sin(time*1.8+e.ox)*0.03; u.body.scale.set(s,1/s,s); }});

/* The Eraser: a grey rubber that trundles along crumbling ledges and rubs out every block it leaves behind it (they
   come back a few seconds later). It can be stomped. Head toward +x when it faces right. */
function w45mEraser(){ const c='#b8b8be', l='#d0d0d4', d='#8a8a90'; return [[-4,0,-2.6,8,3.6,5.2,c],[-4,3.6,-2.6,8,0.6,5.2,l],[-1.2,0.2,-2.7,3.6,3.6,5.4,'#6a6a70'],[-1,1.6,2.75,3.2,0.6,0.1,w45C.w],
  [-4.2,0,-2.4,0.4,2.8,4.8,d],...eye(2.4,1.8,2.65,1.2,1.2,0.6,0.6,0.5,0.2),...eye(2.4,1.8,-3.05,1.2,1.2,0.6,0.6,0.5,0.2),[3.6,1.4,-1.8,0.5,1.4,3.6,d]]; }
defEnemy('keepEraser',{w:1,h:0.6,stomp:true,
  init(e){ e.vx=-1.3; e.face=-1; },
  mesh:()=>G1('w45Eraser',w45mEraser),
  onKill(e){ burst(e.x,e.y+0.3,'#d0d0d4',6,3,0.1,0.4); },
  tick(e,dt){ if(e.vx) e.face=sgn(e.vx); if(ledgeAhead(e)) e.vx=-e.vx; walk(e,dt);
    if(e.onGround){ const tx=Math.floor(e.x-e.face*0.95), ty=Math.floor(e.y-0.5), k=ty*W+tx;
      if(tx!==Math.floor(e.x)&&tileAt(tx,ty)===CRUMBLE&&!crumbles.has(k)){ startCrumble(tx,ty,0.3); if(onScreen(e)) for(let i=0;i<4;i++) spawnPart(e.x-e.face*0.6,e.y+0.2,0,'#e4e4e8',-e.face*(1+Math.random()*2),1+Math.random()*2,(Math.random()-0.5)*2,0.5,0.1,20); } } },
  anim(e,m,dt,time){ m.rotation.y=e.face>0?0:Math.PI; m.rotation.z=Math.sin(time*14+e.x)*0.04; m.position.x+=Math.sin(time*28)*0.02; }});

/* ---------- Emperor Humdrum ---------- */
/* A tall grey monarch with a long bored face, sitting at a desk that floats on a puff of grey cloud, a throne at his
   back and a rubber stamp the size of a loaf in his hand. In eighths, desk from 0 up, him behind it. */
function w45bDesk(){ const c='#5e5e64', t='#7a7a80', dr='#6e6e74', b=[[-11,1,-4.5,22,7,9,c],[-11.6,8,-5,23.2,1.2,10,t],[-11,0,-4.5,2,1,9,w45C.d1],[9,0,-4.5,2,1,9,w45C.d1]];
  for(const x of [-10.2,3.8]) for(const y of [1.6,4.8]) b.push([x,y,4.5,6.4,2.6,0.3,dr],[x+2.4,y+1.1,4.8,1.6,0.5,0.3,w45C.l2]);
  b.push([-3,4.8,4.6,6,1.8,0.2,'#d0d0d4'],[-2.4,5.4,4.8,4.8,0.5,0.1,w45C.ink],[-3,1.6,4.6,6,2.6,0.2,dr]);
  /* on the desk: an in-tray piled high, an inkwell and a quill */
  b.push([-10,9.2,-3,4.6,0.5,4,w45C.d2],[-9.6,9.7,-2.8,3.8,3.4,3.6,w45C.paper],[-9.8,13.1,-2.6,4,0.4,3.2,'#e4e4e0'],[6.5,9.2,-1.5,2.2,1.6,2.2,w45C.ink],[7.4,10.8,-0.8,0.4,3.4,0.4,w45C.w],[7.1,13.4,-1,1,1.6,0.6,w45C.w]);
  /* the puff of cloud it floats on */
  b.push([-9,-2.4,-4,18,2.8,8,'#d0d0d4'],[-12,-1.4,-3,5,2.2,6,'#dcdce0'],[7,-1.6,-3,5,2.2,6,'#c4c4c8'],[-4,-3.2,-3,8,1.4,6,'#c8c8cc']);
  /* the throne at his back */
  b.push([-7,9.2,-6.6,14,22,1.6,'#4a4a50'],[-7.4,9.2,-6.4,0.8,22,1.8,'#5a5a60'],[6.6,9.2,-6.4,0.8,22,1.8,'#5a5a60'],[-5,31.2,-6.6,10,2,1.6,'#5a5a60'],[-2,33.2,-6.6,4,2,1.6,'#5a5a60'],[-0.8,35.2,-6.6,1.6,1.6,1.6,'#9a9aa0'],
    [-9,9.2,-6,2,5,6,'#4a4a50'],[7,9.2,-6,2,5,6,'#4a4a50']);
  return b; }
/* his robed body, from the waist (local y 0 is the desk top); his left arm rests on the desk */
function w45bBody(){ const r='#8a8a90', e='#ececf0'; const b=[[-5,0,-3.4,10,9,6,r],[-5.5,8.4,-3.8,11,1.8,6.8,e],[-0.8,0,2.62,1.6,8.4,0.1,e],[-5.1,3,2.62,10.2,1.2,0.1,'#6a6a70'],
  [-7,0.6,-1,2,6.6,2.4,r],[-7.2,0.2,-1.1,2.4,0.9,2.6,e],[-7,-0.4,1.4,2,1.4,2,w45C.skin]];
  for(const x of [-4.4,-2,1.4,3.8]) b.push([x,8.9,3.05,0.5,0.6,0.1,w45C.ink]); return b; }
/* his head, from the neck: a long face, heavy lids over eyes that look at nothing, a moustache that droops, a crown */
function w45bHead(){ const f=w45C.skin, l='#a8a8ae', m='#e4e4e8', c='#b0b0b6', b=[[-1.2,0,-1,2.4,1,2,'#b8b8bc'],[-3,1,-2.6,6,7,5.2,f],[-3.4,3.6,-0.6,0.6,1.6,1.2,f],[2.8,3.6,-0.6,0.6,1.6,1.2,f],
  [-0.6,3,2.6,1.2,2.2,1.4,'#b4b4b8'],[-2.4,5,2.62,1.9,1.1,0.15,'#f4f4f4'],[0.5,5,2.62,1.9,1.1,0.15,'#f4f4f4'],[-1.9,5,2.78,0.9,0.6,0.1,w45C.ink],[1,5,2.78,0.9,0.6,0.1,w45C.ink],
  [-2.6,5.6,2.7,2.3,0.9,0.25,l],[0.3,5.6,2.7,2.3,0.9,0.25,l],[-2.6,6.8,2.65,2.2,0.4,0.2,'#7a7a80'],[0.4,6.8,2.65,2.2,0.4,0.2,'#7a7a80'],
  [-2.6,2.4,2.7,5.2,0.7,0.4,m],[-3,1.1,2.7,0.8,1.6,0.4,m],[2.2,1.1,2.7,0.8,1.6,0.4,m],[-1,1.6,2.62,2,0.3,0.1,'#5a5a60'],
  [-3.2,8,-2.8,6.4,1.6,5.6,c],[-3.2,9.6,-2.8,1.2,1.6,1.2,c],[2,9.6,-2.8,1.2,1.6,1.2,c],[-3.2,9.6,1.6,1.2,1.6,1.2,c],[2,9.6,1.6,1.2,1.6,1.2,c],[-0.6,9.6,2.2,1.2,2.2,0.6,c],[-0.4,8.4,2.85,0.8,0.8,0.15,'#d8d8dc']];
  return b; }
function w45bLids(){ return [[-2.6,4.8,2.76,2.3,1.6,0.2,'#a8a8ae'],[0.3,4.8,2.76,2.3,1.6,0.2,'#a8a8ae'],[-2.4,4.9,2.97,1.9,0.25,0.05,w45C.ink],[0.5,4.9,2.97,1.9,0.25,0.05,w45C.ink]]; }
function w45bYawn(){ return [[-1.4,-1.4,0,2.8,2.6,0.2,'#2a1a20'],[-0.9,-1.3,0.12,1.8,0.7,0.12,'#a08a8a'],[-1.2,1,0.12,2.4,0.3,0.1,'#f0f0f0']]; }
/* his right arm, from the shoulder, with the great stamp in his fist */
function w45bArm(){ const r='#8a8a90'; return [[-1,-5.6,-1.2,2,6,2.4,r],[-1.2,-6.4,-1.3,2.4,0.9,2.6,'#ececf0'],[-1,-7.8,-1,2,1.6,2,w45C.skin],[-0.4,-9.8,-0.4,0.8,2.2,0.8,'#5a4a40'],
  [-2.4,-11.6,-1.8,4.8,1.9,3.6,w45C.d2],[-2.5,-12.2,-1.9,5,0.6,3.8,w45C.ink],[-2.45,-11.4,1.82,4.9,1.4,0.1,w45C.l2]]; }
/* what he throws: a decree (a slab of grey stone with his seal on it), and bottles of colour */
function w45tDecree(){ return [[-4,-4,-2,8,8,4,'#a8a8ae'],[-4.2,3.4,-2.2,8.4,0.8,4.4,'#c8c8cc'],[-4.2,-4.2,-2.2,8.4,0.8,4.4,'#8a8a90'],[-1.6,-1.6,2,3.2,3.2,0.3,'#5a5a60'],[-0.8,-0.8,2.2,1.6,1.6,0.2,'#8a8a90'],[-3,1.8,2,6,0.4,0.1,'#6a6a70']]; }
function w45tBottle(c){ return [[-1.4,-1.8,-1.4,2.8,3.2,2.8,c],[-0.7,1.4,-0.7,1.4,1.2,1.4,c],[-0.8,2.6,-0.8,1.6,0.8,1.6,'#c8a070'],[-1.45,-0.8,1.4,2.9,1.2,0.1,'#ffffff']]; }
const W45_EMP=0.95;
/* He floats over the floor of the Wringer's yard, following the hero about. Three moods over seven stomps. At first he
   stamps decrees: he lifts his stamp, shadows grow on the floor, and a slab drops on each. From the third stomp he also
   wrings the colour out of the yard (the picture goes grey) and sends grey waves along the floor from the walls, to be
   jumped. From the sixth he fumbles behind him and throws bottles of colour by mistake: dodge them in the air; they
   burst into harmless splashes of colour. After every round he yawns, sinks to the floor and slumps over his desk
   with his eyes shut: stomp him then. Every stomp lets one colour of the rainbow back into the world. */
defBoss('humdrum','Emperor Humdrum','Emperor Humdrum slumps over his desk for good, and the Wringer runs backwards with a long, happy squeak. Out of every jar, every pipe and every drawer the colours come pouring home, and the rainbow is back in the sky where it belongs.',{
  fly:true, tune:'keepBoss',
  init(e,d){ bossInit(e,d); e.w=2.8; e.h=3.4; e.hy=7.9; e.y=e.hy; e.st='float'; e.stT=2.2; e.dir=-1; e.spiky=true; e.k=0; e.cyc=0; e.drain=0; e.nt=0; e.shown=0;
    e.c0=-99; e.c1=-99; e.c2=-99; e.c3=-99; e.c4=-99; },
  mesh(){ const g=new T.Group(), q=new T.Group(), u=g.userData, body=new T.Group(), head=new T.Group(), arm=new T.Group();
    u.desk=vmesh('w45bDesk',w45bDesk); u.torso=vmesh('w45bBody',w45bBody); u.face=vmesh('w45bHead',w45bHead); u.lids=vmesh('w45bLids',w45bLids); u.yawn=vmesh('w45bYawn',w45bYawn); u.hand=vmesh('w45bArm',w45bArm);
    u.yawn.position.set(0,1.9*S8,2.7*S8); u.lids.visible=false; u.yawn.visible=false;
    head.add(u.face,u.lids,u.yawn); head.position.set(0,10.2*S8,0.3*S8); arm.add(u.hand); arm.position.set(5.6*S8,7.6*S8,0.6*S8);
    body.add(u.torso,head,arm); body.position.set(0,9.2*S8,-0.6*S8); q.add(u.desk,body); q.scale.setScalar(W45_EMP); g.add(q);
    Object.assign(u,{q,body,head,arm}); return g; },
  box:e=>e.st==='slump'?[e.y,2.3]:e.st==='sink'||e.st==='rise'?[e.y,3.1]:[e.y+0.5,2.7],
  tick(e,dt){ const p=player, s=Math.min(7,Math.floor((e.hp0-e.hp)/3+0.01)), mood=s<2?0:s<5?1:2;
    e.inv=Math.max(0,e.inv-dt); e.stT-=dt; e.drain=Math.max(0,e.drain-dt);
    /* the picture: one colour more for every stomp, and wrung grey again while he drains the yard */
    const want=(0.35+s*0.1)*(e.drain>0?0.3:1); POST.sat+=(want-POST.sat)*Math.min(1,dt*2.5);
    if(!G.bossSeen){ e.y=e.hy+Math.sin(e.t*1.3)*0.25; e.spiky=true; return; }
    if(e.st==='walk') e.st='float';
    const follow=sp=>{ e.x=clamp(e.x+clamp(p.x-e.x,-1,1)*sp*dt,e.x0+1.4,e.x1-1.4); };
    const hover=()=>{ e.y+=(e.hy+Math.sin(e.t*1.6)*0.25-e.y)*Math.min(1,dt*3); };
    if(e.st==='float'){ follow(2.2+mood*0.6); hover();
      if(e.stT<=0){ const plan=mood===0?['decree']:mood===1?['decree','waves']:(e.cyc%2?['bottles','decree']:['bottles','waves']), next=plan[e.k];
        if(!next){ e.st='yawn'; e.stT=1.1; e.k=0; e.cyc++; soundAt(e.x); w45Yawned(); }
        else { e.k++;
          if(next==='decree'){ e.st='stamp'; e.stT=1.05; const n=mood===0?3:5, xs=[p.x,p.x-3.4,p.x+3.4,p.x-6.8,p.x+6.8];
            for(let i=0;i<5;i++) e['c'+i]=i<n&&xs[i]>e.x0-0.5&&xs[i]<e.x1+0.5?clamp(xs[i],e.x0-0.3,e.x1+0.3):-99;
            soundAt(e.x); sfx.bossRoar(); }
          else if(next==='waves'){ e.st='drain'; e.stT=1; e.drain=1+(mood===2?3:2)*0.95+0.6; e.nt=mood===2?3:2; soundAt(e.x); sfx.dark(); }
          else { e.st='fumble'; e.stT=0.85; e.nt=mood===2?4:3; soundAt(e.x); sfx.rattle(); } } } }
    else if(e.st==='stamp'){ hover();
      for(let i=0;i<5;i++){ const c=e['c'+i]; if(c>-50&&Math.random()<dt*(10+(1.05-e.stT)*30)) spawnPart(c+(Math.random()-0.5)*1.1,2.03,0.3,'#26262c',0,0,0,0.3,0.28,0); }
      if(e.stT<=0){ for(let i=0;i<5;i++){ const c=e['c'+i]; if(c>-50) throwAt(c,13.5,0,-16,w45tDecree,'w45tDecree',{g:0,r:0.55,col:'#c8c8cc'}); }
        soundAt(e.x); sfx.thud(); shake(0.15); e.st='after'; e.stT=1.1; } }
    else if(e.st==='drain'){ hover(); if(Math.random()<dt*30){ const a=Math.random()*6.283; spawnPart(e.x+Math.cos(a)*5,e.y+1.6+Math.sin(a)*3,0.4,'#9a9aa0',-Math.cos(a)*5,-Math.sin(a)*3,0,0.9,0.16,0); }
      if(e.stT<=0){ e.st='wave'; e.stT=0; e.k2=0; } }
    else if(e.st==='wave'){ hover();
      if(e.stT<=0){ const left=e.nt%2===1, x=left?e.x0+0.2:e.x1-0.2, n=waves.length; shockwave(x,2); for(let i=n;i<waves.length;i++){ waves[i].mesh.material=pmatOf('#a8a8b0',true); waves[i].mesh.scale.set(0.6,0.9,1.4); }
        burst(x,2.4,'#8a8a90',8,4,0.16,0.5); soundAt(x); sfx.thud(); shake(0.12); e.nt--; e.stT=0.95; if(e.nt<=0){ e.st='after'; e.stT=1.2; } } }
    else if(e.st==='fumble'){ hover(); if(e.stT<=0){ e.st='lob'; e.stT=0; e.k2=0; } }
    else if(e.st==='lob'){ hover();
      if(e.stT<=0){ const i=e.k2, ci=(e.cyc*3+i)%7, c=w45Rain[ci], sx=e.x+(Math.random()-0.5)*1.2, sy=e.y+2.6, vy=8, g=18, dy=sy-(p.y+0.4), t=(vy+Math.sqrt(Math.max(0,vy*vy+2*g*dy)))/g;
        const tx=i===0?p.x:clamp(p.x+(i%2?-1:1)*(1.8+i*1.3),e.x0+0.5,e.x1-0.5);
        throwAt(sx,sy,clamp((tx-sx)/t,-11,11),vy,()=>w45tBottle(c),'w45tBottle'+ci,{g,r:0.36,glow:true,col:c});
        soundAt(e.x); sfx.toss(); e.k2++; e.stT=0.34; if(e.k2>=e.nt){ e.st='after'; e.stT=1.1; } } }
    else if(e.st==='after'){ follow(1.2); hover(); if(e.stT<=0){ e.st='float'; e.stT=0.5; } }
    else if(e.st==='yawn'){ hover(); if(e.stT<=0){ e.st='sink'; e.stT=0.55; } }
    else if(e.st==='sink'){ e.y+=(2-e.y)*Math.min(1,dt*8); if(e.stT<=0){ e.y=2; e.st='slump'; e.stT=2.6-mood*0.25; soundAt(e.x); sfx.thud(); shake(0.2); dust(e.x-1.2,2,4,-1); dust(e.x+1.2,2,4,1); } }
    else if(e.st==='slump'){ e.y=2; if(e.stT<=0){ e.st='rise'; e.stT=0.9; } }
    else if(e.st==='rise'){ e.y+=(e.hy-e.y)*Math.min(1,dt*3); if(e.stT<=0){ e.st='float'; e.stT=1.5; } }
    e.spiky=e.st!=='slump'; },
  hurt(e){ e.st='rise'; e.stT=1; e.k=0;
    const s=Math.min(7,Math.floor((e.hp0-e.hp)/3+0.01));
    while(e.shown<s){ const c=w45Rain[e.shown]; popup(e.x,e.y+4.2,w45RainNames[e.shown]+'!',c); burst(e.x,e.y+2.4,c,16,7,0.2,1,true); ring(e.x,e.y+2,c,4,0.5,true); e.shown++; }
    soundAt(e.x); sfx.dawn(); },
  down(e){ finale=0; e.drain=0; bossDark=0; sfx.dawn(); },
  anim(e,m,dt,time){ const u=m.userData, st=e.st, slump=st==='slump', yawn=st==='yawn'||st==='sink'||slump;
    m.position.y=e.y;
    u.q.rotation.y+=((player.x>e.x?1:-1)*0.3-u.q.rotation.y)*Math.min(1,dt*4);
    u.q.position.y=slump?0:Math.sin(time*1.6)*0.05;
    u.body.position.y=(slump?7.6:9.2)*S8; u.body.rotation.x=slump?0.35:0; u.body.rotation.z=slump?0.08:0;
    u.head.rotation.x=slump?0.45:st==='yawn'?-0.35:0; u.head.rotation.z=slump?0.15:Math.sin(time*0.8)*0.04;
    u.lids.visible=slump||(st==='yawn'&&e.stT<0.4); u.yawn.visible=yawn&&!slump||(slump&&Math.sin(time*1.4)>0.6);
    const raise=st==='stamp'?2.9+Math.sin(time*36)*0.06:st==='after'&&e.stT>0.8?0.4:st==='drain'?2.5+Math.sin(time*20)*0.15:st==='wave'?(e.stT>0.7?0.3:2.2):st==='fumble'?-1.2+Math.sin(time*30)*0.2:st==='lob'?(e.stT>0.2?-0.6:1.6):slump?0.1:0.5+Math.sin(time*1.2)*0.05;
    u.arm.rotation.z+=(raise-u.arm.rotation.z)*Math.min(1,dt*12);
    if(slump){ bossStars(e,time); if(Math.random()<dt*2) spawnPart(e.x+0.6,e.y+2.6,0.4,'#ffffff',0.5,0.9,0,1.2,0.16,-0.4,true); }
    bossBlink(e,m,time); }});

/* ---------- blocks ---------- */
/* the one-way ledges are drawers pulled out of the filing cabinets, a label card on each */
SEMI_LOOKS.keepDrawer=function(g,part){
  PX(g,'#a8a8ae',0,0,16,16); PX(g,'#d0d0d4',0,0,16,1); PX(g,'#6a6a70',0,15,16,1);
  if(part===0){ for(let x=0;x<16;x+=4) PX(g,'#9a9aa0',x,0,1,16); PX(g,'#f4f4f0',3,5,10,4); return; }
  PX(g,'#6a6a70',0,7,16,1); PX(g,'#5a5a60',5,3,6,2); PX(g,'#f4f4f0',5,10,6,3); PX(g,'#8a8a90',6,11,4,1);
  if(part===2){ PX(g,INK,2,9,1,2); PX(g,INK,13,9,1,2); } };
SEMI_UNDER.keepDrawer='#6a6a70';

/* ---------- the theme ---------- */
THEMES.keep={ music:'keep', air:'wind', keepKind:'gate',
  sky:['#c8c8cc','#e2e2e6','#f6f6f8'], skyMid:0.5, glowCol:0xffffff, sunGlow:0.5, cloud:0.4, cloudCol:'#f2f2f4', cloudShade:'#c4c4c8', cloudY:0.5,
  fog:0xe4e4e8, fogNear:20, fogFar:160,
  hemiSky:0xf4f4f6, hemiGround:0xa0a0a8, hemiI:0.7, sunI:0.62, sunCol:0xffffff, sunDir:[-0.45,0.72,0.5],
  top:'#c8c8cc', topS:['#d0d0d4','#c0c0c4','#cacace','#bcbcc0'], dirt:'#8e8e94', dirtS:['#86868c','#96969c','#7e7e84'], cap:'#b8b8bc', capL:'#e4e4e8', capD:'#6a6a70', stone:true, lip:false,
  brick:['#9a9aa0','#6a6a70','#c4c4ca'], hard:['#b0b0b6','#dcdce0','#7a7a80'], pipe:['#8a8a90','#c8c8cc','#5a5a60','#2a2a30'],
  semi:'keepDrawer', plat:['#a0a0a6','#606066'], dust:'#d4d4d8', back:-6,
  cart:['#8a8a90','#d4d4d8','#4a4a50'], rail:['#9a9aa0','#5a5a60'], door:['#5a5a60','#9a9aa0','#d0d0d4'], rope:['#9a9aa0','#6a6a70','#d4d4d8'],
  bumper:['#9a9aa0','#ececf0','#c8c8cc'], laser:'#ff3b3b', crack:['#a8a8ae','#d0d0d4','#7a7a80'], scale:['#a0a0a6','#5a5a60'],
  geyser:['#c8c8cc','#f0f0f2'], kiteCols:['#d8d8dc','#b8b8bc','#c8c8cc','#e8e8ec','#a8a8ae'], heapCol:'#8e8e94', wispCol:0xf0f0ff, stackCols:['#8a8a90','#a8a8ae','#c8c8cc'],
  liquid:{kind:'void',a:'#e8e8ec',b:'#ffffff'},
  bounce:{kind:'tramp',cols:['#a0a0a6','#d0d0d4','#6a6a70']}, bounceCol:'#e0e0e4',
  disc:['#f4f4f4','#ffffff','#b8b8bc'], discX:-0.6, bloom:0.8, hi:0.14, rays:0.25, sat:0.15, con:1.04, vig:0.4, grade:{shadow:[0.98,0.98,1.02],high:[1.02,1.02,1.0]},
  skins:{blob:w45mDrab,clonk:w45mPress},
  looks:[null,
    /* 45-2: the filing halls: indoors, endless grey corridors of drawers, lit by hanging lamps */
    {keepKind:'halls',air:'hum',sky:['#3a3a40','#5a5a60','#7a7a80'],fog:0x8a8a90,fogNear:12,fogFar:90,cloud:0,sunGlow:0,rays:0,
      hemiSky:0xf0f0f0,hemiGround:0x8a8a90,hemiI:0.72,sunI:0.45,sunDir:[-0.3,0.9,0.4],sat:0.3,vig:0.5,grade:{shadow:[0.96,0.98,1.04],high:[1.04,1.02,0.96]}},
    /* 45-3: the colour works: pipes, presses and vats, and the grey paint welling up out of them */
    {keepKind:'works',air:'hum',sky:['#2e2e34','#4a4a52','#6a6a72'],fog:0x6a6a72,fogNear:12,fogFar:90,cloud:0,sunGlow:0,rays:0.5,
      hemiSky:0xe8e8f0,hemiGround:0x6a6a70,hemiI:0.7,sunI:0.5,sunDir:[-0.35,0.85,0.4],sat:0.45,vig:0.5,
      liquid:{kind:'paint',a:'#8e8e94',b:'#d4d4d8',op:1,flow:0.4,glint:'#e8e8ec'},grade:{shadow:[0.94,0.96,1.06],high:[1.06,1.02,0.96]}},
    /* 45-4: the gallery of rogues: the four old rogues in their frames, rows of the Emperor in stone, skylights */
    {keepKind:'gallery',air:'drips',sky:['#4a4a54','#6a6a76','#9a9aa6'],fog:0x9a9aa4,fogNear:14,fogFar:100,cloud:0,sunGlow:0,rays:0.55,
      hemiSky:0xfff4ec,hemiGround:0x8a8478,hemiI:0.72,sunI:0.55,sunDir:[-0.3,0.9,0.4],sat:0.6,vig:0.5,grade:{shadow:[0.96,0.95,1.04],high:[1.08,1.02,0.94]}},
    /* 45-5: the roof of the keep, and the Wringer: the sky as blank as paper, until the end */
    {keepKind:'wringer',air:'wind',sky:['#b0b0b6','#d0d0d4','#ececf0'],fog:0xd4d4d8,fogNear:20,fogFar:160,cloud:0.5,cloudCol:'#e8e8ec',cloudShade:'#b4b4b8',cloudY:0.55,
      hemiI:0.66,sunI:0.58,sat:0.35,rays:0.3,grade:{shadow:[0.97,0.97,1.03],high:[1.03,1.02,0.99]}}],
  /* The Emperor is down: the sky floods with blue, the light warms, the colour comes back into everything a little
     at a time and then all at once, a ribbon of light runs over the sky and the rainbow rises behind the keep. */
  finale(k,to){
    to(skyU.cTop.value,0x3f8ff0); to(skyU.cMid.value,0x9fd4ff); to(skyU.cBot.value,0xffe8f0); to(skyU.cCloud.value,0xffffff); to(skyU.cCloudS.value,0xd0e4ff);
    to(hemi.color,0xfff6ee); to(hemi.groundColor,0xc8b8a0); to(sun.color,0xfff0d8); if(scene.fog) to(scene.fog.color,0xd8ecff);
    hemi.intensity+=(0.74-hemi.intensity)*k*0.05; sun.intensity+=(0.78-sun.intensity)*k*0.05;
    POST.sat+=(1.15-POST.sat)*k*0.06; skyU.uBand.value=k*0.7; to(skyU.cBand.value,0xffa0e0); bossDark=0; },

  /* The far view. Out of doors (45-1 and 45-5): the keep's floating rocks in a blank sky, each with its towers of
     filing cabinets, clocks and statues, over a sea of grey cloud; in 45-1 the rainbow bridge the heroes came by runs
     back into the distance, wrung pale, and in 45-5 the Wringer looms behind the yard. Indoors: in the halls a wall of
     drawers under a ceiling of lamps, with clocks and shelves of bottled colour; in the works pipes, vats and wheels;
     in the gallery panelled walls, the four rogues' portraits and a row of statues of the Emperor. */
  scenery(S,R){
    const W=S.W, far=S.far, gf=S.glowFar, kind=TH.keepKind||'gate', Lv=S.L;
    if(kind==='gate'||kind==='wringer'){
      for(let x=-80;x<W+80;x+=9+R()*12) S.addCloud(x,-4-R()*4,-12-R()*50,R,pick(R,['#e4e4e8','#d4d4d8','#ececee']),0.12+R()*0.2);
      for(let x=-70;x<W+70;x+=24+R()*22){ const z=-30-R()*30, y=-2+R()*7, w=8+R()*8; w45Rock(far,x,y,z,w);
        const n=1+((R()*3)|0); for(let i=0;i<n;i++) w45Tower(S,x-w/2+1.4+R()*(w-2.8),y,z+(R()-0.5)*2,1.6+R()*1.2,5+R()*12,R);
        if(R()<0.5) for(let i=0;i<4;i++) w45StatueFar(far,x-2.4+i*1.6,y,z+w*0.22,0.9);
        if(R()<0.5) w45Shelf(S,x-2.2,y+0.1,z+w*0.3,5,R); }
      /* the keep's own wall behind the lane: battlements on a ledge of its rock, low enough to see over */
      /* the keep's outer wall across the gulf, with towers on it and shelves of jars along its walk */
      far.push([-60,-3,-30,W+120,1,6,'#b8b8bc'],[-60,-5,-29.5,W+120,2,5,'#8a8a90'],[-60,-7,-29,W+120,2,4,'#7c7c82'],[-60,-9,-28.5,W+120,2,3,'#8a8a90']); for(let x=-60;x<W+60;x+=4){ far.push([x,-2,-27,4.05,4,2,'#a4a4aa'],[x+0.3,2,-26.4,1.4,0.7,1.4,'#b4b4ba'],[x+2.3,2,-26.4,1.4,0.7,1.4,'#b4b4ba']); }
      for(let x=-50;x<W+50;x+=28+R()*20){ w45Tower(S,x,2,-28.5,2.6,9+R()*7,R); if(R()<0.6) w45Shelf(S,x+2,2.02,-25.4,5,R); }
      if(kind==='gate') w45Bridge(S,W);
      else if(Lv.boss){ const bx=(Lv.boss.x0+Lv.boss.x1)/2; w45Wringer(S,bx,-6,-56,2.1); w45PipeRun(S,-40,bx-12,4,-30,R); }
      S.addWeather('dust',{n:50,size:[0.07,0.07],vel:[-0.6,-0.1,0],sway:[0.5,0.3,0.6],cols:['#ffffff','#d8d8dc'],op:0.7});
      skyDisc(TH.disc,null,15);
    }
    else if(kind==='halls'){
      /* the wall of drawers, running down past the floor into the dark, under a beamed ceiling */
      for(let x=-40;x<W+40;x+=3){ const c=pick(R,['#a4a4aa','#9a9aa0','#acacb2']); far.push([x,-20,-11,3.02,36,1.4,c]);
        for(let y=-6;y<14.5;y+=1.4){ far.push([x+0.12,y,-9.62,2.76,1.2,0.06,shade(c,1.06)],[x+1.2,y+0.6,-9.55,0.6,0.14,0.1,shade(c,0.7)]); if(R()<0.6) far.push([x+1.25,y+0.85,-9.56,0.5,0.18,0.04,w45C.paper]); } }
      for(let x=-40;x<W+40;x+=6){ far.push([x,15,-11,0.8,1.6,12,'#5a5a60']); }
      far.push([-40,16.2,-11,W+80,1,12,'#4a4a50']);
      for(let x=4;x<W;x+=18+R()*6){ w45ClockFar(far,x,11.5,-9.4,1.2); }
      for(let x=12;x<W;x+=26+R()*10) w45Shelf(S,x,13,-9.3,6,R);
      for(let x=8;x<W;x+=14){ far.push([x-0.05,13.4,-4,0.1,2.6,0.1,'#3a3a40'],[x-0.6,12.9,-4.6,1.2,0.5,1.2,'#5a5a60']); gf.push([x-0.4,12.6,-4.4,0.8,0.3,0.8,'#fff8e8']); lamps.push({x,y:12.4,z:-4,col:0xfff4e0,power:0.9,reach:7}); }
      S.addMotes('#f4f4f0',90,0.05,0.1,true);
    }
    else if(kind==='works'){
      for(let x=-40;x<W+40;x+=4){ const c=pick(R,['#5e5e64','#646468','#58585e']); far.push([x,-20,-12,4.02,46,1.4,c],[x,-20,-10.62,0.2,46,0.1,'#4a4a50']); }
      for(const y of [6,12,18]) w45PipeRun(S,-40,W+40,y,-9.6,R);
      for(let x=-20;x<W+20;x+=12+R()*10){ far.push([x,-6,-9.3,0.8,30,0.8,'#7a7a80']); gf.push([x+0.15,2+R()*14,-8.88,0.5,1.2,0.04,pick(R,w45Rain)]); }
      /* vats on the floor of the works, a sullen glimmer of colour in each, being drained */
      for(let x=10;x<W;x+=34+R()*14){ const z=-8; far.push([x-2.4,-4,z-2.4,4.8,10+R()*4,4.8,'#7a7a80'],[x-2.6,4,z-2.6,5.2,0.4,5.2,'#5a5a60'],[x-2.6,-1,z-2.6,5.2,0.4,5.2,'#5a5a60']); gf.push([x-1,6+R()*2,z+2.42,2,0.6,0.04,pick(R,w45Rain)]); }
      /* the works' wheels, turning nothing in particular */
      for(let x=30;x<W;x+=50+R()*20){ const y=9+R()*6, z=-10.4; for(let i=0;i<10;i++){ const a=i/10*6.283; far.push([x+Math.cos(a)*2.4-0.4,y+Math.sin(a)*2.4-0.4,z,0.8,0.8,0.5,'#4a4a50']); } far.push([x-0.5,y-0.5,z,1,1,0.6,'#8a8a90']); }
      for(let x=12;x<W;x+=22+R()*10) S.addShaft(x,6+R()*6,-6,1.4+R(),14,'#e8e8f0',-0.3);
      S.addMotes('#d8d8dc',70,0.05,0.4,false);
    }
    else if(kind==='gallery'){
      for(let x=-40;x<W+40;x+=5){ far.push([x,-20,-11,5.02,40,1.4,'#c0bcb4'],[x,1.6,-9.65,5.02,1.2,0.1,'#a8a49c'],[x+2.4,-20,-9.64,0.2,40,0.1,'#b0aca4'],[x,8,-9.62,5.02,0.3,0.1,'#d4d0c8']); }
      far.push([-40,17,-11,W+80,1,12,'#8a867e']);
      for(let x=-20,i=0;x<W+20;x+=16,i++){ w45Portrait(far,x,9,-9.6,((i%4)+4)%4); far.push([x-0.1,14.6,-9.5,0.2,0.8,0.2,'#5a5a60']); lamps.push({x,y:13,z:-8,col:0xfff0e0,power:0.8,reach:6}); }
      for(let x=-30;x<W+30;x+=4) w45StatueFar(far,x,1.6,-8.6,1.6);
      for(let x=6;x<W;x+=20) S.addShaft(x,8,-6,1.6,14,'#fff4e8',-0.25);
      S.addMotes('#fff4e8',60,0.05,0.15,true);
    }
    /* the dark stretch of the gallery: the Baron's wing, where the lamps are out */
    if(Lv.keepDark){ const q=Lv.keepDark; critters.push({tick(){ L.dark=player.x>q[0]&&player.x<q[1]?0.76:0; }}); }
    /* when the Emperor falls, the rainbow rises behind the keep */
    if(Lv.boss){ const bx=(Lv.boss.x0+Lv.boss.x1)/2, m=new T.Mesh(tmpGeo(voxGeo(w45Rainbow(bx,-6,-70,38),1)),MAT.glow); m.visible=false; world.add(m); let up=0;
      critters.push({tick(dt){ if(finale<0) return; m.visible=true; up=Math.min(1,up+dt*0.3); const k=up*up*(3-2*up); m.position.y=-40*(1-k); }}); }
  },
  /* On the floor: filing cabinets, stacks of paper and in-trays, clocks on posts (four o'clock, every one), statues
     of the Emperor, grey potted ferns, a bottle of colour on a stand now and then, and in the works drums of paint. */
  decor(S,D,R){
    if(D.wet) return;
    const r=R(), y=D.ty*8, kind=TH.keepKind||'gate';
    if(r<0.05&&D.free(3)&&D.open) put(S.near,w45dCabinet(R),D.jx(),y,D.zb(2.4,4.2));
    else if(r<0.08&&D.free(3)&&D.open) put(S.near,w45dClock(),D.jx(),y,D.zb(2,3.6));
    else if(r<0.11&&D.free(2)&&D.open) put(S.near,kind==='works'?w45dDrum():w45dStatue(),D.jx(),y,D.zb(2.2,4));
    else if(r<0.16) put(S.near,w45dPapers(R),D.jx(),y,D.zb(1.4,3.6));
    else if(r<0.2) put(S.flora,w45dPlant(R),D.jx(),y,D.zb(1.6,3.6),0.3);
    else if(r<0.215&&D.free(2)&&D.open){ const x=D.jx(), z=D.zb(1.8,3.2), c=pick(R,w45Rain); put(S.near,w45dJarStand(),x,y,z); S.glow.push(...w45dJarGlass().map(b=>[b[0]+x,b[1]+y,b[2]+z,b[3],b[4],b[5],c])); }
    else if(r<0.24) put(S.near,w45dTray(),D.jx(),y,D.zb(1.4,3.4));
    else if(kind==='works'&&r<0.28) put(S.near,w45dDrum(),D.jx(),y,D.zb(1.6,3.6));
    const f=R();
    if(f<0.08) put(S.near,scaled(w45dPapers(R),0.5),D.jx(),y,D.zf());
  }
};

/* ---------- the levels ---------- */
/* a secret room past the hut: walled in to the top, ground under it */
function w45Hut(B,x0,x1,H,fy){ fy=fy||2; B.fill(x0-4,0,x0-1,H-1,GROUND).fill(x0,0,x1,fy-1,GROUND).fill(x0,fy,x0,H-1,HARD).fill(x1,fy,x1,H-1,HARD); return B; }

/* 45-1: The Grey Gate. The end of the rainbow bridge, and the keep's outworks hung over a sea of grey cloud: the way
   in is everything that ever crossed a gap, one after another. A chain, two more chains with the second drop between
   them, bumpers over the void, an Eraser on a crumbling bridge, a cart up to the gate tower, kites from the tower
   down to the gate, and a pipe down to the porter's lodge. First meetings with the Clerk, the Yawn and the Eraser.
   For Pip coins out over the chains, the bumpers and the kites, for Pogo a drawer nine up, for Blorp a flagpole. */
function w45l1(){
  const B=LevelBuilder(280,'keep');
  B.room(0,252).room(256,279,0,15,true);
  B.ground(0,26).ground(41,61).ground(89,111).ground(129,140).row(141,1,'KKKKKKKKKK').ground(151,165).ground(194,205,6).ground(220,252);
  B.sign(3,'The Colourless Keep! The Emperor has wrung every colour out of it.');
  B.coins(6,3,3).row(10,5,'?M?').enemy('blob',15);
  B.sign(18,'A Clerk stamps whatever is in front of him. Stomp him from above!').enemy('keepClerk',23);
  /* the first chain; for Pip, coins far out over it */
  B.vine(33,10,6).coins(29,12,8);
  B.sign(43,'A Yawn! Bump into it and you nod off. Hop over it, or bounce on top.').enemy('keepYawn',48,2.4,{rx:2});
  B.row(52,5,'B?B');
  /* for Pogo: a drawer nine up */
  B.row(56,9,'==').coins(56,10,2);
  /* two chains in a row, and the second drop in the air between them */
  B.vine(66,10,6).row(71,3,'HH').vine(78,10,6).drop(72,9).coins(68,13,8);
  B.checkpoint(92).row(96,5,'?M?').drop(101,3).enemy('keepClerk',106);
  /* bumpers over the void; for Pip, coins far up over them */
  B.bumper(115,3).bumper(120,4).bumper(125,3).coins(114,7,2).coins(124,7,2).coins(113,12,12);
  B.enemy('blob',134);
  /* the crumbling bridge, and an Eraser on it */
  B.sign(136,'An Eraser rubs out the bridge behind it. Stomp it, or wait for the blocks to come back.').enemy('keepEraser',147,2).coins(142,4,8);
  /* for Blorp: a flagpole on a block, hung over the way */
  B.row(155,5,'?H?').fill(156,6,156,13,HARD).coinCol(156,14,2);
  /* the cart up to the gate tower */
  B.cart(166,2,3,[[10,0],[8,4],[6,0]],5).coins(170,5,4).coins(184,10,4);
  B.enemy('keepClerk',201,6);
  /* kites from the tower down to the gate; for Pip, coins far out over them */
  B.flock(206,219,6,1.6,-1,0.5).coins(207,11,12);
  B.warp(224,2,'in').warp(229,3,'out',true);
  B.goal(234);
  /* the porter's lodge: bounce up to the key shelf for the third drop */
  w45Hut(B,256,279,16);
  B.warp(258,2,'in',true).coinBox(261,3,263,4).bumper(265,3).row(267,8,'HHHH').drop(268,9).coins(267,9,1).coins(270,9,1).row(272,5,'?L?');
  /* for Tumble: a cabinet with a cracked side */
  B.fill(265,11,269,13,HARD).clear(266,11,268,12).cracked(265,11,265,12).coinBox(266,11,268,12);
  B.warp(275,2,'out');
  return B.L;
}
/* 45-2: The Filing Halls. Corridors of drawers, every one labelled, and every door, key, button and beam the journey
   has known: a corridor of beams on their clocks, a key on the cabinet tops with an Eraser rubbing out the drawers
   behind it, a locked gate, two doors (one on, one up to the archive over the corridor), a button that opens a red gate
   and lays a blue bridge over the void, the alarm hall whose beams only a button puts out, and a pipe down to the
   strongroom, where a second key opens a locked cabinet. For Pogo a drawer nine up, for Blorp a clock tower, for
   Tumble a cracked cabinet, for Pip coins over the button bridge. */
function w45l2(){
  const B=LevelBuilder(264,'keep');
  B.room(0,232).room(236,263,0,15,true);
  B.ground(0,58).ground(63,131).ground(144,186).ground(192,232);
  B.sign(3,'The Filing Halls. Every colour there ever was is filed away in here.');
  B.coins(6,3,3).row(9,5,'?M?').enemy('blob',15).enemy('keepClerk',22);
  /* the first corridor: beams down from the ceiling, each on its own clock, and the first drop under them */
  B.fill(26,11,58,15,HARD).laser(30,10,'d',8,2.4,0).laser(36,10,'d',8,2.4,0.8).laser(42,10,'d',8,2.4,1.6).laser(48,10,'d',8,2.4,0.4);
  B.coins(32,3,3).drop(39,3).coins(44,3,3).enemy('keepClerk',54);
  /* the key on the cabinet tops, an Eraser rubbing out the drawers behind it; and the locked gate */
  B.row(66,4,'HHH').row(70,7,'KKKKKK').row(76,7,'HH').key(77,8).enemy('keepEraser',73,8).coins(70,9,6);
  B.locks(84,2,84,4).fill(84,5,84,15,HARD);
  /* two doors in a wall of drawers: one goes on, the other up to the archive */
  B.sign(86,'Two doors. One goes on. Where does the other go?').door(89,2,'a').door(93,2,'b').fill(96,2,97,15,HARD).door(100,2,'a');
  /* the archive over the corridor, closed but for its door: the second drop */
  B.fill(98,9,128,9,HARD).fill(128,10,128,15,HARD).door(101,10,'b').coins(105,11,4).enemy('blob',110,10).row(114,13,'?B?').drop(118,11).enemy('keepClerk',123,10);
  B.checkpoint(104).row(108,5,'?M?').enemy('keepClerk',116).enemy('blob',121);
  /* the button: the red gate opens and a blue bridge lays itself over the void, for five seconds; for Pip, coins over it */
  B.button(125,2,5).fill(130,2,130,15,RED).row(132,2,'UUUUUUUUUUUU').coins(133,12,10);
  /* for Pogo: a drawer nine up */
  B.row(148,9,'==').coins(148,10,2).enemy('keepYawn',153,2.4,{rx:1.5});
  /* the alarm hall: the beams stay on until the button is pressed, and a red gate waits at the far end */
  B.button(158,2,5).fill(160,11,180,15,HARD).laser(164,10,'d',8,0,0,{sw:'red'}).laser(169,10,'d',8,0,0,{sw:'red'}).laser(174,10,'d',8,0,0,{sw:'red'}).fill(179,2,179,10,RED).coins(165,3,10);
  /* for Blorp: a clock tower hung over the way */
  B.row(182,5,'?H?').fill(183,6,183,13,HARD).coinCol(183,14,2);
  B.enemy('blob',196).warp(198,2,'in').warp(202,3,'out',true);
  /* for Tumble: a cabinet with a cracked side */
  B.fill(205,2,209,4,HARD).clear(206,2,208,3).cracked(205,2,205,3).coinBox(206,2,208,3);
  B.goal(214);
  /* the strongroom: a second key, and the third drop in a locked cabinet */
  w45Hut(B,236,263,16);
  B.warp(238,2,'in',true).row(242,4,'HHH').key(243,5).coins(242,5,1).enemy('keepClerk',247);
  B.fill(251,2,255,5,HARD).clear(252,2,254,4).locks(251,2,251,4).drop(253,2).coins(252,3,1).coins(254,3,1).row(257,6,'?L?').warp(259,2,'out');
  return B.L;
}
/* 45-3: The Colour Works. Down among the vats, where the Wringer's grey runs off, and it is welling up: the paint
   rises from the moment the level begins, so the first half is a race up shelf after shelf, under a press over a belt
   running backward, past a Yawn, with a geyser to the second drop. Over the halfway flag the paint has stopped short
   of the top shelf: a launch pod over the widest vat, two presses over a long backward belt, a ledge that slides over
   a vat, an Eraser on a crumbling bridge, and a pipe down to the mixing room. For Pogo a drawer seven up, for Pip coins
   over the pod's flight, for Tumble a cracked cabinet, for Rocko coins on spikes. */
function w45l3(){
  const B=LevelBuilder(262,'keep',24);
  B.room(0,232,0,23).room(236,261,0,23,true).rise(0.28,9,6);
  B.ground(0,24).ground(28,56,5).ground(60,86,8).ground(90,112,11).ground(124,150,11).ground(160,171,11).row(172,10,'KKKKKKKKKK').ground(182,232,11);
  B.sign(3,'The Colour Works! Grey paint is welling up out of the vats. Climb!');
  B.coins(6,3,3).row(9,5,'?M?').enemy('blob',17);
  /* the first shelf: a press over a belt that runs back toward the paint */
  B.sign(30,'A Paint Press! Wait for it to lift, then run under.',5);
  B.conveyor(33,47,4,-1).fill(37,12,43,12,HARD).enemy('clonk',40,9).coins(35,6,2).drop(51,8).enemy('keepClerk',54,5);
  /* the second shelf: a Yawn, a belt that helps, and a geyser up to the second drop */
  B.enemy('keepYawn',67,8.4,{rx:2}).conveyor(73,81,7,1).geyser(84,8,7,4).drop(87,17).coins(84,16,2);
  /* for Pogo: a drawer seven up */
  B.row(63,15,'==').coins(63,16,2);
  B.checkpoint(94,11).row(98,14,'?M?').enemy('blob',104,11);
  /* for Rocko: coins on spikes, up on a shelf */
  B.row(106,15,'HHH').spikes(106,108,16).coins(106,17,3);
  /* a launch pod over the widest vat; for Pip, coins far out along its flight */
  B.pod(111,12,38,21).coins(114,19,8);
  /* two presses over a long belt running back toward the vat */
  B.conveyor(127,147,10,-1).fill(130,19,146,19,HARD).enemy('clonk',133,16).enemy('clonk',142,16);
  /* a ledge that slides over the next vat */
  B.plat(151,10,3,'x',6,1.2);
  /* the crumbling bridge, an Eraser on it */
  B.enemy('keepEraser',178,11).coins(173,13,8);
  B.warp(194,2,'in',false,11).warp(199,3,'out',true,11);
  /* for Tumble: a cabinet with a cracked side */
  B.fill(203,11,207,13,HARD).clear(204,11,206,12).cracked(203,11,203,12).coinBox(204,11,206,12);
  B.goal(214,11);
  /* the mixing room, high above the paint: a geyser up to the third drop */
  w45Hut(B,236,261,24,11);
  B.warp(238,2,'in',true,11).coinBox(241,12,243,13).geyser(246,11,8,4).row(249,18,'HHHH').drop(250,19).coins(249,19,1).row(255,14,'?L?').warp(258,2,'out',false,11);
  return B.L;
}
/* 45-4: The Gallery of Rogues. The four rogues who did the Emperor's fetching hang here in oils, and each one's wing
   is a little of their own world: King Grump's fire (flame jets, an ember chain, a cannon), Queen Grizzle's drifting
   floors over the void, Baron Blackout's wing with the lamps out (Wisps and a Volt to see by), and Madam Magpie's
   glittering key, hung in the air between two swinging ledges. A locked gate, then a door to her hoard. For Rocko
   coins on spikes, for Pip coins over the drifting floors, for Pogo a drawer nine up, for Blorp a statue's plinth. */
function w45l4(){
  const B=LevelBuilder(290,'keep');
  B.room(0,262).room(266,289,0,15,true).set('keepDark',[133,189]).set('lightR',5.5);
  B.ground(0,40).ground(45,75).ground(119,150).ground(155,189).ground(214,262);
  B.sign(3,'The Gallery of Rogues. Four old rogues, and their four old tricks.');
  B.coins(6,3,3).row(9,5,'?M?').enemy('blob',16).enemy('keepClerk',23);
  /* King Grump's wing: flame jets, an ember chain and a cannon */
  B.sign(27,"King Grump's wing. Mind the fire!").jet(32,2,3,3,0).jet(36,2,3,3,1.5);
  B.firebar(50,5,4,1.4).drop(55,3).cannon(60,2,3.4,0).jet(66,2,3,2.6,0).jet(70,2,3,2.6,1.3);
  /* for Rocko: coins on spikes, on a shelf over the way */
  B.row(62,6,'HHH').spikes(62,64,7).coins(62,8,3);
  /* Queen Grizzle's wing: floors that drift over the void; for Pip, coins far out over them */
  B.sign(73,"Queen Grizzle's wing. The floor drifts!");
  B.plat(77,2,3,'x',6,1.1).plat(91,4,3,'c',2,1.2).plat(100,3,3,'y',4,1).plat(107,3,3,'x',7,1.3,1).coins(80,12,14);
  B.checkpoint(122).row(126,5,'?M?');
  /* Baron Blackout's wing, with the lamps out: Wisps and a Volt to see by, and the second drop up the shelves */
  B.sign(131,"Baron Blackout's wing. The lamps are out.").enemy('wisp',138,6,{rx:1.4,sp:1.1}).enemy('blob',142).enemy('volt',147);
  B.enemy('wisp',152,6,{rx:1.2,sp:1.2}).row(164,5,'===').row(168,8,'===').drop(169,10).enemy('wisp',172,8,{rx:1.4,sp:1});
  B.enemy('keepClerk',178).enemy('keepYawn',184,2.4,{rx:1.5});
  /* for Pogo: a drawer nine up */
  B.row(158,9,'==').coins(158,10,2);
  /* Madam Magpie's wing: her glittering key, hung over the void between two swinging ledges */
  B.sign(187,"Madam Magpie's wing. Snatch her key!").plat(194,3,3,'s',5,1.6).plat(206,3,3,'s',5,1.6,Math.PI).key(200,8).coins(198,11,6);
  B.locks(222,2,222,4).fill(222,5,222,15,HARD);
  /* for Blorp: a statue's plinth, hung over the way */
  B.row(217,5,'?H?').fill(218,6,218,13,HARD).coinCol(218,14,2);
  B.door(226,2,'g').enemy('blob',230);
  B.goal(236);
  /* her hoard: bounce up to the top of the heap for the third drop */
  w45Hut(B,266,289,16);
  B.door(268,2,'g').coinBox(271,2,276,3).bumper(274,5).row(277,9,'HHH').drop(278,10).row(283,5,'?L?').coins(283,3,3);
  return B.L;
}
/* 45-5: The Wringer. Out on the roof of the keep, the great machine thumping away behind: one last run of everything
   the keep has, a chain over the drop, bumpers over the void, an Eraser on a crumbling bridge, a button bridge under
   beams, a press over a belt that runs backward, and then the pipe down into the Wringer's yard, walled to the sky,
   where the Emperor waits at his desk. Drops: on the way; high over the bumpers; in the bottle store through the door.
   For Pip coins over the chain, for Pogo a drawer nine up, for Blorp a chimney, for Rocko coins on spikes. */
function w45l5(){
  const B=LevelBuilder(230,'keep');
  B.room(0,190).room(194,229,0,15,true);
  B.ground(0,26).ground(41,60).ground(78,90).row(91,1,'KKKKKKKK').ground(99,121).ground(134,190);
  B.sign(3,'The roof of the keep, and the Wringer. Emperor Humdrum is waiting!');
  B.coins(6,3,3).row(9,5,'?M?').enemy('blob',16).enemy('keepClerk',22);
  /* a chain over the drop; for Pip, coins far out over it */
  B.vine(33,10,6).coins(29,12,8);
  B.drop(45,3).enemy('keepYawn',51,2.4,{rx:2.5}).row(56,5,'B?B');
  /* bumpers over the void, the second drop high over the middle one */
  B.bumper(64,3).bumper(69,4).bumper(74,3).coins(63,7,2).coins(73,7,2).drop(69,9);
  /* for Blorp: a chimney on the roof, hung over the way */
  B.row(81,5,'?H?').fill(82,6,82,13,HARD).coinCol(82,14,2);
  /* the crumbling bridge, and an Eraser coming the other way */
  B.enemy('keepEraser',96,2).coins(91,4,8);
  B.checkpoint(102).row(106,5,'?M?');
  /* the door to the bottle store */
  B.door(111,2,'v');
  /* for Pogo: a drawer nine up */
  B.row(115,9,'==').coins(115,10,2);
  /* the button bridge under the beams */
  B.button(118,2,5).row(122,2,'UUUUUUUUUUUU').laser(125,9,'d',6,0,0,{sw:'red'}).laser(130,9,'d',6,0,0,{sw:'red'}).coins(124,5,8);
  /* a press over a belt that runs back toward the void */
  B.conveyor(136,144,1,-1).fill(138,10,143,10,HARD).enemy('clonk',141,6);
  /* for Rocko: coins on a shelf of spikes over the way */
  B.row(143,6,'HHHH').spikes(143,146,7).coins(143,8,4);
  B.sign(146,'When he yawns and slumps over his desk, stomp him!').warp(148,2,'court');
  /* the Wringer's yard: walled to the sky, the way in by the pipe */
  B.fill(151,2,154,15,GROUND).fill(186,2,190,15,HARD).warp(155,2,'court',true);
  B.boss(171,157,185,21,'humdrum');
  /* the bottle store: bounce up to the top shelf for the third drop */
  w45Hut(B,194,229,16);
  B.door(197,2,'v').coinBox(200,3,203,4).bumper(207,3).row(210,8,'HHHH').drop(212,9).coins(210,9,2).row(218,5,'?L?').coins(222,3,4);
  return B.L;
}

/* ---------- the island on the map ---------- */
/* the keep, for the map: a grey hall between two towers of filing cabinets, the Wringer's rollers and its tall chimney
   behind, and a row of bottled colours along the front, the only bright things on the island */
function w45mpKeep(){ const s='#b4b4ba', d='#8a8a90', k='#5a5a60', b=[[-12,0,-8,24,14,16,s],[-12.4,14,-8.4,24.8,1,16.8,d]];
  for(let i=0;i<6;i++) b.push([-12+i*4.4,15,-8.4,2,1.6,1.4,s],[-12+i*4.4,15,7,2,1.6,1.4,s]);
  for(const x of [-18,12]){ b.push([x,0,-5,6,26,8,'#a4a4aa'],[x-0.2,26,-5.2,6.4,0.8,8.4,'#c4c4ca']); for(let y=1;y<25;y+=2.6) b.push([x+0.4,y,3,5.2,2.2,0.3,'#b0b0b6'],[x+2.2,y+1,3.3,1.6,0.4,0.3,k]); }
  b.push([-3,0,8,6,7,0.4,k],[-2.4,7,8,4.8,1,0.4,k]);
  /* the Wringer behind: two rollers and the chimney */
  b.push([-8,14,-6,16,3,6,k],[-7,17,-5,14,2.6,4,'#7a7a80'],[-7,20,-5,14,2.6,4,'#7a7a80'],[4,14,-4,3.4,26,3.4,k],[3.6,40,-4.4,4.2,1.2,4.2,'#3a3a40']);
  for(let i=0;i<6;i++) b.push([-11+i*4.2,0,10,3,0.8,3,k],[-10.4+i*4.2,4.6,10.6,1.8,0.8,1.8,k]);
  return b; }
function w45mpJars(){ const b=[]; for(let i=0;i<6;i++) b.push([-10.6+i*4.2,0.8,10.4,2.2,3.8,2.2,w45Rain[i]]); return b; }
defWorld({n:45,name:'The Colourless Keep',theme:'keep',levels:[w45l1,w45l2,w45l3,w45l4,w45l5],
  map:{
    /* grey flagstones in two tones, paler on the heights */
    ground:(h,p)=>[p>0.7?['#b4b4b8','#acacb0']:h>2?['#a8a8ac','#a0a0a4']:['#9c9ca0','#949498'],['#76767c','#6c6c72']],
    under:['#9a9aa0','#76767c','#56565c'],
    pond:['#ececf0','#c4c4ca','#9a9aa0'],
    scatter(M,c){ const r=c.r;
      if(r<0.1&&c.clear(1.4)) M.put(M.land,w45dCabinet(c.R),c.x,c.y,c.z,0.8);
      else if(r<0.17&&c.clear(1.4)) M.put(M.land,w45dStatue(),c.x,c.y,c.z,0.8);
      else if(r<0.22&&c.clear(1.6)) M.put(M.land,w45dClock(),c.x,c.y,c.z,0.7);
      else if(r<0.3) M.put(M.land,w45dPapers(c.R),c.x,c.y,c.z,0.8);
      else if(r<0.36) M.put(M.flora,w45dPlant(c.R),c.x,c.y,c.z,0.8,0.3);
      else if(r<0.39){ M.put(M.land,w45dJarStand(),c.x,c.y,c.z,0.8); M.put(M.glow,w45dJarGlass().map(b=>b.slice(0,6).concat([w45Rain[(c.r2*7)|0]])),c.x,c.y,c.z,0.8); } },
    landmark(M,x,y,z){ const k=0.85; M.put(M.land,w45mpKeep(),x,y,z,k); M.put(M.glow,w45mpJars(),x,y,z,k);
      for(let i=0;i<3;i++) M.lamp(x-1+i,y+0.6,z+1.4,new T.Color(w45Rain[i*2]).getHex(),0.8,4); }
  }});
