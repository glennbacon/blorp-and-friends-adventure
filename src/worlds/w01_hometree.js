/* ================= World 1: Hometree Hollow ================= */
/* Where Blorp and his friends live: a hollow of enormous old trees with a village of treehouses in them, plank
   walkways and rope bridges between the trunks, swings and ladders, round doors and lit windows, paper lanterns
   strung from tree to tree, washing lines, mailboxes, and a brook along the bottom. It is the first world, and the
   title screen's backdrop, so it teaches the game one thing at a time: running, jumping, blocks and stomping in 1-1
   (with one thing for each of the four friends), then ropes to swing on, the first swim and a pipe in 1-2, toadstools,
   springs, wall kicks and the ground pound in 1-3, strings of ropes over real drops in the canopy in 1-4, and a climb
   up the greatest tree of all to the friends' clubhouse in 1-5. Down in the hollow a fall lands in the brook, which
   can always be swum out of. The day goes by across the five levels: early morning, mid-morning, afternoon, golden
   hour, and a lantern-lit dusk. Its own creatures are Tapper the woodpecker, Nutjack the acorn bandit and Snoozle the
   sleepy caterpillar. */

/* ---------- the tune ---------- */
/* @song */
/* G major, a homely walking tune: a warm ocarina carries the melody, a plucked guitar rolls the chords, a little
   accordion puffs on the off-beats, a music box twinkles over the top, and a shaker, a wood block and a soft kick
   keep it strolling. The middle eight wanders off to C and A minor, like a walk down to the brook, and an A7 brings
   it home up the lane. */
SONGS.hometree=(()=>{
  const six='D5 - G5 - B5 - A5 G5  F#5 - A5 - D5 - . .  E5 - G5 - B5 - C6 B5  A5 - G5 - E5 - . .  D5 - G5 A5 B5 - D6 -  C6 - B5 A5 G5 - E5 -  ';
  const a1=six+'F#5 - A5 - D6 - C6 -  B5 - - - G5 - . .  ';
  const a2=six+'A5 - F#5 - E5 - F#5 -  G5 - - - - - . .  ';
  const b='E5 - - G5 C6 - B5 A5  B5 - - G5 D5 - . .  C6 - - A5 E5 - A5 B5  G5 - - E5 B4 - . .  E5 - G5 - C6 - E6 -  D6 - B5 - G5 - B5 -  A5 - C#6 - E6 - C#6 -  D6 - - - A5 - F#5 -  ';
  const lead=a1+a2+b+a2;
  const ch='G D Em C G C D G  G D Em C G C D G  C G Am Em C G A7 D  G D Em C G C D G';
  const d1='k . r w s . r . ', d2='k . r w s . k r ', fill='k . r w s s m l ';
  const eight=d1+d2+d1+d2+d1+d2+d1+fill;
  return song({key:'G major',bpm:112,ec:0.75,fb:0.26},
    [{w:'triangle',v:0.2,h:2,vib:14,vr:5.5,a:0.012,s:0.6,g:0.9,e:1,r:0.3,pan:-0.1},lead],
    [{w:'sawtooth',v:0.042,lp:[6,1.1],g:0.5,r:0.25,pan:0.3},musArp(ch,8,'1 5 8 5 3^ 5 8 5','G3')],
    [{w:'square',v:0.022,det:8,a:0.03,s:0.7,g:0.85,lp:[2.4,2.4],r:0.35,pan:-0.32},musChord(ch,8,'. . x - . . x -','G3')],
    [{w:'sine',v:0.05,h:4,g:0.3,r:0.5,e:1,pan:0.45},musArp(ch,8,'. . 5 . . 3^ . 8','G5')],
    [{w:'triangle',v:0.25,g:0.7},musArp(ch,8,'1 - . 5 8 - 5 .','G2')],
    [{dr:1,v:0.8},eight+eight+eight+eight]);
})();
/* @endsong */

/* ---------- small helpers ---------- */
const w01Walls=['#fff1d6','#cfe8ff','#d8f2c8','#ffd9c2','#f6d8ff'], w01Roofs=['#e0553e','#2fa3a0','#f08a2e','#7a62c8','#d8433a'];
const w01Paper=['#ff5a4a','#ffc83a','#3ec0d0','#ff8ac0','#8ad850'];
const w01Greens=['#5fb844','#6cc450','#57ad3e','#7ccf58'];

/* ---------- models (eighths of a tile unless they say otherwise) ---------- */
/* a little clump of toadstools: red caps with white spots */
function w01dToads(){ const b=[];
  for(const q of [[0,0,1],[2.6,-1.2,0.7],[-2.4,0.6,0.55]]){ const x=q[0],z=q[1],s=q[2];
    b.push([x-0.6*s,0,z-0.6*s,1.2*s,2.6*s,1.2*s,'#fff4e6'],[x-2*s,2.6*s,z-2*s,4*s,1.2*s,4*s,'#ff4a3a'],[x-1.4*s,3.8*s,z-1.4*s,2.8*s,0.7*s,2.8*s,'#ff5e4a'],
      [x-1.3*s,3*s,z+2*s,0.7*s,0.6*s,0.1,'#ffffff'],[x+0.5*s,3.1*s,z+2*s,0.6*s,0.6*s,0.1,'#ffffff'],[x-0.4*s,4.5*s,z-0.4*s,0.8*s,0.12,0.8*s,'#ffffff']); }
  return b; }
/* a fern, fronds every way */
function w01dFern(){ const g='#4fae4a',l='#6cc85a'; return [[-0.4,0,-0.4,0.8,4.6,0.8,g],[-4,1,-0.4,4,0.9,0.8,g],[0.2,1.6,-0.4,4,0.9,0.8,l],[-3,3,-0.4,3,0.8,0.8,l],[0.5,3.4,-0.4,3,0.8,0.8,g],
  [-1.8,4.4,-0.4,1.6,0.7,0.8,l],[0.6,4.8,-0.4,1.4,0.7,0.8,g],[-0.4,1.2,-3.6,0.8,0.8,3,g],[-0.4,2,0.4,0.8,0.8,3,l]]; }
/* a young tree: a stout trunk and a round crown, sometimes with blossom */
function w01dSapling(R){ const t='#7a5234', c=pick(R,w01Greens), h=8+R()*3;
  const b=[[-1.2,0,-1.2,2.4,h,2.4,t],[-1.8,0,-1.8,3.6,1,3.6,shade(t,0.85)],[0.8,h-2.4,-0.5,3,1,1,t],
    [-6,h-1,-5,12,5,10,c],[-7,h+1,-3.5,14,3,7,shade(c,0.88)],[-4.5,h+4,-4,9,3,8,shade(c,1.12)],[-2.5,h+7,-2.5,5,1.6,5,c],[-5,h+0.5,5,3,2.5,1,shade(c,1.1)],[1.5,h+2.5,4.2,3,2.5,1,shade(c,1.1)]];
  if(R()<0.4) for(const q of [[-3.6,h+3],[2.2,h+5.5],[0,h+1.5],[-1.4,h+6.5]]) b.push([q[0],q[1],5.1,1.1,1.1,0.4,'#ffb8d0']);
  return b; }
/* a mailbox on a post, its flag up */
function w01dMailbox(c){ const k='#8a5a32'; return [[-0.5,0,-0.5,1,5.5,1,k],[-1.8,5.5,-1.3,3.6,2,2.6,c],[-1.6,7.5,-1.3,3.2,0.6,2.6,c],[-1.1,8.1,-1.3,2.2,0.3,2.6,c],
  [1.8,5.7,-1.1,0.15,2.4,2.2,shade(c,0.8)],[1.95,6.6,-0.25,0.2,0.4,0.5,'#ffd23e'],[-0.3,6,1.3,0.3,3,0.3,'#ffd23e'],[-0.3,8.4,1.3,1.5,1,0.2,'#ffd23e'],[-1.2,8.1,-0.4,1.6,0.6,0.15,'#ffffff']]; }
/* a lantern on a crook */
function w01dLantern(){ const k='#4a3a30'; return [[-0.5,0,-0.5,1,11,1,k],[-0.5,10.4,-0.5,3.6,0.8,1,k],[2.4,9.4,-0.15,0.3,1,0.3,k],
  [1.4,9.2,-1.1,2.3,0.4,2.2,k],[1.7,6.8,-0.8,1.7,2.4,1.6,'#ffe6a0'],[1.5,6.5,-1,2.1,0.35,2,k],[2.45,6.8,-0.85,0.2,2.4,1.7,k],[-1.2,0,-1.2,2.4,0.6,2.4,k]]; }
