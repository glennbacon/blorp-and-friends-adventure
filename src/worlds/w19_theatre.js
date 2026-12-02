/* ================= World 19: Shadowplay Theatre ================= */
/* A shadow-puppet theatre. Behind the stage hang great paper screens lit from behind, amber, rose, jade and
   moon-white, and in front of them the plays go on: black cut-outs on sticks, paper trees and castles, a dragon,
   waves that bob. Red curtains hang from the flies, stage lights glow on their battens, sandbags hang on their ropes.
   The stage itself is plain wooden boards, footlights along the lip, painted flats and props about. Stage doors
   and trapdoors lead from scene to scene, the curtain rises for a few seconds at the press of a button, spotlights
   sweep the boards (and hurt), sandbag ropes swing over the orchestra pit, stage lifts go up and down on their
   scales, and a paper dragon carries you over the sea. Its own creatures are shadow puppets: Sir Shadow the
   knight, the Wirebird, the Snapjaw crocodile under the stage, and the Lampmoth. 19-1 is the amber forest play,
   19-2 the rose-red castle play, 19-3 the jade sea play, 19-4 backstage among the ropes, 19-5 the moonlit finale. */

/* ---------- the tune ---------- */
/* @song */
/* D minor, a shadow-play gamelan in a little theatre: a bright metallophone carries the tune, a plucked zither ripples
   the chords, a gong-ish bass strikes the roots, a soft reed organ holds the harmony, and hand drums and a woodblock
   keep it walking. The middle lifts through G minor and B flat like the curtain going up on a new scene. */
SONGS.theatre=(()=>{
  const a1='D5 - F5 A5 G5 - F5 E5  D5 - - - A4 - D5 E5  F5 - A5 Bb5 A5 - G5 F5  E5 - - - - - . .  ';
  const a2='D5 - F5 A5 G5 - F5 E5  D5 - A4 - F5 - E5 D5  C5 - D5 E5 F5 - E5 C5  D5 - - - - - . .  ';
  const b='Bb5 - A5 - G5 - F5 -  A5 - - - D5 - - -  G5 - F5 - E5 - D5 -  E5 - - - A4 - - -  Bb4 - D5 F5 Bb5 - A5 G5  A5 - F5 D5 A5 - - -  G5 - E5 C5 G5 - F5 E5  A5 - - - C#5 - - -  ';
  const lead=a1+a2+a1+a2+b+a1+a2;
  const A='Dm Dm Bb A Dm Dm C Dm ', ch=A+A+'Gm Dm C A Bb Dm C A '+A;
  const d1='k . t b s . t c ', d2='k t . b s . c c ', d3='k . t b s . T c ', fill='k . s s s . pc pc ';
  const four=d1+d2+d3+fill;
  return song({key:'D minor',bpm:112,spb:2,bpb:4,ec:0.75,fb:0.3},
    [{w:'triangle',v:0.2,h:3,a:0.004,g:0.95,r:0.4,e:1,pan:-0.1},lead],
    [{w:'sine',v:0.1,h:2,a:0.003,g:0.6,r:0.3,pan:0.3},musArp(ch,8,'1 5 8 5 3^ 5 8 5','D4')],
    [{w:'square',v:0.024,det:8,a:0.09,s:0.7,g:0.95,lp:[2,2.2],r:0.5,pan:-0.25},musChord(ch,8,'x - - - x - - -','D3')],
    [{w:'triangle',v:0.26,g:0.8,h:2.76},musArp(ch,8,'1 - . 5 1 - 5 .','D2')],
    [{dr:1,v:0.8},four+four+four+four+four+four+four+four]);
})();
/* @endsong */

/* ---------- colours ---------- */
const w19Ink='#221833', w19Ink2='#2e2350', w19Gold='#e8b04a', w19Rose='#e0607a', w19Jade='#4cc8a0';
/* the paper screens for each play: two tints of lantern light */
const w19Scr={forest:['#e0954a','#e8a85a'],castle:['#d85a68','#e07478'],sea:['#3aa890','#4cb89e'],back:['#c07a3a','#d08c48'],moon:['#c8c8e8','#b4b4dc']};

/* ---------- models (eighths of a tile unless they say otherwise) ---------- */
/* footlight: a brass cup on the lip of the stage, and its bulb (glow) */
function w19dFoot(){ return [[-1.2,0,-0.8,2.4,0.8,1.6,'#a8782a'],[-0.9,0.8,-0.5,1.8,0.5,1,'#d8a840']]; }
/* a painted cut-out tree on a brace: a flat, green and gold, standing behind the lane */
function w19dTreeFlat(R){ const c=pick(R,['#4f9a5a','#5aa868','#6ab070']), l=shade(c,1.2), d=shade(c,0.75), h=10+R()*4, b=[[-0.8,0,-0.3,1.6,h,0.6,'#8a5a32']];
  for(let k=0;k<4;k++){ const w=12-k*2.6, y=h-2+k*3.2; b.push([-w/2,y,-0.3,w,3.4,0.6,k%2?l:c],[-w/2+0.6,y+0.4,0.32,w-1.2,0.3,0.1,d]); }
  b.push([-0.6,h+11,-0.3,1.2,1.4,0.6,c],[-0.3,0,-5,0.6,h*0.7,0.6,'#6a4a2a'],[-0.3,0,-5,0.6,0.6,5,'#6a4a2a']);
  return b; }
/* a cut-out battlement on a brace, grey stone painted on board */
function w19dWallFlat(R){ const s='#a89aa8', d='#7a6a80', w=10+R()*6, h=7+R()*3, b=[[-w/2,0,-0.3,w,h,0.6,s]];
  for(let x=-w/2;x<w/2-1;x+=3) b.push([x,h,-0.3,1.6,1.6,0.6,s]);
  for(let y=1.5;y<h;y+=2.2) b.push([-w/2+0.4,y,0.32,w-0.8,0.25,0.1,d]);
  b.push([-1,1,0.33,2,3,0.1,'#4a3a50'],[-0.3,0,-4,0.6,h*0.8,0.6,'#6a4a2a']);
  return b; }
/* a shield on a stand, a banner on a pole */
function w19dBanner(c){ return [[-0.3,0,-0.3,0.6,13,0.6,'#6a4a2a'],[-0.8,13,-0.8,1.6,1,1.6,w19Gold],[0.3,6.5,-0.2,4,6,0.4,c],[0.3,5.4,-0.2,1.6,1.1,0.4,c],[2.7,5.4,-0.2,1.6,1.1,0.4,c],[1.4,8.6,0.22,1.8,1.8,0.1,w19Gold]]; }
/* a wave cut-out on a stick: the sea play's waves, which bob */
function w19dWave(c){ const d=shade(c,0.75), l=shade(c,1.25); return [[-6,0,-0.3,12,2.4,0.6,c],[-5,2.4,-0.3,4,1.6,0.6,c],[-4,4,-0.3,2,1.2,0.6,l],[1,2.4,-0.3,4,1.4,0.6,c],[2,3.8,-0.3,2.4,1,0.6,l],[3.6,3.4,-0.3,1.4,1,0.6,'#f4fff8'],[-5.2,1,0.32,10,0.3,0.1,d],[-0.3,-6,-0.6,0.6,6,0.4,'#6a4a2a']]; }
/* a sandbag on its rope, a coil of rope, a prop crate, a stool, a trunk */
function w19dSandbag(h){ return [[-0.25,4,-0.25,0.5,h,0.5,'#d8c8a0'],[-1.6,0,-1.4,3.2,3.2,2.8,'#b09870'],[-1.2,3.2,-1,2.4,0.8,2,'#9a8460'],[-1.62,1.2,-1.42,3.24,0.4,2.84,'#8a7450']]; }
function w19dCoil(){ return [[-2.4,0,-2.4,4.8,0.8,4.8,'#d8c8a0'],[-2,0.8,-2,4,0.8,4,'#c8b890'],[-1.6,1.6,-1.6,3.2,0.7,3.2,'#d8c8a0'],[-0.8,0.6,-0.8,1.6,1.8,1.6,'#5a3a2a']]; }
function w19dCrate(R){ const c=pick(R,['#a8784a','#b88a58','#987048']), d=shade(c,0.7), s=5+R()*2; return [[-s/2,0,-s/2,s,s,s,c],[-s/2-0.05,0.4,-s/2-0.05,s+0.1,0.6,s+0.1,d],[-s/2-0.05,s-1,-s/2-0.05,s+0.1,0.6,s+0.1,d],[-0.4,0.4,s/2,0.8,s-0.8,0.1,d],[-1.4,s*0.45,s/2+0.05,2.8,1,0.1,'#f0e0c0']]; }
function w19dStool(){ const k='#7a4a2a'; return [[-2,3.4,-2,4,0.8,4,'#a8683a'],[-1.8,0,-1.8,0.6,3.4,0.6,k],[1.2,0,-1.8,0.6,3.4,0.6,k],[-1.8,0,1.2,0.6,3.4,0.6,k],[1.2,0,1.2,0.6,3.4,0.6,k]]; }
function w19dTrunk(){ const c='#8a3a3a'; return [[-3.5,0,-2.2,7,3.6,4.4,c],[-3.7,3.6,-2.4,7.4,1.6,4.8,shade(c,1.15)],[-3.72,0.6,-2.42,7.44,0.5,4.84,w19Gold],[-3.72,3.0,-2.42,7.44,0.5,4.84,w19Gold],[-0.6,2.8,2.42,1.2,1.4,0.2,w19Gold]]; }
/* a lamp on a stand (its lens is glow); a paper lantern on a pole */
function w19dLampStand(){ const k='#3a3040'; return [[-0.4,0,-0.4,0.8,9,0.8,k],[-2,0,-2,4,0.6,4,k],[-1.6,9,-1.4,3.2,2.6,2.8,'#4a4050'],[-1.2,9.4,1.4,2.4,1.8,0.3,'#2a2030']]; }
function w19dLantern(c){ return [[-0.3,0,-0.3,0.6,10,0.6,'#6a4a2a'],[-0.3,10,-0.3,3,0.5,0.6,'#6a4a2a'],[1.6,8.6,-0.2,0.2,1.4,0.2,'#3a2a20'],[0.6,5.6,-1.4,3,0.4,2.8,'#3a2a20'],[0.6,8.6,-1.4,3,0.4,2.8,'#3a2a20']]; }
function w19dLanternGlow(c){ return [[0.4,6,-1.6,3.4,2.6,3.2,c]]; }
/* a paper lotus and a paper flower, for the lip */
function w19dLotus(c){ const l=shade(c,1.2); return [[-1.8,0,-1.2,3.6,0.8,2.4,'#5aa868'],[-1.4,0.8,-0.4,1,1.6,0.8,c],[0.4,0.8,-0.4,1,1.6,0.8,c],[-0.5,0.8,-1,1,2.2,1,l],[-0.5,0.8,0.2,1,1.4,1,l]]; }
function w19dPaperFlower(c){ return [[-0.2,0,-0.2,0.4,3.4,0.4,'#4f9a5a'],[-1.1,3.4,-0.3,2.2,1.4,0.6,c],[-0.6,2.9,-0.3,1.2,2.4,0.6,c],[-0.35,3.75,0.32,0.7,0.7,0.1,w19Gold]]; }
/* a costume rail with robes on it, a ladder leaning on nothing much, for backstage */
function w19dRack(){ const k='#4a4050', b=[[-6,0,-0.4,0.6,11,0.8,k],[5.4,0,-0.4,0.6,11,0.8,k],[-6,10.4,-0.3,12,0.5,0.6,k],[-7,0,-1.5,2.6,0.5,3,k],[4.4,0,-1.5,2.6,0.5,3,k]];
  ['#c8384a','#3a6ac8','#e8b04a','#6a3a8a'].forEach((c,i)=>{ const x=-5+i*2.6; b.push([x,3,-1,2.2,7,2,c],[x+0.6,9.6,-0.2,1,0.8,0.4,'#d8d0c0'],[x-0.1,8.4,-1.1,2.4,0.4,2.2,shade(c,1.25)]); });
  return b; }
