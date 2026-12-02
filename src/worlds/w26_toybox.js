/* ================= World 26: Toybox Tumble ================= */
/* The playroom, seen from toy height: a felt play-mat for a floor, alphabet blocks for steps, building bricks to bump,
   a wooden railway, a ball pit where the floor runs out, and the window going from afternoon sun to lamplight to the
   night-light. The world that opens Playland, and the toy box's machinery all at once: marbles rolling out of hatches,
   toy trains (rail carts) with signals worked by timed buttons, a bookcase to climb, toy cannons and bumpers, and
   Springles (jacks-in-the-box) throughout. Its own creatures are the Tin Tommies, who march their beat, and the
   Whizzers, clockwork mice that wind up and dash. Major Windup, a tin soldier three heroes tall, holds the toy fort at
   the end, and takes four stomps now, the last round quicker than the rest. */

/* ---------- the tune ---------- */
/* @song */
/* F major, a toy-soldier march at 132: a music box carries the tune (a sine with a glassy partial two octaves up), a
   glockenspiel chimes on the off-beats, a wheezy toy organ stabs the oom-pah chords over a tuba bass, and a snare and a
   tick-tock wood block keep the clockwork going. The middle section turns to D minor and winds down before the march
   picks up again. */
SONGS.toybox=(()=>{
  const a1='C5 . A4 C5 F5 - E5 D5  C5 - A4 - F4 - A4 C5  Bb4 . G4 Bb4 E5 - D5 C5  A4 - - - F4 . . . ';
  const a='D5 . Bb4 D5 F5 - D5 Bb4  C5 . A4 C5 F5 - A5 G5  G5 . E5 C5 Bb4 - G4 E4  F4 - A4 - F4 . . . ';
  const a2='D5 . F5 D5 Bb4 - D5 F5  G5 - F5 - D5 - Bb4 -  C5 . E5 G5 Bb5 - G5 E5  F5 - - - C5 . . . ';
  const b='A5 - F5 - D5 - F5 A5  E5 - C5 - A4 - C5 E5  F5 - D5 - Bb4 - D5 F5  C5 - - - A4 . C5 .  Bb4 . D5 . G5 - F5 E5  F5 . D5 . A4 - D5 F5  E5 - G5 - Bb5 - A5 G5  E5 - C5 - Bb4 - G4 E4 ';
  const cA='F F C7 F Bb F C7 F', cA2='F F C7 F Bb Gm C7 F', cB='Dm Am Bb F Gm Dm C7 C7';
  const ch=cA+' '+cA2+' '+cB+' '+cA2;
  const beat='k t s T k t s T  k t s T k s s T ', fill='k t s T k t s T  k s s s s s x s ';
  return song({key:'F major',bpm:132,ec:0.5,fb:0.28},
    [{w:'sine',v:0.13,h:4,g:0.55,e:1,r:0.35,pan:-0.12},a1+a+a1+a2+b+a1+a2],
    [{w:'triangle',v:0.04,h:4,g:0.3,pan:0.35,e:1},musArp(ch,8,'. 5^ . 3^ . 8^ . 5^','F4')],
    [{w:'square',v:0.03,g:0.38,lp:[3,1.3],pan:0.2},musChord(ch,8,'. . x . . . x .','A3')],
    [{w:'triangle',v:0.26,g:0.6},musArp(ch,8,'1 . . . 5_ . . .','F2')],
    [{dr:1,v:0.75},(beat.repeat(3)+fill).repeat(4)]);
})();
/* @endsong */

/* ---------- models: the playroom ---------- */
const w26Prime=['#e8443a','#3a7ae8','#ffc928','#4cc35a','#ff8a2a','#9a6af0'];
/* an alphabet block: a painted cube with a raised border and a letter on the front, in eighths */
function w26dBlock(R,s){ s=s||6; const c=pick(R,w26Prime), l=pick(R,w26Prime.filter(q=>q!==c)), w='#fff2d6', h=s/2, b=[[-h,0,-h,s,s,s,w],[-h-0.1,0,h-0.4,s+0.2,0.6,0.6,c],[-h-0.1,s-0.6,h-0.4,s+0.2,0.6,0.6,c],[-h-0.1,0,h-0.4,0.6,s,0.6,c],[h-0.5,0,h-0.4,0.6,s,0.6,c],[-h,s,-h,s,0.3,s,shade(w,0.95)]];
  const k=s/6, L=(x,y,w_,h_)=>b.push([x*k-0.3*k,y*k+0.9*k,h,w_*k,h_*k,0.3,l]), n=(R()*4)|0;
  if(n===0){ L(-1.6,0,1,4.2); L(0.6,0,1,4.2); L(-1,3.2,2,1); L(-1,1.6,2,0.9); }       /* A */
  else if(n===1){ L(-1.6,0,1,4.2); L(-0.8,3.2,2,1); L(-0.8,1.6,1.8,0.9); L(-0.8,0,2,1); L(1,0.6,0.8,1.2); L(1,2.4,0.8,1.1); } /* B */
  else if(n===2){ L(-1.6,0,1,4.2); L(-0.8,3.2,2.4,1); L(-0.8,0,2.4,1); }                /* C */
  else { L(-1.6,0,1,4.2); L(-0.8,3.4,1,0.8); L(0.2,2.6,0.8,0.9); L(0.8,0,1,4.2); }       /* N */
  return b; }
function w26dBlockStack(R){ const b=[], n=2+((R()*2)|0); let y=0; for(let i=0;i<n;i++){ const s=6-i*0.6, m=w26dBlock(R,s), ox=(R()-0.5)*1.4; for(const q of m) b.push([q[0]+ox,q[1]+y,q[2],q[3],q[4],q[5],q[6]]); y+=s; } return b; }
function w26dCrayon(c){ const d=shade(c,0.75); return [[-4.5,0,-0.6,7,1.2,1.2,c],[-3.8,0,-0.65,1,1.25,1.3,d],[0.8,0,-0.65,1,1.25,1.3,d],[2.5,0.15,-0.45,1.2,0.9,0.9,'#f6e2b8'],[3.7,0.3,-0.3,0.8,0.6,0.6,c]]; }
function w26dCrayonBox(R){ const b=[[-3,0,-1.4,6,4.6,2.8,'#ffc928'],[-3.05,1.4,-1.45,6.1,1.6,2.9,'#4cc35a'],[-1.8,2,1.4,3.6,0.4,0.1,'#fff2d6']];
  for(let i=0;i<5;i++){ const c=w26Prime[i%6], h=1.6+R()*1.6; b.push([-2.6+i*1.1,4.6,-0.4,0.9,h,0.9,c],[-2.45+i*1.1,4.6+h,-0.25,0.6,0.6,0.6,c]); } return b; }
function w26dMarbles(R){ const b=[]; for(let i=0;i<4;i++){ const c=pick(R,['#5fb0ff','#ff5fa2','#ffc928','#4cc35a','#ffffff']), x=(R()-0.5)*5, z=(R()-0.5)*3; b.push([x-0.6,0,z-0.6,1.2,1.2,1.2,c],[x-0.2,0.6,z+0.5,0.4,0.4,0.15,WHITE]); } return b; }
function w26dTeddy(c){ c=c||'#c98d52'; const d=shade(c,0.8), l=shade(c,1.25); return [
  [-3.6,0,-2,7.2,6,4.6,c],[-2.4,1.6,2.6,4.8,4,0.4,l],[-5.6,0,0.2,2.6,2.2,4.4,c],[3,0,0.2,2.6,2.2,4.4,c],[-5.4,0.6,4.6,2.2,1.6,0.2,l],[3.2,0.6,4.6,2.2,1.6,0.2,l],
  [-5,3.4,-0.8,1.8,3.6,2.4,c],[3.2,3.4,-0.8,1.8,3.6,2.4,c],[-3.2,6,-2.2,6.4,5.6,5,c],[-1.6,6.8,2.8,3.2,2.2,1.4,l],[-0.6,8,4.2,1.2,0.8,0.2,INK],[-0.4,7.2,4.2,0.8,0.3,0.2,d],
  [-2.2,9.2,2.8,1,1,0.2,INK],[1.2,9.2,2.8,1,1,0.2,INK],[-4.2,10.6,-1,2.4,2.4,1.6,c],[1.8,10.6,-1,2.4,2.4,1.6,c],[-3.6,11.2,0.6,1.2,1.2,0.2,l],[2.4,11.2,0.6,1.2,1.2,0.2,l],
  [-1.8,5.4,2.6,3.6,1,0.6,'#e8443a'],[-0.6,5,3,1.2,1.8,0.4,'#c02a28']]; }
function w26dRings(){ const c=['#e8443a','#ff8a2a','#ffc928','#4cc35a','#3a7ae8']; const b=[[-3.6,0,-3.6,7.2,1,7.2,'#c98d52']]; c.forEach((q,i)=>{ const r=3.2-i*0.55; b.push([-r,1+i*1.3,-r,r*2,1.3,r*2,q]); }); b.push([-0.5,7.5,-0.5,1,1.4,1,'#c98d52'],[-1,8.9,-1,2,1.2,2,'#e8443a']); return b; }
function w26dSoldier(){ const r='#e8443a',b='#2f4fb0',k='#1c1a2e',s='#ffd2b0'; return [[-1.6,0,-0.9,3.2,0.6,1.8,'#4cc35a'],[-1.2,0.6,-0.7,1,3,1.4,b],[0.2,0.6,-0.7,1,3,1.4,b],[-1.4,3.6,-0.9,2.8,2.8,1.8,r],[-1.4,4.2,-0.95,2.8,0.4,1.9,WHITE],
  [-2,3.8,-0.5,0.6,2.4,1,r],[1.4,3.8,-0.5,0.6,2.4,1,r],[-1,6.4,-0.8,2,1.6,1.6,s],[-1.2,8,-0.9,2.4,2.6,1.8,k],[-0.3,8.4,0.9,0.6,0.6,0.2,'#ffc928'],[1.6,4,-0.2,0.4,5.6,0.4,'#8a5a2b']]; }
function w26dDollHouse(){ const w='#ffe2ec',p='#ff8fb8',r='#e8443a',d='#a82820',g='#7ad0ff',k='#8a5a2b'; const b=[[-7,0,-4,14,10,8,w],[-7.2,0,-4.2,14.4,0.8,8.4,k],[-6,2,4,3,3,0.2,g],[3,2,4,3,3,0.2,g],[-6,6,4,3,3,0.2,g],[3,6,4,3,3,0.2,g],[-1.4,0.8,4,2.8,4.4,0.2,p],[-0.4,2.6,4.2,0.6,0.6,0.1,'#ffc928']];
  for(let i=0;i<5;i++){ const s=16-i*3.2; b.push([-s/2,10+i*1.4,-4.4,s,1.4,8.8,i%2?d:r]); } b.push([3,14,-1,1.8,4.5,1.8,'#c4bfd0']); return b; }