/* a garden swing: the frame stands still, the seat hangs from the beam and swings */
function w01dSwingFrame(){ const w='#9a6a3c',d='#7a5232'; return [[-8.5,0,-0.6,1.1,13,1.2,w],[7.4,0,-0.6,1.1,13,1.2,w],[-9,12.6,-0.8,18,1.2,1.6,d],[-9.8,0,-0.8,2.6,0.7,1.6,d],[6.6,0,-0.8,2.6,0.7,1.6,d],
  [-8.3,9,-0.5,1.4,0.6,1,d],[6.9,9,-0.5,1.4,0.6,1,d]]; }
function w01dSwingSeat(){ return [[-3.4,-10,-0.15,0.3,10,0.3,'#e8d4a0'],[3.1,-10,-0.15,0.3,10,0.3,'#e8d4a0'],[-4,-10.6,-1.1,8,0.8,2.2,'#d8503a'],[-4,-10.7,1.1,8,0.3,0.1,'#ff8a6a']]; }
/* a washing line between two poles: a shirt, socks, a striped towel and some little trousers */
function w01dWash(R){ const k='#8a5a32', c=()=>pick(R,['#ff8ac0','#6cc0f0','#ffd23e','#9ae070','#ffffff','#c8a0ff']), c1=c(), c2=c(), c3=c(), c4=c();
  return [[-9,0,-0.5,1,10,1,k],[8,0,-0.5,1,10,1,k],[-8,9.2,-0.1,16,0.2,0.2,'#f4efe2'],
    [-6.6,6.2,-0.2,3,3,0.4,c1],[-7.3,8.2,-0.2,4.4,1,0.4,c1],[-5.5,8.6,0.21,0.8,0.6,0.05,shade(c1,0.85)],
    [-2.6,6.8,-0.2,0.9,2.4,0.4,c2],[-2.6,6.8,-0.2,1.6,0.8,0.4,c2],[-1.2,7,-0.2,0.9,2.2,0.4,c2],[-1.2,7,-0.2,1.6,0.8,0.4,c2],
    [0.6,5.4,-0.2,3,3.8,0.4,c3],[0.6,6.4,0.21,3,0.5,0.05,'#ffffff'],[0.6,7.6,0.21,3,0.5,0.05,'#ffffff'],
    [4.4,5.8,-0.2,1.1,3.4,0.4,c4],[5.9,5.8,-0.2,1.1,3.4,0.4,c4],[4.4,8,-0.2,2.6,1.2,0.4,c4],
    [-5.4,9,-0.3,0.4,0.8,0.6,'#ffe14d'],[-2,9,-0.3,0.4,0.8,0.6,'#ff4f6b'],[1.9,9,-0.3,0.4,0.8,0.6,'#ffe14d'],[5.4,9,-0.3,0.4,0.8,0.6,'#ff4f6b']]; }
/* firewood stacked end-on */
function w01dLogs(){ const b=[]; for(const q of [[-3,0],[-0.3,0],[2.4,0],[-1.6,2.5],[1.1,2.5]]){ const x=q[0],y=q[1];
    b.push([x,y,-2,2.6,2.6,4,'#9a6a3c'],[x+0.4,y+0.4,2.02,1.8,1.8,0.1,'#e8c08a'],[x+1,y+1,2.1,0.6,0.6,0.05,'#c89a5a']); } return b; }
/* mossy stones by the brook */
function w01dStones(){ return [[-2.4,0,-1.6,3,1.6,2.6,'#a8a89a'],[0.4,0,-1,2.2,1.2,2,'#b8b8a8'],[-2.2,1.6,-1.4,2.4,0.4,2.2,'#7cc050'],[0.6,1.2,-0.8,1.2,0.3,1.4,'#8ad85e']]; }
/* a tiny toadstool for the lip in front of the lane */
function w01dTiny(){ return [[-0.3,0,-0.3,0.6,1.2,0.6,'#fff4e6'],[-1,1.2,-1,2,0.6,2,'#ff4a3a'],[-0.3,1.6,0.95,0.5,0.3,0.1,'#ffffff']]; }

/* far away, in whole tiles: a giant trunk, a treehouse on its deck, and a crown of leaves */
function w01fTrunk(w,h,R){ const b0='#7a5234', d='#5e3e26', l='#946642', m='#6cb84a', f=w*0.45, b=[[-w/2,0,-f,w,h,w*0.9,b0]];
  for(let x=-w/2+0.5;x<w/2-0.3;x+=0.8+R()*0.9) b.push([x,0,f,0.3,h,0.1,R()<0.5?d:l]);
  b.push([-w/2-1.5,0,-f*0.6,1.7,1.4,f*1.2,b0],[-w/2-0.8,1.4,-f*0.6,1,1.4,f*1.2,b0],[w/2-0.2,0,-f*0.6,1.8,1.2,f*1.2,b0],[w/2-0.2,1.2,-f*0.6,0.9,1.2,f*1.2,b0],[-f*0.4,0,f-0.2,w*0.4,0.9,1.4,b0]);
  b.push([-w/2-0.05,0,f-0.6,w*0.5,0.6+R()*0.8,0.7,m],[-w/2-1.55,1.3,-f*0.6,1.8,0.3,f*1.2,m]);
  const ky=3+R()*(h*0.3); b.push([-0.5+R()*1,ky,f+0.02,0.9,1.2,0.08,'#3a2414'],[-0.7+R()*1,ky-0.2,f+0.02,1.3,0.2,0.1,d]);
  return b; }
function w01fHouse(wall,roof){ const k='#6a4428', d='#a8743e', wn='#ffe6a0', fr='#ffffff', b=[
  [-3.6,0,-2.6,7.2,0.35,5.2,d],[-3.6,0.35,2.5,0.25,0.9,0.12,k],[3.35,0.35,2.5,0.25,0.9,0.12,k],[-3.6,1.15,2.5,7.2,0.15,0.12,k],[-1.6,0.35,2.5,0.2,0.8,0.12,k],[1.4,0.35,2.5,0.2,0.8,0.12,k],
  [-2.4,0.35,-2,4.8,3,3.6,wall],[-2.45,0.35,1.55,4.9,0.3,0.1,shade(wall,0.85)],
  [-2.9,3.35,-2.3,5.8,0.5,4.2,roof],[-2.4,3.85,-2.3,4.8,0.5,4.2,roof],[-1.8,4.35,-2.3,3.6,0.5,4.2,shade(roof,1.1)],[-1.1,4.85,-2.3,2.2,0.45,4.2,roof],[-0.4,5.3,-2.3,0.8,0.35,4.2,shade(roof,0.9)],
  [1.2,4,-0.8,0.6,1.5,0.6,'#b06a4a'],[1.1,5.5,-0.9,0.8,0.2,0.8,'#8a4a32'],
  [-0.55,0.35,1.62,1.1,1.5,0.1,'#7a4a2a'],[-0.4,1.85,1.62,0.8,0.25,0.1,'#7a4a2a'],[0.25,1,1.72,0.15,0.15,0.06,'#ffd23e'],
  [-2,1.55,1.62,0.9,0.9,0.08,fr],[-1.9,1.65,1.66,0.7,0.7,0.06,wn],[1.1,1.55,1.62,0.9,0.9,0.08,fr],[1.2,1.65,1.66,0.7,0.7,0.06,wn],
  [-3.3,-1.6,-0.3,0.3,1.6,0.3,k],[3,-1.6,-0.3,0.3,1.6,0.3,k],[-2.6,-0.8,-0.3,0.8,0.25,0.3,k],[2.1,-0.8,-0.3,0.8,0.25,0.3,k]];
  return b; }
function w01fHouseGlow(){ return [[-1.9,1.65,1.67,0.7,0.7,0.06,'#ffd27a'],[1.2,1.65,1.67,0.7,0.7,0.06,'#ffd27a'],[-0.45,0.45,1.68,0.9,1.2,0.04,'#ffb050']]; }
function w01fCrown(R,s){ const c=pick(R,w01Greens), l=shade(c,1.14), d=shade(c,0.84);
  return [[-10*s,0,-8*s,20*s,5*s,16*s,c],[-13*s,2*s,-6*s,26*s,4*s,12*s,d],[-8*s,5*s,-7*s,16*s,4*s,14*s,l],[-5*s,8*s,-4*s,10*s,2.5*s,8*s,c],[-7*s,-1.2*s,-5*s,6*s,1.4*s,10*s,d],[2*s,-1.6*s,-5*s,7*s,1.8*s,10*s,d]]; }

