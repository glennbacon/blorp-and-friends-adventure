/* ================= World 23: Mirage Bazaar ================= */
/* A market town at the edge of the dunes: striped awnings over every stall, domes and minarets against the sky,
   lanterns on hooks, carpets hung out to dry, pots and baskets, heaps of spice in every colour, and a fountain square.
   Its own subject is the timed button: gates and bridges of red and blue that must be run for, buttons in chains, and
   the jeweller's alarm, whose beams a button puts out. Flying carpets carry the hero from roof to roof, the awnings
   are bouncy, ropes rise from the snake-charmers' baskets, doors lead between rooftops and courtyards, and in the noon
   heat some of the blocks are mirages that shimmer in and out with the beat. From a cool morning in 23-1, through the
   noon glare, the covered souk and sunset over the rooftops, to the lantern-lit night market in 23-5. Its own
   creatures are the Scuttlepot, the Swaysnake, the Flapcarpet and the market cat. */

/* ---------- the tune ---------- */
/* @song */
/* D in the hijaz mode (D, E flat, F sharp, G, A, B flat, C), a market dance: a plucked oud carries the tune, a reedy ney
   doubles it an octave up in the second half, a qanun ripples the chords, a drone of D and A hums under everything,
   and a darbuka plays the maqsum (doum, tek, rest, tek, doum, rest, tek, rest) with a shaker on top. The middle climbs
   to the top of the scale like heat off the sand, and comes home. */
