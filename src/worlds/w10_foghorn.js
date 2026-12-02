/* ================= World 10: Foghorn Point ================= */
/* The end of the Salty Coast: a storm coast of black rock and crashing surf, where a striped lighthouse stands on the
   point and the fishermen's sheds huddle along the jetties. Fog banks roll in off the sea, bell buoys clang, wrecked
   hulls lie broken on the reefs, and the sea between the rocks is too rough to swim in. The weather travels from a grey
   dawn in fog, through a rising gale and the storm at its height, into the lighthouse itself, and up to the lamp at
   night, where Admiral Inkwell waits. The world brings the thunderplum (the storm form, whose bolt breaks cracked rock
   and flips switches from afar) and the lighthouse's sweeping beams. Its own creatures are Snapjaw the lobster, the
   Honker, a foghorn on legs whose blast shoves whoever stands in front of it, and the stormy petrel, who holds his
   place on the wind until a gust throws him back. */

/* ---------- the tune ---------- */
/* @song */
/* D minor in six-eight, a sea shanty in a squall: a reedy accordion carries the tune with a sailor's wobble, a
   concertina wheezes the chords on the off-beats, a plucked line rolls under them, the bass rocks like a deck, and
   every eight bars a foghorn moans low across the water. The middle turns to F major and leans into the wind before
   the shanty comes round again. */
SONGS.foghorn=(()=>{
  const A='D5 - D5 F5 - A5  G5 - E5 C5 - E5  F5 - D5 A4 - D5  E5 - - C5 - .  D5 - F5 A5 - D6  C6 - A5 G5 - E5  ';
  const a1=A+'F5 - D5 Bb4 - D5  E5 - - C#5 - .  ';
  const a2=A+'E5 - C#5 A4 - C#5  D5 - - - . .  ';
  const b='A5 - - C6 - A5  G5 - - E5 - C5  D5 - F5 A5 - F5  E5 - - - . .  F5 - A5 C6 - A5  G5 - E5 G5 - C6  Bb5 - A5 G5 - F5  E5 - - A4 - .  ';
  const lead=a1+a2+b+a2;
  const cA1='Dm C Dm Am Dm C Bb A', cA2='Dm C Dm Am Dm C A Dm', cB='F C Dm A F C Bb A';
  const ch=cA1+' '+cA2+' '+cB+' '+cA2;
  const d1='k . h s . h ', d2='k . h s h h ', eight=f=>d1+d2+d1+d2+d1+d2+d1+(f?'k s s s s o ':'k . r s r r ');
  const rest=n=>' .'.repeat(n), hoot=n=>n+' - - - - - - - - - - .'+rest(36)+' ';
  return song({key:'D minor',bpm:108,spb:3,bpb:2,ec:0.67,fb:0.3},
    [{w:'square',v:0.06,det:7,a:0.02,s:0.75,g:0.92,vib:12,vr:5,lp:[3,2.5],e:1,r:0.25,pan:-0.12},lead],
    [{w:'sawtooth',v:0.03,a:0.04,s:0.7,g:0.8,lp:[2.2,2.2],r:0.35,pan:0.25},musChord(ch,6,'. x - . x -','A3')],
    [{w:'triangle',v:0.1,h:2,g:0.4,pan:0.35},musArp(ch,6,'1 5 8 3^ 8 5','D4')],
    [{w:'triangle',v:0.24,g:0.75},musArp(ch,6,'1 - . 5 - .','D2')],
    [{w:'sawtooth',v:0.05,a:0.25,s:0.9,g:1,lp:[2,1.2],r:0.6},hoot('D2')+hoot('D2')+hoot('F2')+hoot('A1')],
    [{dr:1,v:0.8},eight(0)+eight(1)+eight(0)+eight(1)]);
})();
/* @endsong */

/* ---------- colours ---------- */
const w10Rock=['#30343e','#3a3f4a','#2a2d35','#444a56'];
const w10ShedCols=[['#3a6a8a','#e8e4da'],['#b8443a','#f0ece0'],['#e0b84a','#3a3a40'],['#5a8a6a','#f0ece0'],['#e8e4da','#3a6a8a']];
const w10Red='#c8323a', w10White='#f2f0ea', w10Brass='#d9a83a';

/* ---------- models (eighths of a tile unless they say otherwise) ---------- */
/* a lobster pot: a slatted half-barrel of a creel with a net mouth and a float tied on; sometimes two stacked */
function w10dPot(two){ const w='#a8784a',d='#7a5232',n='#c9b48a', b=[];
  const one=y=>{ b.push([-2.6,y,-1.8,5.2,0.5,3.6,d],[-2.6,y+0.5,-1.8,0.4,2.6,3.6,w],[2.2,y+0.5,-1.8,0.4,2.6,3.6,w],[-2.4,y+2.8,-1.6,4.8,0.5,3.2,d]);
    for(let i=0;i<4;i++) b.push([-2.2+i*1.4,y+0.5,1.6,0.3,2.4,0.15,n]);
    b.push([-0.8,y+1,1.7,1.6,1.4,0.12,'#5a4a3a']); };
  one(0); if(two) one(3.3);
  b.push([2.4,0,1,1.6,1.6,1.6,'#ff6a2a'],[2.6,1.6,1.2,1.2,0.3,1.2,WHITE]); return b; }
/* a coil of tarred rope */
function w10dCoil(){ const c='#6a5a40',d='#4a3e2c'; return [[-2.4,0,-2.4,4.8,0.7,4.8,c],[-2.1,0.7,-2.1,4.2,0.6,4.2,d],[-1.8,1.3,-1.8,3.6,0.6,3.6,c],[-0.8,1.4,-0.8,1.6,0.6,1.6,'#2a2420'],[1.8,0,2,2.4,0.4,0.6,c]]; }
/* an iron bollard with a rope round it */
function w10dBollard(){ const k='#2e3138',l='#4a4e58'; return [[-1.3,0,-1.3,2.6,3,2.6,k],[-1.7,3,-1.7,3.4,0.8,3.4,l],[-1.4,1.4,-1.4,2.8,0.6,2.8,'#7a5a3a'],[1.3,1.4,-0.3,2.8,0.4,0.6,'#7a5a3a']]; }
/* a pile of fenders and buoys */
function w10dBuoys(){ return [[-2.6,0,-1.2,2.4,2.4,2.4,w10Red],[-2.6,1,-1.25,2.4,0.4,2.5,WHITE],[0,0,-1,2.2,2.2,2.2,'#ff8a2a'],[-1.4,2.4,-1,2.2,2.2,2.2,'#ffd23e'],[-0.6,4.6,-0.2,0.6,0.6,0.6,'#6a5a40']]; }
/* an anchor leant on its stock */
function w10dAnchor(){ const k='#3a3c44'; return [[-0.4,0,-0.4,0.8,7,0.8,k],[-2.2,6.6,-0.3,4.4,0.6,0.6,k],[-0.8,7.2,-0.8,1.6,1,1.6,'#5a5e68'],[-3.4,0,-0.4,6.8,0.8,0.8,k],[-3.4,0.8,-0.4,0.8,1.6,0.8,k],[2.6,0.8,-0.4,0.8,1.6,0.8,k]]; }
/* poles with a fishing net hung to dry between them */
function w10dNets(){ const k='#7a5a3a',n='#5a7a6a', b=[[-6,0,-0.4,0.8,11,0.8,k],[5.2,0,-0.4,0.8,11,0.8,k],[-6,10.4,-0.3,12,0.4,0.6,k]];
  for(let i=0;i<7;i++){ const x=-5+i*1.6, h=6+Math.sin(i*0.9)*1.2; b.push([x,10.4-h,-0.15,0.15,h,0.3,n]); }
  for(let j=0;j<4;j++) b.push([-5.2,4.4+j*1.5+(j%2)*0.3,-0.15,10.4,0.15,0.3,n]);
  b.push([-2,4,0,1.2,1.2,0.6,'#ff8a2a'],[2.4,5.4,0,1,1,0.6,'#ffd23e']); return b; }
/* a black rock with a cap of yellow lichen or a tuft of thrift */
function w10dRock(R){ const c=pick(R,w10Rock), b=dRock(c); if(R()<0.5) b.push([-1,3,-1,2,0.3,1.6,pick(R,['#c9b24a','#9aa860'])]); else b.push([-0.4,3,-0.3,0.8,0.8,0.8,'#e88ab0']); return b; }
/* thrift: a cushion of sea-pinks */
function w10dThrift(){ return [[-1.6,0,-1,3.2,0.8,2,'#5a7a4a'],[-1.2,0.8,-0.6,0.8,0.8,0.8,'#e88ab0'],[0.4,0.8,-0.6,0.8,0.8,0.8,'#f0a8c8'],[-0.4,1.2,0,0.8,0.8,0.8,'#e88ab0']]; }
/* a fisherman's shed: clapboard walls, a dark tin roof, a lit window */
function w10dShed(c){ const w=c[0],t=c[1],r='#3a3a40', b=[[-8,0,-6,16,11,12,w],[-8.2,0,-6.2,16.4,1,12.4,'#4a4a52']];
  for(let i=0;i<5;i++) b.push([-8.05,1.6+i*2,-6.05,16.1,0.3,12.1,shade(w,0.85)]);
  b.push([-9,11,-7,18,1.2,14,r],[-7,12.2,-6,14,1.2,12,r],[-5,13.4,-5,10,1.2,10,r],[-3,14.6,-4,6,1,8,r],[4,11,-2,2,6,2,'#5a5a62'],[3.8,17,-2.2,2.4,0.6,2.4,'#3a3a40']);
  b.push([-6,0.8,6.02,4,7,0.3,t],[-5.6,0.8,6.1,3.2,6.4,0.3,shade(w,0.7)],[-3,4,6.25,0.6,0.6,0.2,w10Brass],[1.6,4.4,6.02,4.6,4,0.3,t],[2,4.8,6.05,3.8,3.2,0.3,'#2a3040'],[3.75,4.8,6.2,0.3,3.2,0.2,t],[2,6.3,6.2,3.8,0.3,0.2,t]);
  b.push([-7,9,6.1,2,1.2,0.4,'#ff8a2a'],[6,1,6,2.4,2.4,2.4,'#7a5a3a']); return b; }