/* the great Hometree, for the map: a huge trunk with roots, a treehouse on each side, a ladder, and a crown */
function w01mHT(){ const t='#7a5234', d='#5e3e26', b=[[-4.5,0,-4,9,30,8,t],[-7,0,-3,3,3,6,t],[4,0,-3,3,2.4,6,t],[-2,0,3.4,4,1.6,2.4,t],[-1,22,4,2,0.4,0.2,d]];
  for(let x=-4;x<4;x+=1.6) b.push([x,0,4.02,0.4,30,0.1,d]);
  b.push([4.5,17,-1,8,1.6,2,t],[-12.5,12,-1,8,1.6,2,t]);
  /* the houses: on the right bough up high, on the left bough lower down */
  const house=(x,y,wall,roof)=>{ b.push([x-4,y-0.6,-3,8,0.6,6,'#a8743e'],[x-3,y,-2.4,6,4,4.8,wall],[x-3.6,y+4,-2.8,7.2,1,5.6,roof],[x-2.6,y+5,-2.8,5.2,1,5.6,roof],[x-1.4,y+6,-2.8,2.8,0.9,5.6,roof],
    [x-0.7,y,2.42,1.4,2.4,0.1,'#7a4a2a'],[x+1.4,y+5,-0.8,0.8,2,0.8,'#b06a4a']); };
  house(9,18.6,'#fff1d6','#e0553e'); house(-9.5,13.6,'#cfe8ff','#2fa3a0');
  for(let y=1;y<13;y+=1.5) b.push([-3,y,4.1,2,0.3,0.2,'#c89a5a']); b.push([-3,0,4.1,0.3,13.6,0.2,'#c89a5a'],[-1.3,0,4.1,0.3,13.6,0.2,'#c89a5a']);
  return b; }
function w01mHTCrown(){ const g='#5fb844', l='#7ccf58', d='#4a9a38'; return [[-16,28,-10,32,7,20,g],[-19,32,-8,38,6,16,d],[-13,36,-9,26,6,18,l],[-8,41,-6,16,4,12,g],[-18,27,6,6,3,2,l],[10,30,6,6,3,2,l],[-4,38,8,5,3,2,shade(l,1.1)]]; }
function w01mHTGlow(){ return [[10.2,20.2,2.45,1.2,1.2,0.1,'#ffd27a'],[6.6,20.2,2.45,1.2,1.2,0.1,'#ffd27a'],[-8,15.2,2.45,1.2,1.2,0.1,'#ffd27a'],[-11.6,15.2,2.45,1.2,1.2,0.1,'#ffd27a']]; }

/* ---------- the world's own creatures' models (eighths, facing +x, feet at 0) ---------- */
/* Tapper the woodpecker: black and white with a red cap; his head is a piece of its own so it can peck */
function w01mPeckerBody(){ const k='#3a3a5a', w='#f6f2ea', y='#ffb43a'; return [[-2.8,1.4,-1.9,5.2,4.2,3.8,k],[-1.2,1.6,1.9,3.4,3.2,0.3,w],[-2.9,3.4,1.92,2.4,0.6,0.1,w],[-2.9,3.4,-2.02,2.4,0.6,0.1,w],
  [-5,2,-1,2.4,1.2,2,k],[-6.2,1.6,-0.8,1.4,1,1.6,shade(k,0.8)],[-0.2,0,-1.1,0.6,1.5,0.6,y],[-0.2,0,0.5,0.6,1.5,0.6,y],[-0.2,0,-1.3,1.6,0.4,1,y],[-0.2,0,0.3,1.6,0.4,1,y]]; }
function w01mPeckerHead(){ const k='#3a3a5a', r='#e8403a'; return [[-1.4,0,-1.6,3.4,3.2,3.2,k],[-1.2,2.6,-1.4,3,1.2,2.8,r],[-2.2,3.2,-0.6,1.6,1,1.2,r],[0.3,0.4,1.6,1.7,1.1,0.12,'#f6f2ea'],[0.3,0.4,-1.72,1.7,1.1,0.12,'#f6f2ea'],
  [0.9,1.6,1.61,1,1,0.2,'#ffffff'],[1.4,1.7,1.78,0.5,0.65,0.15,INK],[0.9,1.6,-1.81,1,1,0.2,'#ffffff'],[1.4,1.7,-1.93,0.5,0.65,0.15,INK],
  [2,0.9,-0.4,2.4,0.8,0.8,'#ffc83a'],[2,0.9,-0.4,1.3,0.4,0.8,'#e89a20'],[0.5,0.85,1.74,0.6,0.4,0.1,'#ff9ab0']]; }
/* Nutjack the acorn bandit: a plump masked dormouse with a great bushy tail */
function w01mBandit(){ const c='#a88a6a', l='#f0dcc0', d='#8a6a4a', k='#2c2447'; return [[-2.4,0,-2,4.8,4.4,4,c],[-1.2,0.4,2,2.6,3,0.2,l],[-2,4.2,-1.8,4,3.4,3.6,c],
  [-2.2,7.2,-1.7,1.5,1.5,0.9,'#c8a888'],[-2.2,7.2,0.8,1.5,1.5,0.9,'#c8a888'],[-1.9,7.6,0.95,0.9,0.8,0.8,'#ffb8c8'],
  [-2.05,5.4,1.82,4.1,1,0.1,k],[-1.2,5.6,1.94,0.8,0.6,0.08,'#ffffff'],[0.7,5.6,1.94,0.8,0.6,0.08,'#ffffff'],[-0.95,5.7,2,0.4,0.4,0.06,k],[0.95,5.7,2,0.4,0.4,0.06,k],
  [1.9,4.7,-0.3,0.7,0.7,0.6,'#ff8a9a'],[-0.6,4.4,1.82,1.6,0.3,0.1,'#6a4a3a'],
  [-4.6,0.4,-1,2.2,5,2,d],[-5.2,4.8,-1,2.4,2,2,c],[-4.4,6.4,-1,1.6,1,2,l],[-1.8,0,1,1.4,0.6,1.4,'#e8c8a8'],[0.6,0,1,1.4,0.6,1.4,'#e8c8a8'],
  [-2.45,2.2,-2.05,4.9,0.6,4.1,'#d8503a'],[2,2,-0.5,1,1.4,1,'#d8503a']]; }
/* an acorn */
function w01mAcorn(){ return [[-1.7,-1.8,-1.7,3.4,2.8,3.4,'#c8843a'],[-1.2,-2.4,-1.2,2.4,0.6,2.4,'#b0702a'],[-2,0.9,-2,4,1.2,4,'#7a5232'],[-0.3,2.1,-0.3,0.6,0.9,0.6,'#5a3a22'],[-1.2,-1,1.72,0.8,1,0.08,'#ffd8a0']]; }
/* Snoozle the sleepy caterpillar: green segments with yellow spots, eyes shut (a second pair, open, for when he is bounced on) */
function w01mCaterpillar(){ const b=[], c=['#8ad850','#7acc44'];
  for(let i=0;i<5;i++){ const x=-7.4+i*2.8, h=4.2-Math.abs(i-2)*0.25;
    b.push([x,0.6,-2,2.8,h,4,c[i%2]],[x+0.8,0.6+h,-0.6,1.2,0.4,1.2,'#ffd84a'],[x+0.4,2,2.01,0.9,0.9,0.1,'#ffd84a'],[x+0.6,0,-1.6,0.8,0.7,0.8,'#4a8a30'],[x+0.6,0,0.8,0.8,0.7,0.8,'#4a8a30']); }
  b.push([6.2,0.6,-2.4,3.4,5,4.8,'#9ae060'],[6.8,0.6,2.4,2.6,0.9,0.1,'#7acc44'],[8.2,2.2,2.41,0.9,0.4,0.1,'#ff9ab0'],
    [7.2,5.6,-1.2,0.3,1.6,0.3,'#4a8a30'],[7.2,5.6,0.8,0.3,1.6,0.3,'#4a8a30'],[7,7.1,-1.4,0.7,0.7,0.7,'#ffd84a'],[7,7.1,0.6,0.7,0.7,0.7,'#ffd84a']);
  return b; }