SONGS.bazaar=(()=>{
  const A='D5 - C5 Bb4 A4 - Bb4 A4  G4 - F#4 G4 A4 - - .  Bb4 A4 G4 F#4 Eb4 - F#4 G4  F#4 - Eb4 - D4 - - .  '+
          'A4 - A4 Bb4 C5 - Bb4 A4  Bb4 C5 D5 - C5 Bb4 A4 .  G4 A4 Bb4 A4 G4 F#4 Eb4 F#4  D4 - - - . . D4 F#4  ';
  const Bm='A4 - D5 - Eb5 D5 C5 D5  Eb5 - F#5 - G5 - F#5 Eb5  D5 - C5 D5 Eb5 D5 C5 Bb4  A4 - - - Bb4 A4 G4 A4  '+
          'D5 - F#5 G5 A5 - G5 F#5  Eb5 F#5 G5 F#5 Eb5 D5 C5 Bb4  A4 Bb4 C5 Bb4 A4 G4 F#4 G4  D4 - - - - . . .  ';
  const lead=A+Bm+A+Bm;
  const up=s=>s.replace(/([A-G][#b]?)(\d)/g,(m,n,o)=>n+(+o+1));
  const rest=n=>Array(n).fill('.').join(' ')+' ';
  /* the ney comes in for the second time round */
  const ney=rest(128)+up(A)+up(Bm);
  const chA='D Gm Cm D Gm Bb Cm D', chB='D Eb D Gm D Cm Gm D';
  const ch=[chA,chB,chA,chB].join(' ');
  const drone=Array(32).fill('D3+A3 - - - - - - -').join(' ');
  /* maqsum: b doum, c tek, with a kick under the doums and a shaker; every fourth bar a roll */
  const bar='bk c . c bk . c . ', bar2='bk cr . cr bk r c r ', roll='bk c c b c c bk c ';
  const four=b=>bar+bar2+bar+(b?roll:'bk c . c bk c c c ');
  let dr=''; for(let i=0;i<8;i++) dr+=four(i%2);
  return song({key:'D hijaz',bpm:114,spb:2,bpb:4,ec:0.75,fb:0.3},
    [{w:'sawtooth',v:0.075,lp:[7,1.3],g:0.55,r:0.3,e:1,pan:-0.12},lead],
    [{w:'sine',v:0.07,h:2,vib:22,vr:5.5,a:0.03,s:0.7,g:0.95,e:1,r:0.4,pan:0.15},ney],
    [{w:'square',v:0.024,lp:[5,1],g:0.4,r:0.25,pan:0.32},musArp(ch,8,'1 5 8 5 3^ 8 5 8','D4')],
    [{w:'triangle',v:0.05,a:0.25,s:0.85,g:1,r:0.3,pan:-0.25},drone],
    [{w:'triangle',v:0.22,g:0.7},musArp(ch,8,'1 . . 5 1 . 5 .','D2')],
    [{dr:1,v:0.85},dr]);
})();
/* @endsong */

/* ---------- colours ---------- */
const w23Stripe=[['#e8403a','#fff2dc'],['#2a9a9a','#fff2dc'],['#f0a020','#7a2a6a'],['#3a5ab8','#ffd24a'],['#e85a9a','#fff2dc'],['#5aa03a','#fff2dc']];
const w23Spices=['#e8403a','#f0a020','#ffd24a','#a8502a','#5aa03a','#c86a2a','#8a2a4a','#f4e0b0'];
const w23Clay=['#d0784a','#b85a30','#e0a070','#c86a5a','#8a5a8a','#3a8a9a'];
const w23Glass=['#ffc860','#ff8a4a','#4ad8c8','#ff5fa2','#a8f05a'];
const w23Wood='#7a4a2a', w23WoodD='#5a3420';

/* ---------- models (eighths of a tile unless they say otherwise) ---------- */
/* a market stall: a counter of goods under a striped awning on four poles */
function w23dStall(R){ const s=pick(R,w23Stripe), b=[[-10,0,-4,1,14,1,w23Wood],[9,0,-4,1,14,1,w23Wood],[-10,0,3,1,12,1,w23Wood],[9,0,3,1,12,1,w23Wood],
    [-9,0,-3,18,6,6,'#a8784a'],[-9.5,6,-3.5,19,0.6,7,'#c89a64'],[-9,1.5,3,18,0.5,0.2,'#7a5232'],[-9,4,3,18,0.5,0.2,'#7a5232']];
  for(let i=0;i<5;i++){ const c=pick(R,w23Spices); b.push([-8.2+i*3.5,6.6,-1.6,2.8,1.1,2.8,shade(c,0.9)],[-7.7+i*3.5,7.7,-1.1,1.8,0.9,1.8,c],[-7.2+i*3.5,8.6,-0.6,0.8,0.5,0.8,shade(c,1.1)]); }
  for(let i=0;i<8;i++){ const x=-11+i*2.75, c=i%2?s[1]:s[0]; b.push([x,14,-4.6,2.75,0.6,3.2,c],[x,13.4,-1.4,2.75,0.6,3,c],[x,12.7,1.6,2.75,0.6,2.6,c],[x+0.3,11.3,4,2.15,1.4,0.3,i%2?s[0]:s[1]]); }
  return b; }
/* a clay pot with a pale band, and a lid for some */
function w23dPot(c,lid){ const d=shade(c,0.8), l=shade(c,1.15), b=[[-1.6,0,-1.6,3.2,1,3.2,d],[-2.4,1,-2.4,4.8,3.6,4.8,c],[-2.45,2.6,-2.45,4.9,0.5,4.9,'#f4e4c0'],[-1.8,4.6,-1.8,3.6,0.8,3.6,c],[-1.1,5.4,-1.1,2.2,1.4,2.2,d],[-1.5,6.8,-1.5,3,0.6,3,l]];
  if(lid) b.push([-1.2,7.4,-1.2,2.4,0.5,2.4,d],[-0.4,7.9,-0.4,0.8,0.6,0.8,l]); return b; }
/* a tall water jar on a stand */
function w23dJar(c){ const d=shade(c,0.78); return [[-2,0,-2,4,0.8,4,w23WoodD],[-1.2,0.8,-1.2,2.4,1,2.4,d],[-2.6,1.8,-2.6,5.2,5,5.2,c],[-2,6.8,-2,4,1,4,c],[-1,7.8,-1,2,2,2,d],[-1.4,9.8,-1.4,2.8,0.5,2.8,shade(c,1.15)],[-2.65,4,-2.65,5.3,0.4,5.3,'#f4e4c0']]; }
/* a woven basket */
function w23dBasket(){ const c='#c8a05a', d='#9a7238'; return [[-2.6,0,-2.6,5.2,3.4,5.2,c],[-2.65,0.8,-2.65,5.3,0.4,5.3,d],[-2.65,2.2,-2.65,5.3,0.4,5.3,d],[-2.8,3.4,-2.8,5.6,0.6,5.6,d]]; }
/* a bowl heaped with spice */
function w23dSpice(c){ return [[-3,0,-3,6,1.4,6,'#8a5a30'],[-3.2,1.2,-3.2,6.4,0.3,6.4,'#a8784a'],[-2.6,1.4,-2.6,5.2,1,5.2,shade(c,0.92)],[-1.8,2.4,-1.8,3.6,1,3.6,c],[-0.9,3.4,-0.9,1.8,0.8,1.8,shade(c,1.1)]]; }
/* a carpet hung out to dry on a line between two poles */
function w23dRugLine(R){ const s=pick(R,w23Stripe), c=pick(R,['#b02a3a','#2a4a8a','#7a2a6a','#c8602a']), k=s[1]==='#fff2dc'?'#ffd24a':s[1],
    b=[[-12,0,-0.5,1,15,1,w23Wood],[11,0,-0.5,1,15,1,w23Wood],[-12,14.4,-0.2,24,0.4,0.4,'#e8d8b0'],[-9,4.6,-0.3,18,9.6,0.5,c],
      [-9.2,4.4,-0.35,18.4,0.7,0.6,k],[-9.2,13.6,-0.35,18.4,0.7,0.6,k],[-9.2,4.4,-0.35,0.7,9.9,0.6,k],[8.5,4.4,-0.35,0.7,9.9,0.6,k],
      [-2.5,8.2,0.2,5,1.6,0.15,k],[-1.2,6.8,0.2,2.4,4.4,0.15,k],[-0.5,8.6,0.3,1,0.8,0.12,s[0]],[-6.5,6.2,0.2,1.6,1.6,0.12,s[0]],[4.9,6.2,0.2,1.6,1.6,0.12,s[0]],[-6.5,10.8,0.2,1.6,1.6,0.12,s[0]],[4.9,10.8,0.2,1.6,1.6,0.12,s[0]]];
  for(let i=0;i<7;i++) b.push([-8.4+i*2.8,3.4,-0.2,0.4,1,0.4,k]); return b; }
/* a date palm, its trunk in rings, leaning a little, fronds drooping all round and a bunch of dates */
function w23dPalm(R){ const lean=(R()-0.3)*0.5, b=[]; let tx=0;
  for(let i=0;i<8;i++){ b.push([tx-0.9,i*3,-0.9,1.8,3.1,1.8,i%2?'#9a6a3a':'#b07c48']); tx+=lean; }
  const y=24, g='#4a9a3a', g2='#5ab048', g3='#3a7a2e';
  b.push([tx-9,y,-0.6,9,0.8,1.2,g],[tx-13,y-2,-0.6,4.5,0.8,1.2,g3],[tx,y,-0.6,9,0.8,1.2,g2],[tx+8.5,y-2,-0.6,4.5,0.8,1.2,g3],
    [tx-0.6,y,-9,1.2,0.8,9,g2],[tx-0.6,y-2,-12.5,1.2,0.8,4,g3],[tx-0.6,y,0,1.2,0.8,7,g],[tx-0.6,y-2,6.5,1.2,0.8,3,g3],
    [tx-6,y+0.8,-6,5.5,0.7,1.1,g2],[tx+0.6,y+0.8,4.6,5.5,0.7,1.1,g],[tx-1.2,y-0.2,-1.2,2.4,1.4,2.4,'#7a5a2a'],[tx-1.6,y-2,0.4,2,1.8,1.4,'#b0501a'],[tx-0.2,y-2.6,-1.6,1.6,1.6,1.2,'#c8602a']);
  return b; }
/* a lantern post: a crook with a pierced brass lantern hanging from it; the glass is a separate glowing piece */
function w23dLampPost(){ const k='#4a3a2a'; return [[-0.5,0,-0.5,1,13,1,k],[-1.4,0,-1.4,2.8,0.8,2.8,k],[-0.5,12.4,-0.5,4.2,0.7,1,k],[2.8,10.6,-0.15,0.3,1.8,0.3,k],
  [1.6,7.2,-1.3,2.8,0.6,2.8,'#c89a30'],[1.6,10.2,-1.3,2.8,0.5,2.8,'#c89a30'],[2,10.7,-0.9,2,0.5,2,'#a07820'],[2.7,11.2,-0.2,0.6,0.5,0.6,'#ffd24a'],[2.6,6.6,-0.3,0.8,0.6,0.8,'#a07820']]; }
function w23dLampGlass(){ return [[1.85,7.8,-1.05,2.3,2.4,2.3,'#ffffff']]; }
/* a string of little lanterns between two posts, for the night market */
function w23dLampString(){ const k='#4a3a2a', b=[[-12,0,-0.5,1,16,1,k],[11,0,-0.5,1,16,1,k]]; for(let i=0;i<9;i++){ const x=-11+i*2.6, y=15.2-Math.sin(i/8*Math.PI)*2.4; b.push([x,y,-0.15,2.6,0.3,0.3,'#3a2a20']); } return b; }
/* a fountain: a star-shaped basin, a bowl on a stem, and a spout; the water is a separate, faint piece */
function w23dFountain(){ const s='#e8d8b8', d='#c8b090', t='#2a9a9a', b=[[-12,0,-6,24,2.4,12,s],[-6,0,-12,12,2.4,24,s],[-9.5,0,-9.5,19,2.4,19,s],[-11,2.4,-5,22,0.4,10,d],[-5,2.4,-11,10,0.4,22,d],
    [-1.4,2.4,-1.4,2.8,6,2.8,s],[-5,8.4,-5,10,1.4,10,s],[-4.4,9.8,-4.4,8.8,0.3,8.8,d],[-0.8,9.8,-0.8,1.6,3,1.6,s],[-1.2,12.8,-1.2,2.4,0.8,2.4,t]];
  for(let i=0;i<8;i++) b.push([-11.6+i*3,0.6,6.05,2,1.2,0.1,i%2?t:'#ffd24a']); return b; }
function w23dFountainWater(){ return [[-11.3,1.6,-5.3,22.6,0.6,10.6,'#7fdcf0'],[-5.3,1.6,-11.3,10.6,0.6,22.6,'#7fdcf0'],[-4.2,9.5,-4.2,8.4,0.4,8.4,'#9fe8f8'],[-0.5,13.6,-0.5,1,2.6,1,'#d8fbff'],[-4.6,3,-0.3,0.6,6.4,0.6,'#bff2fc'],[4,3,-0.3,0.6,6.4,0.6,'#bff2fc']]; }
/* a crate of oranges or melons */
function w23dCrate(c){ return [[-3,0,-2.5,6,3,5,'#b88a52'],[-3.05,0.8,-2.55,6.1,0.4,5.1,'#8a6238'],[-2.6,3,-2.1,2.4,1.2,2,c],[0.2,3,-2.1,2.4,1.2,2,shade(c,0.9)],[-1.2,3,0.2,2.4,1.2,2,shade(c,1.08)],[-1.2,4,-1,2.2,1,2,c]]; }

/* far away, in whole tiles. A house of the town: a whitewashed or sandstone block, a parapet, an arched door, little
   windows (lit at night), and sometimes an awning or a dome on top. */
function w23House(S,x,y,z,w,h,c,R,lit){ const far=S.far, d=shade(c,0.86), l=shade(c,1.08);
  far.push([x-w/2,y,z-1.6,w,h,3.2,c],[x-w/2-0.1,y+h,z-1.7,w+0.2,0.3,3.4,l]);
  for(let i=0;i<w-0.4;i+=0.8) far.push([x-w/2+i,y+h+0.3,z+1.35,0.4,0.3,0.25,l]);
  far.push([x-0.45,y,z+1.6,0.9,1.3,0.04,'#5a3a2a'],[x-0.3,y+1.3,z+1.6,0.6,0.25,0.04,'#5a3a2a']);
  for(let k=1;k<h-1;k+=1.6) for(let j=-w/2+0.7;j<w/2-0.5;j+=1.4) if(R()<0.7&&!(Math.abs(j)<0.8&&k<1.6)){
    if(lit&&R()<0.6) S.glowFar.push([x+j,y+k,z+1.6,0.4,0.6,0.04,pick(R,['#ffc860','#ffa040','#ffd890'])]); else far.push([x+j,y+k,z+1.6,0.4,0.6,0.04,'#3a2a3a']); }
  if(R()<0.4){ const s=pick(R,w23Stripe); for(let i=0;i<4;i++) far.push([x-1.2+i*0.6,y+1.5,z+1.6,0.6,0.15,0.6,i%2?s[1]:s[0]]); }
  if(R()<0.3) w23Dome(far,x+(R()-0.5)*(w-2.4),y+h+0.3,z,Math.min(1.4,w*0.3),pick(R,['#2a9a9a','#e8d8b8','#d8a040','#3a6ab8']));
  far.push([x-w/2,y,z+1.55,w,0.25,0.06,d]); }
/* a dome on a drum, stepped round, with a gold finial */
function w23Dome(list,x,y,z,r,c){ list.push([x-r,y,z-r,2*r,r*0.5,2*r,shade(c,0.9)]); const n=6;
  for(let k=0;k<n;k++){ const a=(k+0.5)/n*Math.PI/2, rr=r*1.05*Math.cos(a), hh=r*0.95/n; list.push([x-rr,y+r*0.5+k*hh,z-rr,2*rr,hh+0.01,2*rr,k%2?c:shade(c,1.07)]); }
  list.push([x-0.08,y+r*1.45,z-0.08,0.16,r*0.4,0.16,'#ffd24a'],[x-0.16,y+r*1.62,z-0.16,0.32,0.18,0.32,'#ffd24a']); }
/* a minaret: a tall shaft in two stages, a balcony at each, a little cap and a finial */
function w23Minaret(S,x,y,z,h,c,lit){ const far=S.far, d=shade(c,0.85);
  far.push([x-0.7,y,z-0.7,1.4,h*0.55,1.4,c],[x-0.9,y+h*0.55,z-0.9,1.8,0.25,1.8,d],[x-1,y+h*0.55+0.25,z-1,2,0.15,2,c],[x-0.55,y+h*0.55+0.4,z-0.55,1.1,h*0.35,1.1,c],
    [x-0.8,y+h*0.9+0.4,z-0.8,1.6,0.2,1.6,d],[x-0.75,y+h*0.9+0.6,z-0.75,1.5,0.1,1.5,c]);
  w23Dome(far,x,y+h*0.9+0.7,z,0.6,'#2a9a9a');
  (lit?S.glowFar:far).push([x-0.15,y+h*0.35,z+0.71,0.3,0.6,0.04,lit?'#ffc860':'#3a2a3a'],[x-0.12,y+h*0.72,z+0.56,0.24,0.5,0.04,lit?'#ffc860':'#3a2a3a']); }

/* the great gate of the bazaar, for the map: a tall arch between two towers, a dome over it, and the great lantern
   hanging in the arch. The lantern's glass is a separate piece. */
function w23Gate(){ const s='#f0dcb0', d='#d0b080', t='#2a9a9a', g='#ffd24a', b=[];
  for(const sx of [-1,1]){ const x=sx<0?-16:8; b.push([x,0,-6,8,26,12,s],[x-0.4,26,-6.4,8.8,1,12.8,d],[x+1,27,-5,6,2,10,s]);
    for(let i=0;i<4;i++) b.push([x+i*2,29,-5,1,1,10,d]);
    b.push([x+2.5,8,6.05,3,5,0.2,'#3a2a3a'],[x+2.5,16,6.05,3,5,0.2,'#3a2a3a'],[x+2,13,6.1,4,0.6,0.3,t]); }
  b.push([-8,20,-6,16,8,12,s],[-8,28,-6.4,16,1,12.8,d],[-8,0,-6,1,20,12,d],[7,0,-6,1,20,12,d],[-7,18,5.6,14,2,0.6,t],[-6,17,5.6,12,1,0.6,g],[-5,16,5.6,10,1,0.6,t]);
  for(let i=0;i<6;i++) b.push([-7.6+i*2.6,24,6.05,1.6,1.6,0.2,i%2?t:g]);
  const r=7, n=7; for(let k=0;k<n;k++){ const a=(k+0.5)/n*Math.PI/2, rr=r*Math.cos(a), hh=r/n; b.push([-rr,29+k*hh,-rr,2*rr,hh+0.05,2*rr,k%2?t:shade(t,1.12)]); }
  b.push([-0.4,36,-0.4,0.8,3,0.8,g],[-1,38.6,-1,2,1,2,g],[-0.3,39.6,-0.3,0.6,1.6,0.6,g]);
  /* the great lantern on its chain */
  b.push([-0.2,15,-0.2,0.4,3,0.4,'#4a3a2a'],[-2.6,13.8,-2.6,5.2,1.2,5.2,'#c89a30'],[-2.6,6.6,-2.6,5.2,1,5.2,'#c89a30'],[-1.4,5.4,-1.4,2.8,1.2,2.8,'#a07820'],[-0.5,4.4,-0.5,1,1,1,g]);
  return b; }
function w23GateGlass(){ return [[-2.3,7.6,-2.3,4.6,6.2,4.6,'#ffc860']]; }
function w23GateCarpet(c,k){ const b=[[-5,0,-3,10,0.6,6,c],[-5.2,-0.05,-3.2,10.4,0.5,0.5,k],[-5.2,-0.05,2.7,10.4,0.5,0.5,k],[-1.5,0.6,-1,3,0.1,2,k]]; for(let i=0;i<4;i++) b.push([-5.8,0.1,-2.6+i*1.6,0.6,0.3,0.4,k],[5.2,0.1,-2.6+i*1.6,0.6,0.3,0.4,k]); return b; }

/* ---------- the world's own creatures ---------- */
/* The Scuttlepot: a lidded pot that sits among the others with its eyes just showing under the lid. When the hero
   comes near it shivers, puts out six little legs and scuttles after him for a moment, then squats down again. A stomp
   breaks it, sitting or running. Head toward +z. */
function w23mPot(c,legs){ const d=shade(c,0.78), l=shade(c,1.15), b=[[-1.8,0.6,-1.8,3.6,1,3.6,d],[-3,1.6,-3,6,3.8,6,c],[-3.05,3.2,-3.05,6.1,0.5,6.1,'#f4e4c0'],[-2.2,5.4,-2.2,4.4,0.8,4.4,c],[-1.6,6.2,-1.6,3.2,0.9,3.2,d],[-2,7.1,-2,4,0.6,4,l],[-0.5,7.7,-0.5,1,0.6,1,l]];
  if(legs){ for(const z of [-2,0,2]) b.push([-4,0,z-0.4,1.4,1.8,0.8,'#5a3a2a'],[2.6,0,z-0.4,1.4,1.8,0.8,'#5a3a2a']);
    b.push(...eye(-2.4,5.1,3.05,1.6,1.8,0.9,1.1,0.4,0.3),...eye(0.8,5.1,3.05,1.6,1.8,0.9,1.1,0.3,0.3),[-1,2.2,3.05,2,0.7,0.12,INK]); }
  else b.push([-2.2,5.1,2.25,1.4,0.6,0.15,INK],[0.8,5.1,2.25,1.4,0.6,0.15,INK],[-2.3,5.7,2.3,1.6,0.3,0.12,'#ffffff'],[0.7,5.7,2.3,1.6,0.3,0.12,'#ffffff'],[-1.6,0,-1.6,3.2,0.6,3.2,d]);
  return b; }
defEnemy('bazaarPot',{w:0.85,h:0.95,stomp:true,solo:true,
  init(e,d){ e.st=0; e.stT=0; e.dir=-1; e.ci=Math.floor(d.x*3)%w23Clay.length; },
  mesh(e){ const c=w23Clay[e.ci], g=new T.Group(), u=g.userData; u.shut=vmesh('w23PotS'+c,()=>w23mPot(c,false)); u.open=vmesh('w23PotO'+c,()=>w23mPot(c,true)); u.open.visible=false; g.add(u.shut,u.open); return g; },
  onKill(e){ burst(e.x,e.y+0.5,w23Clay[e.ci],8,4,0.12,0.4); },
  tick(e,dt){ const p=player; e.stT-=dt;
    if(e.st===0){ e.vx=0; walk(e,dt); if(e.stT<=0&&!p.dead&&Math.abs(p.x-e.x)<4.5&&Math.abs(p.y-e.y)<2.5){ e.st=1; e.stT=0.4; if(onScreen(e)){ soundAt(e.x); sfx.rattle(); } } return; }
    if(e.st===1){ e.vx=0; walk(e,dt); if(e.stT<=0){ e.st=2; e.stT=1.7; e.dir=p.x<e.x?-1:1; e.vx=e.dir*3.6; } return; }
    e.vx=e.dir*3.6; if(ledgeAhead(e)){ e.dir=-e.dir; e.vx=-e.vx; } if(walk(e,dt)) e.dir=-e.dir;
    if(e.stT<=0){ e.st=0; e.stT=1.3; e.vx=0; } },
  anim(e,m,dt,time){ const u=m.userData; u.shut.visible=e.st!==2; u.open.visible=e.st===2;
    m.rotation.z=e.st===1?Math.sin(time*50)*0.08:0; m.rotation.y=e.st===2?e.dir*0.5:0;
    if(e.st===2) m.position.y+=Math.abs(Math.sin(time*22+e.x))*0.06; }});

/* The Swaysnake: a cobra in a snake-charmer's basket. When the hero comes near, the lid rattles, and then up it comes,
   hood spread, swaying, as tall as a hero; after a while it sinks back into the basket for a rest. It can be stomped
   on the head when up or on the lid when down; its sides are best left alone. Head toward +z. */
function w23mBasketTall(){ const c='#c8a05a', d='#9a7238'; return [[-3,0,-3,6,4.4,6,c],[-3.05,1,-3.05,6.1,0.5,6.1,d],[-3.05,2.6,-3.05,6.1,0.5,6.1,d],[-3.3,4.4,-3.3,6.6,0.7,6.6,d],[-3.1,0.4,3.05,6.2,0.4,0.1,'#e8403a'],[-3.1,3.4,3.05,6.2,0.4,0.1,'#2a9a9a']]; }
function w23mLid(){ return [[-3.2,0,-3.2,6.4,0.7,6.4,'#b08a48'],[-2.4,0.7,-2.4,4.8,0.5,4.8,'#c8a05a'],[-0.6,1.2,-0.6,1.2,0.8,1.2,'#9a7238']]; }
function w23mSnake(){ const c='#5aa03a', d='#3a7a2a', y='#e8d86a', b=[];
  for(let i=0;i<5;i++) b.push([-1.2,i*2,-1.2,2.4,2,2.4,i%2?c:d],[-1.25,i*2+1.4,-1.25,2.5,0.4,2.5,y]);
  b.push([-3,10,-1,6,4.4,1.6,c],[-2.2,9.4,-0.6,4.4,5.6,1.4,d],[-1.4,10.4,0.5,2.8,3.4,0.15,y],[-1.2,13,-1.4,2.4,1.6,3.2,c],
    ...eye(-1.2,13.8,1.8,1,1.1,0.6,0.8,0.2,0.2),...eye(0.2,13.8,1.8,1,1.1,0.6,0.8,0.2,0.2),[-0.2,12.2,1.8,0.4,0.6,1.2,'#e8403a'],[-0.6,11.8,2.8,0.4,0.4,0.6,'#e8403a'],[0.2,11.8,2.8,0.4,0.4,0.6,'#e8403a']);
  return b; }
defEnemy('bazaarCobra',{w:0.8,h:1.85,stomp:true,solo:true,
  init(e){ e.st=0; e.stT=0.5; e.ext=0; },
  mesh(e){ const g=new T.Group(), u=g.userData; u.snake=vmesh('w23Snake',w23mSnake); u.basket=vmesh('w23BasketT',w23mBasketTall); u.lid=vmesh('w23Lid',w23mLid); u.lid.position.y=5.1*S8; g.add(u.snake,u.basket,u.lid); return g; },
  box:e=>[e.y,0.6+e.ext*1.2],
  tick(e,dt){ const p=player, d=Math.abs(p.x-e.x); e.stT-=dt; e.vx=0; walk(e,dt);
    if(e.st===0){ e.ext=Math.max(0,e.ext-dt*2.5); if(e.stT<=0&&!p.dead&&d<5.5&&Math.abs(p.y-e.y)<4){ e.st=1; e.stT=0.55; if(onScreen(e)){ soundAt(e.x); sfx.rattle(); } } }
    else if(e.st===1){ if(e.stT<=0){ e.st=2; e.stT=2.6; } }
    else { e.ext=Math.min(1,e.ext+dt*3); if(e.stT<=0){ e.st=0; e.stT=1.6; } } },
  anim(e,m,dt,time){ const u=m.userData;
    u.snake.scale.y=Math.max(0.05,e.ext); u.snake.position.y=0.5*S8; u.snake.visible=e.ext>0.02; u.snake.rotation.z=Math.sin(time*2.6+e.x)*0.16*e.ext; u.snake.position.x=Math.sin(time*2.6+e.x)*0.12*e.ext;
    u.snake.rotation.y=(player.x>e.x?1:-1)*0.4;
    u.lid.position.y=(5.1+e.ext*1.5)*S8+(e.st===1?Math.abs(Math.sin(time*40))*0.08:0); u.lid.position.x=-e.ext*0.45; u.lid.rotation.z=e.ext*0.9; }});

/* The Flapcarpet: a flying carpet with a mind of its own, flapping to and fro on the warm air. It means nobody any
   harm: land on it and it throws you up as it flaps. */
function w23mRugPiece(i,c,k){ const b=[[0,0,-4,3.5,0.7,8,c],[0,-0.05,-4.2,3.5,0.6,0.6,k],[0,-0.05,3.6,3.5,0.6,0.6,k],[0.6,0.7,-1.8,2.2,0.12,3.6,i%2?k:shade(c,1.25)]];
  if(i===0) b.push([0,-0.05,-4,0.5,0.6,8,k],[-0.7,0.1,-3.2,0.7,0.3,0.4,k],[-0.7,0.1,-1.2,0.7,0.3,0.4,k],[-0.7,0.1,0.8,0.7,0.3,0.4,k],[-0.7,0.1,2.8,0.7,0.3,0.4,k]);
  if(i===3) b.push([3,-0.05,-4,0.5,0.6,8,k],[3.5,0.1,-3.2,0.7,0.3,0.4,k],[3.5,0.1,-1.2,0.7,0.3,0.4,k],[3.5,0.1,0.8,0.7,0.3,0.4,k],[3.5,0.1,2.8,0.7,0.3,0.4,k]);
  if(i===1) b.push(...eye(1.2,0.75,0.6,1.4,0.2,0.8,0.15,0.3,0.03).map(q=>[q[0],q[1],q[2]-3,q[3],q[4],q[5],q[6]]));
  return b; }
defEnemy('bazaarCarpet',{w:1.7,h:0.45,fly:true,heavy:true,fireproof:true,bouncy:true,harmless:true,noFreeze:true,
  init(e,d){ e.ox=d.x; e.oy=d.y; e.rx=d.rx===undefined?3:d.rx; e.ry=d.ry||0; e.sp=d.sp||0.7; e.ph=d.phase||0; e.dip=0; e.tt=0; },
  mesh(){ const g=new T.Group(), u=g.userData; u.seg=[]; for(let i=0;i<4;i++){ const s=vmesh('w23Rug'+i,()=>w23mRugPiece(i,'#b02a3a','#ffd24a')); s.position.x=(i*3.5-7)*S8; g.add(s); u.seg.push(s); } return g; },
  bounced(e){ const p=player; p.vy=15; p.springHold=true; e.dip=0.35; soundAt(e.x); sfx.boing(); },
  tick(e,dt){ e.tt+=dt; e.dip=Math.max(0,e.dip-dt); const a=e.tt*e.sp+e.ph; e.x=e.ox+Math.sin(a)*e.rx; e.y=e.oy+Math.sin(a*2)*0.15+Math.sin(a)*e.ry-Math.sin(e.dip/0.35*Math.PI)*0.3; },
  anim(e,m,dt,time){ const u=m.userData; for(let i=0;i<4;i++) u.seg[i].position.y=Math.sin(time*6-i*0.9)*0.07*(1+i*0.3); m.rotation.z=Math.cos(e.tt*e.sp+e.ph)*0.08; }});

/* The market cat, a ginger tabby, takes the place of the Copycat: it jumps whenever the hero does. Head toward +z. */
function w23mCat(){ const c='#f0a040', d='#c87020', l='#ffe0b0', b=[[-2.8,1.4,-2.6,5.6,4,5,c],[-2.4,5.2,-1.4,4.8,3.6,3.6,c],[-2.4,8.8,-0.6,1.4,1.4,1.2,c],[1,8.8,-0.6,1.4,1.4,1.2,c],[-2,8.8,0.2,0.7,0.8,0.5,'#ffb0a0'],[1.3,8.8,0.2,0.7,0.8,0.5,'#ffb0a0'],
    [-1.8,1.4,2.4,3.6,3,0.3,l],[-1.4,5.4,2.2,2.8,1.4,0.3,l],[-0.4,6.3,2.4,0.8,0.5,0.25,'#ff8aa8'],[-2.6,6.2,2.3,1.2,0.2,0.2,INK],[1.4,6.2,2.3,1.2,0.2,0.2,INK],
    ...eye(-2,7,2.0,1.4,1.4,0.6,1.1,0.4,0.15),...eye(0.6,7,2.0,1.4,1.4,0.6,1.1,0.4,0.15),
    [-2.4,0,1,1.3,1.6,1.3,c],[1.1,0,1,1.3,1.6,1.3,c],[-2.4,0,-2.2,1.3,1.6,1.3,c],[1.1,0,-2.2,1.3,1.6,1.3,c],[2.6,1.8,-2.6,1,4,1,c],[2.6,5.6,-2.6,2.2,1,1,d]];
  for(const y of [2.2,3.6,4.8]) b.push([-2.85,y,-2.2,5.7,0.4,3.6,d]); b.push([-1.2,8.6,-1.3,2.4,0.3,2.4,d]); return b; }
/* and a scarab beetle, turquoise and gold, takes the place of the Grumblob */
function w23mScarab(){ const c='#1a8a8a', l='#5ad8c8', g='#ffd24a', b=[[-3.2,1.2,-2.8,6.4,3.6,5.6,c],[-2.8,4.8,-2.4,5.6,0.8,4.8,l],[-0.15,1.4,-2.85,0.3,4.2,5.7,'#0a4a4a'],[-2,1.4,2.6,4,2.4,0.8,'#2a3a3a'],
    ...eye(-1.6,2.2,3.2,1.3,1.4,0.7,0.9,0.3,0.2),...eye(0.3,2.2,3.2,1.3,1.4,0.7,0.9,0.3,0.2),[-2.4,3.6,3.3,1.2,1.2,0.6,g],[1.2,3.6,3.3,1.2,1.2,0.6,g]];
  for(const z of [-2,0.2,2]) b.push([-4,0,z-0.4,1,1.4,0.6,'#2a3a3a'],[3,0,z-0.4,1,1.4,0.6,'#2a3a3a']); return b; }

/* ---------- blocks ---------- */
/* the bouncy blocks are awnings: striped canvas stretched tight on a frame */
BOUNCE_LOOKS.bazaarAwning=function(g,part,c){
  for(let x=0;x<16;x+=4){ PX(g,c[0],x,0,2,16); PX(g,c[1],x+2,0,2,16); }
  PX(g,c[2],0,0,16,1); PX(g,c[2],0,15,16,1);
  if(part===0){ PX(g,'#ffffff',1,3,1,1); PX(g,'#ffffff',9,11,1,1); return; }
  for(let x=0;x<16;x+=4){ PX(g,c[2],x,12,2,4); PX(g,c[0],x+2,13,2,2); } PX(g,'#7a4a2a',0,0,16,2); };
/* the one-way ledges are rolled carpets on rails, red with a gold border */
SEMI_LOOKS.bazaarRug=function(g,part){
  PX(g,'#b02a3a',0,0,16,16); PX(g,'#ffd24a',0,0,16,2); PX(g,'#7a1a2a',0,2,16,1);
  if(part===0){ PX(g,'#ffd24a',0,14,16,2); for(let x=1;x<16;x+=5){ PX(g,'#2a4a8a',x,6,3,3); PX(g,'#ffd24a',x+1,7,1,1); } return; }
  PX(g,'#ffd24a',0,9,16,1); for(let x=2;x<16;x+=6){ PX(g,'#2a4a8a',x,4,2,3); PX(g,'#f4e4c0',x+1,5,1,1); } PX(g,'#7a1a2a',0,13,16,3);
  for(let x=1;x<16;x+=3) PX(g,'#ffd24a',x,15,1,1);
  if(part===2){ PX(g,INK,6,4,1,2); PX(g,INK,9,4,1,2); PX(g,'#ffb3c7',4,6,2,1); PX(g,'#ffb3c7',10,6,2,1); } };
SEMI_UNDER.bazaarRug='#7a1a2a';

/* ---------- the theme ---------- */
const w23Awn=(a,b,c)=>({kind:'bazaarAwning',cols:[a,b,c]});
THEMES.bazaar={ music:'bazaar', air:'crowd',
  sky:['#5aa8e8','#b8dcf4','#ffe8c8'], skyMid:0.5, glowCol:0xffe8c0, sunGlow:0.8, cloud:0.25, cloudCol:'#fff4e8', cloudShade:'#e8c8b0', cloudY:0.72, spokes:0.2,
  fog:0xf4e0c4, fogNear:20, fogFar:150,
  hemiSky:0xfff4e4, hemiGround:0xe0c090, hemiI:0.62, sunI:0.74, sunCol:0xfff0d8, sunDir:[-0.55,0.62,0.5],
  top:'#ecd2a0', topS:['#f4dcae','#e4c690','#f0d6a4','#dcc08a'], dirt:'#d8a868', dirtS:['#c8985a','#e0b478','#bc8a50'], cap:'#e8cc98', capL:'#fff0cc', capD:'#b89060', stone:true, lip:false,
  brick:['#d89058','#a05a30','#f4c08a'], hard:['#e8cfa0','#fff0cc','#b08a5a'], pipe:['#2ab0b0','#9af0e8','#18787c','#0c4448'],
  semi:'bazaarRug', plat:['#b02a3a','#ffd24a'], dust:'#f4dcae', back:-6,
  cart:['#2a4a8a','#ffd24a','#7a1a2a'], rail:['#e8c060','#8a5a2b'], door:['#8a4a20','#2a7a8a','#ffd24a'], rope:['#d8b070','#a07840','#ffd24a'],
  bumper:['#d8a040','#fff2dc','#2a9a9a'], laser:'#ff3b7b', crack:['#d0905a','#f0b880','#9a5a30'], scale:['#d8a040','#8a5a20'],
  liquid:{kind:'quicksand',a:'#a87a42',b:'#d0a868',op:1,mask:0.6,far:40,flow:0.25,glint:'#f0d8a0'}, pool:{kind:'water',a:'#3ab8c8',b:'#e0fbff',op:0.7},
  bounce:w23Awn('#e8403a','#fff2dc','#a82020'), bounceCol:'#fff2dc', kiteCols:['#e8403a','#2a9a9a','#f0a020','#3a5ab8','#e85a9a'], heapCol:'#d8a868',
  disc:['#ffe8a0','#fff6d0','#e8b040'], bloom:0.9, hi:0.16, rays:0.3, sat:1.08, grade:{shadow:[0.96,0.97,1.06],high:[1.05,1.01,0.95]},
  skins:{copycat:w23mCat,blob:w23mScarab},
  looks:[null,
    /* 23-2: noon glare, the sun straight overhead, the air shimmering and the sand white-hot; the awnings are teal */
    {sky:['#4a9ae8','#c8e4f8','#fff8e0'],fog:0xfff0d8,fogNear:16,fogFar:120,cloud:0,sunDir:[-0.15,0.95,0.3],sunI:0.82,hemiI:0.7,sunCol:0xfffaf0,spokes:0.5,glowCol:0xfffae0,sunGlow:1.1,
      haze:0.0013,heat:true,bounce:w23Awn('#2a9a9a','#fff2dc','#18686c'),con:1.06,grade:{shadow:[1.0,0.98,1.0],high:[1.08,1.04,0.94]}},
    /* 23-3: the covered souk: under a vaulted roof, lit by shafts from the skylights; the awnings are saffron */
    {sky:['#4a3020','#8a5a38','#d8a060'],fog:0x8a6040,fogNear:10,fogFar:70,cloud:0,sunI:0.45,hemiI:0.5,hemiSky:0xffd8a0,hemiGround:0x8a6040,sunCol:0xffd8a0,sunDir:[-0.3,0.9,0.3],
      glowCol:0xffc070,sunGlow:0,rays:0.6,souk:true,air:'crowd',bounce:w23Awn('#f0a020','#7a2a6a','#a86a10'),vig:0.55,grade:{shadow:[1.02,0.94,0.92],high:[1.08,1.0,0.9]}},
    /* 23-4: sunset over the rooftops, the domes gone gold and the sky rose; the awnings are blue and gold */
    {sky:['#4a4a9a','#ff9a6a','#ffd890'],fog:0xffc090,sunCol:0xffb070,hemiSky:0xffd8c0,hemiGround:0xb08070,hemiI:0.56,sunI:0.62,glowCol:0xff9050,sunGlow:1.2,sunDir:[-0.75,0.35,0.5],
      disc:['#ff9040','#ffd080','#c04a10'],cloud:0.45,cloudCol:'#ffc8a8',cloudShade:'#c07890',rays:0.55,dusk:true,bounce:w23Awn('#3a5ab8','#ffd24a','#1a2a7a'),bounceCol:'#ffe8a0',
      liquid:{kind:'quicksand',a:'#9a6a48',b:'#d8a070',op:1,mask:0.6,far:40,flow:0.25,glint:'#ffe0b0'},grade:{shadow:[1.0,0.92,1.04],high:[1.1,0.99,0.88]}},
    /* 23-5: the night market, lanterns on every post and string, stars over the domes; the awnings are rose */
    {sky:['#0e1238','#2a2a6a','#6a3a6a'],fog:0x3a2a50,fogNear:16,fogFar:120,sunCol:0xb8c0ff,hemiSky:0xb0a8e0,hemiGround:0x5a4060,hemiI:0.46,sunI:0.36,glowCol:0xc0c8ff,sunGlow:0.5,sunDir:[-0.5,0.6,0.5],
      disc:['#f4f0e0','#fffdf2','#c8c0d8'],stars:0.8,shoot:1,cloud:0,rays:0.15,lit:true,air:'crowd',bounce:w23Awn('#e85a9a','#fff2dc','#a02a6a'),bounceCol:'#ffd0e8',
      liquid:{kind:'quicksand',a:'#5a4a60',b:'#c8a8c0',op:1,mask:0.6,far:40,flow:0.25,glint:'#ffd890'},grade:{shadow:[0.9,0.92,1.14],high:[1.08,1.0,0.94]}}],

  /* The far view: a paved street behind the lane, then a row of the town's houses with doors, windows and awnings;
     behind them the skyline of domes and minarets, the city wall, palms, and the dunes beyond under the sky. In the
     souk a vaulted roof hides the sky, arches line the back wall and light falls in shafts through the skylights. At
     night every window is lit. Sand blows on the noon air; dust hangs in the souk; at night, lantern sparks. */
  scenery(S,R){
    const W=S.W, far=S.far, soft=S.soft, lit=!!TH.lit, souk=!!TH.souk, heat=!!TH.heat;
    /* the street and the square behind the lane */
    for(let x=-80;x<W+80;x+=8){ far.push([x,-8,-12.2,8.05,9.75,6.4,(x/8)%2?'#e4c690':'#dcbe88'],[x,-8,-60,8.05,9.8,47.9,'#e8cc98']);
      for(let k=0;k<2;k++) far.push([x+R()*7,1.76,-12-R()*4,0.6+R(),0.02,0.5,'#c8a470']); }
    /* the snake-charmers' baskets, floating where their ropes rise from */
    for(const q of (S.L.charmers||[])) put(S.near,w23mBasketTall(),q[0]*8,q[1]*8,0);
    if(souk){
      /* the back wall of the souk, an arcade of pointed arches with shops in them, and the roof over it all */
      for(let x=-60;x<W+60;x+=6){ far.push([x,1.75,-13.6,6.05,13,1.2,'#c89a68'],[x+0.5,1.75,-12.5,0.8,7,0.6,'#e0b47a'],[x+5,1.75,-12.5,0.8,7,0.6,'#e0b47a']);
        far.push([x+1.3,1.75,-13.7,3.7,5.6,0.2,'#3a2418'],[x+1.8,7.35,-13.7,2.7,0.6,0.2,'#3a2418'],[x+2.4,7.95,-13.7,1.5,0.5,0.2,'#3a2418']);
        const s=pick(R,w23Stripe); for(let i=0;i<4;i++) far.push([x+1.3+i*0.93,6.6,-12.6,0.93,0.3,1.1,i%2?s[1]:s[0]]);
        if(R()<0.7){ const c=pick(R,w23Spices); for(let i=0;i<3;i++) far.push([x+1.6+i*1.1,1.75,-13.2,0.9,0.5+R()*0.4,0.8,shade(c,0.8+R()*0.3)]); }
        far.push([x,14.75,-13.6,6.05,0.5,1.4,'#a87a50'],[x+2.6,9.2,-12.6,0.1,1.8,0.1,'#4a3a2a']);
        S.glowFar.push([x+2.35,8.6,-12.7,0.6,0.7,0.6,pick(R,w23Glass)]);
        lamps.push({x:x+2.65,y:8.9,z:-12,col:0xffb860,power:0.8,reach:6}); }
      for(let x=-60;x<W+60;x+=12){ far.push([x,17,-14,12.05,0.8,16,'#8a6040'],[x,16.4,-14,0.8,0.6,16,'#6a4428']);
        far.push([x+5,17.8,-10,2,0.4,6,'#ffe8b0']); S.addShaft(x+6,9,-6,1.6,11,'#ffe0a0',-0.25); }
      S.addMotes('#ffe8c0',140,0.06,0.15,true);
      return; }
    /* the row of houses along the street */
    for(let x=-70;x<W+70;){ const w=4+R()*4, h=3+R()*3.5, c=pick(R,['#f4ead8','#ecd8b4','#e0c49a','#f0dcc0','#d8b088']);
      w23House(S,x+w/2,1.75,-17-R()*1.5,w,h,c,R,lit); x+=w+0.2+R()*0.6; }
    /* palms between the houses and the wall */
    for(let x=-60;x<W+60;x+=12+R()*18) put(far,scaled(w23dPalm(R),0.2),x,1.75,-14.6-R()*0.6);
    /* the city wall, with crenels and a gate tower now and then */
    for(let x=-80;x<W+80;x+=4){ far.push([x,1.75,-27,4.05,4,2,'#e0c49a'],[x+0.3,5.75,-26.4,1.2,0.6,1.2,'#e8cfa4'],[x+2.3,5.75,-26.4,1.2,0.6,1.2,'#e8cfa4']); }
    for(let x=-40;x<W+40;x+=50+R()*30){ far.push([x-2,1.75,-28,4,7,3,'#d8b88a'],[x-2.2,8.75,-28.2,4.4,0.5,3.4,'#c8a070'],[x-0.8,1.75,-25,1.6,2.8,0.05,'#5a3a2a']); }
    /* the skyline: houses on the hill, domes and minarets */
    for(let x=-80;x<W+80;){ const w=3+R()*4, h=3+R()*5, c=pick(R,['#f0dcc0','#e8d0a8','#e0c49a']); w23House(S,x,3+R()*2,-40-R()*10,w,h,c,R,lit); x+=w+R()*2; }
    for(let x=-60;x<W+60;x+=14+R()*18){ const z=-36-R()*10; if(R()<0.55) w23Dome(far,x,4+R()*3,z,1.6+R()*1.4,pick(R,['#2a9a9a','#e8d8b8','#d8a040','#3a6ab8','#f4ecd8'])); else w23Minaret(S,x,3,z,9+R()*5,pick(R,['#f0e0c4','#e8d0a8']),lit); }
    /* the great mosque on its hill, now and then */
    for(let x=30+R()*30;x<W+40;x+=110+R()*60){ const z=-58; hill(far,x,5,z,30,'#d8b888',R,false); far.push([x-5,4.5,z-4,10,5,8,'#f4ecd8']); w23Dome(far,x,9.5,z,4,'#2a9a9a');
      w23Minaret(S,x-7,4.5,z,15,'#f4ecd8',lit); w23Minaret(S,x+7,4.5,z,15,'#f4ecd8',lit); }
    /* the dunes beyond */
    for(let x=-90;x<W+90;x+=24+R()*24) hill(far,x,6+R()*6,-80-R()*25,30+R()*24,pick(R,['#f0c888','#e8bc78','#f4d098']),R,false);
    for(let x=-50;x<W+50;x+=14+R()*14) if(TH.cloud) S.addCloud(x,11+R()*7,-40-R()*40,R,TH.cloudCol&&mixc(TH.cloudCol,'#ffffff',0.5),0.4+R()*0.3);
    skyDisc(TH.disc,null,lit?13:heat?16:14.5);
    if(heat){ S.addWeather('sand',{n:90,cols:['#f4dcae','#e8c890','#fff0d0'],op:0.75});
      /* a mirage on the street: a shimmering pool that is not there */
      for(let x=10;x<W;x+=30+R()*30) soft.push([x,1.78,-14-R()*3,6+R()*6,0.03,2.5,'#bfe4f4']); }
    else if(lit){ S.addWeather('firefly',{n:40,cols:['#ffd890','#ffb860','#fff0c0']}); }
    else S.addWeather('dust',{n:40,size:[0.08,0.08],vel:[-1.2,0.1,0],sway:[0.6,0.4,0.8],cols:['#f4dcae','#fff0d0'],op:0.8});
    for(let x=12;x<W;x+=18+R()*16) S.addShaft(x,5+R()*3,-4-R()*2,2+R()*2,9,lit?'#c0c8ff':TH.dusk?'#ffc890':'#fff4d8',-0.4);
  },
  /* On the paving: stalls under striped awnings, pots and tall jars, baskets, bowls of spice, crates of fruit, carpets
     hung on lines, date palms, a fountain now and then, and lantern posts (lit at night, and in the souk); along the
     front lip, little pots and bowls of spice. */
  decor(S,D,R){
    if(D.wet||[3,4,5,6].some(k=>tileAt(D.x,D.ty+k)===GROUND)) return;
    const r=R(), y=D.ty*8, lit=!!TH.lit||!!TH.souk, souk=!!TH.souk;
    if(r<0.06&&D.free(3)&&D.open) put(S.near,w23dStall(R),D.jx(),y,D.zb(3,4.4));
    else if(!souk&&r<0.09&&D.free(7)&&D.open) put(S.flora,w23dPalm(R),D.jx(),y,D.zb(3.8,5.4),0.15);
    else if(r<0.115&&D.free(2)&&D.open) put(S.near,w23dRugLine(R),D.x*8+4,y,D.zb(2.4,3.2));
    else if(r<0.13&&D.free(2)&&D.open){ const x=D.jx(), z=D.zb(1.8,3), c=pick(R,w23Glass); put(S.near,w23dLampPost(),x,y,z);
      if(lit){ S.glow.push(...w23dLampGlass().map(b=>[b[0]+x,b[1]+y,b[2]+z,b[3],b[4],b[5],c])); lamps.push({x:(x+3)/8,y:D.ty+1.1,z:z/8,col:new T.Color(c).getHex(),power:1.2,reach:6}); }
      else w23LampDay(S,x,y,z,c); }
    else if(!souk&&r<0.14&&D.free(2)&&D.open){ const x=D.jx(), z=D.zb(3.6,4.6); put(S.near,w23dFountain(),x,y,z); put(S.glow,w23dFountainWater(),x,y,z); }
    else if(lit&&r<0.16&&D.free(3)&&D.open){ const x=D.x*8+4, z=D.zb(2.6,3.4); put(S.near,w23dLampString(),x,y,z); for(let i=0;i<8;i++){ const lx=x-9.9+i*2.6, ly=y+14.8-Math.sin((i+0.5)/8*Math.PI)*2.4-1.4; S.glow.push([lx,ly,z-0.5,1,1.3,1,w23Glass[i%5]]); } }
    else if(r<0.24) put(S.near,w23dPot(pick(R,w23Clay),R()<0.4),D.jx(),y,D.zb(1.4,4));
    else if(r<0.28) put(S.near,w23dJar(pick(R,w23Clay)),D.jx(),y,D.zb(2,4));
    else if(r<0.33) put(S.near,w23dBasket(),D.jx(),y,D.zb(1.4,3.6));
    else if(r<0.4) put(S.near,w23dSpice(pick(R,w23Spices)),D.jx(),y,D.zb(1.3,3.6));
    else if(r<0.44) put(S.near,w23dCrate(pick(R,['#f08a20','#5aa03a','#ffd24a','#e8403a'])),D.jx(),y,D.zb(1.6,3.6));
    const f=R();
    if(f<0.1) put(S.near,scaled(w23dPot(pick(R,w23Clay),false),0.55),D.jx(),y,D.zf());
    else if(f<0.16) put(S.near,scaled(w23dSpice(pick(R,w23Spices)),0.5),D.jx(),y,D.zf());
  }
};
/* a lantern by day: the glass is just glass */
function w23LampDay(S,x,y,z,c){ put(S.near,w23dLampGlass().map(b=>[b[0],b[1],b[2],b[3],b[4],b[5],mixc(c,'#fff4e0',0.5)]),x,y,z); }

/* ---------- the levels ---------- */
/* a secret room past the hut: walled in to the top, a pipe in at the left and a pipe out at the right */
function w23Hut(B,x0,x1,H){ B.fill(x0-4,2,x0-1,H-1,GROUND).ground(x0,x1).fill(x0,2,x0,H-1,HARD).fill(x1,2,x1,H-1,HARD); return B; }
/* A snake-charmer's rope: it rises out of a charmed basket that floats where the rope is hung, and swings. */
function w23Charmer(B,x,top,len,ph){ B.vine(x,top,len,0.85,1.7,ph||0); B.L.charmers=B.L.charmers||[]; B.L.charmers.push([x+0.5,top-0.1]); return B; }

/* 23-1: Morning Market. The stalls are opening in the cool of the morning: Scuttlepots among the pots, an awning to
   bounce up to a carpet rail, the market cat, the first timed button (a red gate to run through and a blue bridge
   over the sinking sand), a Swaysnake, a charmer's rope over the sand, a blue staircase up and over a wall, a
   Flapcarpet to cross on, and a pipe down to the potter's cellar. */
function w23l1(){
  const B=LevelBuilder(268,'bazaar');
  B.room(0,233).room(238,267,0,15,true);
  B.ground(0,40).ground(45,76).ground(87,99).ground(111,164).ground(175,233);
  B.coins(6,3,3).row(10,5,'?M?').enemy('blob',17);
  B.sign(20,'Some of the pots have legs. Stomp them!').enemy('bazaarPot',24);
  /* an awning to bounce on: a held bounce reaches the carpet rail and the first drop */
  B.sign(27,'An awning! Land on it to bounce. Hold {jump} to bounce high.');
  B.row(30,2,'JJ').coinCol(30,5,3).row(33,10,'====').coins(33,11,2).drop(36,11);
  B.arc(39,4,7);
  B.row(48,5,'B?B').enemy('copycat',54);
  /* for Blorp: a minaret post on a block */
  B.row(57,5,'?H?').fill(58,6,58,13,HARD).coinCol(58,14,2);
  /* the first button: the red gate opens and a blue bridge lays itself over the sand */
  B.sign(61,'A button! Step on it: the red gate opens and a blue bridge comes. Run!');
  B.button(64,2,6).fill(70,2,70,15,RED).row(77,2,'UUUUUUUUUU').coins(78,4,2).drop(81,4).coins(83,4,2);
  B.sign(89,'A Swaysnake rises when you come near. Stomp its head!').enemy('bazaarCobra',94);
  /* a charmer's rope over the sand; for Pip, coins far out above it */
  w23Charmer(B,105,11,7,0).coins(101,13,8);
  B.checkpoint(116);
  B.row(120,5,'?M?').enemy('bazaarPot',126).enemy('bazaarPot',129);
  /* a blue staircase up and over a wall */
  B.sign(131,'Blue steps, for a little while. Up and over!').button(134,2,6);
  B.row(137,4,'UU').row(140,7,'UU').row(143,10,'UU').fill(146,2,147,10,HARD).coins(146,11,2);
  /* for Pogo: a rail too high to jump to */
  B.row(151,9,'==').coins(151,10,2).enemy('blob',152);
  /* for Tumble: the potter's shed, a cracked door and coins inside */
  B.fill(156,2,160,4,HARD).clear(157,2,159,3).cracked(156,2,156,3).coinBox(157,2,159,3);
  /* a Flapcarpet over the sand: land on it and it throws you on */
  B.sign(161,'A Flapcarpet! Land on it and it throws you up.');
  B.enemy('bazaarCarpet',169,4,{rx:2.5,sp:0.9});
  B.enemy('copycat',180).row(183,5,'B?mB');
  B.warp(190,2,'in').enemy('bazaarPot',195).warp(199,3,'out',true);
  B.stairs(203,5).fill(208,2,208,6,HARD);
  B.goal(214);
  /* the potter's cellar: bounce up to the rail for the third drop */
  w23Hut(B,238,267,16);
  B.warp(240,2,'in',true).coinBox(244,3,247,4).row(250,2,'J').coinCol(250,5,3).row(252,9,'====').drop(254,10).row(258,5,'?L?').warp(263,2,'out');
  return B.L;
}
/* 23-2: Noon Mirage. The sun straight overhead and the air shimmering: half the blocks in the street are mirages, red
   and blue, there and not there by turns with the beat. Stepping stones over the sinking sand, a carpet rail reached
   off a Flapcarpet, a carpet ferry, a staircase of mirages up a wall, a long road of them that has to be walked in
   time, and a cellar under a cracked floor. */
function w23l2(){
  const B=LevelBuilder(240,'bazaar');
  B.beat(2.2);
  B.ground(0,34).ground(47,70).ground(87,150).ground(171,174).ground(175,195,6).ground(196,239);
  B.coins(5,3,3).row(9,5,'?M?').enemy('blob',15);
  /* the first mirages, over solid ground where a miss costs nothing */
  B.sign(18,'Heat shimmer! Red and blue mirages come and go. Listen for the ticks.');
  B.row(22,5,'RRR').row(26,5,'UUU').coins(22,6,3).coins(26,6,3).enemy('bazaarPot',31);
  /* stepping stones over the sand, red and blue by turns; the first drop over the blue */
  B.row(36,3,'RRR').row(40,3,'UUU').row(44,3,'RR').drop(41,5);
  B.enemy('bazaarCobra',52).row(55,5,'B?B').enemy('copycat',60);
  /* a Flapcarpet to bounce up to the carpet rail and the second drop */
  B.enemy('bazaarCarpet',64,4,{rx:2,sp:0.8}).row(61,8,'======').coins(61,9,2).drop(65,9).coins(67,9,1);
  /* a carpet ferry over the sand; for Pip, coins far out above it */
  B.plat(72,3,3,'x',9,2.2).coins(73,10,10);
  B.checkpoint(92);
  B.row(96,5,'?M?').enemy('bazaarPot',101).enemy('bazaarPot',104);
  /* a staircase of mirages up the wall */
  B.row(109,4,'RR').row(112,7,'UU').row(115,10,'RR').fill(118,2,119,10,HARD).coins(118,11,2);
  B.enemy('blob',126).row(124,6,'I').enemy('swoop',134,9,{span:9});
  /* for Pogo: a rail too high to jump to */
  B.row(130,9,'==').coins(130,10,2);
  B.row(140,5,'?B?').enemy('copycat',145);
  /* the long road of mirages: wherever you stand, the other colour is right beside you */
  B.sign(146,'Keep to the colour that is there!');
  B.row(151,3,'RRUURRUURRUURRUURRUU').coins(152,6,18);
  /* the cellar under the cracked floor: pound through for the third drop, and out by the hole at the far end */
  B.stairs(171,4).clear(178,2,190,4).cracked(180,5,181,5).coinBox(182,2,185,3).drop(188,2).clear(189,5,190,5).fill(190,2,190,3,HARD);
  B.enemy('bazaarCobra',193,6).stairs(196,4,-1);
  /* for Tumble: a spice shed with a cracked door */
  B.fill(203,2,207,4,HARD).clear(204,2,206,3).cracked(203,2,203,3).coinBox(204,2,206,3);
  B.goal(214);
  return B.L;
}
/* 23-3: The Covered Souk. Under the vaulted roof, in the light of the skylights: the jeweller's hall, whose alarm
   beams a button puts out for a few seconds; a chain of buttons on islands in the sinking sand, each winding the clock
   again; a door up to the weavers' gallery, and a door from the gallery down to a locked storeroom; a jewel shelf
   that only blue steps reach; and the long strongroom, buttons and beams by turns. */
function w23l3(){
  const B=LevelBuilder(236,'bazaar');
  B.ground(0,51).ground(52,59,3).ground(66,68,3).ground(75,77,3).ground(85,90,3).ground(91,235);
  B.coins(5,3,3).row(9,5,'?M?').enemy('blob',15);
  /* the jeweller's hall: a roof over it, and red beams down to the floor until the button is pressed */
  B.sign(18,"The jeweller's alarm! The button puts the beams out for a while. Run!").button(22,2,6);
  B.fill(25,11,47,15,HARD).laser(29,10,'d',8,0,0,{sw:'red'}).laser(34,10,'d',8,0,0,{sw:'red'}).laser(39,10,'d',8,0,0,{sw:'red'}).laser(44,10,'d',8,0,0,{sw:'red'});
  B.row(31,6,'?').row(36,6,'?').coins(30,3,2).drop(36,3).coins(40,3,3);
  B.enemy('bazaarCobra',50);
  /* a chain of buttons on islands in the sand: each one lays the bridges and winds the clock again */
  B.sign(54,'Buttons in a row: each one winds the clock again.',3).button(58,3,3.5);
  B.row(60,2,'UUUUUU').button(67,3,3.5).row(69,2,'UUUUUU').button(76,3,3.5).row(78,2,'UUUUUUU');
  B.coins(61,5,4).coins(70,5,4).coins(79,5,5).coins(62,12,20);
  /* for Nutmeg: a Prickle guarding coins on a shelf */
  B.row(94,6,'HHHHH').coins(94,7,2).enemy('prickle',97,7);
  B.checkpoint(102);
  B.row(106,5,'?M?').enemy('bazaarPot',111).enemy('copycat',114);
  /* the door up to the weavers' gallery */
  B.sign(112,'A door! Stand in front of it and press {down}.').door(116,2,'c').fill(118,2,119,15,HARD).fill(120,8,138,8,HARD).door(121,9,'c');
  B.coins(124,10,3).enemy('bazaarPot',127,9).row(132,12,'?B?');
  /* and on the gallery, a door down to the storeroom underneath: the third drop and a life */
  B.door(135,9,'d').fill(139,2,139,7,HARD).door(122,2,'d').coinBox(125,2,129,3).drop(133,2).row(130,5,'?L?');
  /* the jewel shelf: blue steps up to it for six seconds */
  B.sign(142,'Press, then climb!').button(145,2,6).row(148,4,'UU').row(151,7,'UU').row(154,10,'UU');
  B.fill(156,11,159,11,HARD).fill(160,11,160,15,HARD).drop(158,12).coins(156,12,2);
  /* for Rocko: coins over a bed of spikes */
  B.spikes(163,166).coins(163,3,4);
  /* the strongroom: beams and buttons by turns, three seconds at a time */
  B.sign(169,'Three seconds each. Keep pressing!').button(172,2,3);
  B.fill(174,11,207,15,HARD).laser(176,10,'d',8,0,0,{sw:'red'}).laser(180,10,'d',8,0,0,{sw:'red'}).button(183,2,3);
  B.laser(186,10,'d',8,0,0,{sw:'red'}).laser(190,10,'d',8,0,0,{sw:'red'}).button(193,2,3).laser(196,10,'d',8,0,0,{sw:'red'}).laser(200,10,'d',8,0,0,{sw:'red'}).coins(197,3,2);
  /* for Blorp: a lantern post on a block */
  B.row(209,5,'?H?').fill(210,6,210,13,HARD).coinCol(210,14,2);
  B.goal(216);
  return B.L;
}
/* 23-4: Rooftop Chase. Sunset over the town, and a shadow on your heels from roof to roof: leaps over the alleys, an
   awning down in one to bounce back up on, a door down from the roofs into a courtyard where the shadow gives up, a
   flying carpet on its rail back up to the roofs, a charmer's rope over the widest street, a timed bridge of blue
   between two roofs, and a pipe down to the cistern. */
function w23l4(){
  const B=LevelBuilder(268,'bazaar');
  B.room(0,233).room(238,267,0,15,true);
  B.ground(0,20).ground(21,40,7).ground(46,60,8).ground(69,85,7).fill(86,2,87,15,HARD).ground(86,103).ground(125,150,8).ground(162,180,7).ground(193,207,7).ground(208,233);
  B.coins(5,3,3).row(8,5,'?M?').enemy('blob',14).stairs(16,4);
  /* up on the roofs, and the shadow comes after */
  B.sign(23,'A shadow is following you! Keep going!',7).enemy('shade',22,7,{until:84});
  B.coins(27,8,4).enemy('copycat',34,7).arc(40,8,6);
  B.row(50,11,'?M?').enemy('bazaarCobra',56,8);
  /* an awning down in the alley to bounce back up on; a held bounce reaches the rail and the second drop */
  B.row(64,3,'JJ').coinCol(64,6,2).drop(66,6).row(62,12,'====').drop(64,13).coins(62,13,1).coins(66,13,1);
  B.enemy('bazaarPot',74,7).row(77,11,'B?B');
  /* the door down into the courtyard, where the shadow cannot follow */
  B.sign(80,'Down through the door!',7).door(83,7,'b').door(90,2,'b');
  B.checkpoint(93).row(96,5,'?M?');
  /* a flying carpet on its rail, back up to the roofs */
  B.sign(99,'A flying carpet! Step on and hold tight.').cart(104,2,3,[[4,0],[9,6],[5,0]],5);
  B.coins(110,6,4).coins(116,11,4);
  B.warp(130,2,'in',false,8);
  /* for Pogo: a rail high over the roof */
  B.row(134,14,'==').coins(134,15,2).enemy('copycat',138,8);
  /* for Tumble: an attic with a cracked door */
  B.fill(141,9,145,11,HARD).clear(142,9,144,10).cracked(141,9,141,10).coinBox(142,9,144,10);
  /* a charmer's rope over the widest street; for Pip, coins far out beyond it */
  w23Charmer(B,155,15,5,0).coins(152,13,8);
  B.enemy('bazaarPot',168,7).enemy('blob',172,7);
  /* a timed bridge of blue between two roofs */
  B.sign(174,'A bridge for five seconds!',7).button(177,7,5).row(181,6,'UUUUUUUUUUUU').coins(183,8,8);
  B.warp(197,2,'out',true,7).enemy('bazaarCobra',203,7);
  B.goal(214);
  /* the cistern under the roofs: a pool to swim down into for the third drop */
  w23Hut(B,238,267,16);
  B.warp(240,2,'in',true).fill(243,2,259,5,HARD).clear(244,2,258,5).water(244,2,258,4).coins(246,3,3).drop(251,2).coins(254,3,3);
  B.row(261,6,'?L').warp(263,2,'out');
  return B.L;
}
/* 23-5: The Night Market. Lanterns on every post and string, and everything the bazaar has taught, one after another:
   awnings over the sinking sand, two Flapcarpets, the jeweller's hall with a red gate at its far end, a flying carpet
   on a long rail, two charmers' ropes, a choice of doors, and last the gauntlet before the great gate: three buttons
   on islands in the sand, blue bridges under red beams, and the red gate itself. */
function w23l5(){
  const B=LevelBuilder(300,'bazaar');
  B.room(0,265).room(270,299,0,15,true);
  B.ground(0,30).ground(51,65).ground(82,131).ground(163,174).ground(196,214).ground(222,224,3).ground(232,234,3).ground(235,265);
  B.coins(5,3,3).row(8,5,'?M?').enemy('blob',14).enemy('bazaarPot',20);
  /* awnings over the sand; the first drop over the middle one, and for Pip, coins far up */
  B.sign(25,'The night market! Bounce across on the awnings.');
  B.row(34,3,'JJ').row(40,4,'JJ').row(46,3,'JJ').coins(34,7,2).drop(40,8).coins(46,7,2).coins(35,13,12);
  B.enemy('bazaarCobra',56).enemy('copycat',61);
  /* two Flapcarpets over the sand */
  B.enemy('bazaarCarpet',70,4,{rx:1.5,sp:1}).enemy('bazaarCarpet',77,5,{rx:1.5,sp:1,phase:2});
  /* for Nutmeg: a Prickle guarding coins on a shelf */
  B.row(85,6,'HHHH').coins(85,7,2).enemy('prickle',87,7);
  /* the jeweller's hall, and a red gate at its far end */
  B.button(90,2,6).fill(93,10,112,15,HARD).laser(96,9,'d',7,0,0,{sw:'red'}).laser(101,9,'d',7,0,0,{sw:'red'}).laser(106,9,'d',7,0,0,{sw:'red'}).laser(111,9,'d',7,0,0,{sw:'red'});
  B.row(98,5,'?').row(103,5,'?').coins(97,3,3).coins(107,3,3).fill(113,2,113,15,RED);
  B.checkpoint(118).row(122,5,'?M?').enemy('bazaarPot',127);
  /* the long carpet rail over the sand; the second drop is on a shelf to jump to from the carpet as it climbs */
  B.cart(132,2,3,[[6,0],[6,4],[6,0],[6,-4],[4,0]],4.5).coins(140,7,3).row(146,9,'===').drop(147,10).enemy('swoop',152,10,{span:8});
  /* for Blorp: a lantern post on a block */
  B.row(166,5,'?H?').fill(167,6,167,13,HARD).coinCol(167,14,2);
  /* two charmers' ropes */
  w23Charmer(B,180,12,7,0); w23Charmer(B,189,12,7,1.6);
  /* a choice of doors: one on through the wall, one to the lantern-maker's loft */
  B.sign(197,'Two doors. Where do they go?').door(200,2,'e').door(204,2,'f').fill(206,2,207,15,HARD).door(209,2,'e').door(212,2,'g',true);
  /* the gauntlet: three buttons on islands, blue bridges under red beams, and the red gate */
  B.sign(210,'The last gauntlet. Press, run, press!').button(214,2,4);
  B.row(215,2,'UUUUUUU').button(223,3,4).row(225,2,'UUUUUUU').button(233,3,4).fill(238,2,238,15,RED);
  B.laser(218,10,'d',7,0,0,{sw:'red'}).laser(228,10,'d',7,0,0,{sw:'red'}).coins(216,5,5).coins(226,5,5);
  B.row(242,5,'?L?');
  B.goal(247);
  /* the lantern-maker's loft: lanterns of coins, a rail up high, and the third drop */
  w23Hut(B,270,299,16);
  B.door(272,2,'f',true).coinBox(276,3,279,5).row(282,2,'J').coinCol(282,5,3).row(284,9,'====').drop(286,10).coins(284,10,2).row(291,5,'?B?').door(296,2,'g');
  return B.L;
}

/* ---------- the island on the map ---------- */
defWorld({n:23,name:'Mirage Bazaar',theme:'bazaar',levels:[w23l1,w23l2,w23l3,w23l4,w23l5],
  map:{
    /* sandstone paving in two tones, with sand drifted over the low ground */
    ground:(h,p)=>[h<=1&&p<0.4?['#f0d49a','#e8c890']:p>0.75?['#e4c690','#dcbe88']:['#ecd2a0','#e2c896'],['#d8a868','#c8985a']],
    pond:['#9fe8f0','#3ab8c8','#1a7a8a'],
    scatter(M,c){ const r=c.r;
      if(r<0.08&&c.clear(2.2)) M.put(M.flora,w23dPalm(c.R),c.x,c.y,c.z,0.4,0.15);
      else if(r<0.15&&c.clear(1.4)) M.put(M.land,w23dStall(c.R),c.x,c.y,c.z,0.5);
      else if(r<0.26) M.put(M.land,w23dPot(w23Clay[(c.r2*w23Clay.length)|0],c.r2<0.4),c.x,c.y,c.z,0.9);
      else if(r<0.32) M.put(M.land,w23dSpice(w23Spices[(c.r2*w23Spices.length)|0]),c.x,c.y,c.z,0.8);
      else if(r<0.36) M.put(M.land,w23dBasket(),c.x,c.y,c.z,0.8);
      else if(r<0.39&&c.clear(1.6)){ M.put(M.land,w23dLampPost(),c.x,c.y,c.z,0.7); M.put(M.glow,w23dLampGlass().map(b=>b.slice(0,6).concat(['#ffc860'])),c.x,c.y,c.z,0.7); } },
    /* the domed gate of the bazaar with its great lantern, and carpets flying round it */
    landmark(M,x,y,z){ const k=1.1;
      M.put(M.land,w23Gate(),x,y,z,k); M.put(M.glow,w23GateGlass(),x,y,z,k);
      M.lamp(x,y+1.3,z+0.6,0xffc860,1.4,7);
      const cols=[['#b02a3a','#ffd24a'],['#2a4a8a','#ffd24a'],['#7a2a6a','#f4e4c0']];
      for(let i=0;i<3;i++){ const a=i/3*6.283+0.5, m=M.part(w23GateCarpet(cols[i][0],cols[i][1]),x+Math.cos(a)*1.6,y+2.6+i*0.5,z+Math.sin(a)*1.2+0.4,0.9); M.bob(m,0.18,1.2+i*0.3,0.15); }
      for(let i=0;i<6;i++){ const a=i/6*6.283+0.2, px=x+Math.cos(a)*1.5, pz=z+Math.sin(a)*1.3; if(pz<z-0.4) continue; M.put(M.land,w23dPot(w23Clay[i%6],i%2===0),px,y,pz,1); } }
  }});