function w19dLadder(){ const k='#9a7048', b=[[-3,0,-0.4,0.7,18,0.7,k],[2.3,0,-0.4,0.7,18,0.7,k]]; for(let y=2;y<18;y+=3) b.push([-2.4,y,-0.3,4.8,0.5,0.5,k]); return b; }

/* far away, in whole tiles: the cut-outs of each play, all in ink, a little lace of light let through them */
function w19fTree(R){ const k=w19Ink, h=2.4+R()*1.6, w=2.4+R()*1.4, b=[[-0.2,0,-0.05,0.4,h,0.1,k]];
  for(let i=0;i<4;i++){ const ww=w*(1-i*0.22); b.push([-ww/2,h-0.6+i*0.9,-0.05,ww,0.9,0.1,k]); }
  b.push([-w*0.45,h+0.6,-0.05,0.6,0.5,0.1,k],[w*0.3,h+0.2,-0.05,0.5,0.4,0.1,k],[-0.05,-1.6,-0.1,0.1,1.6,0.05,'#5a4030']);
  return b; }
function w19fCastle(R){ const k=w19Ink, w=5+R()*4, h=3+R()*1.5, b=[[-w/2,0,-0.05,w,h,0.1,k]];
  for(const q of [[-w/2,1.4],[w/2-1.4,1.4],[-0.8,1.6]]){ const th=h+1.6+R()*2; b.push([q[0],0,-0.05,q[1],th,0.1,k]); for(let x=q[0];x<q[0]+q[1];x+=0.5) b.push([x,th,-0.05,0.3,0.35,0.1,k]); b.push([q[0]+q[1]/2-0.05,th+0.35,-0.05,0.1,0.8,0.1,k],[q[0]+q[1]/2+0.05,th+0.75,-0.05,0.6,0.35,0.1,k]); }
  for(let x=-w/2;x<w/2;x+=0.6) b.push([x,h,-0.05,0.35,0.35,0.1,k]);
  return b; }
function w19fShip(){ const k=w19Ink; return [[-3,0,-0.05,6,0.9,0.1,k],[-2.4,-0.3,-0.05,4.8,0.4,0.1,k],[-0.1,0.9,-0.05,0.2,4.4,0.1,k],[-2,1.6,-0.05,1.8,2.4,0.1,k],[0.2,1.4,-0.05,2.2,2.8,0.1,k],[0.1,5.3,-0.05,0.8,0.4,0.1,k]]; }
function w19fPagoda(){ const k=w19Ink, b=[]; let y=0;
  for(let i=0;i<4;i++){ const w=3.6-i*0.7; b.push([-w/2*0.7,y,-0.05,w*0.7,1,0.1,k],[-w/2-0.4,y+1,-0.05,w+0.8,0.3,0.1,k],[-w/2-0.6,y+1.2,-0.05,0.4,0.3,0.1,k],[w/2+0.2,y+1.2,-0.05,0.4,0.3,0.1,k]); y+=1.3; }
  b.push([-0.05,y,-0.05,0.1,1.2,0.1,k]); return b; }
/* a paper dragon on two sticks, for the castle and moon plays; head toward +x */
function w19fDragon(){ const k=w19Ink, b=[];
  for(let i=0;i<9;i++){ const x=-6+i*1.1, y=Math.sin(i*0.9)*0.7; b.push([x,y,-0.05,1.2,1,0.1,k],[x+0.3,y+1,-0.05,0.5,0.4,0.1,k]); }
  b.push([3.8,0.1,-0.05,1.8,1.4,0.1,k],[5.4,0.3,-0.05,1.1,0.6,0.1,k],[4.2,1.5,-0.05,0.3,0.9,0.1,k],[4.8,1.4,-0.05,0.3,0.7,0.1,k],[-7,-0.3,-0.05,1.2,0.4,0.1,k],[-0.05,-3,-0.1,0.1,3,0.05,'#5a4030'],[-4.05,-3,-0.1,0.1,3.3,0.05,'#5a4030']);
  return b; }
/* a crane, for the moon play */
function w19fCrane(){ const k=w19Ink; return [[-0.6,1.6,-0.05,1.6,0.8,0.1,k],[0.8,2.2,-0.05,0.2,1.4,0.1,k],[0.8,3.5,-0.05,0.8,0.25,0.1,k],[-0.2,0,-0.05,0.1,1.6,0.1,k],[0.2,0,-0.05,0.1,1.6,0.1,k],[-1.8,2,-0.05,1.6,0.3,0.1,k],[-1.4,2.3,-0.05,1.2,0.6,0.1,k]]; }
/* a stage light on its batten: a black can, a lens of light (glow) */
function w19fSpot(){ return [[-0.35,0,-0.4,0.7,0.8,0.8,'#2a2430'],[-0.1,0.8,-0.1,0.2,0.4,0.2,'#2a2430']]; }

/* the plats a paper dragon is made of: one body segment, its top at 0, and a head and a tail; in tiles */
function w19mDragonSeg(w,c){ const d=shade(c,0.7), l=shade(c,1.25), b=[[0,-0.45,-0.55,w,0.45,1.1,c]];
  for(let x=0.2;x<w;x+=0.6) b.push([x,-0.5,-0.6,0.12,0.55,1.2,w19Gold]);
  b.push([0.1,-0.1,-0.56,w-0.2,0.1,1.12,l],[0.2,0,-0.15,w-0.4,0.25,0.3,d]);
  for(let x=0.4;x<w-0.2;x+=0.8) b.push([x,0.2,-0.1,0.3,0.25,0.2,w19Gold]);
  return b; }
function w19mDragonHead(c){ const d=shade(c,0.7), b=[[0,-0.6,-0.5,1.3,1.1,1,c],[1.3,-0.5,-0.45,0.8,0.6,0.9,c],[1.3,-0.7,-0.4,0.8,0.2,0.8,'#fff4e0'],[0.6,0.3,0.51,0.4,0.35,0.05,'#fff4e0'],[0.75,0.35,0.56,0.2,0.2,0.05,INK],
  [0.1,0.5,-0.4,0.25,0.7,0.2,w19Gold],[0.5,0.5,-0.4,0.25,0.5,0.2,w19Gold],[2.1,-0.3,-0.1,0.6,0.1,0.1,w19Gold],[2.1,-0.15,-0.1,0.1,0.5,0.1,w19Gold],[-0.05,-0.62,-0.52,0.2,1.15,1.04,d]];
  return b; }
function w19mDragonTail(c){ return [[-1.2,-0.4,-0.3,1.2,0.35,0.6,c],[-1.9,-0.3,-0.2,0.8,0.25,0.4,c],[-2.4,-0.2,-0.1,0.6,0.5,0.2,w19Gold]]; }