function w10dShedGlow(){ return [[2.1,4.9,6.12,3.6,3,0.1,'#ffd27a']]; }
/* a lantern on a post, lit after dark */
function w10dLantern(){ const k='#2e3138'; return [[-0.5,0,-0.5,1,12,1,k],[-1.2,0,-1.2,2.4,1,2.4,k],[-0.5,11.4,-0.5,3.6,0.6,1,k],[2,9,-0.9,1.8,2.4,1.8,'#3a3c44'],[1.8,11.4,-1.1,2.2,0.4,2.2,k]]; }
/* a barrel, for the lighthouse stores */
function w10dBarrel(){ const c='#8a6a44',d='#5a4430'; return [[-2,0,-2,4,5,4,c],[-2.2,1,-2.2,4.4,3,4.4,c],[-2.25,0.8,-2.25,4.5,0.4,4.5,d],[-2.25,3.8,-2.25,4.5,0.4,4.5,d],[-1.6,5,-1.6,3.2,0.2,3.2,shade(c,1.2)]]; }
/* an oil can for the lamp */
function w10dOilCan(){ return [[-1.2,0,-1.2,2.4,3.2,2.4,w10Red],[-0.3,3.2,-0.3,0.6,1,0.6,w10Brass],[1.2,1.6,-0.2,1.6,0.4,0.4,w10Brass],[-1.25,1.2,-1.25,2.5,0.4,2.5,'#ffd23e']]; }

/* the lighthouse: a striped tower on a granite foot, a black gallery, the lamp room and a red cap. In whole tiles
   when scaled; drawn at about 55 units tall. */
function w10Light(){ const b=[[-10,0,-10,20,4,20,'#6a6e78'],[-9,4,-9,18,0.6,18,'#8a8e98']];
  for(let i=0;i<8;i++){ const y=4.6+i*5, s=13-i*0.55; b.push([-s/2,y,-s/2,s,5,s,i%2?w10Red:w10White],[-s/2-0.4,y,-s/2+1.2,s+0.8,5,s-2.4,i%2?shade(w10Red,1.08):'#ffffff'],[-s/2+1.2,y,-s/2-0.4,s-2.4,5,s+0.8,i%2?shade(w10Red,1.08):'#ffffff']); }
  b.push([-1.2,5,6.3,2.4,3.6,0.4,'#3a3040'],[-1,14,5.6,2,2.4,0.4,'#2a3040'],[-1,26,5,2,2.4,0.4,'#2a3040']);
  b.push([-7,44.6,-7,14,1,14,'#2a2c34'],[-7,45.6,6.4,14,1.4,0.4,'#2a2c34'],[-7,45.6,-7,0.4,1.4,14,'#2a2c34'],[6.6,45.6,-7,0.4,1.4,14,'#2a2c34']);
  b.push([-4.6,45.6,-4.6,9.2,0.8,9.2,'#2a2c34'],[-4.6,46.4,-4.6,0.6,4.6,0.6,'#2a2c34'],[4,46.4,-4.6,0.6,4.6,0.6,'#2a2c34'],[-4.6,46.4,4,0.6,4.6,0.6,'#2a2c34'],[4,46.4,4,0.6,4.6,0.6,'#2a2c34']);
  b.push([-5,51,-5,10,1,10,w10Red],[-4,52,-4,8,1.4,8,w10Red],[-2.6,53.4,-2.6,5.2,1.2,5.2,shade(w10Red,0.85)],[-0.5,54.6,-0.5,1,1.6,1,'#2a2c34'],[-0.8,56,-0.8,1.6,1.6,1.6,w10Brass]);
  return b; }
function w10LightGlow(){ return [[-4,46.4,-4,8,4.6,8,'#fff2b0']]; }
/* the beam: two long cones of light turning about the lamp, in whole tiles */
function w10Beam(len){ const c='#fff4c8', b=[]; for(const s of [1,-1]){ let x=0;
  for(const q of [[0.4,0.25],[0.3,0.5],[0.3,0.8]]){ const l=len*q[0], h=q[1]; b.push([s>0?x:-x-l,-h,-h,l,h*2,h*2,c]); x+=l; } } return b; }
/* far away, in whole tiles: a sea stack, a wrecked hull on a reef, a bell buoy, a shed on the shore */
function w10fStack(R){ const h=3+R()*5, c=pick(R,w10Rock), b=[[-1.8,0,-1.8,3.6,h,3.6,c],[-1.4,h,-1.4,2.8,1.2,2.6,shade(c,1.12)],[-2.4,0,-2,1.2,h*0.5,3,shade(c,0.9)],[-1.3,h+1.2,-1,1.4,0.18,1.6,'#e8e8e0']];
  if(R()<0.6) b.push([0.6,0,-1.6,1.6,h*0.4,2.6,shade(c,0.85)]); return b; }
function w10fHull(){ const w='#5a4636',d='#3e3026',l='#7a6248', b=[[-5,0,-1.4,10,1.6,2.8,w],[-6,1,-1.2,2,1.4,2.4,w],[4.6,0.6,-1.2,2,1.8,2.4,d],[-4.6,1.6,-1.3,8.4,0.3,2.6,l],[-1,1.6,-0.2,0.4,1.2,0.4,d]];
  for(let i=0;i<4;i++) b.push([-3.6+i*2,0.4,1.41,0.9,1,0.05,'#2a2420']);
  b.push([-2.2,1.6,-0.2,0.35,7,0.35,d],[-2.6,6,-0.15,4,0.25,0.3,d],[1.6,1.9,-0.2,0.3,4.6,0.3,d],[1.6,6.2,-0.2,0.3,0.3,0.3,d],[1.4,4.4,-0.15,2.6,0.2,0.3,d],[-1.9,4.6,0,2.4,1.6,0.06,'#c9bfa8'],[-1.9,3.4,0,1.6,1.2,0.06,'#b8ae98']);
  return b; }
function w10fBuoy(){ return [[-0.6,0,-0.6,1.2,0.9,1.2,w10Red],[-0.6,0.5,-0.62,1.2,0.25,1.24,WHITE],[-0.4,0.9,-0.4,0.8,0.12,0.8,'#2a2c34'],[-0.35,0.9,-0.35,0.12,1.3,0.12,'#2a2c34'],[0.23,0.9,-0.35,0.12,1.3,0.12,'#2a2c34'],[-0.35,2.1,-0.35,0.7,0.12,0.7,'#2a2c34'],[-0.2,1.3,-0.2,0.4,0.6,0.4,w10Brass]]; }

/* ---------- the world's own creatures ---------- */
/* Snapjaw the lobster, head toward +x; the claws are separate, so they can rise and snap */
function w10mLobster(){ const r='#d8402e',d='#9a2a20',l='#ff7a5a', b=[[-1,1,-1.6,4,2.6,3.2,r],[-0.6,3.6,-1.2,3.2,0.6,2.4,l],[-2.6,1.2,-1.3,1.6,2,2.6,r],[-3.8,1.2,-1.1,1.2,1.7,2.2,d],[-4.8,1.1,-1,1,1.5,2,r],[-6,0.6,-1.8,1.2,1.8,3.6,d],
  [3,1.4,-1.2,1.4,2,2.4,r],[3.4,3.4,-1,0.5,1,0.5,d],[3.4,3.4,0.5,0.5,1,0.5,d],[3.1,4.2,0.3,1.1,1.1,1,WHITE],[3.6,4.4,1.3,0.55,0.6,0.1,INK],[3.1,4.2,-1.3,1.1,1.1,1,WHITE],
  [4.2,3,-0.8,3.6,0.25,0.25,d],[4.2,3,0.6,3.2,0.25,0.25,d],[7.4,3,-0.8,0.25,1.2,0.25,d],[-0.8,2,1.62,3.4,0.3,0.1,l]];
  for(const x of [-0.6,0.8,2.1]) for(const z of [-2.2,1.6]) b.push([x,0,z,0.5,1.3,0.6,d]);
  return b; }
function w10mLobClaw(){ const r='#d8402e',d='#9a2a20'; return [[0,-0.5,-0.5,2.2,1,1,r],[2,-0.9,-0.9,2.6,1.8,1.8,r],[4.6,0.1,-0.7,1.8,0.7,1.4,r],[4.6,-0.8,-0.7,1.5,0.6,1.4,d],[2.4,0.5,0.85,1.2,0.4,0.1,'#ff7a5a']]; }
/* the Honker: a red-and-white foghorn box on stubby legs, with a big brass horn for a mouth (toward +x) */
function w10mHooter(){ const r=w10Red, w=w10White, k='#2e3138', b=[[-3,1.4,-2.6,5.6,5,5.2,r],[-3.05,3.2,-2.65,5.7,1,5.3,w],[-3.2,6.4,-2.8,6,0.6,5.6,k],[-1.2,7,-1.2,2.4,1,2.4,k],[-0.6,8,-0.6,1.2,0.6,1.2,w10Brass],
  [-2.4,0,-1.8,1.6,1.6,1.4,k],[0.8,0,-1.8,1.6,1.6,1.4,k],[-2.4,0,0.6,1.6,1.6,1.4,k],[0.8,0,0.6,1.6,1.6,1.4,k],[-2.8,1.2,-2.4,5.2,0.4,4.8,k]];
  b.push(...eye(-2.4,4.4,2.6,1.8,1.6,0.9,1,0.6,0.3),...eye(0,4.4,2.6,1.8,1.6,0.9,1,0.7,0.3),[-2.6,6.1,2.65,2.2,0.35,0.2,k],[-0.1,6.1,2.65,2.2,0.35,0.2,k]);
  for(const x of [-2.6,2.2]) for(const y of [2,5.6]) b.push([x,y,2.62,0.4,0.4,0.1,'#8a2026']);
  return b; }
function w10mHorn(){ const br=w10Brass, l='#f0c860', d='#a87a20'; return [[0,-0.9,-0.9,2.4,1.8,1.8,br],[2.4,-1.4,-1.4,1.4,2.8,2.8,br],[3.8,-2.1,-2.1,1,4.2,4.2,l],[4.8,-2.6,-2.6,0.6,5.2,5.2,br],[5.2,-1.9,-1.9,0.25,3.8,3.8,'#2a2018'],[0.6,-0.95,0.4,1.2,0.3,0.6,d]]; }
/* the stormy petrel: sooty, with a white rump and a hooked black beak; head toward +x */
function w10mPetrel(){ const c='#2e2f3a',l='#4a4b58'; return [[-2.5,0,-1.2,5,2.2,2.4,c],[-2.2,0,-1,4.4,0.5,2,l],[2.2,0.5,-1,1.8,1.8,2,c],[3.9,0.9,-0.35,1.3,0.5,0.7,'#1a1a1a'],[4.9,0.6,-0.35,0.35,0.5,0.7,'#1a1a1a'],[4,1.4,-0.25,0.7,0.25,0.5,'#1a1a1a'],
  [-2.7,1.2,-1.25,1.2,1,2.5,WHITE],[-4.2,0.8,-0.9,1.7,0.6,1.8,c],[3,1.5,1,0.7,0.7,0.12,WHITE],[3.35,1.65,1.1,0.3,0.4,0.1,INK],[0,-0.6,-0.6,0.3,0.7,0.3,'#1a1a1a'],[0,-0.6,0.3,0.3,0.7,0.3,'#1a1a1a']]; }