function w26dDollGlow(){ return [[-6,2,4.1,3,3,0.15,'#ffe9a0'],[3,6,4.1,3,3,0.15,'#ffe9a0'],[-6,6,4.1,3,3,0.15,'#ffd27a']]; }
function w26dBall(R){ const a=pick(R,['#e8443a','#3a7ae8','#ff8a2a']), b_=pick(R,['#ffc928','#ffffff']); return [[-2.6,0,-2.6,5.2,5.2,5.2,a],[-2.7,0.6,-2.7,5.4,1.2,5.4,b_],[-2.7,3.4,-2.7,5.4,1.2,5.4,b_],[-0.5,0.3,-2.8,1,4.6,5.6,'#4cc35a'],[-1.8,4.2,2.4,1,0.6,0.3,WHITE]]; }
function w26dDrum(){ const c='#3a7ae8', y='#ffc928', b=[[-3,0,-3,6,4.4,6,c],[-3.1,0,-3.1,6.2,0.6,6.2,'#fff2d6'],[-3.1,3.8,-3.1,6.2,0.6,6.2,'#fff2d6'],[-2.8,4.4,-2.8,5.6,0.2,5.6,'#fff8e8']];
  for(let i=0;i<4;i++) b.push([-2.6+i*1.4,1.2+(i%2)*1.2,3,1,1,0.15,y]); b.push([1,4.6,-1,0.4,0.4,5,'#c98d52'],[-1.6,4.6,0.4,0.4,0.4,4,'#c98d52']); return b; }
function w26dTopToy(c){ const d=shade(c,0.75); return [[-0.4,0,-0.4,0.8,1,0.8,'#5a4020'],[-1.6,1,-1.6,3.2,1,3.2,d],[-2.8,2,-2.8,5.6,1.4,5.6,c],[-2.2,3.4,-2.2,4.4,0.8,4.4,'#fff2d6'],[-1.2,4.2,-1.2,2.4,0.8,2.4,c],[-0.3,5,-0.3,0.6,1.8,0.6,'#5a4020']]; }
function w26dNightLight(){ return [[-1,0,-1,2,2.4,2,'#fff2d6'],[-2.6,2.4,-2.6,5.2,0.4,5.2,'#ffd2e6']]; }
function w26dNightGlow(){ return [[-1.8,2.8,-1.8,3.6,1.8,3.6,'#ffb86a'],[-1.2,3.4,1.85,0.6,0.6,0.1,'#ff8fb8'],[0.6,3.4,1.85,0.6,0.6,0.1,'#ff8fb8']]; }
function w26dTrainToy(){ const c='#e8443a', k='#2c2447'; return [[-4,1,-1.8,6,3,3.6,c],[1,1,-1.8,3,5,3.6,'#3a7ae8'],[0.6,6,-2.2,3.8,0.6,4.4,k],[-3,4,-0.4,1,2,0.8,k],[-3.4,6,-0.6,1.8,0.5,1.2,k],[1.6,3.2,1.85,1.8,1.6,0.1,'#ffe9a0'],
  [-3.4,0,1.8,1.8,1.8,0.4,k],[-0.6,0,1.8,1.8,1.8,0.4,k],[2.2,0,1.8,1.8,1.8,0.4,k],[-4.8,1.4,-0.6,0.8,1,1.2,'#ffc928']]; }

/* far away, in whole tiles: the room itself */
function w26fBlock(far,x,y,z,s,R){ const c=pick(R,w26Prime), l=pick(R,w26Prime.filter(q=>q!==c)), w='#fff2d6';
  far.push([x,y,z,s,s,s,w],[x-0.05,y,z+s-0.15,s+0.1,s*0.1,0.3,c],[x-0.05,y+s*0.9,z+s-0.15,s+0.1,s*0.1,0.3,c],[x-0.05,y,z+s-0.15,s*0.1,s,0.3,c],[x+s*0.9-0.05,y,z+s-0.15,s*0.1,s,0.3,c],
    [x+s*0.3,y+s*0.22,z+s,s*0.14,s*0.56,0.2,l]); const n=(R()*3)|0;
  if(n===0) far.push([x+s*0.56,y+s*0.22,z+s,s*0.14,s*0.56,0.2,l],[x+s*0.3,y+s*0.48,z+s,s*0.4,s*0.12,0.2,l],[x+s*0.36,y+s*0.66,z+s,s*0.28,s*0.12,0.2,l]);
  else if(n===1) far.push([x+s*0.3,y+s*0.22,z+s,s*0.4,s*0.12,0.2,l],[x+s*0.3,y+s*0.66,z+s,s*0.4,s*0.12,0.2,l]);
  else far.push([x+s*0.3,y+s*0.22,z+s,s*0.4,s*0.12,0.2,l],[x+s*0.3,y+s*0.45,z+s,s*0.32,s*0.11,0.2,l],[x+s*0.3,y+s*0.66,z+s,s*0.4,s*0.12,0.2,l]); }
function w26fTeddy(far,x,y,z,s){ const c='#c98d52', l='#e8b884', d='#2c2447'; far.push([x-3*s,y,z-2*s,6*s,5.5*s,4*s,c],[x-2*s,y+1*s,z+2*s,4*s,3.5*s,0.3*s,l],[x-5*s,y,z,2.4*s,2*s,4.6*s,c],[x+2.6*s,y,z,2.4*s,2*s,4.6*s,c],
  [x-4.6*s,y+3*s,z-0.6*s,1.6*s,3.4*s,2.2*s,c],[x+3*s,y+3*s,z-0.6*s,1.6*s,3.4*s,2.2*s,c],[x-2.8*s,y+5.5*s,z-2*s,5.6*s,5*s,4.4*s,c],[x-1.4*s,y+6.2*s,z+2.4*s,2.8*s,2*s,1.2*s,l],[x-0.5*s,y+7.4*s,z+3.6*s,1*s,0.7*s,0.2*s,d],
  [x-1.9*s,y+8.4*s,z+2.4*s,0.9*s,0.9*s,0.2*s,d],[x+1*s,y+8.4*s,z+2.4*s,0.9*s,0.9*s,0.2*s,d],[x-3.8*s,y+9.6*s,z-1*s,2.2*s,2.2*s,1.6*s,c],[x+1.6*s,y+9.6*s,z-1*s,2.2*s,2.2*s,1.6*s,c],[x-1.6*s,y+5*s,z+2.2*s,3.2*s,0.9*s,0.6*s,'#3a7ae8']); }
function w26fChest(far,x,y,z,s){ const c='#d9603f', d='#a8402a', g='#ffc928'; far.push([x,y,z,12*s,7*s,7*s,c],[x-0.3*s,y+7*s,z-0.3*s,12.6*s,2.4*s,7.6*s,d],[x-0.3,y+2.6*s,z+7*s,12*s+0.6,0.8*s,0.3,g],[x+5*s,y+5.4*s,z+7*s+0.1,2*s,2*s,0.3,g],
  [x+1*s,y+0.8*s,z+7*s,2.6*s,1.4*s,0.2,'#fff2d6'],[x+8.4*s,y+0.8*s,z+7*s,2.6*s,1.4*s,0.2,'#fff2d6']); }
function w26fHorse(far,x,y,z,s){ const w='#fff2d6', r='#e8443a', k='#8a5a2b', m='#5a3a24'; for(let i=0;i<7;i++){ const u=(i-3)/3; far.push([x+(i-3.5)*1.6*s,y+u*u*1.6*s,z,1.7*s,0.6*s,4*s,r]); }
  far.push([x-3*s,y+1*s,z+0.6*s,0.8*s,4*s,0.8*s,k],[x+2.4*s,y+1*s,z+0.6*s,0.8*s,4*s,0.8*s,k],[x-3*s,y+1*s,z+2.6*s,0.8*s,4*s,0.8*s,k],[x+2.4*s,y+1*s,z+2.6*s,0.8*s,4*s,0.8*s,k],
    [x-4*s,y+5*s,z+0.4*s,8.4*s,3.2*s,3.2*s,w],[x+3*s,y+7*s,z+0.8*s,2.4*s,5*s,2.4*s,w],[x+3.4*s,y+11*s,z+0.6*s,4.2*s,2.2*s,2.8*s,w],[x+2.4*s,y+8*s,z+1*s,1*s,5*s,2*s,m],[x-5.6*s,y+5.4*s,z+1.4*s,1.8*s,3.6*s,1*s,m],
    [x-1.6*s,y+8.2*s,z+0.2*s,3*s,0.8*s,3.6*s,r],[x+5.2*s,y+12*s,z+3.4*s,0.6*s,0.6*s,0.2,'#2c2447']); }
function w26fCastle(far,x,y,z,s,R){ const cs=['#e8443a','#3a7ae8','#ffc928','#4cc35a']; for(let i=0;i<4;i++){ const c=cs[(i+((R()*4)|0))%4]; far.push([x+i*3*s,y,z,3*s,3*s,4*s,c],[x+i*3*s+0.6*s,y+3*s,z+1*s,1*s,0.6*s,1*s,shade(c,1.1)],[x+i*3*s+1.6*s,y+3*s,z+1*s,1*s,0.6*s,1*s,shade(c,1.1)]); }
  for(const t of [0,9]){ const c=cs[(t/9+1+((R()*4)|0))%4]; far.push([x+t*s,y+3*s,z,3*s,6*s,4*s,c],[x+t*s-0.3*s,y+9*s,z-0.3*s,3.6*s,0.9*s,4.6*s,shade(c,0.85)]); for(let k=0;k<2;k++) far.push([x+t*s+k*2*s,y+9.9*s,z+1.5*s,1*s,0.8*s,1*s,c]); }
  far.push([x+4.5*s,y,z+4*s,3*s,2.2*s,0.3,'#5a3a24'],[x+1.4*s,y+12*s,z+2*s,0.25*s,4*s,0.25*s,'#8a5a2b'],[x+1.65*s,y+14.6*s,z+2*s,2.4*s,1.4*s,0.2*s,'#ff5fa2']); }
function w26fShelf(far,x,y,z,R,h){ const k='#a8743e', d='#7d5230'; far.push([x,y,z-1,22,h,1,d],[x-1,y,z,1.2,h,7,k],[x+21.8,y,z,1.2,h,7,k],[x-1,y+h,z-0.5,24.2,1.2,8,k]);
  for(let s=0;s<h-4;s+=11){ far.push([x,y+s,z,22,0.8,7,k]); let bx=x+0.4; while(bx<x+20){ const w=0.9+R()*1.6, bh=5+R()*3.6, c=pick(R,['#e8443a','#3a7ae8','#ffc928','#4cc35a','#9a6af0','#ff8a2a','#fff2d6','#2c6a5a']);
      if(R()<0.15){ w26fBlock(far,bx,y+s+0.8,z+2,2.4,R); bx+=3; continue; } far.push([bx,y+s+0.8,z+1,w,bh,5.4,c],[bx,y+s+0.8+bh*0.7,z+6.35,w,0.5,0.1,'#fff2d6']); bx+=w+0.15; } } }

/* ---------- models: creatures ---------- */
/* Tin Tommy: a tin soldier who marches his beat, with a key in his back */
function w26mTommy(){ const r='#e8443a',b='#2f4fb0',k='#1c1a2e',sk='#ffd2b0',g='#ffc928'; return [
  [-1.8,0,-1,1.6,3.2,2,b],[0.2,0,-1,1.6,3.2,2,b],[-1.9,0,-1.2,1.8,0.8,2.4,k],[0.1,0,-1.2,1.8,0.8,2.4,k],
  [-2.4,3.2,-1.5,4.8,3,3,r],[-2.45,3.4,-1.55,4.9,0.5,3.1,WHITE],[-0.3,4.1,1.5,0.6,0.5,0.2,g],[-0.3,5.1,1.5,0.6,0.5,0.2,g],[-3,5.6,-1,1,0.5,2,g],[2,5.6,-1,1,0.5,2,g],
  [-3.2,3.2,-0.8,0.8,2.6,1.6,r],[2.4,3.2,-0.8,0.8,2.6,1.6,r],[-3.2,2.6,-0.7,0.8,0.7,1.4,WHITE],[2.4,2.6,-0.7,0.8,0.7,1.4,WHITE],
  [-1.6,6.2,-1.4,3.2,2.2,2.8,sk],[-1,7.3,1.4,0.5,0.6,0.2,k],[0.5,7.3,1.4,0.5,0.6,0.2,k],[-1.4,6.6,1.4,0.6,0.4,0.15,'#ff8a8a'],[0.8,6.6,1.4,0.6,0.4,0.15,'#ff8a8a'],[-0.9,6.6,1.45,1.8,0.35,0.2,k],
  [-1.8,8.4,-1.6,3.6,3.2,3.2,k],[-1.9,8.3,1.5,3.8,0.4,0.2,g],[-0.4,9.6,1.6,0.8,0.8,0.2,g],[1.2,10.6,-0.4,0.7,1.6,0.8,r],[2.8,4,-0.3,0.5,5.6,0.5,'#8a5a2b'],[2.75,9.4,-0.35,0.6,0.8,0.6,'#c4bfd0']]; }