/* ---------- the world's own creatures ---------- */
/* Sir Shadow: a shadow-puppet knight on his rod, gold lace punched through his armour; head toward +x */
function w19mKnight(){ const k=w19Ink, l=w19Gold; return [
  [-1.6,0,-0.4,1,3,0.8,k],[0.6,0,-0.4,1,3,0.8,k],[-2,3,-0.5,4,3.6,1,k],[-2.4,3,-0.4,0.5,2.4,0.8,k],
  [-1.4,3.6,0.52,0.6,0.6,0.1,l],[0.2,4.4,0.52,0.6,0.6,0.1,l],[-0.6,5.4,0.52,0.6,0.6,0.1,l],[-1.5,6.2,0.52,3,0.3,0.1,l],
  [-1.4,6.6,-0.5,2.8,2.4,1,k],[0.2,7.6,0.52,1.2,0.4,0.1,'#fff4d8'],[-1.4,8.8,-0.5,2.8,0.4,1,k],
  [-1.2,9.2,-0.3,1,1.2,0.6,w19Rose],[-2.1,9.8,-0.3,1,1,0.6,w19Rose],[-2.8,9.2,-0.3,0.8,0.8,0.6,w19Rose],
  [-0.5,3.2,0.55,2.6,3,0.2,k],[-0.3,3.4,0.76,2.2,0.3,0.1,l],[-0.3,5.9,0.76,2.2,0.3,0.1,l],[0.6,4.1,0.76,0.4,1.4,0.1,w19Rose],
  [-0.2,0,-1,0.35,4,0.35,'#8a6a40']]; }
function w19mLance(){ return [[0,-0.25,-0.2,4.4,0.5,0.4,'#4a3a2a'],[4.4,-0.4,-0.25,1.2,0.8,0.5,w19Gold],[-0.6,-0.6,-0.4,0.8,1.2,0.8,w19Ink]]; }
/* the Wirebird: a paper bird on a rod, rose lace in its wings; head toward +x. Its wings are separate. */
function w19mBird(){ const k=w19Ink; return [[-2.4,1.2,-1,4.4,2.4,2,k],[1.6,2.6,-0.8,1.8,1.8,1.6,k],[3.4,2.9,-0.3,1.6,0.5,0.6,w19Gold],[2.4,3.6,0.82,0.6,0.6,0.1,'#fff4d8'],
  [-4.4,1.8,-0.3,2.2,0.8,0.6,k],[-5.2,2.2,-0.3,1,1.2,0.6,k],[-1.4,1.6,1.02,0.5,0.5,0.1,w19Rose],[0,2.2,1.02,0.5,0.5,0.1,w19Rose],[-0.2,-3,-0.2,0.35,4.2,0.35,'#8a6a40']]; }
function w19mBirdWing(s){ const k=w19Ink2; return [[-1.6,0,-0.3,3.2,0.6,0.6,k],[-1.2,0.6,-0.3,2.4,1.4*s,0.6,k],[-0.6,0.6+1.4*s,-0.3,1.4,1.2*s,0.6,k],[-0.3,0.9,0.32,0.6,0.6*s,0.1,w19Rose]].map(b=>s<0?[b[0],b[1]+b[4],b[2],b[3],-b[4],b[5],b[6]]:b); }
/* Snapjaw: a crocodile cut-out that lives under the stage, jaws up. Its upper jaw is separate. */
function w19mCroc(){ const k='#1c2a30', j=w19Jade; return [[-3,0,-1.4,6,8,2.8,k],[-2.6,8,-1.2,5.2,3,2.4,k],[-2.6,11,-1.2,5.2,1,2.4,'#f4f0e0'],
  [-3.6,4,1.42,1.4,1.4,0.1,j],[-1,2,1.42,1.4,1.4,0.1,j],[1.6,4.6,1.42,1.2,1.2,0.1,j],[-1.4,6.6,1.42,1.2,1.2,0.1,j],[-3.4,1,-0.4,0.8,6,0.8,k],[2.6,1,-0.4,0.8,6,0.8,k],
  [-2.4,9.4,1.22,0.4,0.6,0.1,'#ffe14d'],[1.8,9.4,1.22,0.4,0.6,0.1,'#ffe14d']]; }
function w19mCrocJaw(){ const k='#1c2a30'; return [[-2.6,0,-1.2,5.2,6,2.4,k],[-2.6,0,-1.2,5.2,0.8,2.4,'#f4f0e0'],[-1.4,6,-0.8,2.8,1,1.6,k],[-1.2,6.4,0.8,0.6,0.6,0.1,'#3a1a1a'],[0.6,6.4,0.8,0.6,0.6,0.1,'#3a1a1a'],
  [-2.2,1.6,1.22,1.2,1.2,0.1,w19Jade],[0.6,3.2,1.22,1.2,1.2,0.1,w19Jade],[-2.7,1.4,-0.6,0.3,0.8,1.2,'#ffe14d'],[2.4,1.4,-0.6,0.3,0.8,1.2,'#ffe14d']]; }
/* the Lampmoth: a furry cream moth with eyes on its wings. Its wings are separate. */
function w19mMoth(){ const c='#f0e2c0', d='#c8b48a'; return [[-1.2,0.6,-1,2.4,3.4,2,c],[-1,0,-0.8,2,0.8,1.6,d],[-1.4,3.4,-1.2,2.8,2.4,2.4,'#fff0d4'],
  [-1,4.4,1.22,0.8,0.8,0.1,INK],[0.3,4.4,1.22,0.8,0.8,0.1,INK],[-0.8,4.8,1.3,0.3,0.3,0.05,WHITE],[0.5,4.8,1.3,0.3,0.3,0.05,WHITE],
  [-1.6,5.6,-0.2,0.3,2,0.3,d],[1.3,5.6,-0.2,0.3,2,0.3,d],[-2.2,7.4,-0.2,0.9,0.4,0.3,d],[1.3,7.4,-0.2,0.9,0.4,0.3,d],[-0.8,3.4,1.25,1.6,0.3,0.1,'#e0a8b0']]; }
function w19mMothWing(s){ const c='#e8d4a8', b=[[0,-2.4,-0.2,4.4*s,5,0.4,c],[0.6*s,-3.2,-0.2,3*s,1,0.4,c],[1.4*s,-0.6,0.22,1.6*s,1.6,0.1,'#5a3a6a'],[1.8*s,-0.2,0.3,0.8*s,0.8,0.1,w19Gold],[0.4*s,-2,0.22,3.6*s,0.3,0.1,'#c8b48a']];
  return b.map(q=>q[3]<0?[q[0]+q[3],q[1],q[2],-q[3],q[4],q[5],q[6]]:q); }
/* a theatre mask on little legs, for the Grumblobs; a painted cloud on a stick, for the Petalpuffs */
function w19mMask(){ const g='#f0c850', d='#b8862a'; return [[-3.4,1.4,-1.6,6.8,5.4,3.2,g],[-2.6,6.8,-1.4,5.2,0.8,2.8,g],[-3,0.8,-1.4,6,0.6,2.8,d],
  [-2.4,4,1.62,1.8,1.3,0.2,INK],[0.6,4,1.62,1.8,1.3,0.2,INK],[-1.9,4.4,1.8,0.6,0.6,0.1,WHITE],[1.1,4.4,1.8,0.6,0.6,0.1,WHITE],
  [-2,2.2,1.62,4,0.6,0.2,INK],[-2.6,2.6,1.62,0.8,0.6,0.2,INK],[1.8,2.6,1.62,0.8,0.6,0.2,INK],[-0.4,3.2,1.62,0.8,0.8,0.2,d],
  [-3.2,5.8,1.62,1.2,0.4,0.2,w19Rose],[2,5.8,1.62,1.2,0.4,0.2,w19Rose],[-3.8,4,-0.4,0.6,3,0.8,'#c8384a'],[3.2,4,-0.4,0.6,3,0.8,'#c8384a'],
  [-2.6,0,-0.8,1.6,1.4,1.6,w19Ink],[1,0,-0.8,1.6,1.4,1.6,w19Ink]]; }
function w19mCloud(){ const w='#f4ecff', s='#c8b8e8'; return [[-3.6,1.6,-0.6,7.2,3,1.2,w],[-2.2,4.4,-0.6,4.4,1.8,1.2,w],[-3.2,1.2,-0.5,6.4,0.6,1,s],
  [-1.5,3.2,0.62,0.8,1,0.1,INK],[0.7,3.2,0.62,0.8,1,0.1,INK],[-0.5,2.5,0.62,1,0.35,0.1,INK],[-2.5,2.6,0.62,0.8,0.5,0.1,'#ffb3c7'],[1.7,2.6,0.62,0.8,0.5,0.1,'#ffb3c7'],[-0.25,-2.6,-0.25,0.5,4.2,0.5,'#8a6a40']]; }
/* a gilt sun-mask for a flying Batty: no, a spinning paper star for the Wisps */
function w19mWisp(){ const c='#fff0c0'; return [[-1.6,-0.5,-0.5,3.2,1,1,c],[-0.5,-1.6,-0.5,1,3.2,1,c],[-1,-1,-0.6,2,2,1.2,'#ffe08a']]; }

/* ---------- Sir Shadow ---------- */
/* A puppet knight. He marches his stretch of stage, turning at walls and edges. When the hero is in front of him
   and close, on his level, he lowers his lance (a clear half-second) and then lunges three tiles, fast, and stands a
   moment to get his breath. Stomp him from above at any time. */