function w10mPetrelWing(s){ const c='#2e2f3a',l='#5a5b68'; return s>0?[[-1.6,0,0,3.4,0.4,4.6,c],[-1.2,0,4.6,2.4,0.35,1.6,l]]:[[-1.6,0,-4.6,3.4,0.4,4.6,c],[-1.2,0,-6.2,2.4,0.35,1.6,l]]; }
/* the redressed shared monsters: a sea urchin for the Spikit, a mackerel for the snappers */
function w10mUrchin(){ const c='#3a2a4a',d='#241a30',s='#6a4a8a', b=[[-2.4,0.5,-2.4,4.8,4,4.8,c],[-2,0.2,-2,4,4.6,4,c],[-1.8,4.4,-1.8,3.6,0.6,3.6,d]];
  for(const q of [[-3.6,2.2,-0.2,1.2,0.4],[2.4,2.2,-0.2,1.2,0.4],[-0.2,5,-0.2,0.4,1.4],[-3,3.8,-0.2,1,0.4],[2,3.8,-0.2,1,0.4],[-2.4,4.6,-0.2,0.4,1],[2,4.6,-0.2,0.4,1],[-3.2,1,-0.2,0.8,0.4],[2.4,1,-0.2,0.8,0.4]]) b.push([q[0],q[1],q[2],q[3],q[4],0.4,s],[q[0],q[1],q[2]-1.6,q[3],q[4],0.4,s]);
  b.push(...eye(-1.9,2,2.4,1.5,1.5,0.8,0.9,0.4,0.2),...eye(0.4,2,2.4,1.5,1.5,0.8,0.9,0.4,0.2),[-0.6,1,2.45,1.2,0.3,0.1,'#ff9ab0']);
  return b; }
function w10mMackerel(){ const b=mSnapper('#5a9ac0','#2a4a7a'); b.push([-1.62,2.6,-2.6,0.1,0.5,4.6,'#1e3a5a'],[1.52,2.6,-2.6,0.1,0.5,4.6,'#1e3a5a'],[-1.62,3.6,-1.6,0.1,0.4,3.4,'#1e3a5a'],[1.52,3.6,-1.6,0.1,0.4,3.4,'#1e3a5a']); return b; }

/* Snapjaw the lobster. He picks his way along his rocks and turns at the edge of anything. When the hero comes within
   four tiles in front of him on his own level he stops and raises both claws (the tell), then lunges a tile and a
   half with a snap, and sits a moment to get his breath back. He can be stomped at any time. */
defEnemy('foghornLobster',{w:0.95,h:0.7,stomp:true,
  init(e){ e.vx=-1.1; e.dir=-1; e.st=0; e.stT=0.5; e.claw=0; },
  mesh(){ const g=G1('w10Lobster',w10mLobster), u=g.userData; u.cl=vmesh('w10LobClaw',w10mLobClaw); u.cr=vmesh('w10LobClaw',w10mLobClaw);
    u.cl.position.set(3.4*S8,2.4*S8,1.9*S8); u.cr.position.set(3.4*S8,2.4*S8,-1.9*S8); g.children[0].add(u.cl,u.cr); return g; },
  tick(e,dt){ const p=player; e.stT-=dt;
    if(e.st===0){ if(ledgeAhead(e)) e.vx=-e.vx; const v=e.vx; if(walk(e,dt)&&v) e.vx=-v; e.dir=e.vx<0?-1:1;
      if(e.stT<=0&&e.onGround&&!p.dead&&Math.abs(p.y-e.y)<1.2&&(p.x-e.x)*e.dir>0&&Math.abs(p.x-e.x)<4){ e.st=1; e.stT=0.5; e.vx=0; if(onScreen(e)){ soundAt(e.x); sfx.tick(); } } }
    else if(e.st===1){ e.vx=0; walk(e,dt); e.claw=Math.min(1,e.claw+dt*4); if(e.stT<=0){ e.st=2; e.stT=0.3; e.vx=e.dir*6.5; if(onScreen(e)){ soundAt(e.x); sfx.chomp(); } } }
    else if(e.st===2){ if(ledgeAhead(e)) e.vx=0; walk(e,dt); if(e.stT<=0){ e.st=3; e.stT=1; e.vx=0; } }
    else { e.vx=0; walk(e,dt); e.claw=Math.max(0,e.claw-dt*2); if(e.stT<=0){ e.st=0; e.stT=0.7; e.vx=e.dir*1.1; } } },
  anim(e,m,dt,time){ const u=m.userData, b=m.children[0], snap=e.st===2?Math.abs(Math.sin(time*30))*0.5:e.st===0?Math.sin(time*3+e.x)*0.1:0;
    m.scale.x=e.dir; u.cl.rotation.z=e.claw*0.9+snap; u.cr.rotation.z=e.claw*0.9-snap*0.6; b.position.y=e.st===0?Math.abs(Math.sin(time*10+e.x))*0.03:0; b.rotation.z=e.st===1?Math.sin(time*40)*0.03:0; }});

/* The Honker, a foghorn on legs. He stands his ground facing the hero. Every few seconds he swells up, his horn
   trembling (the tell), and then he blasts: a long low moan and a gust that shoves anyone in front of him, up to eight
   tiles off, away from him for over a second. It hurts nobody, but it can push a hero off a narrow jetty. He can be
   stomped, and his horn is quiet while he is cooling down. */
defEnemy('foghornHooter',{w:1.05,h:1.1,stomp:true,solo:true,
  init(e){ e.st=0; e.stT=1.6+Math.random()*1.2; e.dir=-1; e.sw=0; },
  mesh(){ const g=G1('w10Hooter',w10mHooter), u=g.userData; u.horn=vmesh('w10Horn',w10mHorn); u.horn.position.set(2.4*S8,4.4*S8,0); g.children[0].add(u.horn); return g; },
  tick(e,dt){ const p=player; e.stT-=dt; e.vx=0; walk(e,dt);
    if(e.st===0){ e.dir=p.x<e.x?-1:1; e.sw=Math.max(0,e.sw-dt*2); if(e.stT<=0&&onScreen(e,-1)){ e.st=1; e.stT=0.9; } else if(e.stT<=0) e.stT=0.4; }
    else if(e.st===1){ e.sw=Math.min(1,e.sw+dt*1.3); if(e.stT<=0){ e.st=2; e.stT=1.3; soundAt(e.x); tone('sawtooth',98,90,1.3,0.09); tone('square',147,138,1.3,0.035); tone('sine',49,47,1.3,0.22); } }
    else if(e.st===2){
      const dx=(p.x-e.x)*e.dir; if(!p.dead&&!p.warp&&dx>0&&dx<8&&Math.abs(p.y-e.y)<2.2) p.vx+=e.dir*30*(1-dx/10)*dt;
      if(Math.random()<dt*30) spawnPart(e.x+e.dir*(1.4+Math.random()*3),e.y+0.6+Math.random()*0.8,0.2,'#e8eef0',e.dir*(7+Math.random()*4),(Math.random()-0.5)*1.5,0,0.5,0.14,0);
      if(e.stT<=0){ e.st=0; e.stT=2.4; } } },
  anim(e,m,dt,time){ const u=m.userData, b=m.children[0], blast=e.st===2;
    m.scale.x=e.dir; const k=1+e.sw*0.12+(blast?Math.sin(time*50)*0.03:0); b.scale.set(1/Math.sqrt(k),k,1/Math.sqrt(k));
    u.horn.scale.setScalar(1+e.sw*0.25+(blast?0.2:0)); u.horn.rotation.x=e.st===1?Math.sin(time*45)*0.08:0; b.rotation.z=blast?-0.08:Math.sin(time*2+e.x)*0.03; }});

/* The stormy petrel. He holds his place in the air, beating into the wind, bobbing; every few seconds a gust throws
   him back a few tiles downwind (`rx`, toward the left unless `dir` is 1), and he labours back again. He can be
   stomped, so he is also a step to bounce off over the surf. */
defEnemy('foghornPetrel',{w:0.9,h:0.6,stomp:true,fly:true,
  init(e,d){ e.ox=d.x; e.oy=d.y; e.rx=d.rx===undefined?2.5:d.rx; e.wd=d.dir||-1; e.off=0; e.st=0; e.stT=1.5+Math.random()*2; },
  mesh(){ const g=G1('w10Petrel',w10mPetrel), u=g.userData; u.wl=vmesh('w10PetrelWL',()=>w10mPetrelWing(1)); u.wr=vmesh('w10PetrelWR',()=>w10mPetrelWing(-1));
    u.wl.position.set(0,2*S8,1.1*S8); u.wr.position.set(0,2*S8,-1.1*S8); g.children[0].add(u.wl,u.wr); return g; },
  tick(e,dt){ e.stT-=dt;
    if(e.st===0){ e.off=Math.max(0,e.off-dt*1.6); if(e.stT<=0){ e.st=1; e.stT=0.7; } }
    else { e.off=Math.min(e.rx,e.off+dt*e.rx*2); if(e.stT<=0){ e.st=0; e.stT=2.2+Math.random()*1.4; } }
    e.x=e.ox+e.wd*e.off; e.y=e.oy+Math.sin(e.t*2.2)*0.3; },
  anim(e,m,dt,time){ const u=m.userData, f=Math.sin(time*(e.st?6:15)+e.ox)*0.8; u.wl.rotation.x=-f; u.wr.rotation.x=f; m.rotation.y=e.wd<0?0:Math.PI; m.rotation.z=e.st?0.35:Math.sin(time*3)*0.08; }});