function w26mKey(){ const g='#ffc928', d='#c98a00'; return [[-0.3,-0.3,-2,0.6,0.6,2.2,d],[-2.2,-1.1,-2.6,1.8,2.2,0.6,g],[0.4,-1.1,-2.6,1.8,2.2,0.6,g],[-1.5,-0.4,-2.7,0.6,0.8,0.8,d],[0.9,-0.4,-2.7,0.6,0.8,0.8,d]]; }
/* Whizzer: a clockwork mouse on wheels; it faces right and is mirrored to face left */
function w26mMouse(){ const c='#aab4c8',d='#7d879e',p='#ffb0c0'; return [[-3.2,0.8,-2,5.6,3,4,c],[-2.6,3.8,-1.6,4.2,0.7,3.2,c],[2.4,1,-1.5,1.6,2.2,3,c],[3.8,1.6,-0.6,0.8,1,1.2,d],[4.4,1.9,-0.35,0.6,0.6,0.7,p],
  [0.8,3.4,-2.3,1.8,2,0.5,c],[0.8,3.4,1.8,1.8,2,0.5,c],[1.1,3.7,2.25,1.2,1.4,0.15,p],[1.1,3.7,-2.45,1.2,1.4,0.15,p],[2.6,2.6,1.45,0.7,0.8,0.2,INK],[2.8,2.9,1.6,0.3,0.3,0.1,WHITE],[2.6,2.6,-1.65,0.7,0.8,0.2,INK],
  [-2.6,0,-2.3,1.6,1.4,0.6,INK],[1,0,-2.3,1.6,1.4,0.6,INK],[-2.6,0,1.7,1.6,1.4,0.6,INK],[1,0,1.7,1.6,1.4,0.6,INK],[-4.4,1.4,-0.25,1.4,0.5,0.5,d],[-5.4,1.9,-0.25,1.2,0.5,0.5,d],[-6,2.4,-0.25,0.8,0.8,0.5,d]]; }
function w26mMouseKey(){ const g='#ffc928', d='#c98a00'; return [[-0.3,0,-0.3,0.6,1.4,0.6,d],[-1.8,1.2,-0.3,1.4,1.6,0.6,g],[0.4,1.2,-0.3,1.4,1.6,0.6,g]]; }
/* the toybox's bodies for shared monsters: a wind-up robot (Copycat), a toy helicopter (Drone), a jack-in-the-box
   (Springle), a glass marble (roller) */
function w26mRobot(){ const c='#c4ccdc',d='#8a94ab',r='#e8443a'; return [[-2.8,1.2,-2.4,5.6,4.4,4.8,c],[-2.2,5.6,-2,4.4,3,4,c],[-2.3,5.8,-2.1,4.6,0.4,4.2,d],[-0.3,8.6,-0.3,0.6,1.4,0.6,d],[-0.6,10,-0.6,1.2,1,1.2,r],
  ...eye(-1.9,6.4,2,1.6,1.6,0.8,0.9,0.6,0.4),...eye(0.3,6.4,2,1.6,1.6,0.8,0.9,0.2,0.4),[-1,5.9,2,2,0.4,0.2,INK],[-1.6,2.4,2.4,3.2,2,0.2,'#3a7ae8'],[-1.2,3,2.6,0.6,0.6,0.1,'#ffc928'],[0.4,3,2.6,0.6,0.6,0.1,r],
  [-3.6,2.6,-0.8,0.8,2.4,1.6,d],[2.8,2.6,-0.8,0.8,2.4,1.6,d],[-2.2,0,-1.2,1.6,1.2,2.4,d],[0.6,0,-1.2,1.6,1.2,2.4,d],[-0.5,3,-3.4,1,1,1,'#ffc928'],[-1.6,2.6,-3.8,3.2,1.8,0.4,'#ffc928']]; }
function w26mHeli(){ const c='#ffc928',d='#e8443a',g='#9fdcff'; return [[-2.6,1.4,-2.2,5.4,3.6,4.4,c],[0.8,2.2,2.2,1.8,2,0.2,g],[1.4,2.4,-2.25,1.6,1.8,0.1,g],[-6,3,-0.6,3.6,1.2,1.2,d],[-6.6,3,-0.2,1,2.6,0.4,d],[-0.3,5,-0.3,0.6,2.4,0.6,'#5a6a96'],
  [-2.4,0,-2.4,5,0.5,0.6,'#5a6a96'],[-2.4,0,1.8,5,0.5,0.6,'#5a6a96'],[-1.4,0.5,-2.2,0.5,1,0.5,'#5a6a96'],[1.4,0.5,-2.2,0.5,1,0.5,'#5a6a96'],[-1.4,0.5,1.7,0.5,1,0.5,'#5a6a96'],[1.4,0.5,1.7,0.5,1,0.5,'#5a6a96'],
  ...eye(-2,2.6,2.2,1.4,1.5,0.7,0.8,0.5,0.3),[-1.8,1.8,2.2,2.2,0.3,0.2,INK]]; }
function w26mJack(){ const r='#e8443a',y='#ffc928',b='#3a7ae8',s='#ffe2cc',k='#8a94ab'; const q=[[-2.8,0,-2.8,5.6,3,5.6,b],[-2.9,0.4,-2.9,5.8,0.5,5.8,y],[-2.9,2.2,-2.9,5.8,0.5,5.8,y],[-1,1,2.85,2,1.2,0.1,r]];
  for(let i=0;i<2;i++) q.push([-1.4,3+i*0.9,-1.4,2.8,0.5,2.8,k],[-1,3.4+i*0.9,-1,2,0.5,2,'#c9d2e2']);
  q.push([-2.4,4.8,-2.2,4.8,3.2,4.4,s],[-2.8,4.6,-2.6,5.6,0.8,5.2,r],...eye(-1.9,5.8,2.2,1.6,1.6,0.8,0.9,0.5,0.4),...eye(0.3,5.8,2.2,1.6,1.6,0.8,0.9,0.2,0.4),[-0.5,5.4,2.2,1,1,0.5,r],[-1.2,5.1,2.25,2.4,0.3,0.2,INK],
    [-2.6,8,-2,2.2,1.6,4,y],[0.4,8,-2,2.2,1.6,4,b],[-0.8,8.8,-1.4,1.6,1.4,2.8,r],[-0.4,10.2,-0.4,0.8,0.8,0.8,y]); return q; }
function w26mMarble(){ const c='#5fb0ff',l='#bfe4ff',y='#ffc928',w=WHITE; return [[-3,-3.6,-3.4,6,7.2,6.8,c],[-3.6,-3,-3.4,7.2,6,6.8,c],[-3.2,-3.2,-3.6,6.4,6.4,7.2,c],[-3.7,-0.5,-2,7.4,1.2,4,y],[-1,-3.7,-1.5,1.4,7.4,3,w],[-2.4,1.6,3.5,1.4,1,0.2,l],[1,-2.4,3.5,1.2,1.4,0.2,'#ff5fa2']]; }
function w26mCork(){ return [[-1.8,-1.3,-1.3,3,2.6,2.6,'#d9a864'],[1.2,-1.1,-1.1,0.6,2.2,2.2,'#b8864a'],[-2,-0.6,-0.6,0.4,1.2,1.2,'#e8c088']]; }
/* Major Windup: built in parts so that he can march, aim, wind down and topple. Origins: the legs and arms at the
   hip and shoulder, the key where it goes into his back. */
function w26bBody(){ const r='#e8443a',rd='#b02a28',k='#1c1a2e',sk='#ffd2b0',g='#ffc928'; return [
  [-3.2,4.4,-2,6.4,4.4,4,r],[-3.25,4.6,-2.05,6.5,0.8,4.1,WHITE],[-2.6,5.4,1.95,1,3.4,0.2,WHITE],[1.6,5.4,1.95,1,3.4,0.2,WHITE],[-0.4,5.8,2,0.8,0.7,0.2,g],[-0.4,7,2,0.8,0.7,0.2,g],
  [-4.2,8.2,-1.6,2.2,0.8,3.2,g],[2,8.2,-1.6,2.2,0.8,3.2,g],[-4.1,7.6,-1.5,2,0.6,3,g],[2.1,7.6,-1.5,2,0.6,3,g],[-3.2,4.4,-2.05,6.4,0.4,4.1,rd],
  [-2,8.8,-1.8,4,3,3.6,sk],[-1.3,10.2,1.8,0.8,0.9,0.2,k],[0.5,10.2,1.8,0.8,0.9,0.2,k],[-1.1,10.5,1.95,0.3,0.3,0.1,WHITE],[0.7,10.5,1.95,0.3,0.3,0.1,WHITE],
  [-1.8,9.6,1.8,0.8,0.5,0.15,'#ff8a8a'],[1,9.6,1.8,0.8,0.5,0.15,'#ff8a8a'],[-2,9.3,1.85,1.7,0.6,0.3,k],[0.3,9.3,1.85,1.7,0.6,0.3,k],[-2.4,9.5,1.9,0.5,0.5,0.25,k],[1.9,9.5,1.9,0.5,0.5,0.25,k],[-0.3,9.8,1.9,0.6,0.6,0.25,'#f0b090'],
  [-2.2,11.6,-2,4.4,3.6,4,k],[-2.3,11.5,1.9,4.6,0.5,0.25,g],[-0.6,12.6,2,1.2,1.2,0.2,g],[1.6,14.2,-0.6,0.9,2,1.2,r],[1.8,15.6,-0.4,0.6,0.8,0.8,WHITE]]; }
function w26bLeg(){ const b='#2f4fb0',k='#1c1a2e'; return [[-1.1,-4.4,-1.1,2.2,4.4,2.2,b],[-1.15,-3,-1.15,0.5,3,2.3,'#ffc928'],[-1.3,-4.4,-1.3,2.6,1.3,3,k]]; }
function w26bArm(){ const r='#e8443a'; return [[-0.8,-3.4,-0.8,1.6,3.6,1.6,r],[-0.85,-3.3,-0.85,1.7,0.5,1.7,'#ffc928'],[-0.7,-4.4,-0.7,1.4,1,1.4,WHITE]]; }
function w26bGun(){ const r='#e8443a', w='#8a5a2b', m='#c4bfd0'; return [[-0.8,-3.4,-0.8,1.6,3.6,1.6,r],[-0.85,-3.3,-0.85,1.7,0.5,1.7,'#ffc928'],[-0.7,-4.4,-0.7,1.4,1,1.4,WHITE],
  [-0.6,-4.4,-3.2,1.2,1.2,3,w],[-0.5,-4.3,-0.2,1,1,5,m],[-0.6,-4.4,4.6,1.2,1.2,0.5,'#ffc928'],[-0.4,-4.2,5.1,0.8,0.8,0.6,'#d9a864'],[-0.3,-5.4,0.4,0.6,1,0.6,w]]; }