defEnemy('theatreKnight',{w:0.8,h:1.15,stomp:true,
  init(e){ e.vx=-1.3; e.dir=-1; e.st=0; e.stT=0; },
  mesh(){ const g=G1('w19Knight',w19mKnight), u=g.userData; u.lance=vmesh('w19Lance',w19mLance); u.lance.position.set(1.4*S8,5.4*S8,0.2*S8); g.add(u.lance); return g; },
  tick(e,dt){ const p=player;
    if(e.st===0){ e.dir=e.vx<0?-1:1; if(ledgeAhead(e)) e.vx=-e.vx; walk(e,dt);
      if(e.onGround&&!p.dead&&(p.x-e.x)*e.dir>0.4&&Math.abs(p.x-e.x)<5&&Math.abs(p.y-e.y)<1.2){ e.st=1; e.stT=0.55; if(onScreen(e)){ soundAt(e.x); sfx.thud&&sfx.thud(); } } }
    else if(e.st===1){ e.stT-=dt; const v=e.vx; e.vx=0; walk(e,dt); e.vx=v; if(e.stT<=0){ e.st=2; e.stT=0.5; e.vx=e.dir*6; } }
    else if(e.st===2){ e.stT-=dt; if(walk(e,dt)||ledgeAhead(e)||e.stT<=0){ e.st=3; e.stT=0.9; e.vx=0; } }
    else { e.stT-=dt; walk(e,dt); if(e.stT<=0){ e.st=0; e.vx=e.dir*1.3; } } },
  anim(e,m,dt,time){ const u=m.userData; m.scale.x=e.dir; m.rotation.y=0;
    u.lance.rotation.z=e.st===1?-0.35+Math.sin(time*40)*0.05:e.st===2?0:e.st===3?-0.5:0.6+Math.sin(time*3+e.x)*0.08;
    m.rotation.z=e.st===0?Math.sin(time*7+e.x)*0.07:e.st===2?-0.12*e.dir:0; m.position.y=e.y+(e.st===0?Math.abs(Math.sin(time*7+e.x))*0.06:0); }});

/* ---------- the Wirebird ---------- */
/* A paper bird held up on a rod. It perches where it is put, bobbing; when the hero comes under its beat it flaps
   hard for half a second (its warning), then swoops down to his height and up again `span` tiles along (default 8,
   leftward unless `dir` is 1), and perches there to come back the other way. It can be stomped. */
defEnemy('theatreBird',{w:0.9,h:0.7,stomp:true,fly:true,
  init(e,d){ e.ox=d.x; e.oy=d.y; e.span=d.span||8; e.dir=d.dir||-1; e.st=0; e.stT=0.8; e.u=0; e.depth=3; },
  mesh(){ const g=G1('w19Bird',w19mBird), u=g.userData; u.wl=vmesh('w19BirdWL',()=>w19mBirdWing(1)); u.wr=vmesh('w19BirdWR',()=>w19mBirdWing(1));
    u.wl.position.set(-0.2*S8,3.4*S8,0.6*S8); u.wr.position.set(-0.2*S8,3.4*S8,-0.9*S8); g.add(u.wl,u.wr); return g; },
  tick(e,dt){ const p=player; e.stT-=dt;
    if(e.st===0){ e.x=e.ox; e.y=e.oy+Math.sin(e.t*2.2)*0.2;
      if(e.stT<=0&&!p.dead&&Math.abs(p.x-(e.ox+e.dir*e.span*0.5))<e.span*0.5+1.5&&p.y<e.oy-0.5){ e.st=1; e.stT=0.5; if(onScreen(e,3)){ soundAt(e.x); sfx.caw(); } } }
    else if(e.st===1){ e.x=e.ox+Math.sin(e.t*60)*0.06; if(e.stT<=0){ e.st=2; e.u=0; e.depth=clamp(e.oy-(p.y+0.4),1,8); } }
    else { e.u+=dt/1.7; const u=Math.min(1,e.u); e.x=e.ox+e.dir*e.span*u; e.y=e.oy-e.depth*4*u*(1-u); if(u>=1){ e.ox=e.x; e.dir=-e.dir; e.st=0; e.stT=1.2; } } },
  anim(e,m,dt,time){ const u=m.userData, f=e.st===1?Math.sin(time*40)*0.9:e.st===2?Math.sin(time*10)*0.3-0.2:Math.sin(time*6+e.ox)*0.4; u.wl.rotation.x=f; u.wr.rotation.x=-f;
    m.scale.x=e.st===2?e.dir:-e.dir; m.rotation.z=e.st===2?(e.u<0.5?-0.35:0.35):0; }});

/* ---------- Snapjaw ---------- */
/* A crocodile cut-out that lives under the stage, in a gap between the boards (put it at y 2 over the gap). Every
   `gap` seconds (default 2.6) its eyes peek up over the edge for most of a second (it cannot hurt anyone yet), then
   it snaps up `rise` tiles (default 3.5) with its jaws open and sinks back down. Only a fool lands on its jaws as it
   rises; on the way down its head can be stomped. */
defEnemy('theatreCroc',{w:0.85,h:1.4,stomp:true,fly:true,
  init(e,d){ e.base=d.y-1.6; e.y=e.base-0.6; e.rise=d.rise||3.5; e.gap=d.gap||2.6; e.st=0; e.stT=(d.phase||0)+0.5; e.vy=0; },
  mesh(){ const g=G1('w19Croc',w19mCroc), u=g.userData; u.jaw=vmesh('w19CrocJaw',w19mCrocJaw); u.jaw.position.set(0,11*S8,-1.2*S8); g.add(u.jaw); return g; },
  box:e=>e.st>=2?[e.y,e.h]:null, spiky:e=>e.st===2,
  tick(e,dt){ e.stT-=dt;
    if(e.st===0){ e.y=e.base-0.6; if(e.stT<=0){ e.st=1; e.stT=0.8; } }
    else if(e.st===1){ e.y+=(e.base+0.75-e.y)*Math.min(1,dt*8); if(e.stT<=0){ e.st=2; e.vy=Math.sqrt(2*30*(e.rise+0.2)); if(onScreen(e,2)){ soundAt(e.x); sfx.chomp?sfx.chomp():sfx.kick(); } } }
    else { e.vy-=30*dt; e.y+=e.vy*dt; if(e.st===2&&e.vy<0) e.st=3; if(e.st===3&&e.y<=e.base-0.6){ e.st=0; e.stT=e.gap; e.vy=0; } } },
  anim(e,m,dt,time){ const u=m.userData; m.visible=e.y>e.base-0.55; u.jaw.rotation.x=0; u.jaw.rotation.z=e.st===2?0.7:e.st===3?0.15:0;
    m.position.x=e.x+(e.st===1?Math.sin(time*30)*0.03:0); }});

/* ---------- the Lampmoth ---------- */
/* A moth drawn to the lights. It flutters in a little loop about its lamp, and when the hero comes within six
   tiles it drifts after him, slowly, up to `rx` tiles (default 3) from home, at its own height. Good to bounce off. */
defEnemy('theatreMoth',{w:0.8,h:0.7,stomp:true,fly:true,
  init(e,d){ e.ox=d.x; e.oy=d.y; e.rx=d.rx===undefined?3:d.rx; e.hx=d.x; },
  mesh(){ const g=G1('w19Moth',w19mMoth), u=g.userData; u.wl=vmesh('w19MothWL',()=>w19mMothWing(-1)); u.wr=vmesh('w19MothWR',()=>w19mMothWing(1));
    u.wl.position.set(-1*S8,3.4*S8,-0.4*S8); u.wr.position.set(1*S8,3.4*S8,-0.4*S8); g.add(u.wl,u.wr); return g; },
  tick(e,dt){ const p=player, near=!p.dead&&Math.abs(p.x-e.ox)<6+e.rx, tx=near?clamp(p.x,e.ox-e.rx,e.ox+e.rx):e.ox;
    e.hx+=clamp(tx-e.hx,-1,1)*1.3*dt; e.x=e.hx+Math.cos(e.t*2.3)*0.5; e.y=e.oy+Math.sin(e.t*4.6)*0.3; },
  anim(e,m,dt,time){ const u=m.userData, f=Math.sin(time*22+e.ox)*0.7; u.wl.rotation.y=f; u.wr.rotation.y=-f; m.rotation.z=Math.sin(time*2.3+e.ox)*0.15; }});