/* ---------- the boss ---------- */
/* Admiral Inkwell: a plum-coloured squid in an admiral's bicorne, with epaulettes and a curly moustache of tentacle */
function w10bInkwell(){ const c='#8a3a8a',l='#b45ab4',d='#5a2260',n='#1e2a5a',g='#ffc928', b=[];
  for(let i=0;i<6;i++){ const x=-3.6+i*1.3; b.push([x,0,-1.4+(i%2)*1.2,1.1,2.4,1.1,i%2?c:d],[x+(i<3?-0.5:0.5),0,-1.4+(i%2)*1.2+0.6,0.9,0.6,1,'#f0b8d8']); }
  b.push([-4,2,-3,8,4,6,c],[-4.2,2.4,-2.6,8.4,3.2,5.2,c],[-3.4,6,-2.6,6.8,2.4,5.2,c],[-2.6,8.4,-2,5.2,1.6,4,c],[-1.8,10,-1.4,3.6,0.8,2.8,l],[-4.8,7.6,-0.6,1.4,2.2,1.2,l],[3.4,7.6,-0.6,1.4,2.2,1.2,l]);
  b.push(...eye(-3.4,3,3,2.8,2.6,1.3,1.6,1,0.4),...eye(0.6,3,3,2.8,2.6,1.3,1.6,0.5,0.4),[0.3,2.7,3.5,3.4,0.3,0.15,g],[0.3,5.7,3.5,3.4,0.3,0.15,g],[0.3,2.7,3.5,0.3,3.3,0.15,g],[3.4,2.7,3.5,0.3,3.3,0.15,g],[3.5,1.4,3.5,0.15,1.4,0.1,g]);
  b.push([-3.6,5.8,3,2.6,0.5,0.4,d],[0.8,5.8,3,2.6,0.5,0.4,d]);
  b.push([-2.8,2,3,2.6,0.7,0.6,d],[0.2,2,3,2.6,0.7,0.6,d],[-3.4,2.4,3,0.8,0.9,0.6,d],[2.6,2.4,3,0.8,0.9,0.6,d],[-0.3,1.9,3.1,0.6,0.6,0.5,'#f0b8d8']);
  b.push([-4.25,5.6,-3.05,8.5,0.6,6.1,n],[-5,5.6,-1.4,1.2,0.6,2.8,g],[3.8,5.6,-1.4,1.2,0.6,2.8,g],[-5.2,4.6,-1.4,0.3,1,2.8,g],[4.9,4.6,-1.4,0.3,1,2.8,g]);
  b.push([-1.4,7,2.6,1,1.2,0.2,'#d83a3a'],[-1.2,6.4,2.65,0.6,0.6,0.2,g],[0.6,7.4,2.4,0.8,0.8,0.15,shade(l,1.1)],[-2.6,8.6,2,0.8,0.8,0.15,shade(l,1.1)],[1.2,9.4,1.4,0.6,0.6,0.15,shade(l,1.1)]);
  b.push([-5.4,10.4,-1.2,10.8,1.6,2.4,n],[-3,11.8,-1,6,1.6,2,n],[-1.6,13.2,-0.8,3.2,0.6,1.6,n],[-5.4,10.4,1.22,10.8,0.3,0.1,g],[-3,11.8,1.02,6,0.25,0.1,g],[-0.7,11,1.25,1.4,1.4,0.2,WHITE],[-0.35,11.35,1.4,0.7,0.7,0.15,g],[-5.8,10.2,-0.5,0.7,0.9,1,g],[5.1,10.2,-0.5,0.7,0.9,1,g]);
  return b; }
/* a tentacle raised for a slam, and the one that comes down (its tip at the origin), and the shadow it throws */
function w10bArm(){ const c='#8a3a8a',s='#f0b8d8', b=[[-1.3,0,-1.3,2.6,26,2.6,c],[-1,-1.6,-1,2,1.6,2,c],[-0.6,-2.6,-0.6,1.4,1,1.4,c]]; for(let i=0;i<6;i++) b.push([-1.4,1+i*3.6,0.6,0.5,1.2,1,s]); return b; }
function w10bArmTip(){ const c='#8a3a8a',s='#f0b8d8', b=[[-1.4,0,-1.4,2.8,40,2.8,c],[-1.8,-0.6,-1.8,3.6,1.6,3.6,c]]; for(let i=0;i<9;i++) b.push([-1.5,1.4+i*3.8,0.6,0.5,1.2,1,s]); return b; }
function w10bShadow(){ return [[-8,0,-3,16,0.2,6,'#1a1028'],[-6,0.05,-4,12,0.2,8,'#1a1028']]; }
function w10bInk(){ return [[-2,-2,-2,4,4,4,'#1e1430'],[-1.4,-2.6,-1.4,2.8,5.2,2.8,'#2c1f48'],[-2.6,-1.4,-1.4,5.2,2.8,2.8,'#2c1f48'],[-1,0.6,1.9,0.8,0.8,0.2,'#6a5a9a']]; }

/* He waits under the deck until the hero comes in, then bubbles rise at the far end from the hero (the tell) and up he
   comes. He raises a tentacle high, and its shadow on the deck follows the hero and then stops (the tell): the
   tentacle crashes down there, and once he is cross it sends a ripple along the deck both ways, to be jumped. Two
   slams (three when he is cross), then he rears back puffing and lobs blobs of ink in arcs; once he has been hit, one
   of them bursts into a cloud that darkens the deck for a moment. Then he shivers and heaves himself forward onto the
   deck, flat out and seeing stars, for over two seconds: stomp him then. Hit or not, he sinks away and comes up at the
   other end. Four stomps. */
defBoss('inkwell','Admiral Inkwell','Admiral Inkwell sinks away in a sulk of bubbles. He has left his sea chest on the deck, and a cross little voice inside it is shouting to be let out: it is Nutmeg!',{
  init(e,d){ bossInit(e,d); e.w=2.4; e.h=3.4; e.st='under'; e.stT=1.2; e.sub=1; e.lock=false; e.spiky=true; e.dir=-1; e.flop=0; e.tx=e.x; e.n=0; e.inkT=0; e.puff=0; },
  mesh(){ const g=new T.Group(), tip=new T.Group(), body=vmesh('w10Inkwell',w10bInkwell); body.scale.setScalar(2.2); body.position.y=-1.85; tip.add(body); tip.position.y=1.85;
    const arm=vmesh('w10InkArm',w10bArm); arm.visible=false; const sh=vmesh('w10InkShadow',w10bShadow); sh.visible=false; sh.castShadow=false;
    g.add(tip,arm,sh); Object.assign(g.userData,{tip,body,arm,sh}); return g; },
  box:e=>e.sub>0.35||e.st==='sink'||e.st==='under'?null:e.st==='spent'||(e.st==='lunge'&&e.flop>0.6)?[e.y,1.8]:[e.y,e.h],
  tick(e,dt){ const p=player, rage=(e.hp0-e.hp)/e.hp0, mid=(e.x0+e.x1)/2; e.inv=Math.max(0,e.inv-dt); e.stT-=dt;
    if(bossDark>0) bossDark=Math.max(0,bossDark-dt*0.45);
    if(e.inkT>0){ e.inkT-=dt; if(e.inkT<=0){ bossDark=0.8; soundAt(e.x); sfx.splat(); } }
    e.spiky=e.st!=='spent';
    if(e.st==='under'){ e.vx=0; e.sub=1; e.flop=0;
      if(!G.bossSeen) e.stT=Math.max(e.stT,1);
      else { if(e.stT<0.9&&!e.lock){ e.lock=true; const s=p.x<mid?1:-1; e.x=s>0?e.x1-1.8:e.x0+1.8; e.dir=-s; }
        if(e.stT<=0){ e.st='rise'; e.stT=1.1; soundAt(e.x); sfx.splash(); } } }
    else if(e.st==='rise'){ e.sub=Math.max(0,e.stT/1.1); if(e.stT<=0){ e.sub=0; e.st='look'; e.stT=0.6; } }
    else if(e.st==='look'){ e.dir=p.x<e.x?-1:1; if(e.stT<=0){ e.st='raise'; e.n=2+(rage>=0.5?1:0); e.stT=0.95-rage*0.2; soundAt(e.x); sfx.whirl(); } }
    else if(e.st==='raise'){ if(e.stT>0.45) e.tx=clamp(p.x,e.x0-0.5,e.x1+0.5);
      if(e.stT<=0){ throwAt(e.tx,13,0,-8,w10bArmTip,'w10InkTip',{g:60,r:0.6,col:'#b45ab4',wave:rage>0.3}); e.st='slam'; e.stT=0.6; } }
    else if(e.st==='slam'){ if(e.stT<=0){ e.n--; if(e.n>0){ e.st='raise'; e.stT=0.85-rage*0.2; soundAt(e.x); sfx.whirl(); } else { e.st='ink'; e.stT=0.75; e.dir=p.x<e.x?-1:1; } } }
    else if(e.st==='ink'){ e.puff=1-Math.max(0,e.stT)/0.75;
      if(e.stT<=0){ const k=2+(rage>=0.5?1:0), x0=e.x+e.dir*0.8, y0=e.y+3, T=1.03;
        for(let i=0;i<k;i++){ const tx=clamp(p.x+(i-(k-1)/2)*2.6,e.x0-0.5,e.x1+0.5); throwAt(x0,y0,(tx-x0)/T,11,w10bInk,'w10Ink',{r:0.42,col:'#2c1f48',scale:1.3}); }
        if(rage>0) e.inkT=T; soundAt(e.x); sfx.spit(); e.st='after'; e.stT=1; e.puff=0; } }
    else if(e.st==='after'){ if(e.stT<=0){ e.st='heave'; e.stT=0.6; e.dir=mid<e.x?-1:1; } }
    else if(e.st==='heave'){ e.vx=0; if(e.stT<=0){ e.st='lunge'; e.stT=0.4; e.vx=e.dir*6; } }
    else if(e.st==='lunge'){ e.flop=Math.min(1,1-e.stT/0.4); if(e.stT<=0){ e.st='spent'; e.flop=1; e.vx=0; e.stT=2.7-rage*0.6; shake(0.3); soundAt(e.x); sfx.thud(); dust(e.x-1.4,e.y,4,-1); dust(e.x+1.4,e.y,4,1); } }
    else if(e.st==='spent'){ e.vx=0; if(e.stT<=0){ e.st='sink'; e.stT=0.8; } }
    else if(e.st==='sink'){ e.vx=0; e.sub=Math.min(1,1-Math.max(0,e.stT)/0.8); e.flop=Math.max(0,e.flop-dt*1.5); if(e.stT<=0){ e.st='under'; e.stT=1.5-rage*0.3; e.lock=false; e.sub=1; } }
    if(e.st!=='under') bossMove(e,dt); },
  hurt(e){ if(e.hp>0){ e.st='sink'; e.stT=0.8; e.vx=0; soundAt(e.x); sfx.splash(); } },
  down(e){ bossDark=0; },
  anim(e,m,dt,time){ const u=m.userData, f=e.flop;
    u.tip.position.y=1.85-0.65*f-e.sub*4.4; u.tip.rotation.z=-e.dir*1.5*f; u.tip.scale.set(1-0.3*f,1,1);
    const k=e.st==='ink'?1+e.puff*0.12:e.st==='heave'?1+Math.sin(time*40)*0.04:1+Math.sin(time*3)*0.03; u.body.scale.set(2.2/Math.sqrt(k),2.2*k,2.2/Math.sqrt(k));
    u.body.rotation.z=e.st==='heave'?Math.sin(time*36)*0.06:f?0:Math.sin(time*1.7)*0.06;
    const raising=e.st==='raise'; u.arm.visible=raising; u.sh.visible=raising;
    if(raising){ const q=1-Math.max(0,e.stT)/0.95; u.arm.position.set(e.tx-e.x,5.4+Math.sin(time*7)*0.35-q*0.8,-0.3); u.arm.rotation.z=Math.sin(time*5)*0.15; u.sh.position.set(e.tx-e.x,0.03,0.2); u.sh.scale.set(0.5+q*0.6,1,1); }
    if(e.st==='under'&&e.lock&&Math.random()<dt*30) spawnPart(e.x+(Math.random()-0.5)*2.4,e.y+0.1,0.4,'#e0f0ff',0,2.5+Math.random()*2,0,0.4,0.12,-0.5);
    if(e.st==='rise'&&Math.random()<dt*25) spawnPart(e.x+(Math.random()-0.5)*2.6,e.y+0.2,0.5,'#e8f6ff',(Math.random()-0.5)*4,4+Math.random()*3,0,0.5,0.14,1);
    if(e.st==='spent'&&Math.random()<0.25) spawnPart(e.x+Math.cos(time*6)*1.2,e.y+2.1,Math.sin(time*6)*0.8,'#ffe14d',0,0,0,0.25,0.11,0,true);
    bossBlink(e,m,time); if(e.sub>0.97) m.visible=false; }});