function w26bKey(){ const g='#ffc928', d='#c98a00'; return [[-0.5,-0.5,-3,1,1,3.2,d],[-4,-1.8,-3.8,3.4,3.6,1,g],[0.6,-1.8,-3.8,3.4,3.6,1,g],[-2.8,-0.6,-3.9,1.2,1.2,1.2,d],[1.6,-0.6,-3.9,1.2,1.2,1.2,d],[-0.8,-0.8,-3.9,1.6,1.6,1.2,d]]; }

/* the semi-solid ledges are rulers, with their inches marked */
SEMI_LOOKS.toyboxRuler=function(g,part){ const c='#f0c860', l='#ffe49a', d='#b8902e', k='#5a4020';
  PX(g,c,0,0,16,16); PX(g,l,0,0,16,1);
  if(part===0){ for(let y=3;y<16;y+=5) PX(g,shade(c,0.94),0,y,16,1); PX(g,d,0,15,16,1); return; }
  PX(g,d,0,7,16,1); for(let x=0;x<16;x+=2) PX(g,k,x,1,1,x%8===0?4:x%4===0?3:2);
  if(part===2){ PX(g,INK,5,4,1,2); PX(g,INK,10,4,1,2); } };
SEMI_UNDER.toyboxRuler='#b8902e';

/* ---------- monsters of the toybox ---------- */
/* Tin Tommy: marches his beat (`beat` tiles either side of where he is put), and at each end halts, about-turns
   smartly and marches back. He turns at ledges and walls as well. A stomp flattens him like anybody. */
defEnemy('toyboxTommy',{w:0.75,h:1.15,stomp:true, init(e,d){ e.vx=-1.3; e.ox=d.x; e.beat=d.beat||3; e.halt=0; e.face=-1; },
  mesh(){ const g=G1('w26tommy',w26mTommy), u=g.userData; u.key=vmesh('w26key',w26mKey); u.key.position.set(0,5*S8,-1.5*S8); g.add(u.key); return g; },
  tick(e,dt){ if(e.halt>0){ e.halt-=dt; const v=e.vx; e.vx=0; walk(e,dt); e.vx=v; if(e.halt<=0) e.face=sgn(e.vx); return; }
    if(ledgeAhead(e)||(sgn(e.x-e.ox)===sgn(e.vx)&&Math.abs(e.x-e.ox)>e.beat)){ e.vx=-e.vx; e.halt=0.45; return; }
    if(walk(e,dt)) e.halt=0.45; },
  anim(e,m,dt,time){ const u=m.userData, s=e.halt>0?0:Math.sin(time*11+e.ox); m.rotation.y=e.halt>0?0:e.face*0.8; m.rotation.z=s*0.07; m.position.y=e.y+Math.abs(s)*0.05; u.key.rotation.z=time*(e.halt>0?1:4); }});
/* Whizzer, the clockwork mouse: sits winding itself up. When the hero is near on its level it buzzes, then dashes
   straight at him until it runs down, meets a wall or comes to an edge, and sits to wind up again. */
defEnemy('toyboxMouse',{w:0.8,h:0.55,stomp:true, init(e){ e.st=0; e.stT=0.6+Math.random()*0.5; e.dir=-1; e.vx=0; },
  mesh(){ const g=new T.Group(), u=g.userData; u.body=vmesh('w26mouse',w26mMouse); u.key=vmesh('w26mkey',w26mMouseKey); u.key.position.set(-0.6*S8,4.2*S8,0); g.add(u.body,u.key); return g; },
  tick(e,dt){ const p=player; e.stT-=dt;
    if(e.st===0){ e.vx=0; e.dir=p.x<e.x?-1:1; if(e.stT<=0&&e.onGround&&!p.dead&&Math.abs(p.x-e.x)<7.5&&Math.abs(p.y-e.y)<1.5&&onScreen(e)){ e.st=1; e.stT=0.55; soundAt(e.x); sfx.buzz(); } }
    else if(e.st===1){ e.vx=0; if(e.stT<=0){ e.st=2; e.stT=1.3; e.vx=e.dir*6.5; } }
    else if(ledgeAhead(e)||e.stT<=0){ e.st=0; e.stT=1.5; e.vx=0; }
    if(walk(e,dt)&&e.st===2){ e.st=0; e.stT=1.5; e.vx=0; } },
  anim(e,m,dt,time){ const u=m.userData; m.scale.x=e.dir; u.key.rotation.y=time*(e.st===0?3:e.st===1?16:0); u.body.position.x=e.st===1?Math.sin(time*60)*0.03:0; u.body.rotation.z=e.st===2?0.08*e.dir:0;
    if(e.st===2&&Math.random()<dt*20) dust(e.x-e.dir*0.4,e.y,1,-e.dir); }});

/* ---------- the boss ---------- */
/* Major Windup: a tin soldier three heroes tall, with a key turning in his back. He marches at the hero stamping (once
   he is cross, every third stamp sends a shockwave along the floor), halts to fire a volley of corks from his pop-gun
   at ankle height, and every second volley his spring runs down: he slows, stops mid-step with the key still, and
   topples forward on his face. Down there his head is safe to land on. Hit, he winds himself up again, faster. */
defBoss('windup','Major Windup','Major Windup runs down for good. When his key stops turning, a jar of rainbow drops tumbles out of his busby.',{
  init(e,d){ bossInit(e,d); e.w=1.9; e.h=3.3; e.st='wait'; e.stT=1.3; e.spiky=true; e.dir=-1; e.wind=1; e.step=0.3; e.stamps=0; e.n=1; e.tip=0; e.shots=0; e.legs=0; e.aim=0; },
  mesh(){ const g=new T.Group(), tip=new T.Group(), body=new T.Group(), s=1.8, k=S8*s, mk=(n,f)=>{ const m=vmesh(n,f); m.scale.setScalar(s); return m; };
    const torso=mk('w26maj',w26bBody), lL=mk('w26majLeg',w26bLeg), lR=mk('w26majLeg',w26bLeg), arm=mk('w26majArm',w26bArm), gun=mk('w26majGun',w26bGun), key=mk('w26majKey',w26bKey);
    lL.position.set(-1.4*k,4.6*k,0); lR.position.set(1.4*k,4.6*k,0); arm.position.set(-4*k,8.2*k,0); gun.position.set(4*k,8.2*k,0); key.position.set(0,6.8*k,-2*k);
    body.add(torso,lL,lR,arm,gun,key); tip.add(body); g.add(tip); Object.assign(g.userData,{tip,body,lL,lR,arm,gun,key}); return g; },
  box:e=>e.st==='down'||e.st==='tip'?[e.y,1.5]:[e.y,e.h],
  tick(e,dt){ const p=player, rage=(e.hp0-e.hp)/e.hp0, last=e.hp<=3, pace=1.9+rage*1.5+(last?0.7:0); e.inv=Math.max(0,e.inv-dt); e.stT-=dt;
    if(e.st==='walk') e.st='wait';
    e.spiky=!(e.st==='down'||e.st==='tip');
    const far=Math.abs(p.x-e.x)>4.4;
    if(e.st==='wait'){ e.vx=0; e.dir=p.x<e.x?-1:1; if(e.stT<=0){ e.st='march'; e.stT=2.4; } }
    else if(e.st==='march'||e.st==='slow'){ e.dir=p.x<e.x?-1:1; const k=e.st==='slow'?Math.max(0,e.stT/1.5):1; e.wind=k; e.vx=far?e.dir*pace*k:0; e.legs+=dt*(4+rage*3)*k;
      e.step-=dt*(0.4+0.6*k); if(e.step<=0){ e.step=0.45-rage*0.1-(last?0.06:0); e.stamps++; if(e.onGround){ dust(e.x+(e.stamps%2?-0.5:0.5),e.y,2,e.stamps%2?-1:1); if(onScreen(e)){ soundAt(e.x); sfx.clonk(); } if(rage>0.3&&e.stamps%(last?2:3)===0&&e.st==='march'){ shockwave(e.x,e.y); shake(0.12); } } }
      if(e.stT<=0){ if(e.st==='slow'){ e.st='tip'; e.stT=0.4; e.vx=0; sfx.gate(); } else { e.st='aim'; e.stT=0.8-rage*0.2; e.vx=0; soundAt(e.x); sfx.key(); } } }
    else if(e.st==='aim'){ e.vx=0; e.aim=Math.min(1,e.aim+dt*4); if(e.stT<=0){ e.st='fire'; e.stT=0; e.shots=0; } }
    else if(e.st==='fire'){ e.vx=0; const want=last?3:1+Math.round(rage*2.4);
      if(e.stT<=0&&e.shots<want&&!p.dead){ e.shots++; e.stT=last?0.42:0.5; e.aim=0.4; throwAt(e.x+e.dir*1.5,e.y+0.62,e.dir*(last?9.5:8),0,w26mCork,'w26cork',{g:0,r:0.34,flat:true,life:4,col:'#d9a864'}); soundAt(e.x); sfx.pop(); }
      else if(e.stT<=0){ e.aim=0; e.n++; if(e.n%2===0){ e.st='slow'; e.stT=1.5; } else { e.st='march'; e.stT=2.2-rage*0.6; } } }
    else if(e.st==='tip'){ e.wind=0; e.tip=Math.min(1,1-e.stT/0.4); if(e.stT<=0){ e.st='down'; e.tip=1; e.stT=2.7-rage*0.8; shake(0.25); sfx.thud(); dust(e.x+e.dir*1.5,e.y,4,e.dir); } }
    else if(e.st==='down'){ e.vx=0; if(e.stT<=0){ e.st='rise'; e.stT=0.7; } }
    else if(e.st==='rise'){ e.vx=0; e.wind=3; e.tip=Math.max(0,e.stT/0.7); if(e.stT<=0){ e.st='march'; e.stT=2; e.tip=0; } }
    bossMove(e,dt); },
  hurt(e){ e.st='rise'; e.stT=0.7; e.aim=0; soundAt(e.x); sfx.spring(); },
  anim(e,m,dt,time){ const u=m.userData, sw=Math.sin(e.legs*Math.PI)*0.5*(e.st==='march'||e.st==='slow'?1:0);
    u.body.rotation.y=e.dir*0.55; u.tip.rotation.z=-e.dir*e.tip*1.32; u.tip.position.x=-e.dir*e.tip*0.4; u.tip.position.y=e.tip*0.15;
    u.lL.rotation.x=sw; u.lR.rotation.x=-sw; u.arm.rotation.x=-sw*0.8; u.gun.rotation.x=-0.25*e.aim+(e.st==='aim'?Math.sin(time*30)*0.04:0);
    u.body.position.y=e.st==='march'?Math.abs(Math.sin(e.legs*Math.PI))*0.08:0;
    u.key.rotation.z+=dt*(e.st==='down'||e.st==='tip'?0:e.st==='rise'?22:3+e.wind*5);
    if(e.st==='down') bossStars(e,time); if(e.st==='rise'&&Math.random()<dt*20) spawnPart(e.x-e.dir*0.6,e.y+2.2,-0.5,'#ffe14d',0,2,0,0.3,0.09,-1,true);
    bossBlink(e,m,time); }});