/* ---------- the theme ---------- */
THEMES.theatre={ music:'theatre', air:'crowd', play:'forest',
  sky:['#160c24','#2c1838','#5a2c3a'], skyMid:0.5, glowCol:0xffc070, sunGlow:0.3, stars:0,
  fog:0x3a2030, fogNear:22, fogFar:110,
  hemiSky:0xffe8cc, hemiGround:0x6a4050, hemiI:0.6, sunI:0.6, sunCol:0xffe0b0, sunDir:[-0.4,0.8,0.45],
  top:'#c98e52', topS:['#d49a5c','#be844a','#dca468','#c48a50'], dirt:'#4a2430', dirtS:['#5a2a38','#3e1e2a','#6a3040'], cap:'#c98e52', capL:'#ecc08a', capD:'#8a5a32',
  brick:['#b8483e','#7a2a2a','#e8806a'], hard:['#8a6a52','#b8967a','#5a4232'], pipe:['#d8a840','#fff0b0','#9a7020','#5a3a10'],
  semi:'plank', plat:['#e8c890','#8a3a3a'], dust:'#f0d8b0', back:-6, lip:true, fringe:null,
  liquid:{kind:'void'}, pool:{kind:'water',a:'#3aa8a0',b:'#c8fff0',op:0.6},
  bounce:{kind:'drum',cols:['#c8384a','#f4e0c0','#8a2030']}, bounceCol:'#ffe0c0', crack:['#b89878','#dcc0a0','#7a5a40'],
  rope:['#e8d8b0','#a89870','#e8b04a'], bumper:['#c8384a','#f4e0c0','#e8b04a'], door:['#3a2030','#8a3040','#e8b04a'],
  cart:['#c8384a','#e8b04a','#2a1a20'], rail:['#3a2a30','#5a4a40'], scale:['#a87a4a','#6a4a2a'], laser:'#fff0a0',
  disc:['#fff6e0','#fffdf2','#c9b8e0'], bloom:1.0, hi:0.12, rays:0, vig:0.5, sat:1.08, ao:0.8, dof:0.45,
  grade:{shadow:[0.98,0.92,1.06],high:[1.06,1.0,0.94]},
  skins:{blob:w19mMask,puff:w19mCloud,wisp:w19mWisp}, wispCol:0xffe08a,
  looks:[null,
    /* 19-2: the castle play, under rose light */
    {play:'castle',sky:['#1e0c1c','#3a1428','#6a2434'],fog:0x40182a,hemiSky:0xffd8d8,hemiGround:0x6a3048,sunCol:0xffc8c0,glowCol:0xff8a8a,
      grade:{shadow:[1.0,0.9,1.02],high:[1.08,0.98,0.96]}},
    /* 19-3: the sea play, under jade light, and the sea itself painted cloth that can be swum */
    {play:'sea',sky:['#081a1c','#12302e','#1e4a44'],fog:0x123a36,hemiSky:0xd8fff0,hemiGround:0x2a5a50,sunCol:0xd0fff0,glowCol:0x7ee0c0,
      liquid:{kind:'water',a:'#2a8a8a',b:'#b8fff0',op:0.86,mirror:0.3},grade:{shadow:[0.92,1.0,1.04],high:[1.0,1.04,1.0]}},
    /* 19-4: backstage among the ropes and props, dim, with work lamps */
    {play:'back',sky:['#0c0a10','#1a1418','#2a2020'],fog:0x1a1418,hemiSky:0xffe0c0,hemiGround:0x4a3a3a,hemiI:0.56,sunI:0.45,sunCol:0xffd8a8,glowCol:0xffb860,
      dark:0.45,darkAmb:0x3a3040,grade:{shadow:[0.96,0.94,1.04],high:[1.06,1.0,0.94]}},
    /* 19-5: the finale, moon-white, the great moon on the screen */
    {play:'moon',sky:['#0c1030','#1c2050','#3a3a70'],fog:0x24244a,hemiSky:0xeef0ff,hemiGround:0x4a4a7a,hemiI:0.64,sunI:0.62,sunCol:0xf0f0ff,glowCol:0xd8d8ff,
      grade:{shadow:[0.94,0.95,1.1],high:[1.04,1.02,1.04]}}],

  /* The far view: the stage floor running back to a row of great paper screens, lit from behind, framed in dark
     wood; the play's cut-outs on their sticks in front of them; red curtains and a valance hanging from the flies,
     stage lights on a batten, sandbags on their ropes, and dust floating in the light. Backstage the screens are seen
     from behind (dim, with the puppeteers' lamps), and there are ladders and flats leaning on brick. */
  scenery(S,R){
    const W=S.W, far=S.far, gf=S.glowFar, play=TH.play||'forest', scr=w19Scr[play]||w19Scr.forest, back=play==='back';
    /* a level with an under-stage raises the whole view to the upper stage; the under-stage gets a dark back wall */
    const oy=S.L.stageY||0, n0=far.length, n1=gf.length;
    /* the stage floor, back to the screens, and the dark under it */
    for(let x=-60;x<W+60;x+=16){ far.push([x,-8,-15,16.05,9.7,9.2,x%32?'#b07a46':'#a87242']);
      for(let z=-14;z<-6;z+=1.4) far.push([x,1.705,z,16.05,0.02,0.06,'#7a5030']); }
    /* the screens: panels of glowing paper in dark frames, one taller in the middle of each bay */
    const top=back?11:13.5;
    for(let x=-50;x<W+50;x+=14){ const c=scr[((x/14)|0)&1], h=top-2.2;
      gf.push([x+0.5,2.2,-16.3,13,h,0.2,back?shade(c,0.55):c]);
      far.push([x,1.7,-16,0.5,top-1.2,0.6,'#3a2418'],[x,top,-16,14,0.6,0.6,'#3a2418'],[x,1.7,-16,14,0.5,0.6,'#3a2418']);
      for(let k=1;k<4;k++) far.push([x+0.5+k*3.25,2.2,-16.08,0.06,h,0.04,'#c89050']);
      far.push([x+0.5,2.2+h/2,-16.08,13,0.06,0.04,'#c89050']);
      if(play==='moon'&&R()<0.5){ const mx=x+4+R()*6, my=6.5+R()*2; gf.push([mx-2,my-1.4,-16.15,4,2.8,0.1,'#ffffff'],[mx-1.4,my-2,-16.15,2.8,4,0.1,'#ffffff']); } }
    /* the cut-outs of the play, between the screens and the stage */
    for(let x=-40;x<W+40;){ const z=-14.6+R()*0.8, y=2.3+R()*1.2;
      if(play==='forest'){ put(far,w19fTree(R),x,y,z); if(R()<0.3) put(far,w19fTree(R),x+2,y-0.3,z+0.3); x+=4+R()*5; }
      else if(play==='castle'){ put(far,w19fCastle(R),x,y,z); x+=10+R()*8; }
      else if(play==='sea'){ x+=10+R()*10; }
      else if(play==='moon'){ put(far,R()<0.5?w19fPagoda():w19fTree(R),x,y,z); if(R()<0.5) put(far,w19fCrane(),x+3,y,z+0.3); x+=8+R()*8; }
      else { x+=999; } }
    /* things on sticks that move: waves for the sea, a ship; dragons and birds over the castle and the moon */
    const movers=[];
    if(play==='sea'){ for(let row=0;row<3;row++) for(let x=-30;x<W+30;x+=7){ movers.push({f:()=>w19dWave(row===1?'#1e3a40':w19Ink),key:'w19WaveFar'+row,k:1/8*(1.4-row*0.2),x:x+row*2.3,y:2.4+row*1.1,z:-14.4+row*0.3,amp:0.35,rate:1.3,roll:0.06,ph:x*0.7+row}); }
      for(let x=20;x<W;x+=60+R()*30) movers.push({f:w19fShip,key:'w19Ship',k:1,x,y:4.4,z:-14.5,amp:0.25,rate:1,roll:0.08,ph:x}); }
    if(play==='castle'||play==='moon') for(let x=30;x<W;x+=70+R()*40) movers.push({f:w19fDragon,key:'w19DragonFar',k:1,x,y:9+R()*2,z:-14.2,amp:0.6,rate:0.8,roll:0.05,ph:x,dx:1.2});
    for(const q of movers){ const m=new T.Mesh(geo(q.key,()=>scaled(q.f(),q.k*8),1/8),MAT.vox); world.add(m);
      critters.push({tick(dt,time){ m.position.set(q.x+(q.dx?Math.sin(time*0.3+q.ph)*q.dx*3:0),q.y+oy+Math.sin(time*q.rate+q.ph)*q.amp,q.z); m.rotation.z=Math.sin(time*q.rate*1.3+q.ph)*q.roll; }}); }
    /* backstage: a brick wall behind it all, flats leaning on it, ladders and work lamps */
    if(back){ for(let x=-50;x<W+50;x+=2) for(let y=11.6;y<20;y+=0.8) far.push([x+((y*1.25)&1),y,-16.4,1.95,0.75,0.4,(R()<0.5)?'#5a3a36':'#4e3230']);
      for(let x=-30;x<W+30;x+=9+R()*10){ const c=pick(R,['#4a6a5a','#6a4a5a','#5a5a7a']); far.push([x,1.7,-14.8,4,7+R()*3,0.3,c],[x+0.5,4,-14.45,3,0.15,0.05,shade(c,1.3)]); } }
    /* the valance and the curtains, deep red, hanging from the flies */
    const cur=back?'#4a1a24':'#8a1a2a', cur2=shade(cur,1.25), cur3=shade(cur,0.75);
    for(let x=-50;x<W+50;x+=1.2) far.push([x,15.2,-6.5,1.2,4,0.5+((x/1.2)&1)*0.3,((x/1.2)&1)?cur:cur2]);
    for(let x=-50;x<W+50;x+=2.4) far.push([x+0.2,14.9,-6.2,2,0.3,0.3,w19Gold]);
    for(let x=-30;x<W+30;x+=42+R()*20){ for(let i=0;i<5;i++) far.push([x+i*0.8,3+i*1.6,-8.5,0.8,16-i*1.6,0.6+(i&1)*0.4,i&1?cur3:cur]);
      for(let i=0;i<5;i++) far.push([x+11-i*0.8,3+i*1.6,-8.5,0.8,16-i*1.6,0.6+(i&1)*0.4,i&1?cur3:cur]);
      far.push([x-0.2,2.5,-8.6,1.2,0.5,1,w19Gold],[x+10.2,2.5,-8.6,1.2,0.5,1,w19Gold]); }
    /* a batten of stage lights, with beams; sandbags on their ropes */
    for(let x=-30;x<W+30;x+=3.6) far.push([x,14,-9,3.62,0.2,0.2,'#2a2430']);
    for(let x=-20;x<W+20;x+=7+R()*5){ put(far,w19fSpot(),x,13.2,-9); gf.push([x-0.25,13.05,-8.75,0.5,0.25,0.4,back?'#ffb860':scr[0]]);
      if(R()<0.6) S.addShaft(x,7.5+oy,-8.5,1.6+R(),12,back?'#ffc890':scr[1],(R()-0.5)*0.6); }
    for(let x=-20;x<W+20;x+=11+R()*14){ const h=3+R()*6, z=-7.2-R()*2; far.push([x,h+0.8,z,0.07,18-h,0.07,'#d8c8a0']); put(far,scaled(w19dSandbag(0),1/8),x,h,z); }
    /* the paper dragons the levels ride: each is a rail cart, hidden, with a dragon drawn where it is */
    for(const d of (S.L.dragons||[])){ const c=play==='moon'?'#e8e8ff':'#c8384a', g=new T.Group(), body=new T.Mesh(geo('w19DSeg'+d[2]+c,()=>w19mDragonSeg(d[2],c),1),MAT.vox),
        head=new T.Mesh(geo('w19DHead'+c,()=>w19mDragonHead(c),1),MAT.vox), tail=new T.Mesh(geo('w19DTail'+c,()=>w19mDragonTail(c),1),MAT.vox);
      head.position.set(d[2]-0.2,0.1,0); g.add(body,head,tail); world.add(g); let pl=null;
      critters.push({tick(dt,time){ if(typeof plats==='undefined') return;
        if(!pl||plats[pl.i]!==pl){ pl=null; for(const q of plats) if(q.ax==='r'&&Math.abs(q.ox-d[0])<0.01&&Math.abs(q.oy-d[1])<0.01){ pl=q; break; } }
        if(!pl){ g.position.set(d[0],d[1],0); return; } if(pl.mesh) pl.mesh.visible=false;
        const going=pl.trig===1?1:pl.trig===3?-1:0; g.position.set(pl.x,pl.y,0); head.rotation.z=Math.sin(time*(going?6:2))*0.12+(going>0?0.1:0); head.position.y=0.1+Math.sin(time*3)*0.06; tail.rotation.z=Math.sin(time*5+1)*0.25; }}); }
    if(oy){ for(let i=n0;i<far.length;i++) far[i][1]+=oy; for(let i=n1;i<gf.length;i++) gf[i][1]+=oy;
      for(let x=-40;x<W+40;x+=4){ far.push([x,1.7,-3.2,4.02,oy-1.6,0.4,(x/4)&1?'#2a1c26':'#241820'],[x,oy-2.4,-3,4.02,0.5,0.4,'#5a3a2a']);
        if(R()<0.3){ gf.push([x+1.6,oy-3.4,-2.75,0.6,0.5,0.1,'#ffe0a0']); lamps.push({x:x+1.9,y:oy-3.6,z:-2.5,col:0xffd8a0,power:1,reach:6}); } } }
    /* dust in the light */
    S.addWeather('dust',{n:60,size:[0.07,0.07],vel:[0.1,0.12,0],sway:[0.4,0.3,0.5],cols:[scr[1],'#fff4e0'],op:0.8,glow:1});
    if(play==='moon') S.addWeather('petal',{n:30,cols:['#ffffff','#f0e8ff','#ffd8e8'],vel:[-0.6,-0.8,0]});
  },
  /* On the stage: footlights along the lip, painted flats and props behind the lane, each play its own: cut-out
     trees, battlements and banners, waves that bob, crates and sandbags and costume rails backstage, paper lanterns
     for the moon. */
  decor(S,D,R){
    if(D.wet) return;
    const play=TH.play||'forest', y=D.ty*8, r=R();
    const roofed=[3,4,5,6,7,8,9,10].some(k=>tileAt(D.x,D.ty+k)===GROUND);
    /* footlights every other tile, on the lip in front */
    if(D.x%3===0){ const x=D.x*8+4, z=D.zf(); put(S.near,w19dFoot(),x,y,z); S.glow.push([x-0.6,y+1.3,z-0.3,1.2,0.8,0.6,play==='moon'?'#eef0ff':'#ffe0a0']); }
    if(roofed){ if(r<0.12&&D.free(1)) put(S.near,pick(R,[()=>w19dCrate(R),w19dCoil,w19dTrunk])(),D.jx(),y,D.zb(1.6,2.6)); return; }
    if(r<0.07&&D.free(6)&&D.open){
      if(play==='forest') put(S.flora,w19dTreeFlat(R),D.jx(),y,D.zb(3,4.6),0.08);
      else if(play==='castle') put(S.near,w19dWallFlat(R),D.jx(),y,D.zb(3,4.6));
      else if(play==='sea'){ const x=D.jx(), z=D.zb(2.4,3.6), ph=R()*6, c=pick(R,['#2a6a6a','#3a8a7a','#24585a']), m=new T.Mesh(geo('w19Wave'+c,()=>w19dWave(c),1/8),MAT.vox); world.add(m);
        critters.push({tick(dt,time){ m.position.set(x/8,(y+3)/8+Math.sin(time*1.6+ph)*0.18,z/8); m.rotation.z=Math.sin(time*1.2+ph)*0.08; }}); }
      else if(play==='back') put(S.near,R()<0.5?w19dRack():w19dLadder(),D.jx(),y,D.zb(3,4.4));
      else { const x=D.jx(), z=D.zb(2.4,3.6), c=pick(R,['#ffd0a0','#ffe8c0','#f0d0ff']); put(S.near,w19dLantern(c),x,y,z); put(S.glow,w19dLanternGlow(c),x,y,z); lamps.push({x:(x+2)/8,y:D.ty+1,z:z/8,col:0xffe8c8,power:1,reach:5}); } }
    else if(r<0.1&&D.free(2)&&D.open&&(play==='back'||play==='castle')){ const x=D.jx(), z=D.zb(2,3.2);
      if(play==='back'){ put(S.near,w19dLampStand(),x,y,z); S.glow.push([x-1.1,y+9.6,z+1.6,2.2,1.4,0.3,'#ffe0a0']); lamps.push({x:x/8,y:D.ty+1.4,z:z/8+0.3,col:0xffc880,power:1.4,reach:7}); }
      else put(S.near,w19dBanner(pick(R,[w19Rose,'#3a5ac8',w19Gold])),x,y,z); }
    else if(r<0.17&&D.free(1)) put(S.near,pick(R,[()=>w19dCrate(R),w19dStool,w19dTrunk,w19dCoil])(),D.jx(),y,D.zb(1.6,3.4));
    else if(r<0.21&&D.free(2)&&play==='back') put(S.near,w19dSandbag(8),D.jx(),y,D.zb(1.6,3));
    else if(r<0.3) put(S.flora,play==='moon'||play==='sea'?w19dLotus(pick(R,['#ffd0e0','#ffffff','#f0d0ff'])):w19dPaperFlower(pick(R,[w19Rose,w19Gold,'#f4f0e0','#8ac8ff'])),D.jx(),y,D.zb(1.3,2.6),0.6);
  }
};