function w01mCatShut(){ return [[6.9,3.4,2.42,1.1,0.25,0.1,INK],[8.5,3.4,2.42,0.9,0.25,0.1,INK]]; }
function w01mCatOpen(){ return [[6.8,3,2.42,1.2,1.2,0.12,'#ffffff'],[7.2,3.2,2.52,0.6,0.7,0.1,INK],[8.3,3,2.42,1.1,1.2,0.12,'#ffffff'],[8.6,3.2,2.52,0.6,0.7,0.1,INK]]; }

/* the one-way ledges are plank walkways with a lip of moss */
SEMI_LOOKS.hometreeWalk=function(g,part){
  PX(g,'#c08a52',0,0,16,16); PX(g,'#dcaa6e',0,0,16,1);
  if(part===0){ for(let y=0;y<16;y+=4){ PX(g,'#8a5e34',0,y+3,16,1); PX(g,'#d8a466',(y*3)%16,y+1,3,1); } return; }
  PX(g,'#7cc050',0,0,16,1); for(let x=0;x<16;x+=3) PX(g,'#5fa83e',x,1,2,1); PX(g,'#8a5e34',0,7,16,1); PX(g,'#8a5e34',5,0,1,8); PX(g,'#8a5e34',11,0,1,8); PX(g,'#3a3a4a',2,4); PX(g,'#3a3a4a',8,4); PX(g,'#3a3a4a',13,4);
  if(part===2){ PX(g,INK,6,3,1,2); PX(g,INK,9,3,1,2); PX(g,'#ffb3c7',4,5,2,1); PX(g,'#ffb3c7',10,5,2,1); } };
SEMI_UNDER.hometreeWalk='#8a5e34';

/* ---------- the world's own creatures ---------- */
/* Tapper the woodpecker. He hops along his patch in little skips, and every fourth hop he stops to drum on the ground
   for a moment. He turns round at walls and before the edge of anything. Stomp him whenever you like. */
defEnemy('hometreePecker',{w:0.8,h:0.95,stomp:true,
  init(e){ e.dir=-1; e.wait=0.3+Math.random()*0.5; e.hops=0; e.peck=0; },
  mesh(){ const g=new T.Group(), u=g.userData; u.body=vmesh('w01PeckerBody',w01mPeckerBody); u.head=vmesh('w01PeckerHead',w01mPeckerHead); u.head.position.set(1.2*S8,5.2*S8,0); g.add(u.body,u.head); return g; },
  tick(e,dt){
    if(e.onGround){ e.vx=0;
      if(e.peck>0) e.peck-=dt;
      else { e.wait-=dt;
        if(e.wait<=0){ const ax=Math.floor(e.x+e.dir*1.1), ay=Math.floor(e.y-0.5), ax2=Math.floor(e.x+e.dir*0.7);
          if((!solidAt(ax,ay)&&!semiAt(ax,ay))||solidAt(ax2,Math.floor(e.y+0.3))) e.dir=-e.dir;
          e.vy=6; e.vx=e.dir*2.4; e.onGround=false; e.wait=0.16; e.hops++; if(e.hops>=4){ e.hops=0; e.peck=1.1; } } } }
    const v=e.vx; if(walk(e,dt)&&v) e.dir=-e.dir; },
  anim(e,m,dt,time){ m.scale.x=e.dir; const u=m.userData; u.head.rotation.z=e.peck>0?-Math.max(0,Math.sin(time*24))*0.55:Math.sin(time*3+e.x)*0.05; m.rotation.z=e.onGround?0:0.1; }});

/* Nutjack the acorn bandit. He sits up on a branch with an acorn in his paws. When the hero comes along beneath him he
   lifts it over his head and shakes it (that is the warning), then drops it at where the hero was. He is soft: a stomp
   from above, or a shell, or anything else, sends him off. */
defEnemy('hometreeBandit',{w:0.8,h:0.85,stomp:true,
  init(e){ e.cool=0.8+Math.random()*0.6; e.tell=0; e.face=-1; },
  mesh(){ const g=new T.Group(), u=g.userData; u.body=vmesh('w01Bandit',w01mBandit); u.nut=vmesh('w01Acorn',w01mAcorn); u.nut.scale.setScalar(0.8); u.nut.position.set(1.8*S8,3.2*S8,0.4*S8); g.add(u.body,u.nut); return g; },
  tick(e,dt){ const p=player; e.vx=0; walk(e,dt); e.cool-=dt;
    if(e.tell>0){ e.tell-=dt;
      if(e.tell<=0){ const dy=Math.max(1,e.y+0.8-(p.y+0.4)), t=Math.sqrt(2*dy/22), vx=clamp((p.x-e.x)/t,-3,3);
        if(onScreen(e,2)){ soundAt(e.x); sfx.bump(); }
        throwAt(e.x+e.face*0.2,e.y+0.9,vx,1.5,w01mAcorn,'w01AcornFly',{g:22,r:0.3,col:'#c8843a'}); e.cool=2.6; } }
    else if(e.cool<=0&&!p.dead&&e.onGround&&p.y<e.y-1.5&&Math.abs(p.x-e.x)<4.5){ e.tell=0.6; e.face=p.x<e.x?-1:1; } },
  anim(e,m,dt,time){ const u=m.userData; m.scale.x=e.face;
    u.nut.visible=e.cool<2.1||e.tell>0;
    if(e.tell>0){ u.nut.position.set((0.4+Math.sin(time*30)*0.3)*S8,8.6*S8,0.4*S8); m.rotation.z=Math.sin(time*30)*0.06; }
    else { u.nut.position.set(1.8*S8,3.2*S8,0.4*S8); m.rotation.z=0; m.scale.y=1+Math.sin(time*2.4+e.x)*0.03; } }});

/* Snoozle the sleepy caterpillar. He inches to and fro, fast asleep, and nothing about him hurts. Land on him and he
   bounces you up higher than a jump (hold jump for more); he opens his eyes for a moment, and dozes off again. */
defEnemy('hometreeCaterpillar',{w:1.9,h:0.72,heavy:true,fireproof:true,noFreeze:true,bouncy:true,harmless:true,
  init(e,d){ e.ox=d.x; e.leash=d.leash||3; e.vx=-0.5; e.wake=0; },
  mesh(){ const g=new T.Group(), u=g.userData; u.body=vmesh('w01Caterpillar',w01mCaterpillar); u.shut=vmesh('w01CatShut',w01mCatShut); u.open=vmesh('w01CatOpen',w01mCatOpen); g.add(u.body,u.shut,u.open); return g; },
  tick(e,dt){ if(e.wake>0){ e.wake-=dt; return; }
    if(ledgeAhead(e)||(e.x<e.ox-e.leash&&e.vx<0)||(e.x>e.ox+e.leash&&e.vx>0)) e.vx=-e.vx;
    walk(e,dt); },
  bounced(e){ e.wake=1.1; player.vy=17.5; if(onScreen(e,2)){ soundAt(e.x); sfx.spring(); } },
  anim(e,m,dt,time){ const u=m.userData; m.scale.x=e.vx>0?1:-1; u.open.visible=e.wake>0; u.shut.visible=!(e.wake>0);
    m.scale.y=e.wake>0.8?0.7+(1.1-e.wake)*1:1+Math.sin(time*3+e.ox)*0.06; }});