/* ---------- the theme ---------- */
THEMES.toybox={ music:'toybox', air:'bells',
  sky:['#5fa8f0','#b8dcff','#fff4d8'], skyMid:0.5, glowCol:0xfff1c8, sunGlow:0.6, cloud:0.45, cloudShade:'#dcecff', cloudY:0.6,
  fog:0xfbe6c8, fogNear:22, fogFar:170,
  hemiSky:0xffffff, hemiGround:0xf0d8b8, hemiI:0.64, sunI:0.72, sunCol:0xfff0d8, sunDir:[-0.5,0.72,0.48],
  top:'#55b65e', topS:['#62c46a','#4aa854','#5cbf64','#6fcf73'], dirt:'#c98d52', dirtS:['#b97d44','#d99d60','#a86f3c'], cap:'#55b65e', capL:'#8fe08f', capD:'#3a8a44',
  brick:['#e8443a','#a82820','#ff8a7a'], hard:['#f2d8a0','#fff2cc','#b88a50'], pipe:['#3a8af0','#a8d0ff','#1f56b0','#0f2a60'],
  semi:'toyboxRuler', plat:['#ffc928','#c98a00'], dust:'#fff2d6', back:-6,
  liquid:{kind:'balls',a:'#ff5fa2',b:'#ffe14d',op:1,glint:'#7fd0ff',flow:0.25},
  bounce:{kind:'drum',cols:['#3a7ae8','#ffd23e','#1f3f8a']}, bounceCol:'#fff2d6',
  crack:['#c8a8e8','#ecdcff','#8a6ab0'], bumper:['#e8443a','#fff2d6','#ffc928'], rope:['#ff5fa2','#c0407a','#ffc928'], door:['#3a7ae8','#ffc928','#e8443a'], cart:['#2f6fe0','#ffd23e','#2c2447'], rail:['#e8c888','#a8743e'],
  stackCols:['#e8443a','#ffc928','#4cc35a'], rollerCol:'#9fd6ff', bloom:0.9, hi:0.16, ao:0.75, sat:1.1,
  grade:{shadow:[0.97,0.96,1.04],high:[1.04,1.01,0.96]},
  skins:{copycat:w26mRobot, drone:w26mHeli, springle:w26mJack, roller:w26mMarble},
  wall:['#fff0c8','#ffe2a0','#e8b884'], shaft:'#fff1c8',
  looks:[null,
    /* late afternoon: the light goes gold */
    {sky:['#5a90e0','#c8dcf0','#ffe0a0'],fog:0xf8dcb0,sunCol:0xffe2b0,sunDir:[-0.62,0.6,0.5],hemiGround:0xf0d0a0,wall:['#fff0d8','#ffd8b0','#e8b884'],shaft:'#ffe0a0',
      grade:{shadow:[0.98,0.95,1.03],high:[1.07,1.01,0.92]}},
    /* sunset, up on the bookshelf, where the floor is a long way down */
    {sky:['#e87a6a','#ffb070','#ffe0a0'],fog:0xf0c8a8,sunCol:0xffb880,hemiSky:0xffe0d0,sunDir:[-0.72,0.42,0.5],glowCol:0xffa060,cloudCol:'#ffd8b0',cloudShade:'#e8907a',
      liquid:{kind:'void'},shelf:true,top:'#b8403a',topS:['#c44a40','#a83a34','#bf463c','#cc5248'],cap:'#b8403a',capL:'#e8786a',capD:'#7a2420',dirt:'#f2e6c8',dirtS:['#e6d8b8','#fff2d6','#d8c8a8'],wall:['#ffe0c8','#ffc8a0','#d9a070'],shaft:'#ffb070',bounce:{kind:'tramp',cols:['#ff5fa2','#ffc0dc','#a83a6a']},
      grade:{shadow:[1.0,0.93,1.03],high:[1.09,1.0,0.9]}},
    /* lamplight: the curtains half drawn, dusk at the window, the lamps on */
    {sky:['#1c2a6a','#4a4a9a','#c07a8a'],fog:0x5a4a6a,fogNear:18,fogFar:140,hemiSky:0xc8b8f0,hemiGround:0x7a5a5a,hemiI:0.4,sunI:0.58,sunCol:0xffc890,sunDir:[0.5,0.62,0.55],
      stars:0.5,cloud:0.25,cloudCol:'#8a7ab0',cloudShade:'#4a3a70',air:'crickets',lit:true,wall:['#f0d8b8','#e0c098','#a87850'],shaft:null,
      liquid:{kind:'balls',a:'#e8508a',b:'#ffd23e',op:1,glint:'#7fd0ff',flow:0.25},grade:{shadow:[0.92,0.92,1.08],high:[1.08,1.0,0.92]}},
    /* bedtime: only the night-light and the stars it throws on the walls */
    {sky:['#0a1030','#1e2a6a','#3a3a8a'],fog:0x2a2f5a,fogNear:16,fogFar:130,hemiSky:0xa8b0ff,hemiGround:0x4a4070,hemiI:0.55,sunI:0.5,sunCol:0xc8d0ff,sunDir:[-0.4,0.7,0.6],
      stars:1,shoot:1,cloud:0.15,cloudCol:'#4a4a8a',cloudShade:'#2a2a5a',air:'crickets',lit:true,night:true,wall:['#c8c8f0','#b0b0e0','#7a70b0'],shaft:null,
      liquid:{kind:'balls',a:'#c0408a',b:'#ffd23e',op:1,glint:'#9fd0ff',flow:0.25},grade:{shadow:[0.9,0.92,1.12],high:[1.04,1.0,1.02]}}],
  /* the far view: the playroom wall with its windows, curtains and skirting, the floorboards and rugs, giant furniture
     (a bookcase, a toy chest, a rocking horse, a teddy as big as a house, towers of blocks, a castle), a wooden train
     going round its track, spinning tops, bunting, and a mobile turning overhead */
  scenery(S,R){
    const W=S.W, far=S.far, lit=!!TH.lit, wl=TH.wall, shelf=!!TH.shelf, fy=shelf?-30:1.7, back=TH.back||-6, wz=-92;
    /* the wall: wallpaper in stripes, windows every so often, a skirting board */
    const wins=[]; for(let x=-40+R()*30;x<W+60;x+=80+R()*30) wins.push(x);
    let x0=-90; const seg=(a,b)=>{ if(b<=a) return; far.push([a,fy,wz,b-a,74-fy,2,wl[0]]); for(let s=Math.ceil(a/6)*6;s<b-2;s+=6) far.push([s,fy+4,wz+2,2,74-fy,0.2,wl[1]]); far.push([a,fy,wz+2,b-a,3,0.8,wl[2]]); };
    for(const wx of wins){ seg(x0,wx); const w=30, y0=12, y1=46;
      far.push([wx,fy,wz,w,y0-fy,2,wl[0]],[wx,fy,wz+2,w,3,0.8,wl[2]],[wx,y1,wz,w,74-y1,2,wl[0]]);
      /* the frame, its cross bars and sill, curtains, and a pot plant */
      const f='#fff8ee'; far.push([wx-1,y0-1,wz+1,w+2,1.4,3,f],[wx-1,y1-0.4,wz+1,w+2,1.4,2,f],[wx-1,y0,wz+1,1.4,y1-y0,2,f],[wx+w-0.4,y0,wz+1,1.4,y1-y0,2,f],[wx+w/2-0.5,y0,wz+1,1,y1-y0,1.6,f],[wx,y0+(y1-y0)*0.55,wz+1,w,0.8,1.6,f],[wx-2,y0-1.6,wz+2,w+4,1,5,f]);
      const cc=TH.night?'#5a5aa0':'#ff8fb8', cd=shade(cc,0.85), op=TH.lit?7:3; for(const side of [-1,1]){ const cx=side<0?wx-4:wx+w+4-op; for(let k=0;k<op;k+=1.5) far.push([cx+k,y0-6,wz+3,1.4,y1-y0+10,1.2+(k%3),(k/1.5)%2?cc:cd]); }
      far.push([wx-6,y1+3,wz+3.5,w+12,1,1,'#c98d52']);
      far.push([wx+4,y0-0.6,wz+3,4,3,3,'#d9603f'],[wx+4.5,y0+2.4,wz+3.5,3,4,2,'#4cc35a'],[wx+3.6,y0+4.4,wz+3.3,1.6,2,2.4,'#62c46a'],[wx+6.6,y0+4,wz+3.3,1.4,2.4,2.4,'#3a9a48'],[wx+5.2,y0+6.4,wz+3.8,1,1,1,'#ff5fa2']);
      if(!lit&&TH.shaft) for(let k=0;k<3;k++) S.addShaft(wx+w*0.2+k*w*0.3,8+R()*6,-14-R()*14,3+R()*2,22,TH.shaft,-0.5);
      x0=wx+w; }
    seg(x0,W+90);
    /* the floor: boards running back to the wall, and rugs on them */
    for(let z=wz;z<back;z+=3) far.push([-90,fy-8,z,W+180,8,3,((z-wz)/3|0)%2?'#c98d52':'#bd8148']);
    for(let x=-40;x<W+40;x+=40+R()*40){ const z=-30-R()*40, w=16+R()*14, d=10+R()*10, c=pick(R,['#d9603f','#3a7ae8','#9a6af0','#e8b040']); far.push([x,fy,z,w,0.2,d,c],[x+1,fy+0.05,z+1,w-2,0.2,d-2,shade(c,1.2)],[x+2.5,fy+0.1,z+2.5,w-5,0.2,d-5,c]); }
    /* giant furniture and toys on the floor, near the wall and nearer */
    for(let x=-30;x<W+40;x+=26+R()*26){ const z=-50-R()*34, r=R();
      if(r<0.2) w26fShelf(far,x,fy,z-6,R,24+R()*12);
      else if(r<0.36) w26fChest(far,x,fy,z,1.2);
      else if(r<0.52) w26fHorse(far,x,fy,z,1.3);
      else if(r<0.66) w26fTeddy(far,x,fy,z,1.4);
      else if(r<0.82) w26fCastle(far,x,fy,z,1,R);
      else { let y=fy; for(let k=0;k<3+((R()*3)|0);k++){ const s=5-k*0.5; w26fBlock(far,x+(R()-0.5)*2,y,z,s,R); y+=s; } } }
    for(let x=-20;x<W+20;x+=20+R()*24){ const z=-26-R()*14, r=R();
      if(r<0.6){ let y=fy; for(let k=0;k<1+((R()*3)|0);k++){ const s=3.4-k*0.5; w26fBlock(far,x+(R()-0.5),y,z,s,R); y+=s; } }
      else w26fTeddy(far,x,fy,z,0.7); }
    /* bunting, strung in long loops high over the room */
    for(let x=-40;x<W+40;x+=34){ const z=-36-R()*16, y=Math.max(fy+30,28)+R()*6, n=14; for(let i=0;i<n;i++){ const u=i/(n-1), sag=Math.sin(u*Math.PI)*5, bx=x+u*34, by=y-sag;
        far.push([bx,by,z,0.4,0.2,0.4,'#fff2d6']); if(i<n-1){ const c=w26Prime[i%6]; far.push([bx+0.6,by-1.4,z,1.6,1.4,0.2,c],[bx+0.9,by-2.4,z,1,1,0.2,c],[bx+1.2,by-3,z,0.4,0.6,0.2,c]); } } }
    /* lamps: a standard lamp by the wall, and when it is lit, warm light */
    for(let x=30+R()*40;x<W;x+=90+R()*40){ const z=-60; far.push([x-2,fy,z-2,4,0.6,4,'#5a3a24'],[x-0.3,fy,z-0.3,0.6,20,0.6,'#5a3a24'],[x-4,fy+19,z-4,8,5,8,lit?'#fff0c0':'#ffe0a0']); if(lit) S.glowFar.push([x-3.6,fy+19.4,z+4.05,7.2,4.2,0.1,'#ffe0a0']); }
    /* the night-light throws stars about the room */
    if(TH.night){ S.addWeather('star',{n:40,glow:1,twinkle:1,cols:['#fff6c0','#ffe0a0','#c8d8ff'],box:[60,30,30],z:-24,size:[0.4,0.4]}); for(let x=-20;x<W;x+=50+R()*30) S.glowFar.push([x,40+R()*10,wz+2.3,3,3,0.1,'#fff6c0']); }
    else if(lit) S.addWeather('firefly',{n:14,cols:['#ffe0a0'],glow:1});
    else S.addWeather('dust',{n:40,cols:['#fff6dc','#ffe9b8'],glow:1});
    /* a wooden train going round its track in the middle distance */
    { const cx=W*0.3+R()*W*0.4, cz=-42, rx=22, rz=9, segs=40;
      for(let i=0;i<segs;i++){ const a=i/segs*6.283; far.push([cx+Math.cos(a)*rx-0.9,fy,cz+Math.sin(a)*rz-0.9,1.8,0.4,1.8,'#e8c888']); }
      const cars=[]; for(let i=0;i<4;i++){ const m=new T.Mesh(geo(i?'w26car'+i:'w26loco',i?()=>{ const c=w26Prime[i%6]; return [[-3.6,1,-2,7.2,3.6,4,c],[-3.8,4.6,-2.2,7.6,0.5,4.4,shade(c,0.8)],[-2.6,0,-2.2,1.8,1.8,0.4,'#2c2447'],[1,0,-2.2,1.8,1.8,0.4,'#2c2447'],[-2.6,0,1.8,1.8,1.8,0.4,'#2c2447'],[1,0,1.8,1.8,1.8,0.4,'#2c2447']]; }:w26dTrainToy),MAT.vox);
        m.scale.setScalar(3.2); world.add(m); cars.push(m); }
      critters.push({tick(dt,time){ for(let i=0;i<cars.length;i++){ const a=time*0.22-i*0.11, m=cars[i]; m.position.set(cx+Math.cos(a)*rx,fy+0.4,cz+Math.sin(a)*rz); m.rotation.y=-a-Math.PI; } }}); }
    /* spinning tops, wandering as they spin */
    for(let i=0;i<Math.ceil(W/90);i++){ const c=pick(R,w26Prime), m=new T.Mesh(geo('w26top'+c,()=>w26dTopToy(c)),MAT.vox), x0=R()*W, z=-14-R()*10, ph=R()*9; m.scale.setScalar(2.2); world.add(m);
      critters.push({tick(dt,time){ m.position.set(x0+Math.sin(time*0.4+ph)*4,fy,z+Math.cos(time*0.3+ph)*2); m.rotation.y=time*9; m.rotation.z=Math.sin(time*1.7+ph)*0.12; }}); }
    /* a mobile of stars and moons hanging over the room */
    for(let x=W*0.2+R()*30;x<W;x+=120+R()*60){ const g=new T.Group(), z=-30, y=fy+40; g.position.set(x,y,z); world.add(g);
      const arms=new T.Mesh(geo('w26mobArm',()=>[[-0.3,-8,-0.3,0.6,8,0.6,'#e8c888'],[-48,-8.4,-0.3,96,0.6,0.6,'#e8c888'],[-0.3,-8.4,-48,0.6,0.6,96,'#e8c888']]),MAT.vox); arms.scale.setScalar(0.125*1.6); g.add(arms);
      const hang=[[6,0,'#ffe14d'],[-6,0,'#ff8fb8'],[0,6,'#9fdcff'],[0,-6,'#ffffff']]; for(const q of hang){ const s=new T.Mesh(geo('w26mobStar'+q[2],()=>[[-4,-1,-1,8,2,2,q[2]],[-1,-4,-1,2,8,2,q[2]],[-2.6,-2.6,-0.8,5.2,5.2,1.6,q[2]],[-0.1,0,-0.1,0.2,8,0.2,'#e8c888']]),MAT.vox); s.scale.setScalar(0.125*1.6); s.position.set(q[0],-2.6,q[1]); g.add(s); }
      critters.push({tick(dt,time){ g.rotation.y=time*0.25; }}); }
    /* Major Windup's fort: a curtain wall of building bricks behind the arena, towers at its ends, and pennants */
    if(S.L.fortX0!==undefined){ const a=S.L.fortX0, b=S.L.fortX1+1, cs=['#c8443a','#3a6ac8','#e0b030','#44a852'], z=-17;
      for(let x=a;x<b;x+=2) for(let j=0;j<5;j++){ const c=cs[((x/2|0)+j)%4]; far.push([x,2+j*1.6,z,2,1.6,3,c],[x+0.3,3.6+j*1.6,z+1,0.5,0.2,0.5,c],[x+1.2,3.6+j*1.6,z+1,0.5,0.2,0.5,c]); }
      for(let x=a;x<b;x+=4) far.push([x+0.3,10,z,1.4,1.2,3,'#fff2d6'],[x+0.6,11.2,z+0.6,0.8,0.4,0.8,'#fff2d6']);
      for(const tx of [a-2,b-4]){ for(let j=0;j<9;j++) far.push([tx,2+j*1.6,z-2,6,1.6,6,j%2?'#d9d0c4':'#f2e6d0']); far.push([tx-0.5,16.4,z-2.5,7,1,7,'#e8443a']);
        for(let k=0;k<3;k++) far.push([tx+k*2.4-0.2,17.4,z-0.3,1.4,1.2,1.4,'#e8443a']); far.push([tx+2.8,17.4,z+1,0.3,6,0.3,'#8a5a2b'],[tx+3.1,21.4,z+1,3,1.8,0.2,'#ffc928'],[tx+3.1,21.8,z+1.05,1.2,1,0.2,'#e8443a']);
        S.glowFar.push([tx+2.5,9,z+4.05,1,1.6,0.1,'#ffd27a']); lamps.push({x:tx+3,y:9,z:z+5,col:0xffd27a,power:1.3,reach:9}); }
      const g=a+(b-a)/2; far.push([g-4,2,z+3.05,8,6,0.2,'#5a3a24'],[g-4.4,8,z+3.05,8.8,0.8,0.25,'#ffc928']); for(let k=0;k<4;k++) far.push([g-3.4+k*2,2,z+3.3,0.4,6,0.2,'#2c2447']);
      for(let x=a+2;x<b-2;x+=1.6){ const u=(x-a)/(b-a), y=12.5-Math.sin(u*Math.PI)*1.2; far.push([x,y,z+1.2,1.1,0.9,0.2,cs[Math.round(x*0.625)%4]],[x+0.3,y-0.6,z+1.2,0.5,0.6,0.2,cs[Math.round(x*0.625)%4]]); } }
    /* the ball pit: coloured balls in every gap of the floor */
    if(TH.liquid.kind==='balls'){ const t=S.L.tiles; for(let x=-6;x<W+6;x++){ if(x>=0&&x<W&&t[W+x]!==AIR) continue; for(let k=0;k<5;k++){ const c=pick(R,['#ff5fa2','#ffe14d','#5fb0ff','#4cc35a','#ff8a2a','#ffffff']), bx=x*8+R()*7, bz=-(R()*7-1)*8, s=2.6+R();
          S.near.push([bx-s/2,L.liquidY*8-1.6+R()*1.6,bz,s,s,s,c]); } } }
  },
  /* on the play-mat: alphabet blocks, teddies, ring stackers, a dolls' house, crayons and their box, marbles, balls,
     toy drums, tin soldiers on parade, and at night, mushroom night-lights */
  decor(S,D,R){
    const r=R(), y=D.ty*8, lit=!!TH.lit;
    if(D.wet) return;
    if(r<0.05&&D.free(5)&&D.open) put(S.near,w26dBlockStack(R),D.jx(),y,D.zb(2.6,5));
    else if(r<0.085&&D.free(3)&&D.open) put(S.near,w26dTeddy(pick(R,['#c98d52','#e8b884','#f0e0c8'])),D.jx(),y,D.zb(2.6,5));
    else if(r<0.11&&D.free(2)) put(S.near,w26dRings(),D.jx(),y,D.zb(1.8,5));
    else if(r<0.13&&D.free(4)&&D.open){ const x=D.jx(), z=D.zb(3.6,5); put(S.near,w26dDollHouse(),x,y,z); if(lit){ put(S.glow,w26dDollGlow(),x,y,z); lamps.push({x:x/8,y:D.ty+0.6,z:z/8+0.8,col:0xffd27a,power:1.2,reach:6}); } }
    else if(r<0.17) put(S.near,w26dTrainToy(),D.jx(),y,D.zb(1.6,4.6));
    else if(r<0.2) put(S.near,w26dCrayonBox(R),D.jx(),y,D.zb(1.4,4.8));
    else if(r<0.26) put(S.near,w26dBlock(R,4+R()*2),D.jx(),y,D.zb(1.4,5));
    else if(r<0.31) put(S.near,w26dCrayon(pick(R,w26Prime)),D.jx(),y,D.zb(1.2,5));
    else if(r<0.35) put(S.near,w26dMarbles(R),D.jx(),y,D.zb(1.2,5));
    else if(r<0.38) put(S.near,w26dBall(R),D.jx(),y,D.zb(1.4,5));
    else if(r<0.4&&D.free(2)) put(S.near,w26dDrum(),D.jx(),y,D.zb(1.4,5));
    else if(r<0.42) put(S.near,w26dTrainToy(),D.jx(),y,D.zb(1.4,5));
    else if(r<0.47&&lit){ const x=D.jx(), z=D.zb(1.4,4); put(S.near,w26dNightLight(),x,y,z); put(S.glow,w26dNightGlow(),x,y,z); lamps.push({x:x/8,y:D.ty+0.6,z:z/8,col:0xffc890,power:1.1,reach:5}); }
    const f=R();
    if(f<0.1) put(S.near,w26dMarbles(R),D.jx(),y,D.zf());
    else if(f<0.16) put(S.near,w26dCrayon(pick(R,w26Prime)),D.jx(),y,D.zf());
  }
};