/* ---------- the theme ---------- */
THEMES.foghorn={ music:'foghorn', air:'wind',
  sky:['#7d8ea0','#b9c2c8','#e8d2c8'], skyMid:0.5, glowCol:0xffe0c8, sunGlow:0.3, cloud:0.8, cloudCol:'#c8ccd0', cloudShade:'#8a94a0', cloudY:0.64,
  fog:0xc8ccd0, fogNear:8, fogFar:80,
  hemiSky:0xe8ecf0, hemiGround:0x8a8e90, hemiI:0.66, sunI:0.5, sunCol:0xffe6d6, sunDir:[-0.5,0.55,0.5],
  top:'#4a5058', topS:['#525a62','#444a52','#5a6058','#4e5a50'], dirt:'#2e3138', dirtS:['#282a30','#363a42','#2a2d34'], cap:'#5a6458', capL:'#7a8a6a', capD:'#3a4038', stone:true,
  brick:['#b8443a','#7a2a24','#e07a6a'], hard:['#7a7e88','#9ea2ac','#4a4e58'], pipe:['#5a8a7a','#9ad0c0','#2e5a4e','#1a3a32'],
  semi:'plank', plat:['#8a7a64','#c8323a'], dust:'#c8ccd0', back:-6, fringe:['#6a7a50','#7a8a5a','#e88ab0','#5a6a48'],
  liquid:{kind:'surf',a:'#2e5664',b:'#dfeee8',op:0.92,far:150,mirror:0.3,glint:'#e8f4f0',flow:1.4}, pool:{kind:'water',a:'#3a6a78',b:'#d6ece8',op:0.66},
  crack:['#4a4e58','#6a707c','#30343c'], rope:['#6a5a40','#4a3e2c','#d9a83a'], bumper:['#c8323a','#f2f0ea','#ffd23e'], door:['#3a3a40','#5a7a8a','#d9a83a'],
  cart:['#3a6a8a','#d9a83a','#2a2c34'], rail:['#6a6e78','#5a4636'], laser:'#fff0a0', heapCol:'#3a3d44', kiteCols:['#c8323a','#f2f0ea','#ffd23e','#3a6a8a','#ff8a2a'],
  disc:['#f6e6d6','#fff6ec','#c8b8b0'], bloom:0.9, hi:0.12, rays:0.2, sat:0.9, con:1.04, grade:{shadow:[0.94,0.97,1.06],high:[1.03,1.01,0.98]},
  skins:{spikit:w10mUrchin,snapper:w10mMackerel},
  fogBank:1,
  looks:[null,
    /* 10-2: the gale getting up: low cloud racing in, spray on the wind, the light gone grey-green */
    {sky:['#4a5a68','#8a9aa4','#c8d0c8'],fog:0x9aa8ac,fogNear:12,fogFar:110,cloud:1,cloudCol:'#8a96a0',cloudShade:'#4a5462',cloudY:0.6,sunI:0.42,hemiI:0.6,sunDir:[-0.3,0.7,0.5],disc:null,fogBank:0.4,gale:1,
      liquid:{kind:'surf',a:'#2a4e5a',b:'#e6f2ee',op:0.92,far:150,mirror:0.25,glint:'#f0f8f4',flow:2.2}},
    /* 10-3: the storm at its height: dark cloud decks, rain driving in, lightning in the sky */
    {sky:['#1e2430','#3a4452','#5a6470'],skyMid:0.45,fog:0x4a5460,fogNear:10,fogFar:95,cloud:1,cloudCol:'#4a5260',cloudShade:'#222833',cloudY:0.58,hemiSky:0xb0c0d8,hemiGround:0x50545c,hemiI:0.55,sunI:0.32,sunCol:0xc8d8ff,sunDir:[-0.2,0.8,0.5],
      disc:null,air:'rain',fogBank:0.2,gale:1,storm:1,sat:0.85,grade:{shadow:[0.9,0.95,1.12],high:[1.0,1.02,1.04]},
      liquid:{kind:'surf',a:'#1e3a48',b:'#c8e0e0',op:0.94,far:150,mirror:0.2,glint:'#d0e8f0',flow:2.6}},
    /* 10-4: inside the lighthouse: whitewashed stone and lamplight, the storm at the windows */
    {sky:['#1a2030','#2a3444','#3a4454'],fog:0x3a3430,fogNear:14,fogFar:60,hemiSky:0xfff0dc,hemiGround:0x6a5a4a,hemiI:0.62,sunI:0.4,sunCol:0xffe6c0,sunDir:[-0.4,0.7,0.6],cloud:0,disc:null,air:'drips',fogBank:0,inside:1,lit:true,
      top:'#8a6a48', topS:['#7a5a3a','#94744e','#82623e','#8e6e4a'], cap:'#8a6a48', capL:'#b08a5a', capD:'#5a4430', dirt:'#9a9488', dirtS:['#8a847a','#a8a296','#7f7a70'], fringe:null,
      dust:'#e8dcc8', grade:{shadow:[1.0,0.95,0.98],high:[1.06,1.0,0.92]},sat:0.95},
    /* 10-5: night, the storm blown out, the lamp lit and turning */
    {sky:['#0c1028','#1a2448','#3a3a60'],skyMid:0.5,fog:0x2a3050,fogNear:14,fogFar:110,hemiSky:0xb8c8ff,hemiGround:0x404868,hemiI:0.5,sunI:0.42,sunCol:0xc8d4ff,sunDir:[-0.5,0.6,0.5],stars:0.6,
      disc:['#f0f0ff','#ffffff','#a8b0d0'],glowCol:0xa8b8ff,sunGlow:0.5,cloud:0.45,cloudCol:'#3a4468',cloudShade:'#1e2440',fogBank:0.3,lit:true,
      liquid:{kind:'surf',a:'#14284a',b:'#a8c0e0',op:0.94,far:150,mirror:0.4,glint:'#ffe6a8',flow:1.6},grade:{shadow:[0.9,0.94,1.14],high:[1.04,1.0,1.02]}}],

  /* The far view: a shelf of black rock behind the lane with the surf breaking on it, the rough sea beyond with sea
     stacks, wrecks on the reefs and bell buoys rocking, headlands going back into the murk, the lighthouse on its
     point with its beam turning, fog banks drifting by, and the weather of the day. Inside the lighthouse, a
     whitewashed wall with windows on the storm. */
  scenery(S,R){
    const W=S.W, far=S.far, soft=S.soft, lit=!!TH.lit, Lv=S.L;
    if(TH.inside){ w10Inside(S,R); return; }
    /* black rock behind the lane, lichen on it, and the surf breaking along its foot */
    for(let x=-70;x<W+70;){ const w=1.5+R()*3.5, h=0.5+R()*1.6, z=-6.5-R()*3, c=pick(R,w10Rock); far.push([x,-1,z-2,w+0.4,h+2.4,2.2+R()*2,c]);
      if(R()<0.35) far.push([x+R()*w*0.5,h+1.4,z-1.5,w*0.4,0.08,1.2,pick(R,['#c9b24a','#8a9a5a'])]); x+=w*0.8; }
    for(let x=-70;x<W+70;x+=3+R()*4){ const m=new T.Mesh(geo('w10Foam',()=>[[-1.5,0,-0.4,3,1,0.8,'#eef6f4'],[-1,0.6,-0.3,2,1.2,0.6,'#ffffff'],[-0.4,1.4,-0.2,0.8,0.8,0.4,'#ffffff']],1),MAT.vox), z=-10.4-R()*1.2, ph=R()*7, sp=0.9+R()*0.5;
      m.position.set(x,1.2,z); world.add(m); critters.push({tick(dt,time){ const s=Math.max(0,Math.sin(time*sp+ph)); m.scale.set(1+s*0.5,0.05+s*s*s*1.6,1); }}); }
    /* sea stacks and reefs out on the water, and headlands going back into the murk */
    for(let x=-80;x<W+80;x+=14+R()*22){ const z=-22-R()*40; put(far,w10fStack(R),x,0.6,z); far.push([x-3,1.2,z-1.5,6,0.12,3,'#e6f0ee']); }
    for(let x=-100;x<W+100;x+=30+R()*30){ const z=-95-R()*40; hill(far,x,6+R()*10,z,30+R()*30,pick(R,['#3e4a48','#46524e','#3a4442']),R,false); }
    /* wrecks on the reefs */
    for(let x=20+R()*30;x<W+20;x+=70+R()*60){ const z=-28-R()*20; put(far,w10fStack(R),x-3,0.6,z-1); put(far,w10fHull(),x,0.9,z); }
    /* the lighthouse on its point: one always in sight near the start, its beam turning */
    const lights=[30+R()*20]; for(let x=lights[0]+110+R()*40;x<W;x+=120+R()*50) lights.push(x);
    for(const x of lights){ const z=-62-R()*10, k=0.3, y=4.5+R()*2; hill(far,x,y,z,34,'#3a4442',R,false); put(far,scaled(w10Light(),k),x,y-0.3,z); put(S.glowFar,scaled(w10LightGlow(),k),x,y-0.3,z);
      const bm=new T.Mesh(geo('w10BeamFar',()=>w10Beam(26),1),MAT.soft); bm.position.set(x,y-0.3+48.7*k,z); world.add(bm); const ph=R()*6;
      critters.push({tick(dt,time){ bm.rotation.y=time*0.9+ph; }}); }
    /* bell buoys rocking on the swell */
    for(let i=0;i<Math.max(2,Math.round(W/60));i++){ const m=new T.Mesh(geo('w10BuoyFar',w10fBuoy,1),MAT.vox), x=R()*W, z=-14-R()*14, ph=R()*7; m.position.set(x,1.1,z); world.add(m);
      critters.push({tick(dt,time){ m.position.y=1.05+Math.sin(time*1.4+ph)*0.15; m.rotation.z=Math.sin(time*1.1+ph)*0.25; }}); }
    /* fog banks drifting along the water */
    const fb=TH.fogBank||0, fc='#'+(TH.fog||0xc8ccd0).toString(16).padStart(6,'0'); /* unlit, so drawn in the look's own fog grey, never white */
    for(let i=0;i<Math.round(W/12*fb);i++){ const m=new T.Mesh(geo('w10FogBank'+fc,()=>[[-8,0,-2,16,2.4,4,shade(fc,0.92)],[-5,2.2,-1.5,10,1.6,3,shade(fc,1)],[-11,0,-1,5,1.4,2,shade(fc,0.86)]],1),MAT.soft), x0=R()*W, z=-12-R()*30, y=1.3+R()*2.5, sp=0.25+R()*0.35;
      world.add(m); critters.push({tick(dt,time){ m.position.set(((x0-time*sp)%(W+60)+W+60)%(W+60)-30,y,z); }}); }
    for(let x=-50;x<W+50;x+=10+R()*12) S.addCloud(x,9+R()*Math.max(7,(Lv.H||16)-9),-36-R()*44,R,TH.cloudCol,TH.gale?1.4+R()*0.8:0.4+R()*0.3);
    if(TH.disc) skyDisc(TH.disc,null,TH.stars?13:9.5);
    /* the weather: spray on the wind always, a gale's flying spume, the storm's rain and lightning */
    S.addWeather('dust',{n:TH.gale?80:40,size:[0.1,0.06],vel:[TH.gale?-7:-2.5,0.4,0],sway:[0.6,0.3,0.8],cols:['#eef4f2','#ffffff','#dfe8e6'],op:0.8});
    if(TH.storm){ S.addWeather('rain',{n:220,vel:[-4,-16,0],cols:['#c8d8e8','#a8b8cc']}); S.addWeather('rain',{n:30,z:6,vel:[-5,-18,0],cols:['#d8e4f0'],box:[46,18,4]});
      const bolt=new T.Mesh(geo('w10Bolt',()=>[[0,0,0,0.5,4,0.3,'#f0f4ff'],[0.4,-3,0,0.5,3.4,0.3,'#f0f4ff'],[-0.4,-6,0,0.5,3.4,0.3,'#e0e8ff'],[0.2,-8.6,0,0.4,2.8,0.3,'#e0e8ff'],[1,-2,0,1.4,0.3,0.3,'#e0e8ff']],1),MAT.glow), sky=new T.Mesh(geo('w10Sheet',()=>[[-30,0,0,60,22,0.5,'#8a9ac8']],1),MAT.soft);
      bolt.visible=false; sky.visible=false; world.add(bolt,sky); let nx=3, on=0;
      critters.push({tick(dt,time){ if(on>0){ on-=dt; const f=on>0.12||(on>0.04&&on<0.08); bolt.visible=sky.visible=f; if(on<=0) nx=time+2.5+Math.random()*5; }
        else if(time>nx){ on=0.26; const cx=(typeof camX!=='undefined'?camX:W/2)+(Math.random()-0.5)*40; const cy=(typeof camY!=='undefined'?camY:8)+9; bolt.position.set(cx,cy,-60-Math.random()*20); sky.position.set(cx,cy-11,-90); sfx.thunder(); } }}); }
    if(lit) S.addWeather('firefly',{n:14,cols:['#ffe6a8'],op:0.6});
    /* a cliff of black rock behind a climb, in strata, with turf along its top */
    if(Lv.cliff){ for(let x=-12;x<W+12;){ const w=2+R()*4, c=pick(R,w10Rock), h=Lv.cliff+R()*1.5; far.push([x,-1,-4.2-R()*1.6,w+0.3,h+1,2.4,c]); far.push([x,h-0.3,-4,w+0.3,0.5,2.2,'#4e5a48']);
        for(let y=3+R()*3;y<h-2;y+=4+R()*4) far.push([x,y,-3.6,w+0.3,0.25,0.4,shade(c,1.2)]); x+=w; } }
    /* the wrecks in the lane: planking and ribs behind the hard hull, a broken mast, its spar out over the surf */
    for(const q of (Lv.wrecks||[])){ const x0=q[0]*8, w=(q[1]-q[0]+1)*8, top=q[2]*8, mx=q[3]*8+4, hx=q[4]*8+4, sy=q[5]*8, b=[];
      for(let j=0;j*2.6<top+4;j++) b.push([-6,j*2.6,-26,w+12-((j*7)%5),2.4,10,j%2?'#5a4636':'#4e3c2e']);
      for(let i=0;i<w/8+1;i+=2) b.push([i*8-1,top-2,-17,2,8+(i%3)*3,2,'#3e3026']);
      b.push([-7,0,-26,2,top+2,10,'#3e3026'],[w+4,0,-26,2,top+6,10,'#3e3026']);
      put(S.near,b,x0,0,0);
      put(S.near,[[mx-1.4,top,-15,2.8,sy-top+3,2.8,'#5a4636'],[mx-1.6,top+8,-15.2,3.2,0.8,3.2,'#3e3026'],[Math.min(mx,hx)-1,sy-1,-14.6,Math.abs(hx-mx)+2,1.8,1.8,'#4e3c2e'],[hx-1.4,sy-1.6,-14.8,2.8,2.6,2.2,'#2e3138'],
        [mx+1.4,sy-14,-14.4,Math.abs(hx-mx)*0.5,10,0.3,'#c9bfa8'],[mx+1.4,sy-18,-14.4,Math.abs(hx-mx)*0.3,4,0.3,'#b8ae98']],0,0,0); }
    /* in the night look, the great lighthouse right behind the boss's deck */
    if(Lv.lamp){ const x=Lv.lamp, k=2, ly=2+48.7*k/8; put(S.near,scaled(w10Light(),k),x*8,16,-12*8); put(S.glow,scaled(w10LightGlow(),k),x*8,16,-12*8);
      lamps.push({x,y:ly,z:-9,col:0xfff0b0,power:2,reach:22});
      const bm=new T.Mesh(geo('w10BeamNear',()=>w10Beam(8),1),MAT.soft); bm.position.set(x,ly,-12); world.add(bm);
      critters.push({tick(dt,time){ bm.rotation.y=time*0.7; }}); }
  },
  /* On the rock: lobster pots, coils of rope, bollards, piles of buoys, anchors, nets hung to dry, a shed now and then,
     black rocks with lichen and cushions of thrift; lanterns on posts after dark. Inside the lighthouse: the stores. */
  decor(S,D,R){
    if(D.wet||[3,4,5,6].some(k=>tileAt(D.x,D.ty+k)===GROUND)) return;
    const r=R(), y=D.ty*8, lit=!!TH.lit;
    if(TH.inside){
      if(r<0.1&&D.free(2)) put(S.near,w10dBarrel(),D.jx(),y,D.zb(1.4,2.4));
      else if(r<0.16&&D.free(1)) put(S.near,w10dCoil(),D.jx(),y,D.zb(1.3,2.4));
      else if(r<0.22&&D.free(2)) put(S.near,dCrate('#8a6a44'),D.jx(),y,D.zb(1.5,2.4));
      else if(r<0.27) put(S.near,w10dOilCan(),D.jx(),y,D.zb(1.3,2.4));
      return; }
    if(r<0.035&&D.free(6)&&D.open){ const x=D.jx(), z=D.zb(4.8,5.4), c=pick(R,w10ShedCols); put(S.near,w10dShed(c),x,y,z); if(lit||TH.storm){ put(S.glow,w10dShedGlow(),x,y,z); lamps.push({x:(x+4)/8,y:D.ty+0.8,z:(z+52)/8,col:0xffc870,power:0.9,reach:5}); } }
    else if(r<0.06&&D.free(3)&&D.open) put(S.near,w10dNets(),D.jx(),y,D.zb(3,4.4));
    else if(lit&&r<0.09&&D.free(2)&&D.open){ const x=D.jx(), z=D.zb(1.6,2.6); put(S.near,w10dLantern(),x,y,z); S.glow.push([x+2.1,y+9.1,z-0.8,1.6,2.2,1.6,'#ffd27a']); lamps.push({x:(x+2.9)/8,y:D.ty+1.25,z:z/8,col:0xffc870,power:1.2,reach:6}); }
    else if(r<0.15&&D.free(2)) put(S.near,w10dPot(R()<0.35),D.jx(),y,D.zb(1.5,4.4));
    else if(r<0.19&&D.free(1)) put(S.near,w10dCoil(),D.jx(),y,D.zb(1.3,3.4));
    else if(r<0.22&&D.free(1)) put(S.near,w10dBollard(),D.jx(),y,D.zb(1.4,2.6));
    else if(r<0.25&&D.free(2)) put(S.near,w10dBuoys(),D.jx(),y,D.zb(1.6,4));
    else if(r<0.27&&D.free(2)) put(S.near,w10dAnchor(),D.jx(),y,D.zb(1.8,4));
    else if(r<0.42) put(S.near,w10dRock(R),D.jx(),y,D.zb(1.2,5));
    else if(r<0.52) put(S.flora,w10dThrift(),D.jx(),y,D.zb(1.2,5),0.6);
    else if(r<0.62) put(S.flora,dTuft(pick(R,['#7a8a5a','#8a9a64','#6a7a50'])),D.jx(),y,D.zb(1.2,4.5),1.4);
    const f=R();
    if(f<0.1) put(S.flora,dTuft(pick(R,['#7a8a5a','#8a9a64'])),D.jx(),y,D.zf(),1.4);
    else if(f<0.15) put(S.near,[[-0.8,0,-0.6,1.6,0.8,1.2,pick(R,w10Rock)]],D.jx(),y,D.zf());
  }
};