/* ---------- the theme ---------- */
THEMES.hometree={ music:'hometree', air:'birds',
  /* early morning: a pale sky warming at the bottom, the sun low through the trunks */
  sky:['#6aa8ec','#c4e2ff','#ffe4c4'], skyMid:0.5, glowCol:0xffe0b0, sunGlow:0.9, cloud:0.35, cloudCol:'#fff4ec', cloudShade:'#e8d0d8', cloudY:0.78, spokes:0.25,
  fog:0xeee6dc, fogNear:18, fogFar:140,
  hemiSky:0xfff8ee, hemiGround:0xc8dca8, hemiI:0.62, sunI:0.72, sunCol:0xffecd0, sunDir:[-0.6,0.6,0.5],
  top:'#7ccc52', topS:['#8ad85e','#6cc048','#84d45a','#a0e070'], dirt:'#8a5a38', dirtS:['#7a4e30','#9a6a44','#6e4428'], cap:'#7ccc52', capL:'#b4ec86', capD:'#4e9a36',
  brick:['#c86a3c','#8a4026','#f0a070'], hard:['#c8955a','#ecc48c','#8a5e34'], pipe:['#9a6a3c','#d8a86c','#5e3e22','#2e1e10'],
  semi:'hometreeWalk', plat:['#d8a868','#7a5234'], dust:'#fff4dc', back:-6, fringe:['#8ad85e','#6cc048','#ffe14d','#ffffff','#ff8ac0','#a0e070'],
  liquid:{kind:'water',a:'#4cb0d8',b:'#e6fbff',op:0.82,glint:'#ffffff'}, pool:{kind:'water',a:'#58bce0',b:'#eafcff',op:0.6},
  bounce:{kind:'cap',cols:['#ff4a3a','#ff8a7a','#c8302a']}, bounceCol:'#ffd0c8', crack:['#d8ccb0','#f0e6d0','#a89878'],
  rope:['#dcc08a','#b0904f','#e0553e'], heapCol:'#8a5a38',
  disc:['#ffe08a','#fff6d0','#f0a040'], discX:-1, bloom:0.9, hi:0.14, rays:0.45, sat:1.08, grade:{shadow:[0.97,0.97,1.05],high:[1.05,1.02,0.96]},
  looks:[null,
    /* 1-2: mid-morning, a clear blue sky over the brook */
    {sky:['#4a9cf0','#b6dcff','#f2f8ff'],fog:0xeaf4f4,cloud:0.5,cloudCol:'#ffffff',cloudShade:'#d6e4f4',sunCol:0xfff6e6,sunDir:[-0.35,0.8,0.5],disc:['#ffe14d','#fff3a0','#e8a018'],discX:0,rays:0.35,
      glowCol:0xfff1c8,grade:{shadow:[0.97,0.97,1.05],high:[1.04,1.02,0.97]}},
    /* 1-3: afternoon, deeper blue and a warm haze */
    {sky:['#3a82dc','#a2cff8','#fff0c8'],fog:0xf2ecd8,cloud:0.4,cloudCol:'#ffffff',cloudShade:'#d8e0f0',sunCol:0xfff0d0,sunDir:[0.5,0.66,0.5],disc:['#ffe14d','#fff3a0','#e8a018'],discX:1,
      grade:{shadow:[0.97,0.96,1.04],high:[1.05,1.02,0.95]}},
    /* 1-4: golden hour up in the canopy: long amber light and the boughs dark with bark */
    {sky:['#5f86d0','#ffc68a','#ffe9a8'],fog:0xffdcb0,sunCol:0xffd08a,hemiSky:0xffe6c0,hemiGround:0xd8c890,glowCol:0xffb060,sunGlow:1,sunDir:[0.72,0.42,0.5],disc:['#ffb03a','#ffe08a','#c8620f'],discX:1,
      cloud:0.5,cloudCol:'#ffe6c4',cloudShade:'#f0a080',rays:0.55,dirt:'#7a5234',dirtS:['#6a4428','#8a5e3a','#5e3c24'],grade:{shadow:[1.0,0.94,1.02],high:[1.08,1.0,0.9]}},
    /* 1-5: dusk, lanterns lit all over the hollow, the first stars and fireflies (lit, but not dark) */
    {sky:['#2c3474','#7a5aa0','#ff9a7a'],fog:0xa888b0,sunCol:0xd6b8ff,hemiSky:0xe6d6ff,hemiGround:0x9a88b8,hemiI:0.56,sunI:0.52,glowCol:0xffc0a0,sunDir:[-0.6,0.5,0.5],stars:0.6,shoot:1,sunGlow:0.5,
      disc:['#fff6e0','#fffdf2','#c9b8e0'],discX:-1,cloud:0.3,cloudCol:'#c9a8e0',cloudShade:'#7a5aa0',rays:0.15,air:'crickets',lit:true,
      liquid:{kind:'water',a:'#3a4fa8',b:'#ffc2e6',op:0.84},grade:{shadow:[0.92,0.94,1.12],high:[1.06,1.0,1.0]}}],

  /* The far view: the mossy floor of the hollow running back to the brook, a washing line or two along its bank, then
     the great trunks in three rows, the nearest with treehouses on their decks, rope bridges from deck to deck,
     ladders, and paper lanterns strung low between them; a ceiling of leaves overhead with creepers hanging from it and
     shafts of light coming through, and falling leaves. Up in the canopy (S.L.high) the floor is far below. Inside the
     Hometree (S.L.hometree) the lane climbs in front of the inside of the trunk and then out among its leaves. */
  scenery(S,R){
    const W=S.W, H=S.H, far=S.far, soft=S.soft, gf=S.glowFar, lit=!!TH.lit, Lv=S.L, lo=Lv.high?-16:0, cy=Math.max(17,H-11);
    const lantern=(x,y,z,c)=>{ far.push([x-0.12,y+0.42,z-0.12,0.24,0.12,0.24,'#4a3a30']); (lit?gf:far).push([x-0.28,y-0.1,z-0.28,0.56,0.52,0.56,lit?mixc(c,'#ffe0a0',0.4):c]); far.push([x-0.18,y-0.2,z-0.18,0.36,0.1,0.36,'#4a3a30']); };
    /* the floor of the hollow, the brook and its far bank */
    for(let x=-80;x<W+80;x+=16){ far.push([x,lo-8,-12.2,16.05,9.75,6.4,x%32?'#74c04c':'#70ba48'],[x,lo-8,-15.4,16.05,9.3,3.2,lit?'#3a5aa8':'#4cb0d8'],[x,lo-8,-90,16.05,9.8,74.6,x%32?'#62ae44':'#5ea842']);
      for(let k=0;k<3;k++) soft.push([x+R()*14,lo+1.31,-15.2+R()*2.8,1+R()*2,0.02,0.12,lit?'#ffd0a0':'#e6fbff']);
      for(let k=0;k<2;k++){ const sx=x+R()*16; far.push([sx,lo+1.2,-12.6-R()*0.4,0.8+R()*0.8,0.5+R()*0.3,0.7,'#a8a89a']); } }
    /* washing lines on the bank */
    for(let x=6+R()*20;x<W+20;x+=40+R()*40){ const z=-13.8, y=lo+1.75; far.push([x,y,z,0.15,2.4,0.15,'#8a5a32'],[x+6,y,z,0.15,2.4,0.15,'#8a5a32']);
      for(let i=0;i<10;i++){ const u=i/10, sy=y+2.25-Math.sin(u*Math.PI)*0.35; far.push([x+u*6,sy,z+0.05,0.62,0.05,0.05,'#f4efe2']); if(i>0&&i<9&&R()<0.75) far.push([x+u*6+0.05,sy-0.7-R()*0.3,z,0.45,0.7,0.1,pick(R,['#ff8ac0','#6cc0f0','#ffd23e','#9ae070','#ffffff','#c8a0ff'])]); } }
    /* the great trunks: a near row with the houses, a middle row, and a far row going blue in the haze */
    const near=[];
    for(let x=12+R()*3;x<W+40;x+=24+R()*14) near.push({x,z:-19-R()*4,w:5+R()*2.5});
    for(const t of near){ put(far,w01fTrunk(t.w,cy+8-lo,R),t.x,lo,t.z); put(far,w01fCrown(R,1),t.x,cy+R()*2,t.z); }
    for(let x=-30+R()*10;x<W+60;x+=16+R()*12){ const z=-34-R()*10, w=4+R()*2.5; put(far,w01fTrunk(w,cy+10-lo,R),x,lo,z); put(far,w01fCrown(R,1.2),x,cy+2+R()*3,z);
      if(R()<0.35){ const hy=lo+5+R()*6; put(far,scaled(w01fHouse(pick(R,w01Walls),pick(R,w01Roofs)),0.8),x+(R()-0.5)*1.5,hy,z+w*0.45+2.2); if(lit) put(gf,scaled(w01fHouseGlow(),0.8),x,hy,z+w*0.45+2.2); } }
    for(let x=-50+R()*10;x<W+60;x+=11+R()*9){ const z=-60-R()*16, w=3+R()*2; put(far,w01fTrunk(w,cy+14-lo,R),x,lo,z); put(far,w01fCrown(R,1.3),x,cy+4+R()*4,z); }
    /* the far sides of the hollow, and a leafy roof across the back */
    for(let x=-90;x<W+90;x+=26+R()*22) hill(far,x,10+R()*8,-96-R()*10,34+R()*20,pick(R,['#5a9a50','#629e58','#56944c']),R,false);
    /* treehouses on the near trunks, rope bridges from deck to deck, ladders, and lanterns strung low */
    near.forEach((t,i)=>{ const f=t.w*0.45; t.hy=-1;
      if(R()<0.75||i===0){ const hy=lo+6+R()*4, hz=t.z+f+2.6, hx=t.x+(R()-0.5)*1.6; t.hy=hy; t.hz=hz;
        put(far,w01fHouse(pick(R,w01Walls),pick(R,w01Roofs)),hx,hy,hz); if(lit) put(gf,w01fHouseGlow(),hx,hy,hz);
        for(let y=lo+0.3;y<hy-0.3;y+=0.6) far.push([hx-2.8,y,hz+2.4,0.9,0.12,0.12,'#c89a5a']); far.push([hx-2.85,lo,hz+2.38,0.12,hy-lo,0.14,'#c89a5a'],[hx-2.0,lo,hz+2.38,0.12,hy-lo,0.14,'#c89a5a']); } });
    for(let i=0;i+1<near.length;i++){ const a=near[i], b=near[i+1];
      if(a.hy>0&&b.hy>0){ const x0=a.x+3.6, x1=b.x-3.6, z=(a.hz+b.hz)/2-1.2, n=Math.max(2,Math.round((x1-x0)/0.6));
        for(let k=0;k<=n;k++){ const u=k/n, y=a.hy+(b.hy-a.hy)*u-Math.sin(u*Math.PI)*1.2; far.push([x0+u*(x1-x0),y,z-0.6,0.42,0.12,1.2,k%3?'#b8844a':'#a07040'],[x0+u*(x1-x0),y+0.9,z+0.55,0.62,0.06,0.06,'#dcc08a'],[x0+u*(x1-x0),y+0.9,z-0.62,0.62,0.06,0.06,'#dcc08a']);
          if(k%3===0) far.push([x0+u*(x1-x0),y,z+0.55,0.06,0.9,0.06,'#dcc08a']); } }
      /* paper lanterns on a string, low between the trunks */
      { const x0=a.x+a.w/2, x1=b.x-b.w/2, z=Math.max(a.z,b.z)+1.5, y0=lo+5.2+R()*1.2, n=Math.round((x1-x0)/0.5);
        for(let k=0;k<n;k++){ const u=k/n, y=y0-Math.sin(u*Math.PI)*1.3; far.push([x0+u*(x1-x0),y,z,0.52,0.04,0.04,'#4a3a30']); if(k%3===1) lantern(x0+u*(x1-x0),y-0.55,z,w01Paper[(k/3|0)%5]); } } }
    /* creepers hanging from the leaves */
    for(let x=-20;x<W+20;x+=2+R()*5){ const z=-16-R()*30, len=2+R()*6; far.push([x,cy-len,z,0.14,len+0.5,0.14,pick(R,['#4e9a36','#5fb844','#3e8a2e'])]); if(R()<0.4) far.push([x-0.25,cy-len-0.3,z-0.1,0.6,0.4,0.3,'#6cc450']); }
    /* inside the Hometree: the inside of the trunk behind the lane, with growth rings, shelves, round windows and lanterns;
       above it the bark outside, great boughs, and the leaves round the clubhouse at the top */
    if(Lv.hometree){ const top=Lv.inside||30, cx=W/2;
      for(let y=0;y<top;y+=1) far.push([-6,y,-3.6,W+12,1,1.2,y%3?(y%2?'#6a4630':'#704a32'):'#5e3e28']);
      for(let x=-4;x<W+4;x+=3+R()*3) far.push([x,0,-2.5,0.18,top,0.1,'#5a3a24']);
      for(let k=0;k<6;k++){ const wx=4+R()*(W-8), wy=4+k*(top-6)/6+R()*2; far.push([wx-1,wy-1,-2.45,2,2,0.1,'#3a2414']); (lit?gf:far).push([wx-0.8,wy-0.8,-2.4,1.6,1.6,0.05,lit?'#7a6ab8':'#bfe0ff']); far.push([wx-0.8,wy-0.06,-2.33,1.6,0.12,0.05,'#5a3a24'],[wx-0.06,wy-0.8,-2.33,0.12,1.6,0.05,'#5a3a24']); }
      for(let k=0;k<5;k++){ const sx=3+R()*(W-10), sy=5+R()*(top-8); far.push([sx,sy,-2.45,3.4,0.2,0.7,'#a8743e']); for(let j=0;j<4;j++) far.push([sx+0.3+j*0.8,sy+0.2,-2.3,0.5,0.6+R()*0.3,0.5,pick(R,['#ff8a6a','#ffd23e','#8ad850','#6cc0f0','#c8a0ff'])]); }
      for(let y=6;y<top;y+=7){ for(const lx of [3,W-3]){ const c=pick(R,w01Paper); far.push([lx-0.1,y+0.6,-2.4,0.2,0.8,0.2,'#4a3a30']); (lit?gf:far).push([lx-0.35,y,-2.3,0.7,0.7,0.7,lit?mixc(c,'#ffe0a0',0.5):c]); if(lit) lamps.push({x:lx,y:y+0.3,z:-1.6,col:0xffc870,power:1.1,reach:7}); } }
      for(let y=top;y<H+6;y+=1) far.push([cx-9+Math.sin(y*0.4)*0.3,y,-10,18,1,8,y%4?'#7a5234':'#6e4a2e']);
      for(let k=0;k<6;k++){ const by=top+2+k*((H-top)/6), d=k%2?1:-1; far.push([d>0?cx+8:cx-8-14,by,-7.5,14,1.2,2,'#7a5234'],[d>0?cx+18:cx-22,by+1.2,-7.5,0.8,2,2,'#7a5234']); put(far,w01fCrown(R,0.5),d>0?cx+19:cx-19,by+1.5,-7); }
      for(let k=0;k<9;k++) put(far,w01fCrown(R,0.7),(k/8)*W,H-6+R()*4,-14-R()*6);
      put(far,scaled(w01fHouse('#fff1d6','#e0553e'),1.6),Lv.clubX||W-10,H-7,-6); if(lit) put(gf,scaled(w01fHouseGlow(),1.6),Lv.clubX||W-10,H-7,-6); }
    for(let x=-50;x<W+50;x+=18+R()*16) S.addCloud(x,cy+6+R()*8,-70-R()*40,R,TH.cloudCol&&mixc(TH.cloudCol,'#ffffff',0.5),0.3+R()*0.3);
    skyDisc(TH.disc,null,Math.min(15,cy-2));
    S.addWeather('leaf',{n:46,cols:lit?['#8a7ab0','#b08ab8','#6a8a58']:['#6cc450','#8ad85e','#ffc83a','#9ae070','#e8a040'],vel:[-0.8,-1.1,0]});
    S.addWeather('dust',{n:40,size:[0.07,0.07],vel:[-0.3,0.12,0],sway:[0.6,0.4,0.7],cols:lit?['#ffe0a0']:['#fffbe8','#ffffff'],op:0.85});
    if(lit) S.addWeather('firefly',{n:70});
    for(let x=10;x<W;x+=14+R()*16) S.addShaft(x,lo+5+R()*3,-5-R()*3,2+R()*2,10,lit?'#d6b8ff':'#fff4d0',-0.45);
  },
  /* On the ground: young trees, swings, washing lines, mailboxes, lanterns on crooks (lit at dusk), toadstools, ferns,
     firewood and mossy stones, flowers and grass; tiny toadstools on the lip in front. Nothing tall up in the canopy
     or inside the Hometree. */
  decor(S,D,R){
    if(D.wet) return;
    const r=R(), y=D.ty*8, lit=!!TH.lit, low=D.ty<=2&&!S.L.high&&!S.L.hometree;
    if(low&&r<0.05&&D.free(7)&&D.open) put(S.flora,w01dSapling(R),D.jx(),y,D.zb(3.4,5.4),0.25);
    else if(low&&r<0.065&&D.free(3)&&D.open){ const x=D.jx(), z=D.zb(2.6,3.6), ph=R()*6; put(S.near,w01dSwingFrame(),x,y,z);
      const m=new T.Mesh(geo('w01SwingSeat',w01dSwingSeat),MAT.vox); m.position.set(x/8,(y+12.6)/8,z/8); m.castShadow=true; world.add(m);
      critters.push({tick(dt,time){ m.rotation.z=Math.sin(time*1.7+ph)*0.38; }}); }
    else if(low&&r<0.08&&D.free(2)&&D.open) put(S.near,w01dWash(R),D.jx(),y,D.zb(2.4,3.4));
    else if(r<0.1&&D.free(2)&&D.open) put(S.near,w01dMailbox(pick(R,['#e0553e','#2f7ac8','#2fa3a0','#f08a2e'])),D.jx(),y,D.zb(1.5,2.6));
    else if(r<0.135&&D.free(2)&&D.open){ const x=D.jx(), z=D.zb(1.5,2.6); put(S.near,w01dLantern(),x,y,z);
      if(lit){ S.glow.push([x+1.65,y+6.75,z-0.85,1.8,2.5,1.7,'#ffd27a']); lamps.push({x:(x+2.5)/8,y:D.ty+1,z:z/8,col:0xffc870,power:1.3,reach:6.5}); } }
    else if(r<0.21&&D.free(1)) put(S.near,w01dToads(),D.jx(),y,D.zb(1.3,3.6));
    else if(r<0.3&&D.free(1)) put(S.flora,w01dFern(),D.jx(),y,D.zb(1.3,4),1.1);
    else if(r<0.33&&D.free(1)) put(S.near,R()<0.5?w01dLogs():w01dStones(),D.jx(),y,D.zb(1.4,3.4));
    else if(r<0.45) put(S.flora,dFlower(pick(R,['#ffd21e','#ffffff','#ff8ac0','#ff4f6b'])),D.jx(),y,D.zb(1.2,4.8),1);
    else if(r<0.56) put(S.flora,dTuft(pick(R,['#6cc048','#8ad85e'])),D.jx(),y,D.zb(1.2,4),1.3);
    const f=R();
    if(f<0.08) put(S.near,w01dTiny(),D.jx(),y,D.zf());
    else if(f<0.18) put(S.flora,dFlower(pick(R,['#ffd21e','#ffffff','#ff8ac0'])),D.jx(),y,D.zf(),1);
  }
};