/* ---------- the levels ---------- */
/* a secret room past the hut: walled in to the top, a pipe or door in at the left */
function w19Hut(B,x0,x1,H){ B.fill(x0-4,2,x0-1,H-1,GROUND).ground(x0,x1).fill(x0,2,x0,H-1,HARD).fill(x1,2,x1,H-1,HARD); return B; }
/* a paper dragon to ride: a rail cart dressed as a dragon. The scenery hides the cart and draws the dragon on it. */
function w19Dragon(B,x,y,w,path,speed){ B.cart(x,y,w,path,speed); (B.L.dragons=B.L.dragons||[]).push([x,y,w]); return B; }

function w19stub(){ const B=LevelBuilder(64,'theatre'); B.ground(0,63).coins(8,3,3).drop(14,3).drop(22,3).drop(30,3).row(18,5,'?M?').enemy('theatreKnight',26).enemy('theatreMoth',34,5).goal(40); return B.L; }
/* 19-1: Curtain Up. The amber forest play, and the first night: masks and Sir Shadow on the boards, the first stage
   door through a painted flat, a sandbag rope over the orchestra pit, a run over trapdoors that give way, a stage lift
   on its scales, a door up to the catwalk in the flies, Snapjaw under the boards, and a dressing-room door to the
   secret room. */
function w19l1(){
  const B=LevelBuilder(236,'theatre');
  B.room(0,205).room(210,235,0,15,true);
  B.ground(0,40).ground(52,66).ground(73,83).ground(92,100,7).ground(101,140).ground(144,205);
  B.sign(4,'The show is about to start! On with you, scene by scene.');
  B.coins(8,3,3).row(12,5,'?M?').enemy('blob',18);
  B.sign(21,'Sir Shadow lowers his lance before he lunges. Jump on him!');
  B.enemy('theatreKnight',26);
  /* the first stage door, through a painted flat that reaches the flies */
  B.sign(29,'A stage door! Stand in front of it and press {down}.');
  B.fill(33,2,34,15,HARD).door(31,2,'a').door(36,2,'a');
  /* the orchestra pit, and a sandbag rope to swing over it; for Pip, coins far out */
  B.vine(45,10,6).coins(43,11,6);
  B.row(55,5,'B?B').enemy('theatreMoth',58,5,{rx:2});
  /* for Pogo: a plank too high to jump to */
  B.row(61,7,'===').coins(61,8,3);
  /* trapdoors that give way: the first drop is on them */
  B.sign(63,'Trapdoors! Keep running.');
  B.row(67,1,'KKKKKK').drop(70,3).enemy('blob',78);
  /* the stage lift */
  B.sign(81,'A stage lift. Stand on one side to raise the other!');
  B.scales(84,3,89,4,3,2).coins(93,8,3).enemy('blob',97,7);
  B.checkpoint(110);
  B.row(114,5,'?M?').spikes(105,107).coins(105,3,3);
  /* a door up to the catwalk in the flies, for the second drop, and back down by the same door */
  B.door(121,2,'b').fill(125,10,138,10,HARD).door(126,11,'b').coins(129,11,5).drop(136,11);
  B.enemy('theatreKnight',130).enemy('blob',136);
  /* Snapjaw under the boards */
  B.sign(139,'Snapjaw lives under the stage. When his eyes peek out, wait for the snap!');
  B.enemy('theatreCroc',142,2,{gap:2.4});
  B.enemy('theatreMoth',152,5,{rx:3}).row(149,5,'B?BIB');
  /* for Blorp: a tall flat flown in from the flies, nothing to kick off; for Tumble: a prop store with a cracked door */
  B.fill(158,6,158,12,HARD).coinCol(158,13,2);
  B.fill(163,2,167,4,HARD).clear(164,2,166,3).cracked(163,2,163,3).coinBox(164,2,166,3);
  B.enemy('theatreKnight',170).door(174,2,'s');
  B.stairs(177,5).fill(182,2,182,6,HARD);
  B.goal(187);
  /* the dressing room: a drum to bounce up to the third drop */
  w19Hut(B,210,235,16);
  B.door(212,2,'s').coinBox(215,3,218,4).row(221,2,'J').coinCol(221,5,3).row(223,9,'====').drop(225,10).coins(223,10,1).row(229,5,'?L?');
  return B.L;
}
/* 19-2: Scene by Scene. The rose-red castle play, told in five scenes, each a stage of its own walled to the flies
   and joined to the next by a stage door: the castle gate, where a lever raises the red curtain for a few seconds;
   the great hall, with the Wirebirds and a bell-rope over the moat; the tower, climbed on blue flats that swing in
   while the curtain is up; the throne room (the checkpoint), with Snapjaw under the boards; and the last scene. */