/* Inside the lighthouse: the curved wall behind the lane, whitewashed stone in courses, deep windows on the storm with
   the rain running down them, iron brackets with lamps, and the old stair winding up the wall. */
function w10Inside(S,R){
  const W=S.W, H=S.L.H, far=S.far;
  for(let x=-12;x<W+12;x+=4){ far.push([x,-2,-3.4,4.02,H+8,0.6,(x/4)%2?'#e6e0d2':'#ece6da']);
    for(let y=0;y<H+6;y+=1.5) far.push([x,y,-2.82,4.02,0.08,0.05,'#cfc6b4']); }
  for(let y=4;y<H;y+=8+R()*3) for(let x=4+R()*6;x<W-2;x+=14+R()*8){
    far.push([x-0.3,y-0.3,-2.84,1.8,3.3,0.06,'#8a8070'],[x-0.2,y+2.9,-2.83,1.6,0.3,0.05,'#8a8070']);
    S.glowFar.push([x,y,-2.86,1.2,2.8,0.04,'#405a80']); far.push([x+0.55,y,-2.85,0.1,2.8,0.05,'#2a2420'],[x,y+1.35,-2.85,1.2,0.1,0.05,'#2a2420']); }
  for(let y=6;y<H;y+=7) for(let x=8+(y*3)%9;x<W-4;x+=18){ S.glow.push([x*8-0.8,y*8,-2.6*8+1,1.6,2.2,1.4,'#ffd27a']); far.push([x-0.15,y-0.35,-2.8,0.3,0.4,0.3,'#2a2c34'],[x-0.3,y-0.35,-2.78,0.6,0.1,0.5,'#2a2c34']); lamps.push({x,y:y+0.2,z:-1.6,col:0xffc870,power:1.1,reach:7}); }
  /* the stair: steps winding up the back of the wall */
  for(let y=0.5;y<H;y+=0.55){ const x=W/2+Math.sin(y*0.22)*(W/2-3); far.push([x-0.7,y,-3.0,1.4,0.22,0.5,'#7a5a3a'],[x-0.7,y-0.6,-3.02,0.15,0.6,0.15,'#3a3c44']); }
  S.addMotes('#ffe8b0',40,0.05,0.1,true);
}