/* ---------- the levels ---------- */
/* 1-1: Morning in the Hollow. The first walk, one thing at a time: running and jumping, blocks, a Grumblob to stomp,
   a fallen log with the first drop over it; then one thing for each of the four friends close together (a lone post
   for Blorp, a plank too high for anyone but Pogo, a woodshed with a cracked door for Tumble, coins out over the brook
   for Pip), how to swap to the buddy, the checkpoint, plank steps up to a treehouse porch (and a higher plank back
   over the path), and an easy flag. A slip into the brook only means a swim. */
function w01l1(){
  const B=LevelBuilder(204,'hometree');
  B.ground(0,69).ground(75,203);
  B.sign(6,'Emperor Humdrum has taken the rainbow, and four of our friends. Off we go!');
  B.sign(17,'Hold {run} to run. Hold {jump} longer to jump higher.');
  B.coins(19,3,3).row(23,5,'?M?');
  B.sign(27,'Jump on a Grumblob to stomp it.').enemy('blob',34);
  /* a fallen log, and the first drop over it */
  B.fill(38,2,39,3,HARD).drop(38,6);
  /* one thing for each friend, close together */
  B.sign(43,'Every friend has a move of their own. Pause to see yours.');
  B.row(47,5,'?H?').fill(48,6,48,12,HARD).coinCol(48,13,2);
  B.row(55,9,'===').coins(55,10,3);
  B.fill(60,2,64,4,HARD).clear(61,2,63,3).cracked(60,2,60,3).coinBox(61,2,63,3);
  B.coins(66,7,13);
  B.sign(80,'Picked a buddy? Swap to them any time: press C, or tap the face button.');
  B.enemy('hometreePecker',89).row(93,5,'B?B');
  B.checkpoint(100);
  B.row(104,5,'?M?');
  /* plank steps up to the treehouse porch, with the second drop; from the porch, a higher plank back over the path */
  B.row(110,4,'===').row(113,7,'===').row(116,10,'========').coins(117,11,4).drop(122,11);
  B.row(105,13,'=========').coins(108,14,4).drop(105,14);
  B.enemy('blob',128).enemy('hometreePecker',137);
  B.row(144,5,'?BLB?').enemy('blob',152);
  B.fill(158,2,159,3,HARD).arc(156,4,6);
  B.stairs(166,4);
  B.goal(176);
  return B.L;
}
/* 1-2: Down by the Brook. Mid-morning along the water: the first rope, over the brook where a miss only means a swim;
   the first swim, in a pool among the roots (the first drop is on its bed); Snoozle the caterpillar to bounce from;
   the first pipe that goes somewhere, down to a cubby under the bank; and two ropes one after the other, the second
   drop hanging high at the far end of their swing. */