/* ---------- the levels ---------- */
/* 26-1: The Marble Run. Afternoon sun on the play-mat, and every marble in the box is loose. They roll out of hatches
   and down a stair of blocks, onto a card bridge over the ball pit, along a belt running the wrong way, and down a
   rack of rulers stacked three high; the second drop is out along the top ruler over the pit. A pipe at the far end
   leads down into the marble box itself. */
function w26l1(){
  const B=LevelBuilder(262,'toybox');
  B.room(0,230).room(235,261,0,15,true);
  B.ground(0,48).ground(59,90,4).ground(91,135).ground(149,163).ground(173,230);
  B.coins(6,3,3).row(10,5,'?M?').enemy('toyboxTommy',18,2,{beat:2.5});
  /* a hill of blocks with a hatch on top: the marbles bounce down the stair at you. The first drop hangs over it. */
  B.sign(21,'Marbles roll out of that hatch. Hop them, or bounce on their tops!');
  B.stairs(24,4).ground(28,40,6).chute(36,6,3.4,-1).stairs(41,4,-1).coins(29,7,5).drop(32,9);
  /* a bridge of playing cards over the ball pit: it falls away under you */
  B.row(49,3,'KKKKKKKKKK').arc(50,6,8);
  /* a belt running back toward you, and a hatch at its far end */
  B.row(62,7,'B?B').enemy('toyboxTommy',66,4,{beat:2});
  B.conveyor(72,84,3,-1).chute(86,4,3.2,-1,1).coins(73,6,10);
  /* for Pogo: a ruler too high to jump to */
  B.row(76,10,'===').coins(76,11,3);
  /* for Tumble: a tin hut with a cracked wall */
  B.fill(96,2,99,4,HARD).clear(97,2,98,3).cracked(96,2,96,3).coinBox(97,2,98,3);
  B.enemy('toyboxMouse',104);
  B.checkpoint(110);
  B.row(113,5,'?M?');
  /* the rack: three rulers, one above another, and a hatch at the top. Marbles roll off each and drop to the next. */
  B.row(124,5,'========').row(120,8,'========').row(124,11,'========').chute(132,12,3.6,-1).coins(125,6,3).coins(121,9,3);
  /* out along the top ruler over the pit to the second drop; the way below is a sliding toy car */
  B.row(134,11,'===============').coins(136,12,8).drop(146,13);
  B.plat(137,3,3,'x',6,1.6).coins(140,6,4);
  B.enemy('copycat',156);
  /* a drum in the ball pit; for Pip, coins far out over it */
  B.row(167,1,'JJ').coins(162,9,12);
  /* a last stair of blocks, and marbles down it */
  B.stairs(176,5).ground(181,192,7).chute(191,7,3.2,-1).enemy('toyboxTommy',185,7,{beat:2}).coins(182,9,4);
  /* for Blorp: a lone post */
  B.row(198,5,'?H?').fill(199,6,199,13,HARD).coinCol(199,14,2);
  B.warp(203,2,'in').enemy('toyboxMouse',207).warp(209,3,'out',true);
  B.goal(212);
  /* the marble box: rulers up to the third drop, and a life */
  B.fill(231,2,234,15,GROUND).ground(235,261).fill(235,2,235,15,HARD).fill(261,2,261,15,HARD);
  B.warp(237,2,'in',true).coinBox(240,3,241,4).row(243,5,'===').row(247,8,'====').drop(249,10).coins(247,9,1).coins(250,9,1).row(253,5,'?L?').coinBox(253,7,255,7).warp(257,2,'out');
  return B.L;
}
/* 26-2: The Clockwork Railway. Late afternoon, and the wooden railway runs right across the ball pit. A long ride over
   a hump with a toy helicopter on patrol; a level crossing, where a button drops the red signal and lays blue rails
   for a few seconds; then the points: press the button, catch the train, and be through the signal on the viaduct
   before it comes back (miss it, and you are only left on the pier under it). A cellar under the next station, a
   climb on the last train up to the high shelf, and the flag. */