/* ---------- the levels ---------- */
/* a fisherman's store past the hut: walled in to the top, a pipe in at the left and a pipe out at the right */
function w10Hut(B,x0,x1,H){ B.fill(x0-4,2,x0-1,H-1,GROUND).ground(x0,x1).fill(x0,2,x0,H-1,HARD).fill(x1,2,x1,H-1,HARD); return B; }
/* a wreck on the reef: a hull of hard block from x0 to x1 whose deck is at row `top`, and a broken mast standing at
   `mx` behind the lane with a rope hung from the end of its spar at `hx`, ten tiles over the deck. The scenery draws
   the planking, the mast and the spar from the note left on the level. */
function w10Wreck(B,x0,x1,top,mx,hx){ B.fill(x0,0,x1,top-1,HARD).vine(hx,top+10,6); const L=B.L; (L.wrecks=L.wrecks||[]).push([x0,x1,top,mx,hx,top+10]); return B; }

/* 10-1: Foghorn Cove. A grey dawn in the fog along the rocks of the cove, the surf too rough to swim: the first
   Snapjaws, the first thunderplum with a cracked rock to try it on, Volts and urchins to zap, a switch across the
   water that only lightning reaches (it opens the cubby with the drop in it), the first Honker, rocks to hop with a
   petrel to bounce off, and a pipe down to a fisherman's store. */
function w10l1(){
  const B=LevelBuilder(252,'foghorn');
  B.room(0,219).room(224,251,0,15,true);
  B.ground(0,25).ground(29,84).ground(89,99,4).ground(100,140).ground(144,146,4).ground(150,152,5).ground(156,158,4).ground(162,164,5).ground(168,219);
  B.sign(4,'Foghorn Point! The surf is far too rough to swim in.');
  B.coins(8,3,3).row(11,5,'?M?').enemy('foghornLobster',20);
  B.enemy('snapper',27,2,{rise:4}).arc(25,5,5);
  B.sign(32,'A Snapjaw! When his claws go up, he is about to lunge.');
  B.enemy('foghornLobster',40).ground(43,46,3).coins(43,4,4).arc(47,4,5).drop(49,6);
  /* the first thunderplum, and a cracked rock just ahead to try it on: a cache inside */
  B.sign(51,'A thunderplum! Press {run} to throw lightning. It cracks rock: try it on that wall!');
  B.row(54,5,'?T?');
  B.ground(60,66,5).clear(61,2,65,3).cracked(60,2,60,3).coinBox(61,2,65,3);
  B.enemy('volt',71).enemy('spikit',77);
  /* a switch across the water that only lightning reaches: it opens the red cubby on the rock */
  B.sign(80,'Lightning flips switches too, from far away. See the one across the water?');
  B.row(89,2,'X').fill(93,6,97,6,HARD).fill(97,4,97,5,HARD).row(93,4,'R').row(93,5,'R').drop(95,4,'storm').coins(94,5,3);
  B.enemy('foghornLobster',107);
  /* for Pogo: a ledge too high to jump to */
  B.row(112,8,'==').coins(112,9,2);
  B.checkpoint(118);
  B.row(121,5,'?T?');
  B.sign(126,'A Honker! His blast shoves you back. Wait for it to pass, or stomp him.');
  /* a petrel to bounce off, up to the ledge with the second drop */
  B.enemy('foghornPetrel',130,6,{rx:2}).row(131,9,'===').drop(132,10);
  B.enemy('foghornHooter',138);
  /* rocks to hop across the surf; for Pip, coins far out over them */
  B.enemy('snapper',142,2,{rise:4}).enemy('snapper',160,2,{rise:4,phase:0.8}).coins(144,11,20);
  /* for Nutmeg: an urchin pacing a fenced ledge of coins */
  B.row(173,6,'H=====H').row(173,7,'H').row(179,7,'H').enemy('spikit',176,7).coins(174,8,5);
  B.enemy('foghornLobster',172).enemy('volt',186,2,{phase:1.2});
  /* for Blorp: a lone pillar of rock */
  B.row(182,5,'?H?').fill(183,6,183,12,HARD).coinCol(183,13,2);
  B.warp(190,2,'w10a').warp(195,3,'w10b',true);
  B.stairs(198,5).fill(203,2,203,6,HARD);
  B.goal(208);
  /* the fisherman's store: buoys to bounce on, pots of coins, and a life */
  w10Hut(B,224,251,16);
  B.warp(226,2,'w10a',true).coinBox(230,3,234,4).bumper(237,3).coins(237,8,3).row(240,9,'====').coins(240,10,4).row(243,5,'?L?').warp(247,2,'w10b');
  return B.L;
}
/* 10-2: Gale Jetties. The gale getting up, the cloud racing in: out along the narrow plank jetties into the teeth of
   the wind, where Honkers blast from the far end; a run of bell buoys to bounce across; then the wrecks on the reef,
   crossed by ropes swinging from their broken masts, and a door down into the hold of the first one. */
function w10l2(){
  const B=LevelBuilder(270,'foghorn');
  B.room(0,235).room(240,269,0,15,true);
  B.ground(0,30).ground(93,128).ground(171,235);
  B.sign(4,'The gale is getting up! It blows hardest out along the jetties.');
  B.coins(8,3,3).row(11,5,'?M?').enemy('foghornLobster',20).enemy('foghornPetrel',26,7);
  /* the first jetty, straight into the wind, and a Honker at the far end of it */
  B.row(34,1,'==============================').wind(40,2,61,9,-12,0);
  B.sign(36,'Wind! Hold {run} to push into it.',2);
  B.coins(42,3,3).drop(46,4).enemy('foghornLobster',49,2).coins(53,3,4).enemy('foghornHooter',61,2);
  B.enemy('snapper',65,2,{rise:4}).row(67,1,'========');
  /* bell buoys over the surf; hold {jump} on the middle one for the first drop */
  B.sign(69,'Bell buoys! Land on one to bounce. Hold {jump} for a big bounce.',2);
  B.bumper(79,3).bumper(84,3).bumper(89,3).arc(77,7,15).drop(84,8);
  B.enemy('foghornPetrel',98,7,{rx:2}).row(99,5,'B?B');
  B.checkpoint(104);
  B.row(107,5,'?M?').enemy('foghornLobster',113).enemy('foghornHooter',124);
  /* for Pogo: a ledge too high to jump to */
  B.row(116,9,'==').coins(116,10,2);
  /* the wrecks: a hull on the reef, a rope from its broken mast, a second hull, a second rope */
  w10Wreck(B,132,142,5,139,147);
  B.sign(133,'Jump to the end of the rope to grab it. Press {jump} to let go.',5);
  B.door(136,5,'w10h');
  w10Wreck(B,152,160,5,157,165);
  B.enemy('foghornLobster',157,5).coins(145,11,6).coins(163,11,6);
  B.enemy('snapper',149,2,{rise:4}).enemy('snapper',168,2,{rise:4,phase:0.7});
  B.door(176,2,'w10i',true).enemy('foghornHooter',184);
  /* for Tumble: a cracked rock with a cache in it */
  B.ground(188,193,5).clear(189,2,192,3).cracked(188,2,188,3).coinBox(189,2,192,3).enemy('foghornLobster',197);
  /* for Blorp: a lone mooring post */
  B.row(200,5,'?H?').fill(201,6,201,12,HARD).coinCol(201,13,2);
  B.stairs(204,5).fill(209,2,209,6,HARD);
  B.goal(214);
  /* the hold of the wreck: dark and dripping, crates to climb, and the last drop up in the rafters */
  w10Hut(B,240,269,16);
  B.door(243,2,'w10h',true).coinBox(246,3,249,4).stairs(251,3).fill(254,2,256,4,HARD).row(257,7,'====').drop(259,8).coins(257,8,2).row(262,5,'?L?').door(266,2,'w10i');
  return B.L;
}
/* 10-3: Storm Cliff. The storm at its height, rain driving in and lightning over the sea: from a scrap of beach up the
   black cliff to the lighthouse road, ledge by ledge, while the tide comes in below and keeps coming. Zappy storm
   clouds hang over the ledges, Volts pace them, a Honker guards the turn, a chimney in the rock can be kicked up for
   a drop, and a cracked patch in the clifftop hides a cave. */