function w01l2(){
  const B=LevelBuilder(236,'hometree');
  B.room(0,205).room(210,235,0,15,true);
  B.ground(0,31).ground(42,141).ground(158,209);
  B.coins(7,3,3).row(11,5,'?M?').enemy('hometreePecker',19);
  /* the first rope, over the brook */
  B.sign(25,'A rope! Jump to catch the ring, then press {jump} to let go and fly.');
  B.vine(36,10,6).arc(33,8,8);
  B.row(47,5,'B?B').enemy('blob',55);
  /* the pool among the roots */
  B.stairs(60,4).ground(64,84,6).clear(66,2,82,5).water(66,2,82,5).stairs(85,4,-1);
  B.sign(64,'In water, tap {jump} to swim up. At the top, {jump} leaps out.',6);
  B.coins(68,3,4).fill(73,2,74,2,HARD).coins(73,3,2).drop(79,2);
  /* Snoozle, and a plank only he can bounce you up to */
  B.sign(90,'Snoozle is fast asleep. Bounce on him!');
  B.enemy('hometreeCaterpillar',96,2,{leash:2}).row(94,7,'=====').coins(94,8,5);
  B.checkpoint(108);
  B.row(112,5,'?M?').enemy('blob',117);
  /* the first pipe that goes somewhere */
  B.sign(121,'A pipe with arrows goes somewhere. Stand on it and press {down}.');
  B.warp(125,2,'in').enemy('hometreePecker',130).warp(135,3,'out',true);
  /* two ropes in a row; the second drop hangs high at the far end of their swing */
  B.vine(146,10,6).vine(153,10,6,0.9,1.7,1.4).coins(145,4,2).coins(152,4,2).drop(157,9);
  B.enemy('blob',166).row(170,5,'B?B?B').enemy('puff',174,6,{rx:3});
  B.stairs(178,4);
  B.goal(186);
  /* the cubby under the bank: the third drop on a shelf, and a rope to reach it */
  B.fill(206,2,209,15,GROUND).ground(210,235).fill(210,2,210,15,HARD).fill(235,2,235,15,HARD);
  B.warp(212,2,'in',true).coinBox(216,3,218,4).row(219,6,'?L?').vine(225,12,5).row(228,9,'====').drop(230,10).coins(228,10,2).warp(232,2,'out');
  return B.L;
}

/* 1-3: Toadstool Terraces. The afternoon among the big roots: toadstool caps to bounce on, a wall kick up onto a
   terrace with a safe floor under it, a ground pound through the terrace into a cellar where the second drop is
   kept, a springshroom over a high log, a rope over the brook, Snoozle again, and a toadstool pounded sky-high to a
   plank right up under the leaves for the third drop. */