function w26l2(){
  const B=LevelBuilder(250,'toybox');
  B.ground(0,30).ground(68,87).ground(95,123).ground(141,146,4).ground(163,197).ground(218,224,7).ground(225,249);
  B.coins(6,3,3).row(10,5,'?M?').enemy('toyboxTommy',17,2,{beat:2}).enemy('copycat',25);
  /* the first train: over a hump, the first drop a hop above it, and a toy helicopter keeping level with you */
  B.cart(31,2,3,[[10,0],[4,4],[6,0],[4,-4],[10,0]]).coins(36,5,6).drop(48,9).enemy('drone',60,7,{ry:2});
  /* the level crossing: a button drops the red signal and lays blue rails over the gap, for five seconds */
  B.sign(70,'A button! It drops the red signal and lays the blue rails, but only for a while. Run!');
  B.button(76,2,5).fill(81,2,81,15,RED).row(88,2,'UUUUUUU').coins(88,4,7).enemy('toyboxMouse',85);
  B.row(97,5,'?B?').enemy('toyboxTommy',99,2,{beat:1.5});
  /* for Tumble: a tunnel too low to walk through */
  B.fill(102,3,107,4,HARD).coins(102,2,6);
  B.checkpoint(112);
  B.row(115,5,'?M?');
  /* the points: press, board, and be through the signal on the viaduct before it comes back. Under the signal is a
     pier to fall on, should it beat you. The second drop is on a ruler over the far end of the viaduct. */
  B.sign(118,'Seven seconds on this one. Press, jump aboard, and through the signal!');
  B.button(120,2,7).cart(124,2,3,[[10,0],[3,3],[12,0],[3,-3],[8,0]]).fill(144,5,144,15,RED).coins(130,5,4);
  B.row(147,7,'==========').coins(148,8,3).drop(154,9);
  /* the station cellar: pound through the cracked block in the platform, and out through the ruler at the far end */
  B.stairs(166,3).ground(169,184,5).stairs(185,3,-1).cracked(174,4,175,4).clear(171,2,182,3).row(181,4,'=').coinBox(176,2,179,3).drop(172,2).row(177,8,'I');
  B.enemy('copycat',180,5);
  /* for Blorp a lone post, and for Pogo a ruler too high to jump to */
  B.row(188,5,'?H?').fill(189,6,189,13,HARD).coinCol(189,14,2).row(193,9,'===').coins(193,10,3).enemy('toyboxMouse',195);
  /* the last train, up to the high shelf, the helicopter about again; for Pip, coins far out over the pit */
  B.cart(198,2,3,[[6,0],[5,5],[6,0]]).enemy('drone',214,11,{ry:2}).coins(201,12,10);
  B.goal(230);
  return B.L;
}
/* 26-3: The Bookcase. Sunset, high up the bookcase, where the floor is a long way down. Five shelves, climbed one by
   one, there and back: along the bottom shelf past a marble hatch to a toy lift; back along the next and up a narrow
   gap between the bookcase's side and a stack of books, kicking from one to the other off a drum; along the third,
   where a drum in the shelf throws you to a ruler under the shelf above (the second drop) and a cracked book hides a
   cubbyhole (the third); a jack-in-the-box up to the fourth; and up a stair of card ledges that fall away under you
   to the top of the bookcase and the flag. */
function w26l3(){
  const B=LevelBuilder(90,'toybox',52);
  B.fill(0,0,1,51,HARD).fill(88,0,89,51,HARD);
  B.ground(2,29).ground(34,87);
  B.fill(2,11,77,11,GROUND).fill(6,21,87,21,GROUND).fill(2,31,79,31,GROUND).fill(14,41,87,41,GROUND);
  /* the bottom shelf, heading right */
  B.coins(6,3,3).row(9,5,'?M?').enemy('toyboxTommy',16,2,{beat:2});
  B.stairs(20,3).ground(23,29,5).arc(29,6,6);
  B.ground(38,44,5).drop(41,8).coins(39,6,5).enemy('toyboxMouse',52).enemy('stack',59).row(65,5,'?B?');
  B.chute(75,2,3.6,-1);
  /* a toy lift up to the second shelf */
  B.plat(80,3,3,'y',10,1.0).coinCol(84,4,6);
  /* the second shelf, heading left: a gap in it to the shelf below */
  B.enemy('copycat',70,12).clear(60,11,63,11).arc(59,13,6).row(48,15,'?B?').enemy('toyboxTommy',36,12,{beat:2}).enemy('toyboxMouse',24,12);
  /* for Pogo: a ruler too high to jump to */
  B.row(40,18,'==').coins(40,19,2);
  /* the gap at the end: a drum in the floor, and the bookcase's side and a stack of books close enough to kick between */
  B.sign(10,'Bounce off the drum, then kick from wall to wall to climb!',12);
  B.fill(5,15,5,21,HARD).fill(2,11,4,11,BOUNCE).coinCol(3,15,5);
  /* the third shelf, heading right */
  B.checkpoint(9,22).row(14,25,'?M?');
  B.fill(28,25,29,25,HARD).enemy('skitter',28,26,{leash:3});
  /* a drum in the shelf throws you to a ruler under the shelf above, and the second drop */
  B.fill(39,21,40,21,BOUNCE).row(42,27,'====').drop(43,28).coins(44,28,2);
  /* the cubbyhole, under a cracked book in the shelf above: the third drop, and a ruler out */
  B.fill(50,28,60,31,GROUND).clear(51,29,59,30).cracked(55,31).row(52,31,'=').drop(57,29).coins(53,29,2);
  B.row(53,25,'I').enemy('clonk',66,28).enemy('toyboxTommy',72,22,{beat:2});
  /* a jack-in-the-box up to the fourth shelf; for Pip, coins far out over the gap */
  B.sign(78,'Land on the jack-in-the-box, and up you go!',22).enemy('springle',84,22).coins(74,37,5);
  /* the fourth shelf, heading left: for Tumble a book-end hut with a cracked wall, a gap in the shelf */
  B.enemy('toyboxTommy',72,32,{beat:2}).fill(62,32,65,34,HARD).clear(63,32,64,33).cracked(65,32,65,33).coinBox(63,32,64,33);
  B.enemy('stack',46,32).clear(36,31,39,31).enemy('copycat',26,32);
  /* card ledges, falling away under you, up to the top */
  B.fall(10,35,2).fall(5,38,2).fall(10,41,2).coins(5,40,2);
  /* the top of the bookcase; for Blorp, a lone post */
  B.coins(18,43,4).enemy('toyboxTommy',26,42,{beat:2}).row(32,45,'?H?').fill(33,46,33,49,HARD).coinCol(33,50,2).enemy('toyboxMouse',44,42);
  B.goal(54,42);
  return B.L;
}
/* 26-4: Jack-in-the-Box Jamboree. Lamplight, the curtains half drawn, and every spring in the toy box let loose. Toy
   cannons fire you one into the next across the ball pit (with one down in the pit to fire you back if you fall
   short); a run of bumpers to bounce along; a jack-in-the-box with a life hidden over his head; a cannon straight up
   to a ruler and the second drop; a long chain of three cannons; and a pipe down into the toy box, where one more
   cannon fires you up to the third drop. */
function w26l4(){
  const B=LevelBuilder(270,'toybox');
  B.room(0,240).room(245,269,0,15,true);
  B.ground(0,28).ground(45,60,7).ground(61,80).ground(99,133).ground(158,201).ground(216,240);
  B.coins(6,3,3).row(10,5,'?M?').enemy('toyboxTommy',17,2,{beat:2});
  B.sign(22,'Toy cannons! Step in, and off you go the way it points.');
  /* the first chain: a cannon off the edge into one in mid-air, up onto the toy chest; one down in the pit fires you back */
  B.pod(30,3,30,22).pod(37,9,35,20).pod(34,2,-35,19).coins(41,14,3);
  B.drop(52,9).enemy('copycat',56,7);
  /* for Pogo: a ruler too high to jump to from the chest */
  B.row(48,14,'==').coins(48,15,2);
  B.row(66,5,'B?B').enemy('toyboxMouse',72);
  /* bumpers across the pit; for Pip, coins far out above them */
  B.sign(76,'Bumpers! Bounce from one to the next. Hold {jump} for more.');
  B.bumper(82,3).bumper(86,4).bumper(90,4).bumper(94,3).coins(82,8,13).coins(84,12,10);
  /* a jack-in-the-box with a life hidden over his head */
  B.enemy('springle',104).row(104,15,'I').coins(104,7,1);
  /* for Tumble: a tunnel too low to walk through */
  B.fill(110,3,115,4,HARD).coins(110,2,6).enemy('toyboxTommy',118,2,{beat:1.5});
  B.checkpoint(121);
  B.row(124,5,'?M?');
  /* a cannon straight up, past a ruler: drift onto it for the second drop */
  B.pod(129,2,0,24).row(131,10,'=====').drop(133,12).coins(131,11,2).coins(134,11,2);
  /* the long chain: three cannons, and one in the pit */
  B.pod(134,3,40,22).pod(142,9,45,20).pod(150,10,50,18).pod(139,2,-40,20).coins(143,13,10);
  B.enemy('toyboxMouse',165).enemy('balloon',170,6).enemy('balloon',174,8).row(172,12,'===').coins(172,13,3);
  B.row(178,5,'?B?').enemy('copycat',182);
  /* for Blorp: a lone post */
  B.row(186,5,'?H?').fill(187,6,187,13,HARD).coinCol(187,14,2);
  B.warp(191,2,'in').enemy('toyboxTommy',195,2,{beat:1.5}).warp(198,3,'out',true);
  /* bumpers over the last of the pit */
  B.bumper(204,3).bumper(208,4).bumper(212,3).coins(204,7,9);
  B.goal(222);
  /* inside the toy box: a cannon straight up to the third drop, and a life */
  B.fill(241,2,244,15,GROUND).ground(245,269).fill(245,2,245,15,HARD).fill(269,2,269,15,HARD);
  B.warp(247,2,'in',true).coinBox(250,3,251,4).pod(254,2,0,24).row(256,10,'====').drop(258,12).coins(256,11,1).coins(259,11,1).row(262,5,'?L?').warp(265,2,'out');
  return B.L;
}
/* 26-5: Fort Windup. Bedtime, only the night-light on, and the Major's toy fort at the end of the room. Along the
   rampart under the fire of a toy cannon; a button that lifts the red portcullis and lays the blue drawbridge over
   the moat, for five seconds; the courtyard, where a jack-in-the-box reaches the key to the armoury (the third drop is
   locked in it) and a bumper throws you onto the battlement (the second); a toy train over the inner moat to the
   keep, and a pipe down into it, where Major Windup is waiting. */