function w19l2(){
  const B=LevelBuilder(272,'theatre');
  /* the five scenes are one stage, walled to the flies between them */
  B.room(0,241).room(246,271,0,15,true);
  for(const x of [46,47,100,101,150,151,205,206]) B.fill(x,2,x,15,HARD);
  /* scene one: the castle gate */
  B.ground(0,25).ground(32,46);
  B.sign(3,'The castle play, in five scenes. Through each stage door to the next!');
  B.coins(7,3,3).row(10,5,'?M?').enemy('blob',17);
  /* for Pogo: a balcony too high to jump to */
  B.row(14,9,'==').coins(14,10,2);
  B.sign(20,'This lever raises the red curtain for six seconds. Blue flats swing in. Hurry!');
  B.button(23,2,6).row(26,2,'UUUUUU').drop(28,4).fill(37,2,37,15,RED).enemy('theatreKnight',40).door(43,2,'a');
  /* scene two: the great hall */
  B.ground(47,65).ground(77,100);
  B.door(49,2,'a');
  B.sign(52,'A Wirebird flaps before it swoops. Duck out of the way, or stomp it!');
  B.enemy('theatreBird',61,8).row(57,5,'B?BIB');
  /* the moat, a bell-rope over it; for Pip, coins far out */
  B.vine(70,10,6).coins(68,11,6);
  B.enemy('blob',82);
  /* a drum under the minstrels' gallery: bounce high for the second drop */
  B.row(86,1,'J').coinCol(86,4,3).fill(88,9,92,9,HARD).drop(91,10).coins(88,10,2).enemy('theatreBird',95,8).door(97,2,'b');
  /* scene three: the tower, climbed on the blue flats */
  B.ground(101,150);
  B.door(103,2,'b').row(107,5,'?B?').enemy('theatreMoth',114,7,{rx:2});
  B.sign(110,'The tower! Pull the lever, then up the blue flats.');
  B.button(113,2,8).row(118,4,'UU').row(122,6,'UU').row(126,8,'UU').row(131,10,'UU');
  B.fill(136,2,144,10,HARD).door(141,11,'c').coins(137,11,3).enemy('blob',143,11);
  /* for Tumble: a cracked way into the foot of the tower */
  B.clear(137,2,143,3).cracked(136,2,136,3).coinBox(138,2,142,3);
  /* scene four: the throne room */
  B.ground(151,167).ground(170,205);
  B.door(153,2,'c').checkpoint(157);
  B.row(161,5,'?M?').enemy('theatreCroc',168.5,2,{gap:2.4}).coins(166,7,5);
  B.enemy('theatreBird',178,8).enemy('theatreKnight',183);
  /* for Rocko: coins on a bed of spikes in the throne's foot */
  B.fill(186,2,186,3,HARD).spikes(187,189,2).coins(187,3,3).fill(190,2,190,3,HARD);
  B.sign(193,'One more curtain. Pull and run!');
  B.button(195,2,6).fill(199,2,199,15,RED).enemy('blob',201).door(203,2,'d');
  /* scene five: the bows, and a door to the secret room */
  B.ground(206,241);
  B.door(208,2,'d').enemy('theatreKnight',214).door(212,2,'e');
  B.goal(220);
  /* the green room: a drum up to the third drop */
  w19Hut(B,246,271,16);
  B.door(248,2,'e').coinBox(251,3,254,4).row(257,2,'J').coinCol(257,5,3).row(259,9,'====').drop(261,10).coins(259,10,1).row(265,5,'?L?');
  return B.L;
}

/* 19-3: The Paper Sea. The jade sea play: the sea is painted cloth, and can be swum. A paper dragon carries the hero
   over the widest water while Wirebirds swoop like gulls, Snapjaw snaps from between the boards of the jetties, a
   puppet string swings over the strait, a second, longer dragon flies past a perch in the sky, and a door on the last
   jetty leads to a flooded grotto. */
function w19l3(){
  const B=LevelBuilder(260,'theatre');
  B.room(0,230).room(235,259,0,15,true);
  B.ground(0,30).ground(45,60).ground(95,130).ground(142,149).ground(152,160).ground(193,230);
  B.sign(3,'The sea play! The waves are only painted cloth: you can swim in them.');
  B.coins(7,3,3).row(10,5,'?M?').enemy('blob',17).row(22,5,'B?B');
  /* the first strait, with planks to hop and Snapjaw between them */
  B.row(33,4,'===').row(39,4,'===').enemy('theatreCroc',37,2,{gap:2.2,rise:3});
  B.enemy('theatreKnight',53);
  /* the first dragon: the first drop rides at the top of its flight */
  B.sign(57,'A paper dragon! Climb on its back and away you go.');
  w19Dragon(B,61,2,4,[[8,3],[14,0],[8,-3]]).drop(78,7).enemy('theatreBird',80,11,{span:8});
  /* for Pip: coins far out over the open sea */
  B.coins(66,11,9);
  B.checkpoint(102);
  B.row(106,5,'?M?').enemy('theatreMoth',112,6,{rx:3}).enemy('blob',118);
  /* for Pogo: a buoy too high to jump to */
  B.row(123,8,'==').coins(123,9,2);
  /* a puppet string over the second strait */
  B.vine(135,10,6).coins(133,11,6);
  B.enemy('theatreCroc',150,2,{gap:2.6});
  /* the second dragon, longer and higher; the second drop is on a perch in the sky above its back */
  w19Dragon(B,161,2,4,[[6,4],[16,0],[6,-4]]).fill(175,9,177,9,HARD).drop(176,10).enemy('theatreBird',186,12,{span:7});
  /* for Blorp: a lighthouse flat flown in from the flies, with nothing to kick off */
  B.enemy('theatreKnight',197).door(200,2,'s').fill(205,6,205,12,HARD).coinCol(205,13,2);
  B.goal(211);
  /* the flooded grotto: swim down for the third drop */
  w19Hut(B,235,259,16);
  B.door(237,2,'s').stairs(240,3).ground(243,253,5).clear(244,1,252,4).water(244,1,252,4).coins(245,2,3).drop(250,1).row(246,9,'?L?');
  return B.L;
}

/* 19-4: In the Wings. Backstage in the dim, among ropes, flats and work lamps: a maze of tall flats and doors, the
   way on sometimes along the floor and sometimes up on the fly gallery; stage lifts on their scales, a sandbag rope,
   and the spotlights, which look like nothing but burn, swept along a batten one after another. The obvious door at
   the end of the light gallery is not the way on: it is the way to the props store. */
function w19l4(){
  const B=LevelBuilder(250,'theatre');
  B.room(0,215).room(220,249,0,15,true);
  B.ground(0,103).ground(115,215);
  for(const x of [40,70,121,171]) B.fill(x,2,x+1,15,HARD);
  /* the dock: a lamp, a moth, and a door through the first flat */
  B.sign(3,'Backstage! Mind the ropes, and find the right door.');
  B.coins(7,3,3).row(10,5,'?M?').enemy('theatreMoth',18,6,{rx:2}).enemy('blob',24);
  /* for Tumble: a crate of costumes with a cracked lid on its side */
  B.fill(28,2,32,4,HARD).clear(29,2,31,3).cracked(28,2,28,3).coinBox(29,2,31,3);
  B.door(37,2,'a');
  /* the first wing: a lift up to the fly gallery, spotlights over the floor, and a door at each end of the gallery */
  B.door(44,2,'a');
  B.sign(46,'Spotlights burn! Wait for one to go dark, then pass.');
  B.scales(48,3,51,5,2,2).fill(54,8,69,8,HARD).coins(56,9,3).drop(61,9).enemy('blob',64,9).door(67,9,'c');
  B.laser(58,7,'d',6,3.2,0).laser(63,7,'d',6,3.2,1.6).enemy('theatreKnight',60);
  /* the floor door goes back to the dock */
  B.door(67,2,'z').door(20,2,'z',true);
  /* the second wing: down from the gallery to the floor; the checkpoint; a sandbag rope over the trap room */
  B.fill(72,8,88,8,HARD).door(74,9,'c').enemy('theatreMoth',84,11,{rx:2});
  B.checkpoint(92).row(96,5,'?M?');
  /* a drum under the rigging shelf: bounce high for the second drop */
  B.row(99,1,'J').coinCol(99,4,3).fill(100,9,103,9,HARD).drop(102,10).coins(100,10,2);
  B.vine(108,10,6).coins(106,11,6);
  B.enemy('theatreKnight',117).door(118,2,'d');
  /* the light gallery: five spotlights swept along their batten, and the lift to the high door */
  B.door(125,2,'d').door(127,2,'g',true);
  B.fill(129,13,150,13,HARD);
  for(let i=0;i<5;i++) B.laser(131+i*4,12,'d',10,3.4,i*0.55,{duty:0.42});
  B.enemy('blob',146).spikes(152,153).coins(152,4,2);
  B.scales(155,3,158,5,2,2).fill(161,10,170,10,HARD).door(168,11,'e').coins(162,11,4);
  B.door(168,2,'f').enemy('theatreMoth',164,6,{rx:2});
  /* the last wing, out onto the stage for the bows */
  B.door(174,2,'e').row(178,5,'B?B').enemy('theatreKnight',182).laser(185,12,'d',10,3,0.8);
  B.stairs(188,4).fill(192,2,192,5,HARD);
  B.goal(196);
  /* the props store: the third drop, and a door back to the light gallery */
  w19Hut(B,220,249,16);
  B.door(222,2,'f').coinBox(225,3,228,4).fill(231,2,235,4,HARD).row(233,8,'===').drop(234,9).coins(231,5,3).row(239,5,'?L?').door(245,2,'g');
  return B.L;
}