function w10l3(){
  const B=LevelBuilder(64,'foghorn',54);
  B.set('cliff',41).rise(0.22,32,10);
  B.fill(0,0,1,53,GROUND).fill(62,0,63,53,GROUND).ground(2,20);
  B.sign(5,'The tide is coming in, and fast! Up the cliff, quick.');
  B.row(7,6,'?M?').coins(12,3,3);
  /* for Tumble: a cracked door into the first rock */
  B.fill(22,0,28,4,GROUND).clear(23,2,27,3).cracked(22,2,22,3).coinBox(23,2,27,3).enemy('foghornLobster',26,5);
  B.fill(31,6,36,7,GROUND).enemy('spikit',34,8);
  B.fill(40,9,46,10,GROUND).drop(43,12).enemy('zappy',43,16,{rx:4});
  B.fill(50,12,56,13,GROUND).enemy('volt',53,14);
  B.fill(57,15,61,16,GROUND);
  /* a chimney in the rock: kick up it for the second drop */
  B.fill(58,21,58,29,HARD).coinCol(60,22,5).drop(60,29);
  B.fill(48,18,53,19,GROUND);
  /* the wide ledge halfway up */
  B.fill(34,20,45,21,GROUND).checkpoint(36,22).row(39,26,'?T?').enemy('volt',44,22,{phase:1});
  B.fill(26,23,31,24,GROUND).enemy('zappy',28,30,{rx:4});
  B.fill(16,26,22,27,GROUND).enemy('foghornHooter',17,28);
  /* for Pip: coins out in the rain */
  B.coins(9,25,5);
  B.fill(6,29,12,30,GROUND).enemy('foghornLobster',9,31);
  B.row(2,33,'====').row(8,36,'=====').coins(3,34,2);
  /* the clifftop, with a cracked patch over a little cave and the last drop inside it */
  B.fill(15,38,61,40,GROUND).fill(21,37,29,37,GROUND).clear(21,38,29,39).cracked(24,40,25,40).drop(28,38).coins(21,38,3);
  B.sign(18,'Nearly there! The lighthouse is just along the road.',41);
  B.enemy('foghornLobster',31,41);
  B.goal(36,41);
  return B.L;
}
/* 10-4: Up the Lighthouse. Inside at last, out of the storm: up the tower floor by floor, by doors that lead from one
   floor to the next, a stair of ledges, and a shaft to kick up; and on every floor the lamp's beams sweep the
   stairwell, on and off in turn, to be waited for and run past. A door on the middle floor leads to the keeper's
   store. The flag is in the lamp room at the top. */
function w10l4(){
  const B=LevelBuilder(68,'foghorn',64);
  B.room(0,39,0,63).room(44,67,0,15,true);
  B.fill(0,0,1,63,GROUND).fill(38,0,43,63,GROUND).ground(2,37);
  for(let k=1;k<=5;k++) B.fill(2,10*k,37,10*k+1,GROUND);
  /* the ground floor: the first beams */
  B.sign(4,'Inside the lighthouse! Up every floor to the lamp.');
  B.row(8,6,'?M?').coins(12,3,3).drop(15,4).enemy('foghornLobster',18);
  B.sign(20,'The lamp\'s beams sweep the stairs. Wait for one to go dark, then go!');
  for(let i=0;i<3;i++) B.laser(24+i*3,9,'d',8,3.2,3.2-i*0.5,{duty:0.45});
  B.door(34,2,'w10d1').door(35,12,'w10d1',true);
  /* the first floor: beams up through the boards, and a stair of ledges to a gap in the ceiling */
  B.enemy('volt',27,12).laser(22,11,'u',8,3,0,{duty:0.45}).laser(18,11,'u',8,3,1.5,{duty:0.45});
  B.row(10,14,'===').row(4,17,'====').clear(2,20,5,21).row(2,20,'====').coins(10,15,3);
  /* the middle floor: the halfway flag, the keeper's store, a hidden step up to a high shelf, a sweep of four beams */
  B.checkpoint(9,22).row(12,26,'?T?').door(16,22,'w10s').door(19,22,'w10t',true);
  B.row(21,24,'i').row(24,26,'==').drop(25,27);
  for(let i=0;i<4;i++) B.laser(27+i*2,29,'d',7,3.4,3.4-i*0.45,{duty:0.45});
  B.enemy('spikit',31,22).door(35,22,'w10d2').door(3,32,'w10d2',true);
  /* the third floor: a Honker, and a shaft to kick up with a beam across it */
  B.enemy('foghornLobster',12,32).enemy('foghornHooter',24,32);
  B.fill(33,34,33,39,HARD).clear(34,40,37,41).laser(38,37,'l',4,3.5,0,{duty:0.4});
  B.sign(29,'Kick from wall to wall to climb the shaft.',32);
  /* the fourth floor: a last sweep, right to left */
  B.enemy('volt',26,42,{phase:0.6}).coins(28,44,3);
  for(let i=0;i<3;i++) B.laser(22-i*3,49,'d',7,3.2,3.2-i*0.5,{duty:0.45});
  B.enemy('foghornLobster',10,42).door(4,42,'w10d4').door(4,52,'w10d4',true);
  /* the lamp room */
  B.sign(7,'The lamp room! Night is falling outside.',52).coins(10,54,3);
  B.goal(16,52);
  /* the keeper's store: crates to climb, the last drop on the top shelf, and a life */
  w10Hut(B,44,67,16);
  B.door(46,2,'w10s',true).coinBox(49,3,51,4).stairs(53,3).fill(56,2,58,4,HARD).row(58,7,'===').drop(59,8).row(62,5,'?L?').door(64,2,'w10t');
  return B.L;
}
/* 10-5: The Lamp at Night. The storm has blown itself out, and the lamp is lit and turning. Out along the causeway in
   the dark under the old signal gantries, whose beams sweep the path; buoys over the surf, a Honker, a last wreck
   with a rope and a hold, Zappies in the last of the cloud; then the pipe down to the deck at the lighthouse's foot,
   where Admiral Inkwell comes up through the boards. */
function w10l5(){
  const B=LevelBuilder(216,'foghorn');
  B.room(0,139).room(144,183).room(188,215,0,15,true).set('lamp',164);
  B.ground(0,44).ground(58,80).ground(102,139);
  B.sign(4,'Night, and the lamp is lit. Out along the causeway to the lighthouse!');
  B.coins(7,3,3).row(10,5,'?M?').enemy('foghornLobster',17).arc(18,4,5).drop(20,6);
  /* the first gantry: its beams sweep the causeway */
  B.fill(28,7,40,7,HARD); for(let i=0;i<4;i++) B.laser(30+i*3,7,'d',5,3.2,3.2-i*0.45,{duty:0.45});
  B.enemy('volt',42);
  /* bell buoys over the surf; a big bounce from the middle one reaches the second drop */
  B.bumper(49,3).bumper(54,3).coins(49,7,6).drop(54,9).enemy('snapper',51.5,2,{rise:4});
  B.enemy('foghornHooter',68).enemy('zappy',72,9,{rx:5}).enemy('foghornLobster',76);
  /* the last wreck, and a rope from its mast; a door down into its hold */
  w10Wreck(B,84,92,5,90,97);
  B.door(86,5,'w10k').coins(95,12,4).enemy('foghornPetrel',63,7,{rx:2});
  B.checkpoint(108).row(111,5,'?T?').door(104,2,'w10l',true);
  B.enemy('volt',117,2,{phase:0.8}).enemy('spikit',120);
  /* the second gantry, sweeping the other way */
  B.fill(122,7,131,7,HARD); for(let i=0;i<3;i++) B.laser(129-i*3,7,'d',5,3,3-i*0.5,{duty:0.45});
  B.sign(132,'Admiral Inkwell! Jump his tentacles. When he flops on the deck, stomp him!');
  B.warp(135,2,'w10boss');
  /* the deck at the foot of the lighthouse */
  B.fill(140,2,143,15,GROUND).ground(144,183).fill(144,2,145,15,HARD).fill(182,2,183,15,HARD);
  B.warp(146,2,'w10boss',true);
  B.boss(170,150,178,12,'inkwell');
  /* the wreck's hold: crates, a high shelf with the last drop, and a life */
  B.fill(184,2,187,15,GROUND).ground(188,215).fill(188,2,188,15,HARD).fill(215,2,215,15,HARD);
  B.door(190,2,'w10k',true).coinBox(193,3,196,4).stairs(198,3).fill(201,2,203,4,HARD).row(204,7,'===').drop(205,8).row(208,5,'?L?').door(212,2,'w10l');
  return B.L;
}

/* ---------- the island on the map ---------- */
defWorld({n:10,name:'Foghorn Point',theme:'foghorn',levels:[w10l1,w10l2,w10l3,w10l4,w10l5],
  map:{
    /* turf on black rock, greyer and barer on the heights */
    ground:(h,p)=>[h>=3?(p<0.4?['#5a6458','#525c50']:['#646c5e','#5c6456']):p<0.3?['#6a7a5a','#62724f']:['#5e6e52','#56664a'],['#3a3d44','#33363c']],
    pond:['#8ab8c0','#3a7a8a','#24525e'],
    scatter(M,c){ const r=c.r;
      if(r<0.05&&c.clear(1.6)) M.put(M.land,w10dShed(w10ShedCols[(c.r2*5)|0]),c.x,c.y,c.z,0.4);
      else if(r<0.13) M.put(M.land,w10dPot(c.r2<0.4),c.x,c.y,c.z,0.7);
      else if(r<0.2) M.put(M.land,w10dRock(c.R),c.x,c.y,c.z,0.9);
      else if(r<0.24) M.put(M.land,w10dBuoys(),c.x,c.y,c.z,0.7);
      else if(r<0.27&&c.clear(1.6)) M.put(M.land,w10dNets(),c.x,c.y,c.z,0.5);
      else if(r<0.42) M.put(M.flora,w10dThrift(),c.x,c.y,c.z,0.9,0.6);
      else if(r<0.54) M.put(M.flora,dTuft('#7a8a5a'),c.x,c.y,c.z,0.8,1); },
    /* the lighthouse on its rock, its lamp blinking, with sheds and pots round its foot */
    landmark(M,x,y,z){ const k=0.62;
      M.put(M.land,w10Light(),x,y,z,k); M.blink(M.part(w10LightGlow(),x,y,z,k,MAT.glow));
      M.lamp(x,y+46.4*k*S8+0.4,z,0xfff0b0,1.6,9,true);
      M.put(M.land,w10dShed(w10ShedCols[1]),x+1.3,y,z+0.9,0.36); M.put(M.land,w10dPot(true),x-1.2,y,z+1.1,0.7); M.put(M.land,w10dBuoys(),x-0.9,y,z+1.4,0.7); }
  }});