function w01l3(){
  const B=LevelBuilder(216,'hometree');
  B.ground(0,123).ground(134,215);
  B.coins(7,3,3).row(11,5,'?M?').enemy('blob',18);
  /* the first toadstools; the first drop on the plank above them */
  B.sign(22,'A toadstool! Land on it to bounce. Hold {jump} as you land to bounce high.');
  B.row(26,2,'JJ').coinCol(26,5,3).coinCol(27,5,3).row(30,10,'====').coins(30,11,2).drop(32,11);
  B.enemy('hometreePecker',40);
  /* the wall kick: up between a bough and the terrace, over a safe floor */
  B.sign(47,'In the air, push against a wall and press {jump} to kick off it.');
  B.fill(53,5,57,6,HARD).fill(57,7,57,13,HARD).coinCol(58,4,4);
  B.ground(60,90,9);
  /* for Blorp: a lone post on the terrace */
  B.row(63,12,'?L?').fill(64,13,64,14,HARD).coins(64,15,1);
  /* the ground pound, through the terrace into a cellar; out up the steps and through the plank */
  B.sign(68,'In the air, press {down} to pound. Cracked blocks give way!',9);
  B.clear(73,2,88,7).cracked(75,8,76,8).coinBox(77,2,80,3).drop(82,2).stairs(85,4).row(88,8,'=');
  B.enemy('hometreePecker',84,9);
  /* a springshroom over a high log */
  B.sign(95,'A springshroom! Jump on it to fly up high.');
  B.spring(100).fill(103,2,104,7,HARD).coins(103,8,2);
  B.checkpoint(112);
  B.row(116,5,'?M?');
  /* a rope over the brook; for Pip, coins far out beyond it */
  B.vine(128,10,6).coins(124,8,12);
  B.enemy('hometreeCaterpillar',142,2,{leash:3}).row(140,8,'====').coins(140,9,4);
  B.enemy('blob',150);
  /* pound a toadstool: up under the leaves, the third drop */
  B.sign(153,'Pound a toadstool, and up you go, higher than any jump!');
  B.row(158,2,'J').coinCol(158,6,5).row(160,12,'=====').drop(163,13).coins(160,13,2);
  /* for Pogo: a plank high over the path */
  B.row(170,9,'==').coins(170,10,2).enemy('shellby',176);
  B.row(181,5,'B?B').enemy('hometreePecker',186);
  B.stairs(188,4);
  B.goal(196);
  return B.L;
}

/* 1-4: Canopy Crossing. Golden hour up in the boughs, where a fall is a real fall: a first rope on its own, then two
   in a row, then two more and, after a stump to rest on, a last one; Nutjack the acorn bandit on his branches, puffs and a balloon to bounce on, the candyfloss,
   and a hollow branch to slip down for the third drop. */
function w01l4(){
  const B=LevelBuilder(246,'hometree');
  B.room(0,213).room(218,245,0,15,true);
  B.set('high',1).liquid(0);
  B.ground(0,30).ground(34,50).ground(63,80).ground(101,128).ground(147,153).ground(166,217);
  B.coins(7,3,3).row(11,5,'?M?').enemy('hometreePecker',20);
  B.sign(24,'High in the boughs now. Mind the gaps!');
  /* a little gap, with the first drop over it */
  B.arc(30,4,5).drop(32,6);
  B.enemy('blob',44);
  /* one rope */
  B.vine(56,10,6).coins(55,4,3);
  /* Nutjack on his branch */
  B.sign(64,'Look out above! Nutjack drops acorns.');
  B.row(70,6,'====').enemy('hometreeBandit',71,7).coins(76,3,3);
  /* two ropes; the second drop high between them */
  B.vine(85,10,6).vine(94,10,6,0.9,1.7,1.2).coins(84,4,2).coins(93,4,2).drop(90,11);
  B.checkpoint(108);
  B.row(112,5,'?F?').enemy('puff',120,6,{rx:3});
  /* two ropes again, a stump to catch your breath on, and one more */
  B.vine(132,10,6).vine(141,10,6,0.9,1.7,1.2).coins(131,4,2).coins(140,4,2).vine(159,10,6).coins(158,4,2);
  /* for Pip: coins far out over the drop */
  B.coins(126,9,6);
  B.row(167,6,'===').enemy('hometreeBandit',168,7).enemy('balloon',171,5).coins(170,10,3);
  B.warp(174,2,'in').enemy('blob',179).warp(182,3,'out',true);
  B.stairs(186,4);
  B.goal(194);
  /* inside the hollow branch: a spring up to the third drop */
  B.fill(214,2,217,15,GROUND).ground(218,245).fill(218,2,218,15,HARD).fill(245,2,245,15,HARD);
  B.warp(220,2,'in',true).row(224,6,'?L?').coinBox(224,2,226,3).spring(230).coinCol(230,5,3).row(232,10,'====').drop(234,11).coins(232,11,2).warp(240,2,'out');
  return B.L;
}

/* 1-5: Up the Hometree. Dusk, and the lanterns are lit: a climb up the inside of the greatest tree in the hollow and
   out among its leaves to the friends' clubhouse at the top. Plank ledges, a wall-kick shaft over a safe floor, a
   sliding ledge across the trunk, a rope out of the hollow into the open air, a lift to a side branch, a second
   shaft, and the flag on the clubhouse porch among the leaves. Few monsters; generous ledges. */
function w01l5(){
  const B=LevelBuilder(44,'hometree',52);
  B.set('hometree',1).set('inside',30).set('clubX',32);
  B.ground(0,43).fill(0,2,1,29,HARD).fill(42,2,43,29,HARD);
  B.sign(5,'The clubhouse is right at the top. Up we go!');
  B.row(8,5,'?M?').enemy('blob',20);
  B.row(13,4,'=====').row(19,7,'=====').drop(21,9);
  B.row(25,10,'=================').enemy('hometreePecker',30,11).coins(27,12,3);
  /* the first shaft: kick up between the post and the bark, the plank under you all the way */
  B.sign(33,'Kick from wall to wall to climb.',11);
  B.fill(37,14,38,25,HARD);
  B.row(26,25,'===========').checkpoint(29,26).row(31,29,'?M?');
  /* a ledge that slides across the trunk */
  B.plat(9,26,3,'x',13,0.9);
  B.row(2,28,'====');
  /* a rope out of the hollow */
  B.vine(10,37,6);
  B.row(14,32,'===========').coins(21,40,3);
  /* a lift up the right side, to a branch with the second drop */
  B.plat(35,28,3,'y',9,0.8);
  B.row(39,37,'=====').drop(41,39).coins(39,38,2);
  /* the second shaft, and the clubhouse porch */
  B.fill(16,36,16,47,HARD).fill(20,36,20,42,HARD).fill(20,43,43,44,GROUND);
  B.goal(22,45);
  /* for the very top: a branch out to the left, the third drop at its end */
  B.row(5,47,'==========').drop(6,48).coins(9,48,3);
  return B.L;
}

/* ---------- the island on the map ---------- */
defWorld({n:1,name:'Hometree Hollow',theme:'hometree',levels:[w01l1,w01l2,w01l3,w01l4,w01l5],
  map:{
    /* mossy greens, darker on the high shelf at the back */
    ground:(h,p)=>[h>=4?(p<0.4?['#62b444','#5cac40']:['#6cbc4a','#66b446']):p<0.3?['#86d45e','#7ccc56']:['#78c850','#70c04a'],['#7a5236','#6a4a30']],
    pond:['#8ad8f0','#4cb0d8','#2a80b8'],
    scatter(M,c){ const r=c.r;
      if(r<0.1&&c.clear(2.2)) M.put(M.flora,w01dSapling(c.R),c.x,c.y,c.z,0.4,0.2);
      else if(r<0.2) M.put(M.land,w01dToads(),c.x,c.y,c.z,0.9);
      else if(r<0.25&&c.clear(1.6)){ M.put(M.land,w01dLantern(),c.x,c.y,c.z,0.7); M.put(M.glow,[[1.7,6.8,-0.8,1.7,2.4,1.6,'#ffd27a']],c.x,c.y,c.z,0.7); }
      else if(r<0.28&&c.clear(1.6)){ M.put(M.land,w01dSwingFrame(),c.x,c.y,c.z,0.6); M.put(M.land,w01dSwingSeat(),c.x,c.y+12.6*0.6*S8,c.z,0.6); }
      else if(r<0.31) M.put(M.land,w01dMailbox(c.r2<0.5?'#e0553e':'#2f7ac8'),c.x,c.y,c.z,0.7);
      else if(r<0.44) M.put(M.flora,w01dFern(),c.x,c.y,c.z,0.8,1);
      else if(r<0.54) M.put(M.flora,dFlower(c.r2<0.5?'#ffd21e':'#ff8ac0'),c.x,c.y,c.z,0.8,1);
      if(r>0.93) M.mote({kind:1,x:c.x,y:c.y+0.5+c.r2*0.6,z:c.z,col:'#fff4b0',size:0.05,span:0.9,rate:0.25+c.r2*0.2}); },
    /* the great Hometree, a treehouse on either bough with their windows lit */
    landmark(M,x,y,z){ const k=0.95;
      M.put(M.land,w01mHT(),x,y,z,k); M.put(M.flora,w01mHTCrown(),x,y,z,k,0.15); M.put(M.glow,w01mHTGlow(),x,y,z,k);
      M.lamp(x+0.8,y+2.4,z+1,0xffd27a,1.2,6); M.lamp(x-0.8,y+1.8,z+1,0xffd27a,1,5); }
  }});