function w26l5(){
  const B=LevelBuilder(200,'toybox');
  B.room(0,150).room(155,199);
  B.ground(0,65).ground(76,126).ground(146,150,6);
  B.set('fortX0',155).set('fortX1',199);
  B.coins(5,3,3).row(9,5,'?M?').enemy('toyboxTommy',15,2,{beat:2}).enemy('toyboxTommy',21,2,{beat:2});
  /* the rampart, a cannon at its far end; the first drop over the walk */
  B.stairs(27,3).ground(30,50,5).cannon(50,5,3.4).stairs(51,3,-1).coins(32,6,4).drop(40,9).enemy('copycat',44,5);
  /* the portcullis and the drawbridge */
  B.sign(55,'A button lifts the portcullis and lowers the drawbridge, for five seconds. Run!');
  B.button(58,2,5).fill(63,2,63,15,RED).row(66,2,'UUUUUUUUUU').coins(66,4,10);
  /* for Tumble: a guard hut with a cracked wall; for Blorp, a lone post */
  B.fill(80,2,83,4,HARD).clear(81,2,82,3).cracked(80,2,80,3).coinBox(81,2,82,3).enemy('toyboxMouse',86);
  B.row(88,5,'?H?').fill(89,6,89,13,HARD).coinCol(89,14,2);
  B.checkpoint(93);
  B.row(96,5,'?M?');
  /* the armoury, locked; a jack-in-the-box up to the ruler where its key hangs */
  B.fill(100,2,104,4,HARD).clear(101,2,103,3).locks(100,2,100,3).drop(102,2).coins(103,2,1);
  B.enemy('springle',108).row(107,12,'===').key(108,13).coins(107,13,1);
  /* for Pogo: a ruler too high to jump to */
  B.row(113,9,'==').coins(113,10,2);
  /* a bumper onto the battlement, and the second drop on it */
  B.bumper(117,3).row(119,9,'====').drop(121,10).coins(119,10,2).enemy('toyboxTommy',123,2,{beat:1.5});
  /* the toy train over the inner moat, a helicopter on guard, and up to the keep */
  B.cart(127,2,3,[[8,0],[4,4],[4,0]]).coins(130,5,5).enemy('drone',137,9,{ry:2});
  B.sign(146,'Major Windup! Hop his corks. When he runs down and topples, stomp him!',6);
  B.warp(148,2,'w26fort',false,6);
  /* the fort */
  B.fill(151,2,154,15,GROUND).ground(155,199).fill(155,2,156,15,HARD).fill(196,2,199,15,HARD);
  B.warp(158,2,'w26fort',true);
  B.boss(184,163,193,12,'windup');
  return B.L;
}

/* ---------- the island on the map ---------- */
function w26mpCastle(){ const cs=['#e8443a','#3a7ae8','#ffc928','#4cc35a'], b=[[-14,0,-12,28,1.2,24,'#fff2d6']];
  /* the walls, in coloured bricks with studs on top */
  for(let i=0;i<5;i++) for(let j=0;j<2;j++){ const c=cs[(i+j)%4]; b.push([-11+i*4.4,1.2+j*3,8,4.4,3,2.4,c],[-11+i*4.4,1.2+j*3,-10.4,4.4,3,2.4,cs[(i+j+1)%4]]); }
  for(let i=0;i<4;i++) for(let j=0;j<2;j++){ const c=cs[(i+j+2)%4]; b.push([-12.4,1.2+j*3,-8+i*4,2.4,3,4,c],[10,1.2+j*3,-8+i*4,2.4,3,4,c]); }
  for(let i=0;i<6;i++) b.push([-10.6+i*4,7.2,8.4,1.4,1,1.4,'#fff2d6'],[-10.6+i*4,7.2,-10,1.4,1,1.4,'#fff2d6']);
  b.push([-2.6,1.2,10.3,5.2,5,0.3,'#5a3a24'],[-2.6,6.2,10.3,5.2,0.8,0.3,'#ffc928']);
  /* four towers */
  for(const q of [[-13,-11],[9,-11],[-13,7],[9,7]]){ const c=cs[(q[0]>0?1:0)+(q[1]>0?2:0)]; for(let j=0;j<4;j++) b.push([q[0],1.2+j*3,q[1],4.4,3,4.4,j%2?shade(c,0.88):c]); b.push([q[0]-0.4,13.2,q[1]-0.4,5.2,1.2,5.2,'#fff2d6']);
    for(const s of [[0,0],[3.4,0],[0,3.4],[3.4,3.4]]) b.push([q[0]+s[0]-0.2,14.4,q[1]+s[1]-0.2,1.2,1,1.2,c]); }
  /* the keep, an alphabet block on top, and the flagpole */
  b.push([-6,1.2,-6,12,12,10,'#ffc928'],[-6.3,13.2,-6.3,12.6,1,10.6,'#e8443a']); for(let i=0;i<4;i++) b.push([-5.6+i*3.2,14.2,-1.6,1.6,1.2,1.6,'#e8443a']);
  b.push([-2,1.2,4.05,4,6,0.3,'#5a3a24'],[-4.6,8,4.05,2,2.4,0.3,'#7ad0ff'],[2.6,8,4.05,2,2.4,0.3,'#7ad0ff'],[-3,14.2,-5,6,6,6,'#fff2d6'],[-1.2,15.4,1.05,0.8,3.6,0.2,'#3a7ae8'],[0.4,15.4,1.05,0.8,3.6,0.2,'#3a7ae8'],[-0.8,17,1.05,1.6,0.6,0.2,'#3a7ae8'],
    [-0.3,20.2,-2.3,0.6,10,0.6,'#8a5a2b']); return b; }
function w26mpFlag(){ return [[0,-2.4,-0.2,6,3.6,0.4,'#ff5fa2'],[1.6,-1.4,-0.25,2,1.6,0.5,'#ffe14d']]; }
function w26mpJack(){ const b='#3a7ae8',y='#ffc928'; return [[-4,0,-4,8,7,8,b],[-4.1,1,-4.1,8.2,1,8.2,y],[-4.1,5,-4.1,8.2,1,8.2,y],[-4,7,-4,8,0.8,8,shade(b,0.8)],[-4,7.8,-4.4,8,6.6,0.8,b],[-1,2.2,4,2,2.4,0.3,'#e8443a']]; }
function w26mpJackTop(){ const s='#ffe2cc', r='#e8443a', y='#ffc928', k='#8a94ab'; const b=[]; for(let i=0;i<4;i++) b.push([-2,i*1.4,-2,4,0.7,4,k],[-1.4,i*1.4+0.7,-1.4,2.8,0.7,2.8,'#c9d2e2']);
  b.push([-3.4,5.6,-3.2,6.8,5,6.4,s],[-4,5.2,-3.6,8,1.2,7.2,r],[-2.6,7.6,3.2,1.6,1.8,0.2,INK],[1,7.6,3.2,1.6,1.8,0.2,INK],[-0.8,6.8,3.2,1.6,1.4,0.6,r],[-2,6.1,3.25,4,0.5,0.2,INK],[-3.6,10.6,-3,3.4,2.4,6,y],[0.2,10.6,-3,3.4,2.4,6,'#3a7ae8'],[-0.6,12.6,-0.6,1.2,1.2,1.2,r]); return b; }
function w26mpTree(c){ return [[-0.6,0,-0.6,1.2,6,1.2,'#c98d52'],[-3,6,-3,6,6,6,c],[-2.4,12,-2.4,4.8,0.8,4.8,shade(c,1.15)],[-3.2,8,2.9,1.4,1.4,0.3,shade(c,1.2)]]; }
defWorld({n:26,name:'Toybox Tumble',theme:'toybox',levels:[w26l1,w26l2,w26l3,w26l4,w26l5],
  map:{
    /* terraces like a stack of blocks: cream and pale wood by turns, with a bright mat here and there */
    ground:(h,p)=>[p<0.24?['#55b65e','#4fad58']:p<0.36?['#7fb8f0','#74aee8']:p<0.44?['#ffb8d4','#f8aecc']:(h%2?['#f2d0a0','#e8c594']:['#e2b47a','#d8aa70']),h%2?['#e8443a','#d63a32']:['#3a7ae8','#3470d8']],
    pond:['#ffb0d0','#ff5fa2','#d0407e'],
    scatter(M,c){ const r=c.r;
      if(r<0.08&&c.clear(1.6)) M.put(M.land,w26dBlockStack(c.R),c.x,c.y,c.z,0.55);
      else if(r<0.17&&c.clear(1.8)) M.put(M.flora,w26mpTree(pick(c.R,['#4cc35a','#62c46a','#ff8fb8'])),c.x,c.y,c.z,0.55,0.3);
      else if(r<0.23) M.put(M.land,w26dSoldier(),c.x,c.y,c.z,0.8);
      else if(r<0.29) M.put(M.land,w26dBall(c.R),c.x,c.y,c.z,0.6);
      else if(r<0.34) M.put(M.land,w26dRings(),c.x,c.y,c.z,0.6);
      else if(r<0.4) M.put(M.land,w26dBlock(c.R,6),c.x,c.y,c.z,0.6);
      else if(r<0.44) M.put(M.land,w26dCrayon(pick(c.R,w26Prime)),c.x,c.y,c.z,0.8);
      else if(r<0.47&&c.clear(1.4)) M.put(M.land,w26dTeddy(),c.x,c.y,c.z,0.5);
      if(r>0.93) M.mote({kind:1,x:c.x,y:c.y+0.5+c.r2*0.6,z:c.z,col:pick(c.R,['#ff5fa2','#ffe14d','#7fd0ff']),size:0.05,span:0.8,rate:0.25+c.r2*0.2}); },
    /* a castle of building blocks with a flag on its keep, and a jack-in-the-box bobbing beside the gate */
    landmark(M,x,y,z){ M.put(M.land,w26mpCastle(),x,y,z-0.1,1.25);
      M.bob(M.part(w26mpFlag(),x,y+30.2*1.25*S8,z-0.1-2*1.25*S8,1.25),0.02,2.6,0.25);
      M.put(M.land,w26mpJack(),x+1.15,y,z+1.05,0.55); M.bob(M.part(w26mpJackTop(),x+1.15,y+7.8*0.55*S8,z+1.05,0.55),0.06,1.7,0.15);
      M.lamp(x,y+1.6,z+1.2,0xffd27a,1.2,6); }
  }});