/* 19-5: The Quick Change. The moonlit finale, played on two floors at once: the moon-white stage above, and the
   dark under-stage below it, and the trapdoors and stage doors that swap the hero from one to the other whenever a
   flat or a wall bars the way. A lever and a blue bridge under the boards, the paper dragon over the orchestra pit,
   spotlights swept along the batten, Snapjaw in the trapdoors, and under the stage, the prompter's hidey-hole. */
function w19l5(){
  const H=28, B=LevelBuilder(272,'theatre',H);
  B.set('stageY',12).start(3,14);
  B.ground(0,65).ground(72,93).ground(127,271);
  /* the stage floor, with the orchestra pit cut through it and two trapdoors */
  B.fill(0,12,94,13,GROUND).fill(130,12,149,13,GROUND).fill(152,12,271,13,GROUND);
  /* flats on the stage and walls under it, each closing one floor so the other must be taken */
  for(const x of [36,198]) B.fill(x,14,x+1,H-1,HARD);
  for(const x of [30,82,126,200,240]) B.fill(x,2,x+1,11,HARD);
  B.fill(127,2,129,11,HARD);
  /* on the stage: the opening */
  B.sign(5,'The last act! When a flat bars the stage, look for a trapdoor down.',14);
  B.coins(8,15,3).row(11,17,'?M?').enemy('blob',17,14).enemy('theatreKnight',24,14);
  /* for Pogo: a cloud of painted paper, too high to jump to */
  B.row(27,21,'==').coins(27,22,2);
  B.door(33,14,'a');
  /* under the stage: a lever, and a blue bridge over the pit; the first drop is on the bridge */
  B.door(34,2,'a').row(38,5,'B?B').enemy('theatreMoth',44,6,{rx:2});
  B.sign(48,'Under the stage! The lever turns the flats round for six seconds.');
  B.button(51,2,6).fill(60,2,60,11,RED).row(66,2,'UUUUUU').drop(68,4).enemy('blob',76);
  /* for Tumble: a cracked crate of coins */
  B.fill(77,2,79,3,HARD).cracked(77,2,77,3).clear(78,2,79,2).coins(78,2,2);
  B.door(80,2,'b');
  /* up again, and the dragon over the orchestra pit; the second drop is on a perch above its flight */
  B.door(86,14,'b');
  B.sign(88,'The paper dragon is waiting!',14);
  w19Dragon(B,95,14,4,[[10,3],[12,0],[10,-3]]).fill(110,20,112,20,HARD).drop(111,21).enemy('theatreBird',118,24,{span:8});
  /* for Pip: coins far out over the pit */
  B.coins(100,23,8);
  B.checkpoint(134,14).row(138,18,'?M?');
  /* Snapjaw in the trapdoor, and spotlights swept along the batten */
  B.enemy('theatreCroc',150.5,14,{gap:2.4});
  B.fill(156,26,180,26,HARD);
  for(let i=0;i<5;i++) B.laser(158+i*5,25,'d',12,3.4,i*0.6,{duty:0.42});
  B.enemy('theatreKnight',184,14).enemy('theatreMoth',190,18,{rx:3});
  /* for Blorp: a lone flat flown in over the stage */
  B.fill(193,18,193,24,HARD).coinCol(193,25,2);
  B.door(196,14,'c');
  /* below the stage: the prompter's hidey-hole (fall through the trapdoor to find it) with the third drop and a
     door back up */
  B.fill(133,4,140,4,HARD).coinBox(134,2,137,3).drop(139,2).enemy('blob',146).door(186,2,'u').door(182,14,'u',true);
  B.row(160,5,'B?B').enemy('theatreMoth',170,6,{rx:3}).row(176,5,'?L?');
  /* under the stage again, past the second flat: a lever race, and a last door up */
  B.door(203,2,'c').enemy('blob',210);
  B.button(214,2,6).fill(224,2,224,11,RED).coins(228,3,4).enemy('theatreKnight',236).door(238,2,'d');
  /* the bows */
  B.door(244,14,'d').goal(250,14);
  return B.L;
}

/* ---------- the island on the map ---------- */
defWorld({n:19,name:'Shadowplay Theatre',theme:'theatre',levels:[w19l1,w19l2,w19l3,w19l4,w19l5],
  map:{
    /* stage boards, with patches of red carpet */
    ground:(h,p)=>[p>0.8?['#a8303a','#9a2a34']:p<0.3?['#d49a5c','#c98e52']:['#c48a50','#ba8048'],['#4a2430','#3e1e2a']],
    pond:['#6ac8b8','#2a8a8a','#1a5a60'],
    scatter(M,c){ const r=c.r;
      if(r<0.08&&c.clear(1.6)){ const col=['#ffd0a0','#ffe8c0','#f0d0ff'][(c.r2*3)|0]; M.put(M.land,w19dLantern(col),c.x,c.y,c.z,0.8); M.put(M.glow,w19dLanternGlow(col),c.x,c.y,c.z,0.8); }
      else if(r<0.14&&c.clear(2)) M.put(M.flora,w19dTreeFlat(c.R),c.x,c.y,c.z,0.4,0.05);
      else if(r<0.22) M.put(M.land,w19dCrate(c.R),c.x,c.y,c.z,0.8);
      else if(r<0.26) M.put(M.land,w19dTrunk(),c.x,c.y,c.z,0.7);
      else if(r<0.42) M.put(M.flora,w19dPaperFlower([w19Rose,w19Gold,'#f4f0e0'][(c.r2*3)|0]),c.x,c.y,c.z,0.8,0.6);
      if(r>0.93) M.mote({kind:1,x:c.x,y:c.y+0.5+c.r2*0.6,z:c.z,col:'#ffe0a0',size:0.05,span:0.9,rate:0.25+c.r2*0.2}); },
    /* the theatre front: a stage under a red roof, its great paper screen lit, curtains drawn back, and a puppet
       knight turning before the light */
    landmark(M,x,y,z){ const k=1, S=8, b=[];
      b.push([-14,0,-10,28,4,14,'#5a2a30'],[-14.5,4,-10.5,29,0.8,15,'#c98e52'],[-14,4.8,-10,1.6,20,1.6,'#3a2418'],[12.4,4.8,-10,1.6,20,1.6,'#3a2418'],
        [-15,24.8,-11,30,2,13,'#8a1a2a'],[-13,26.8,-10,26,2,11,'#a82a34'],[-10,28.8,-8,20,2,8,'#8a1a2a'],[-6,30.8,-5,12,1.6,4,'#a82a34'],[-1,32.4,-3,2,2.4,2,w19Gold],
        [-12.4,4.8,-9.8,24.8,20,0.6,'#3a2418'],[-12,22.8,2.6,24,2,0.8,'#8a1a2a']);
      for(let i=0;i<4;i++){ b.push([-12.4+i*0.9,4.8+i*3,1.6,0.9,20-i*3,1,i&1?'#6a1420':'#8a1a2a'],[11.5-i*0.9,4.8+i*3,1.6,0.9,20-i*3,1,i&1?'#6a1420':'#8a1a2a']); }
      for(let i=0;i<7;i++) b.push([-12+i*4,4.8,3,1.4,0.8,1.4,'#a8782a']);
      M.put(M.land,b,x,y,z,k);
      M.put(M.glow,[[-11.4,5.6,-9.2,22.8,17,0.4,'#ffc46a']],x,y,z,k);
      for(let i=0;i<7;i++) M.put(M.glow,[[-11.6+i*4,5.6,3.2,1,0.6,1,'#fff0c0']],x,y,z,k);
      /* a castle cut-out on the screen behind the knight */
      M.put(M.land,scaled(w19fCastle(rng(4)),1.6).map(q=>[q[0]*5,q[1]*5+5,-8.6,q[3]*5,q[4]*5,0.4,q[6]]),x,y,z,k);
      M.spin(M.part(w19mKnight(),x,y+6*S8,z-0.2,1.6),'y',0.8);
      M.lamp(x,y+1.6,z+1.4,0xffc46a,1.3,6); }
  }});
