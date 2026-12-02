/* ================= World 27: Papercraft Peaks ================= */
/* A world cut and folded out of paper: pop-up mountains on hinges, origami trees and animals, paper lanterns, pencils
   standing in for pillars and rulers laid across for bridges, and ink in every pit (deep, blue-black and final). The
   ground is coloured card on a stack of paper; the sun is drawn on. Bridges fold out of the page while a timed button
   ticks, paper planes come over in flocks to be bounced across, the ink rises up a tall folded cliff, a pop-up book
   opens into rooms joined by doors and torn open by the storm's bolt, and origami cranes carry riders over the ink on
   their rails. Its own creatures are the Hopper, an origami frog that crouches before it leaps, the Fortune, a paper
   fortune-teller that snaps its points open, rubber stamps that drop, and lanterns to bounce on; and Crumple, the paper
   dragon, waits at the top of the fifth level. */

/* ---------- the tune ---------- */
/* @song */
/* D lydian, in three: a waltz on a desk. A plucked paper string carries a tune that keeps landing on the sharp fourth
   (G#, the note that makes lydian sound like a pop-up book opening), a music box picks out the chords above it, a
   breathy reed fills the off-beats of the waltz, and the drums are a wood block, a rim and a shaker of paper clips. */
SONGS.paper=(()=>{
  const a='A4 - D5 - F#5 E5  G#5 - - - E5 .  F#5 - A5 - F#5 D5  E5 - - - B4 .  D5 - F#5 - B5 A5  F#5 - D5 - B4 .  G#4 - B4 - E5 G#5  A5 - - - . . ';
  const a2='A4 - D5 - F#5 E5  G#5 - - - E5 .  F#5 - A5 - F#5 D5  E5 - - - B4 .  D5 - F#5 - B5 A5  F#5 - D5 - B4 .  B5 - G#5 - E5 C#5  E5 - - - A4 . ';
  const b='C#6 - - B5 A5 -  F#5 - - - C#5 .  D6 - - C#6 B5 -  F#5 - - - D5 .  E5 F#5 G#5 - B5 -  E6 - D6 - B5 G#5  A5 - C#6 - E6 -  D6 - B5 - G#5 E5 ';
  const chA='D E D E Bm Bm E A ', chB='F#m F#m Bm Bm E E A E7 ';
  const ch=chA+chA+chB+chA;
  const d='kr . n w nr r ', d2='kr . n w nr r kr r n w n n ';
  return song({key:'D lydian',bpm:144,bpb:3,ec:0.5,fb:0.32},
    [{w:'triangle',v:0.15,h:2,g:0.75,lp:[8,1.3],e:1,r:0.3,pan:-0.12},a+a2+b+a2],
    [{w:'square',v:0.02,g:0.3,lp:[7,2.2],e:1,r:0.35,pan:0.38},musArp(ch,6,'1 5 8 3^ 8 5','D4')],
    [{w:'sawtooth',v:0.014,a:0.04,s:0.6,g:0.55,lp:[3,1.6],r:0.45,pan:0.22},musChord(ch,6,'. . x . x .','F#3')],
    [{w:'triangle',v:0.25,g:0.75},musArp(ch,6,'1 - . . 5 .','D2')],
    [{dr:1,v:0.8},(d.repeat(6)+d2).repeat(4)]);
})();
/* @endsong */

/* ---------- models: the lane ---------- */
const w27Card=['#e8574a','#f59a3c','#f6cf4a','#6cc47a','#3fb8b0','#5a8fe0','#9a7ae0','#f58fb3'];
/* an origami tree: pleated tiers, each folded down the middle so one half catches the light */
function w27dTree(R,c){ const d=shade(c,0.76), b=[[-1,0,-1,2,4,2,'#a8784e']]; const n=3+((R()*2)|0);
  for(let k=0;k<n;k++){ const w=12-k*(9/n), y=3.4+k*3.6; b.push([-w/2,y,-w*0.35,w/2,3.6,w*0.7,c],[0,y,-w*0.35,w/2,3.6,w*0.7,d],[-w/2-0.4,y,-w*0.35-0.2,w+0.8,0.5,w*0.7+0.4,shade(c,0.62)]); }
  const t=3.4+n*3.6; b.push([-0.8,t,-0.8,0.8,1.8,1.6,c],[0,t,-0.8,0.8,1.8,1.6,d]); return b; }
/* a pencil stood on its end, sharpened to the sky */
function w27dPencil(c,R){ const h=22+((R?R():0.5)*14|0), l=shade(c,1.2), dk=shade(c,0.75);
  return [[-1.6,0,-1.6,3.2,2,3.2,'#f58fb3'],[-1.7,2,-1.7,3.4,1.6,3.4,'#c9ccd6'],[-1.7,2.6,-1.7,3.4,0.3,3.4,'#9aa0b0'],[-1.5,3.6,-1.5,3,h,3,c],[-1.5,3.6,1.45,1,h,0.15,l],[0.5,3.6,1.45,1,h,0.15,dk],
    [-1.2,3.6+h,-1.2,2.4,1.6,2.4,'#f2d2a0'],[-0.7,5.2+h,-0.7,1.4,1.4,1.4,'#f2d2a0'],[-0.35,6.6+h,-0.35,0.7,1.1,0.7,'#3a3a4a']]; }
/* a crayon lying down */
function w27dCrayon(c){ const d=shade(c,0.7); return [[-4,0,-0.9,7,1.8,1.8,c],[-3,0,-0.95,1,1.85,1.9,d],[1.4,0,-0.95,1,1.85,1.9,d],[3,0.3,-0.6,1.2,1.2,1.2,c],[4.2,0.6,-0.3,0.8,0.6,0.6,d]]; }
/* a pop-up house: white walls, a roof of coloured card folded over the ridge, windows drawn on */
function w27dHouse(c){ const w='#fbf8f1', d=shade(c,0.78), k='#2c2447'; return [[-6,0,-4,12,8,8,w],[-6,0,4,12,0.5,0.15,'#d8cdb5'],
  [-7,8,-4.6,7,1.3,9.2,c],[0,8,-4.6,7,1.3,9.2,d],[-6,9.3,-4.4,6,1.3,8.8,c],[0,9.3,-4.4,6,1.3,8.8,d],[-4.6,10.6,-4.2,4.6,1.3,8.4,c],[0,10.6,-4.2,4.6,1.3,8.4,d],
  [-3.2,11.9,-4,3.2,1.3,8,c],[0,11.9,-4,3.2,1.3,8,d],[-1.6,13.2,-3.8,1.6,1,7.6,c],[0,13.2,-3.8,1.6,1,7.6,d],
  [-1.4,0,4,2.8,5,0.2,shade(c,0.85)],[-1.6,5,4.05,3.2,0.3,0.15,k],[0.7,2.4,4.25,0.5,0.5,0.1,k],
  [-5,3.2,4,2.6,2.6,0.2,'#bcd8ff'],[-5,3.2,4.2,2.6,0.25,0.1,k],[-3.85,3.2,4.2,0.25,2.6,0.1,k],[2.4,3.2,4,2.6,2.6,0.2,'#bcd8ff'],[2.4,3.2,4.2,2.6,0.25,0.1,k],[3.55,3.2,4.2,0.25,2.6,0.1,k],
  [3,10,-1,1.6,4.6,1.6,'#e8e2d2']]; }
/* a paper lantern on a bent wire post */
function w27dLantern(c){ const k='#2c2447', d=shade(c,0.8); return [[-1.2,0,-1.2,2.4,0.8,2.4,'#7a6a5a'],[-0.4,0.8,-0.4,0.8,9.6,0.8,'#7a6a5a'],[-0.4,10.4,-0.4,3.8,0.6,0.8,'#7a6a5a'],[2.6,9,-0.15,0.3,1.4,0.3,k],
  [1.4,8.4,-1.1,2.8,0.5,2.2,k],[1,5.2,-1.5,3.6,3.2,3,c],[0.8,6.2,-1.6,4,0.35,3.2,d],[0.8,7.4,-1.6,4,0.35,3.2,d],[1.4,4.7,-1.1,2.8,0.5,2.2,k],[2.6,3.2,-0.2,0.4,1.5,0.4,'#e8574a']]; }
/* a pinwheel flower on a straw */
function w27dFlower(c){ const l=shade(c,1.18), d=shade(c,0.8); return [[-0.3,0,-0.3,0.6,5.4,0.6,'#6cc47a'],[0.3,1.6,-0.3,1.4,0.5,0.6,'#6cc47a'],
  [0.4,6.2,-0.2,2.4,1,0.3,c],[-0.6,7.2,-0.2,1,2.4,0.3,l],[-2.8,5.8,-0.2,2.4,1,0.3,d],[-0.4,3.6,-0.2,1,2.4,0.3,l],[-0.5,5.9,0.1,1,1,0.4,'#fff3a0']]; }
/* strips of paper grass, cut and curled */
function w27dGrass(R,c){ const b=[]; for(let i=0;i<4;i++){ const x=-2+i*1.2+R()*0.4, h=1.6+R()*1.8; b.push([x,0,-0.2+R()*0.6,0.5,h,0.2,i%2?c:shade(c,1.15)],[x+0.3,h-0.2,-0.2,0.6,0.4,0.2,shade(c,0.85)]); } return b; }
/* an origami fox, sitting very straight */
function w27dFox(){ const o='#f59a3c',d='#c96e1c',w='#fbf8f1',k='#2c2447'; return [[-2,0,-1.6,4,4,3.2,o],[0,0,-1.6,2,4,3.2,d],[-1,0,1.6,2,3,0.3,w],[-1.8,4,-1.2,3.6,2.4,2.4,o],[0,4,-1.2,1.8,2.4,2.4,d],
  [-1.8,6.4,-0.4,1.1,1.8,0.8,o],[0.7,6.4,-0.4,1.1,1.8,0.8,d],[-0.6,4.2,1.2,1.2,1,1.4,w],[-0.25,4.9,2.6,0.5,0.4,0.15,k],[-1.3,5.4,1.25,0.4,0.5,0.1,k],[0.9,5.4,1.25,0.4,0.5,0.1,k],
  [2,0.4,-1.2,3,1.6,2,o],[4.4,1.4,-0.8,1.4,1.4,1.4,w]]; }
/* an origami rabbit */
function w27dRabbit(){ const c='#fbf8f1',d='#e2dccf',p='#f58fb3',k='#2c2447'; return [[-1.8,0,-1.4,3.6,3,2.8,c],[0,0,-1.4,1.8,3,2.8,d],[-1.4,3,-1,2.8,2,2,c],[-1.2,5,-0.3,0.8,3,0.6,c],[0.5,5,-0.3,0.8,3,0.6,d],
  [-1,5.6,0.3,0.4,1.8,0.1,p],[0.7,5.6,0.3,0.4,1.8,0.1,p],[-0.9,3.8,1,0.4,0.4,0.1,k],[0.5,3.8,1,0.4,0.4,0.1,k],[-0.3,3.3,1,0.5,0.4,0.15,p],[1.8,0.6,-0.6,1.2,1.2,1.2,c]]; }
/* a stack of books */
function w27dBooks(R){ const b=[]; let y=0; const n=2+((R()*3)|0); for(let i=0;i<n;i++){ const w=7-R()*2, h=1.2+R()*0.8, x=-w/2+(R()-0.5)*1.2, c=pick(R,w27Card);
    b.push([x,y,-2.4,w,h,4.8,c],[x+0.4,y+0.15,2.4,w-0.6,h-0.3,0.12,'#fbf8f1'],[x,y+h*0.4,2.45,0.5,h*0.2,0.1,shade(c,0.7)]); y+=h; } return b; }
function w27dTack(c){ return [[-0.15,0,-0.15,0.3,1.3,0.3,'#c9ccd6'],[-1.2,1.3,-1.2,2.4,0.8,2.4,c],[-0.6,2.1,-0.6,1.2,0.8,1.2,shade(c,1.25)]]; }
function w27dEraser(){ return [[-2,0,-1.2,4,1.6,2.4,'#ff9fb4'],[-0.6,0,-1.3,2.6,1.7,2.6,'#3a6ad0'],[-0.6,0.7,-1.35,2.6,0.25,2.7,'#fbf8f1']]; }
function w27dClip(){ const c='#c9ccd6'; return [[-2,0,-0.6,4,0.3,0.3,c],[-2,0,0.6,4,0.3,0.3,c],[-2,0,-0.6,0.3,0.3,1.5,c],[1.7,0,-0.6,0.3,0.3,1.5,c],[-1.2,0.05,-0.2,2.6,0.3,0.3,c]]; }
function w27dWad(){ return [[-1.4,0,-1.2,2.8,2.2,2.4,'#f4f1ea'],[-1,1.6,-0.8,2,1,1.8,'#e2dccf'],[-1.7,0.4,-0.5,0.6,1.2,1.2,'#dcd6c8'],[-1.2,1,1.2,2,0.15,0.15,'#9ab4e8']]; }
/* a stand-up card cut-out of a cloud, on its little easel */
function w27dCutCloud(){ const w='#fbf8f1',d='#dfe6f0'; return [[-4,2,0,8,2.4,0.4,w],[-2.6,4.4,0,3,1.8,0.4,w],[0.2,4.4,0,2.6,1.2,0.4,w],[-4,2,0.05,8,0.3,0.4,d],[-0.3,0,-2,0.6,3,2,'#c9b88a']]; }

/* ---------- models: creatures ---------- */
/* a crane for the Swoops (it perches, folded, and comes down on long paper wings) */
function w27mCrane(){ const c='#ff9ab8',d='#d96a90',l='#ffd0de',k='#2c2447'; return [[-1.6,1,-3,3.2,2.4,5,c],[0,1,-3,1.6,2.4,5,d],[-1,3.4,-2.4,2,0.8,3.8,l],
  [-0.5,2.6,1.6,1,1.4,1.2,c],[-0.45,3.8,2.4,0.9,1.6,1,c],[-0.45,5.2,3,0.9,1,1.6,c],[-0.6,5.6,4.2,1.2,1.2,1.8,c],[-0.25,5.8,5.8,0.5,0.5,1.6,'#ffc928'],
  [0.6,6.1,4.7,0.12,0.5,0.5,k],[-0.72,6.1,4.7,0.12,0.5,0.5,k],[-0.5,2.6,-4.6,1,1.4,1.8,c],[-0.4,3.8,-5.6,0.8,1.6,1.2,d],[-0.3,5.2,-6.2,0.6,1.2,0.8,d],[-0.8,0,-0.6,0.4,1,0.4,'#c9a24a'],[0.4,0,-0.6,0.4,1,0.4,'#c9a24a']]; }
function w27mCraneWing(sx){ const c='#ff9ab8',l='#ffd0de',d='#d96a90'; const r=[[0,-0.3,-2.4,3.6,0.35,4.4,c],[3.6,-0.1,-1.6,2.6,0.3,3,l],[6.2,0.1,-0.8,1.6,0.3,1.6,c],[0.4,0.05,-0.2,5.4,0.1,0.4,d]];
  return sx>0?r:mirrored(r); }
/* a paper plane, for the flocks: nose to the left, wings in a shallow V, eyes on the nose */
function w27mPlane(c){ const l=shade(c,1.2), d=shade(c,0.74), k='#2c2447', b=[[-5.6,0,-0.4,11.6,1.4,0.8,d]];
  [[-5.6,2.8,0.8],[-2.8,2.8,1.9],[0,2.8,3],[2.8,3.2,4.1]].forEach((q,i)=>b.push([q[0],1.4,-q[2],q[1],0.4,q[2],l],[q[0],1.4,0,q[1],0.4,q[2],i%2?c:shade(c,1.06)]));
  b.push([-4.6,0.5,0.45,0.9,0.6,0.12,k],[-4.6,0.5,-0.57,0.9,0.6,0.12,k],[5,1.8,-0.2,1,1.6,0.4,d]); return b; }
/* a pair of scissors, for the saws: they spin about their screw */
function w27mScissors(){ const s='#d9dee8',sd='#9aa3b8',r='#e8453c',b=[];
  for(let i=0.6;i<4.6;i+=0.8){ b.push([i-0.6,i-0.6,-0.45,1.3,1.3,0.9,i>3.5?sd:s],[-i-0.7,i-0.6,-0.5,1.3,1.3,0.9,i>3.5?sd:s]); }
  for(const sx of [-1,1]){ b.push([sx*1.2-0.5,-1.7,-0.4,1,1,0.8,r]); const cx=sx*3, cy=-3.4; b.push([cx-1.6,cy-1.6,-0.5,3.2,0.8,1,r],[cx-1.6,cy+0.8,-0.5,3.2,0.8,1,r],[cx-1.6,cy-0.8,-0.5,0.8,1.6,1,r],[cx+0.8,cy-0.8,-0.5,0.8,1.6,1,r]); }
  b.push([-0.7,-0.7,-0.75,1.4,1.4,1.5,'#8a94ab'],[-0.3,-0.3,-0.85,0.6,0.6,1.7,'#fbf8f1']); return b; }
/* a paper spider, for the Skitters: folded black card, every fold on its back a point */
function w27mSpider(){ const c='#3a3550',d='#24203a',w='#fbf8f1',r='#e8453c',k='#2c2447', b=[[-3,0.8,-2.6,6,2.6,5.2,c],[0,0.8,-2.6,3,2.6,5.2,d],[-2.4,3.4,-2,4.8,0.6,4,c],
    [1.5,1.1,2.6,1.3,1.4,0.4,w],[2,1.3,3,0.6,0.8,0.12,k],[-2.8,1.1,2.6,1.3,1.4,0.4,w],[-2.3,1.3,3,0.6,0.8,0.12,k],[-0.9,0.9,2.6,1.8,0.35,0.3,r]];
  for(const x of [-2.6,-0.6,1.4]) for(const z of [-1.6,0.4]) b.push([x,4,z,1.2,1,1.2,w],[x+0.3,5,z+0.3,0.6,0.9,0.6,r]);
  for(const s of [-1,1]) for(const z of [-2.2,-0.8,0.6,2]) b.push([s<0?-4.2:3,1.6,z,1.2,0.5,0.5,d],[s<0?-4.6:3.8,0,z,0.6,1.8,0.5,d]); return b; }
/* a screwed-up ball of writing paper, for the Gloops */
function w27mWad(){ const w='#f4f1ea',g='#e2dccf',s='#cfc8b8',l='#9ab4e8',k='#2c2447'; return [[-3.4,0,-3,6.8,4.6,6,w],[-2.6,4.4,-2.4,5,1.8,4.8,g],[-1.4,6.2,-1.4,2.6,0.8,2.4,w],[-3.9,1.2,-1.6,1,2.6,3.4,s],[2.9,0.8,-2,1,3,3.6,g],
  [-3.4,0.9,3,6.8,0.2,0.1,l],[-3.4,4,3,6.8,0.2,0.1,l],[-2.6,5.4,2.4,5,0.2,0.1,l],[-1,0.2,3.05,0.3,4.2,0.1,'#f58fb3'],[1.8,1.4,2.95,1.2,2.4,0.2,g],
  [-2.4,2.2,3.05,1.6,1.6,0.2,WHITE],[-1.8,2.4,3.2,0.8,1,0.15,k],[0.4,2.2,3.05,1.6,1.6,0.2,WHITE],[0.8,2.4,3.2,0.8,1,0.15,k],[-1,1.2,3.1,2,0.3,0.15,k]]; }
/* a cloud cut out of card, for the Puffs */
function w27mCloudPuff(){ const w='#fbf8f1',d='#dfe6f0',k='#2c2447'; return [[-3.6,1.2,-1,7.2,3,2,w],[-2.6,4.2,-1,3,1.8,2,w],[0.2,4.2,-1,2.6,1.2,2,w],[-3.4,1,-0.9,6.8,0.3,1.8,d],[-3.7,1.4,1.02,7.4,0.15,0.1,d],
  [-1.6,2.6,1.05,0.6,0.9,0.1,k],[0.9,2.6,1.05,0.6,0.9,0.1,k],[-0.6,1.9,1.05,1.2,0.3,0.1,k],[-2.8,2,1.05,0.8,0.4,0.1,'#f58fb3'],[2,2,1.05,0.8,0.4,0.1,'#f58fb3']]; }
/* the Hopper: an origami frog, and a fold-up rubber stamp; a paper lantern for the balloons */
function w27mHopper(){ const g='#6cc47a',d='#3f9a58',l='#a6e6a8',k='#2c2447'; return [[-3,0,-2.6,6,2.4,5.2,g],[0,0,-2.6,3,2.4,5.2,d],[-2.4,2.4,-2,4.8,1.4,4,l],[-1.6,3.8,-1.2,3.2,0.8,2.4,g],
  [-2.6,3.4,1.2,1.6,1.6,1.4,WHITE],[1,3.4,1.2,1.6,1.6,1.4,WHITE],[-2.1,3.8,2.55,0.8,0.9,0.15,k],[1.5,3.8,2.55,0.8,0.9,0.15,k],[-1.4,1.2,2.6,2.8,0.3,0.15,k],
  [-4,0,-2.4,1.2,1.8,3,d],[2.8,0,-2.4,1.2,1.8,3,d],[-4.4,0,-0.2,1,0.8,1.8,d],[3.4,0,-0.2,1,0.8,1.8,d],[-2.2,0,2.2,1,0.8,1,d],[1.2,0,2.2,1,0.8,1,d]]; }
function w27mStamp(){ const w='#c98a52',wl='#e0a870',wd='#9a6232',r='#e8453c',k='#2c2447'; return [[-8,0,-5,16,2.2,10,r],[-7.4,-0.4,-4.4,14.8,0.4,8.8,'#7a1f2a'],[-8,2.2,-5,16,7,10,w],[-8,9.2,-5,16,0.8,10,wl],[-8,2.2,5,16,0.4,0.2,wd],
  [-2.2,10,-2.2,4.4,3,4.4,wd],[-3.4,13,-3.4,6.8,3,6.8,w],[-2.4,15.8,-2.4,4.8,0.6,4.8,wl],
  [-5.5,4.8,5,3.6,2.8,0.3,WHITE],[1.9,4.8,5,3.6,2.8,0.3,WHITE],[-4.4,5.2,5.3,1.6,1.6,0.15,k],[2.8,5.2,5.3,1.6,1.6,0.15,k],[-6,7.8,5,4.4,0.9,0.5,wd],[1.6,7.8,5,4.4,0.9,0.5,wd],[-2,3,5.1,4,0.6,0.2,k],
  [-1.2,0.5,5,2.4,1.2,0.2,'#7a1f2a'],[-4.6,0.7,5,1.4,0.8,0.2,'#7a1f2a'],[3.2,0.7,5,1.4,0.8,0.2,'#7a1f2a']]; }
function w27mLantern(c){ const d=shade(c,0.8), k='#2c2447'; return [[-3,1.8,-3,6,5.8,6,c],[-2.4,1.2,-2.4,4.8,7,4.8,c],[-3.2,2.8,-3.2,6.4,0.4,6.4,d],[-3.2,4.6,-3.2,6.4,0.4,6.4,d],[-3.2,6.4,-3.2,6.4,0.4,6.4,d],
  [-2,0.6,-2,4,0.8,4,k],[-2,8.2,-2,4,0.8,4,k],[-0.3,9,-0.3,0.6,1,0.6,k],[-0.25,-2.2,-0.25,0.5,2.8,0.5,'#e8453c'],[-0.7,-3,-0.7,1.4,1,1.4,'#e8453c'],
  [-1.5,4,3.05,0.8,1,0.15,k],[0.7,4,3.05,0.8,1,0.15,k],[-0.6,3.2,3.05,1.2,0.3,0.15,k]]; }

/* ---------- monsters of the world's own ---------- */
/* Hopper: an origami frog. It sits; when the hero is near and on its level it crouches (the tell), then leaps at him in
   a long low hop. It will not hop where there is no ground to land on. A stomp flattens it. */
defEnemy('paperHopper',{w:0.9,h:0.8,stomp:true, init(e){ e.vx=0; e.wait=0.6+Math.random()*0.6; e.crouch=0; e.face=-1; },
  mesh:()=>G1('w27hop',w27mHopper),
  tick(e,dt){ const p=player;
    if(e.onGround){ e.vx=0;
      if(e.crouch>0){ e.crouch-=dt; if(e.crouch<=0){ e.vy=10.5; e.vx=e.face*3.6; e.onGround=false; if(onScreen(e)){ soundAt(e.x); sfx.boing(1,e.x|0,'hay'); } } }
      else { e.wait-=dt; if(e.wait<=0){ e.wait=1.1+Math.random()*0.5; const s=p.x<e.x?-1:1;
        if(!p.dead&&Math.abs(p.x-e.x)<8&&Math.abs(p.y-e.y)<3){ e.face=s; const ax=Math.floor(e.x+s*2.4), ay=Math.floor(e.y-0.5); if(solidAt(ax,ay)||semiAt(ax,ay)) e.crouch=0.45; } } } }
    const vx=e.vx; walk(e,dt); if(!e.onGround&&vx&&e.vx===-vx) e.vx=0; },
  anim(e,m,dt,time){ const c=e.crouch>0?0.72:e.onGround?1:1.15+clamp(e.vy,-8,8)*0.01; m.scale.set(1/Math.sqrt(c),c,1/Math.sqrt(c)); m.rotation.y=e.face*0.6; m.rotation.z=e.onGround?0:-e.face*clamp(e.vy*0.04,-0.4,0.4); }});
/* a rubber stamp: a Clonk in another body (it drops when the hero walks under, and climbs back; its top is safe) */
defEnemy('paperStamp',Object.assign({},ETYPES.clonk,{mesh:()=>G1('w27stamp',w27mStamp)}));
/* a paper lantern: a balloon in another body (one bounce, it folds away, and is back three seconds later) */
const w27LanternCols=['#e8574a','#f6cf4a','#f58fb3','#5a8fe0','#f59a3c'];
defEnemy('paperLantern',Object.assign({},ETYPES.balloon,{init(e,d){ e.ox=d.x; e.oy=d.y; e.pop=0; e.col=d.col||w27LanternCols[Math.floor(d.x)%5]; },
  mesh:e=>G1('w27lan'+e.col,()=>w27mLantern(e.col))}));

/* ---------- Crumple, the paper dragon ---------- */
function w27mDragon(){ const c='#e8453c',l='#ff7a62',d='#a82a2e',y='#ffc928',k='#2c2447',cr='#ffe3b0',w=WHITE; return [
  [-4.2,0.8,-1.8,7.4,2.6,3.6,c],[-4.2,2.1,-1.8,7.4,1.3,3.6,l],[-3.6,3.4,-1.2,6.2,0.8,2.4,c],[-4.2,0.8,1.8,7.4,0.9,0.1,cr],[-4.2,0.8,-1.9,7.4,0.9,0.1,cr],
  [2.6,2.6,-0.9,1.6,2,1.8,c],[3.6,4,-0.8,1.4,1.8,1.6,l],[4.4,5,-1.3,3.2,2,2.6,c],[4.6,7,-1.1,2.6,0.6,2.2,l],[7.6,5.1,-1,1.8,1.3,2,l],[7.6,4.5,-0.9,1.8,0.6,1.8,d],[9.2,5.8,-0.5,0.4,0.4,1,k],
  [8.6,4.4,0.5,0.4,0.5,0.3,w],[8.6,4.4,-0.8,0.4,0.5,0.3,w],[5,7.6,-1,0.7,1.6,0.6,y],[5,7.6,0.4,0.7,1.6,0.6,y],[4.6,8.8,-1.1,0.6,0.6,0.6,y],[4.6,8.8,0.5,0.6,0.6,0.6,y],
  [5.6,5.9,1.3,1.2,1,0.15,w],[6.2,6,1.42,0.6,0.8,0.12,k],[5.6,5.9,-1.45,1.2,1,0.15,w],[6.2,6,-1.57,0.6,0.8,0.12,k],[5.4,7,1.2,1.7,0.35,0.15,k],[5.4,7,-1.35,1.7,0.35,0.15,k],
  [-6.2,1.6,-0.7,2.2,1.4,1.4,c],[-8.2,2.4,-0.6,2.2,1.2,1.2,l],[-9.9,3.2,-0.5,1.9,1,1,d],[-10.8,3.4,-0.15,1.2,2,0.3,y],
  [-3.4,0,-1.6,1.3,1,1,d],[1.2,0,-1.6,1.3,1,1,d],[-3.4,0,0.6,1.3,1,1,d],[1.2,0,0.6,1.3,1,1,d],
  [-2.8,4.2,-0.3,0.9,0.9,0.6,y],[-0.8,4.2,-0.3,0.9,0.9,0.6,y],[1.2,4,-0.3,0.9,0.9,0.6,y]]; }
function w27mDragonWing(){ const c='#e8453c',l='#ff7a62',y='#ffc928'; return [[-2,0,-0.15,5,1.2,0.3,c],[-3,1.2,-0.15,5,1.2,0.3,l],[-4,2.4,-0.15,4.6,1.2,0.3,c],[-5,3.6,-0.15,3.8,1.2,0.3,l],[-6,4.8,-0.15,2.6,1.2,0.3,c],[-6.8,6,-0.15,1.4,1,0.3,y]]; }
/* unfolded: a creased red sheet lying on the floor with his head on top, sighing */
function w27mDragonFlat(){ const c='#e8453c',l='#ff7a62',d='#a82a2e',y='#ffc928',k='#2c2447', b=[[-9,0,-5,18,0.6,10,c],[-9,0.6,-5,2.4,0.9,2.4,l],[6.6,0.6,2.6,2.4,0.9,2.4,l]];
  for(let i=0;i<7;i++) b.push([-8+i*2.4,0.6,-4.6+i*1.3,1.4,0.12,1.2,d],[-8+i*2.4,0.6,3.4-i*1.3,1.4,0.12,1.2,l]);
  b.push([-3,0.6,1.6,6,2.4,3,c],[-3,3,1.8,6,0.5,2.6,l],[-2.6,0.6,4.6,5.2,1.4,0.3,l],[-2.2,1.9,4.65,1.4,0.3,0.12,k],[0.8,1.9,4.65,1.4,0.3,0.12,k],[-0.4,1,4.65,0.8,0.5,0.12,k],
    [-3.6,0.6,1.8,1.4,0.6,2.4,y],[2.2,0.6,1.8,1.4,0.6,2.4,y],[-9,0.6,-0.4,3,0.6,0.8,d],[-11.2,0.6,-0.2,2.2,0.4,0.6,y]); return b; }
function w27mBall(){ return [[-2,-2,-2,4,4,4,'#f4f1ea'],[-1.4,-2.5,-1.4,2.8,5,2.8,'#e2dccf'],[-2.5,-1.3,-1.2,5,2.6,2.4,'#ece7dc'],[-1.8,0.4,2,2.6,0.25,0.15,'#9ab4e8'],[-1.8,-0.8,2,2.6,0.25,0.15,'#9ab4e8']]; }
/* Crumple hovers high and spits screwed-up paper in arcs. Then a rustle and a rear (the tell) and he swoops the length
   of the arena: low swoops (the first of each round) are jumped, high ones are stood under. After the last swoop of a
   round he drops to the floor and comes unfolded, flat and sighing, with stars round his head: that is the moment to
   stomp him. Stomped, or left too long, he folds himself up again, crosser, and a round has one swoop more. */
defBoss('crumple','Crumple','Crumple has been folded back into a neat square and filed in the bottom drawer. The peaks stand up straight again.',{fly:true,
  init(e,d){ bossInit(e,d); e.w=2.4; e.h=1.5; e.st='hover'; e.stT=2.2; e.y=8.9; e.spit=1.4; e.left=2; e.low=0; e.sx=0; e.ex=0; e.sy=0; e.u=0; e.dur=1; e.face=-1; e.vy=0; e.spiky=true; },
  mesh(){ const g=new T.Group(), fly=new T.Group(), k=2.2, body=vmesh('w27drag',w27mDragon), wl=vmesh('w27dwing',w27mDragonWing), wr=vmesh('w27dwing',w27mDragonWing), flat=vmesh('w27dflat',w27mDragonFlat);
    for(const q of [body,wl,wr,flat]) q.scale.setScalar(k);
    wl.position.set(0,3.9*S8*k,1.2*S8*k); wr.position.set(0,3.9*S8*k,-1.2*S8*k); fly.add(body,wl,wr); flat.visible=false; g.add(fly,flat);
    Object.assign(g.userData,{fly,wl,wr,flat}); return g; },
  box:e=>e.st==='flat'?[e.y,0.9]:[e.y+0.15,1.4],
  tick(e,dt){ const p=player, rage=(e.hp0-e.hp)/e.hp0, top=8.9, lo=e.x0+1.2, hi=e.x1-1.2;
    e.inv=Math.max(0,e.inv-dt); e.stT-=dt; e.spiky=e.st!=='flat'; e.w=e.st==='flat'?3.2:2.4;
    if(e.st==='walk'){ e.st='hover'; e.stT=1.6; }
    if(e.st==='hover'){ const tx=clamp(p.x+(p.x>(e.x0+e.x1)/2?-4:4),lo,hi); e.x+=clamp(tx-e.x,-1,1)*(2.2+rage*1.4)*dt; e.y+=(top-e.y)*Math.min(1,dt*3); e.face=p.x<e.x?-1:1;
      e.spit-=dt;
      if(e.spit<=0&&!p.dead){ e.spit=1.8-rage*0.5; const T=1.15, sy=e.y+0.5, vx=clamp((p.x-e.x)/T,-8,8), vy=(p.y+0.4-sy+0.5*15*T*T)/T;
        throwAt(e.x+e.face*1.3,sy,vx,vy,w27mBall,'w27ball',{g:15,r:0.38,col:'#f4f1ea',scale:1.5}); soundAt(e.x); sfx.spit(); }
      if(e.stT<=0){ if(e.left>0){ e.st='tell'; e.stT=0.8; e.low=(e.n++)%2===0?1:0; soundAt(e.x); sfx.caw(); } else { e.st='drop'; e.vy=0; soundAt(e.x); sfx.slide(); } } }
    else if(e.st==='tell'){ e.y+=(top+0.7-e.y)*Math.min(1,dt*5);
      if(e.stT<=0){ e.st='swoop'; e.u=0; e.sx=e.x; e.sy=e.y; e.ex=e.x-e.x0>e.x1-e.x?lo:hi; e.dur=Math.abs(e.ex-e.sx)/(10+rage*3)+0.5; e.face=e.ex>e.sx?1:-1; soundAt(e.x); sfx.glide(); } }
    else if(e.st==='swoop'){ e.u=Math.min(1,e.u+dt/e.dur); const u=e.u, hy=e.low?2.05:4.2, a=0.2;
      e.x=lerp(e.sx,e.ex,u); e.y=u<a?lerp(e.sy,hy,Math.sin(u/a*1.5708)):u>1-a?lerp(hy,top,1-Math.cos((u-1+a)/a*1.5708)):hy;
      if(u>=1){ e.left--; e.st='hover'; e.stT=e.left>0?1.1:0.6; e.spit=0.7; } }
    else if(e.st==='drop'){ e.vy-=34*dt; e.y+=e.vy*dt;
      if(e.y<=2){ e.y=2; e.vy=0; e.st='flat'; e.stT=Math.max(2.1,2.9-rage*0.9); shake(0.25); soundAt(e.x); sfx.thud(); puff(e.x,e.y+0.3,WHITE,8,0.2,0.7); burst(e.x,e.y+0.4,'#ff7a62',8,4,0.14,0.5); } }
    else if(e.st==='flat'){ if(e.stT<=0){ e.st='fold'; e.stT=0.9; soundAt(e.x); sfx.crumble(); } }
    else if(e.st==='fold'){ if(e.stT<0.6) e.y+=(top-e.y)*Math.min(1,dt*3); if(e.stT<=0){ e.st='hover'; e.stT=1.2; e.left=rage>0.3?3:2; e.spit=0.9; } } },
  hurt(e){ if(e.st==='flat'){ e.st='fold'; e.stT=1.0; soundAt(e.x); sfx.crumble(); } },
  anim(e,m,dt,time){ const u=m.userData, flat=e.st==='flat'||(e.st==='fold'&&e.stT>0.6);
    u.fly.visible=!flat; u.flat.visible=flat; m.position.y=e.y;
    if(flat){ u.flat.scale.y=2.2*(1+Math.sin(time*2.2)*0.14); if(e.st==='flat') bossStars(e,time); }
    else { const want=e.face>0?0:Math.PI; let a=want-u.fly.rotation.y; a-=Math.round(a/6.2832)*6.2832; u.fly.rotation.y+=a*Math.min(1,dt*8);
      const fs=e.st==='swoop'?16:e.st==='tell'?22:6, f=0.35+Math.sin(time*fs)*0.55; u.wl.rotation.x=f; u.wr.rotation.x=-f;
      u.fly.rotation.z=e.st==='swoop'?(e.u<0.2?-0.3:e.u>0.8?0.25:0):e.st==='tell'?0.25:0;
      if(e.st==='hover') m.position.y=e.y+Math.sin(time*2.4)*0.15;
      if(e.st==='tell') m.position.x=e.x+Math.sin(time*50)*0.06;
      if(e.st==='swoop'&&Math.random()<dt*20) spawnPart(e.x-e.face*1.4,e.y+0.6,0.2,pick(Math.random,['#fbf8f1','#ff7a62','#ffe3b0']),-e.face*2,0.5,0,0.5,0.1,6); }
    bossBlink(e,m,time); }});

/* ---------- looks: ruler ledges and eraser bounce blocks ---------- */
SEMI_LOOKS.paperRuler=function(g,part){ const c='#f2c94c',l='#fbe38a',d='#b98a1e',k='#4a3a1a';
  PX(g,c,0,0,16,16); PX(g,l,0,0,16,1);
  if(part===0){ for(let x=0;x<16;x+=2) PX(g,k,x,0,1,x%8===0?4:2); PX(g,d,0,15,16,1); return; }
  PX(g,d,0,7,16,1); for(let x=1;x<16;x+=2) PX(g,k,x,1,1,x%4===1?3:2);
  if(part===2){ PX(g,INK,6,3,1,2); PX(g,INK,9,3,1,2); } };
SEMI_UNDER.paperRuler='#b98a1e';
BOUNCE_LOOKS.paperEraser=function(g,part,c){
  if(part===0){ PX(g,c[0],0,0,16,16); PX(g,c[1],0,0,16,2); PX(g,c[1],0,0,2,16); PX(g,c[2],0,14,16,2); PX(g,c[2],14,0,2,16); PX(g,'#ffffff',4,4,3,1); return; }
  PX(g,c[0],0,0,16,7); PX(g,c[1],0,0,16,1); PX(g,'#3a6ad0',0,7,16,9); PX(g,'#6a94ee',0,7,16,1); PX(g,'#fbf8f1',0,10,16,2); PX(g,'#22489a',0,15,16,1);
  PX(g,INK,5,3,1,2); PX(g,INK,10,3,1,2); };

/* ---------- the far view ---------- */
/* a pop-up mountain: a flat card cut-out folded down its middle, standing on a hinge-tab */
function w27Peak(list,cx,base,z,w,h,col,snow,R){ const n=7+((R()*3)|0), d=shade(col,0.8);
  for(let k=0;k<n;k++){ const ww=w*(1-k/n)+0.5, y=base+k*h/n, hh=h/n+0.02, top=snow&&k>=n-2-(k===n-3&&R()<0.5?1:0);
    list.push([cx-ww/2,y,z,ww/2,hh,0.7,top?snow:col],[cx,y,z,ww/2,hh,0.7,top?shade(snow,0.88):d]); }
  list.push([cx-w*0.5,base-24,z,w*0.5,24,0.7,col],[cx,base-24,z,w*0.5,24,0.7,d],[cx-0.3,base,z-4,0.6,h*0.55,4,shade(col,0.6)]); }
/* a pencil the size of a tower, far off */
function w27FarPencil(list,x,base,z,h,col){ const l=shade(col,1.18), d=shade(col,0.75);
  list.push([x-1.2,base,z,0.8,h,2.4,l],[x-0.4,base,z,0.8,h,2.4,col],[x+0.4,base,z,0.8,h,2.4,d],[x-1.2,base-1,z,2.4,1.2,2.4,'#c9ccd6'],
    [x-1,base+h,z+0.2,2,1.2,2,'#f2d2a0'],[x-0.6,base+h+1.2,z+0.6,1.2,1.2,1.2,'#f2d2a0'],[x-0.3,base+h+2.4,z+0.9,0.6,0.9,0.6,'#3a3a4a']); }
/* a cut-out star on a thread, for the night */
function w27StarCut(list,glow,x,y,z,s,col){ list.push([x-0.03,y+s,z,0.06,40,0.06,'#8a8aa8']); glow.push([x-s,y-s*0.3,z,s*2,s*0.6,0.2,col],[x-s*0.3,y-s,z,s*0.6,s*2,0.2,col],[x-s*0.6,y-s*0.6,z+0.05,s*1.2,s*1.2,0.2,shade(col,1.1)]); }

THEMES.paper={ music:'paper', air:'birds',
  sky:['#8fc4f0','#d8ecfb','#fdf6e6'], skyMid:0.52, glowCol:0xfff1c8, sunGlow:0.6, cloud:0.18, cloudCol:'#ffffff', cloudShade:'#dfe6f0', cloudY:0.74, spokes:0.25,
  fog:0xf4efe2, fogNear:20, fogFar:150,
  hemiSky:0xffffff, hemiGround:0xe8dcc6, hemiI:0.66, sunI:0.72, sunCol:0xfff4e0, sunDir:[-0.45,0.76,0.5],
  top:'#7ccf86', topS:['#86d790','#72c47c','#8edb96','#f6f0e2'], dirt:'#f1e6cf', dirtS:['#e6d8bc','#f8f0de','#dccca8'], cap:'#7ccf86', capL:'#b0eab4', capD:'#4f9e62',
  brick:['#f08a5d','#b8553a','#ffc2a0'], hard:['#ece5d4','#fffaf0','#b8ad96'], pipe:['#5a8fe0','#b0ccff','#3a62b0','#1f3570'],
  semi:'paperRuler', plat:['#f6cf4a','#b98a1e'], dust:'#fbf8f1', back:-6, fringe:['#7ccf86','#a6e6a8','#fbf8f1','#5fbf72'],
  liquid:{kind:'ink',a:'#232c66',b:'#5a6ac8',op:0.95,far:70,glint:'#9aaaf0',flow:0.35},
  bounce:{kind:'paperEraser',cols:['#ff9fb4','#ffd0da','#d0607a']}, bounceCol:'#ffd0da',
  sticky:['#efe3b4','#fff8da','#c9b878'], stickyCol:'#fff6d6', crack:['#ece6d8','#fffaf0','#b8ad96'], scale:['#e8c25a','#9a7a2a'],
  cart:['#ff9ab8','#ffd0de','#c9a24a'], rail:['#f2c94c','#b98a1e'], rope:['#fbf8f1','#d8cdb5','#f58fb3'], door:['#c98a52','#f6cf4a','#2c2447'], bumper:['#f58fb3','#fbf8f1','#f6cf4a'],
  stackCols:['#f58fb3','#f6cf4a','#6cc4a0'], kiteCols:['#fbf8f1','#f6cf4a','#9ad0ff','#f58fb3','#a6e6a8'], rollerCol:'#f4f1ea',
  disc:['#ffd84a','#ffb02e','#2c2447'], bloom:0.8, hi:0.12, rays:0.25, grade:{shadow:[0.97,0.96,1.04],high:[1.04,1.02,0.97]},
  skins:{swoop:w27mCrane,swoopWL:()=>w27mCraneWing(-1),swoopWR:()=>w27mCraneWing(1),kite:w27mPlane,saw:w27mScissors,skitter:w27mSpider,gloop:w27mWad,puff:w27mCloudPuff},
  peaks:['#6cc47a','#4fae9a','#8ac06a','#3fb8b0'], peaksFar:['#9ab8e8','#a8c4ee','#b8d0f2'], snow:'#fbf8f1', scraps:['#fbf8f1','#f6cf4a','#f58fb3','#9ad0ff','#a6e6a8'],
  looks:[null,
    /* coloured card, in the warm of the afternoon */
    {sky:['#f2866a','#ffc48a','#fff0c8'],fog:0xffe2c0,sunCol:0xffd9b0,hemiSky:0xfff0e0,hemiGround:0xf0d0b0,glowCol:0xffb070,sunDir:[-0.6,0.55,0.5],disc:['#ffb02e','#ff7a3c','#2c2447'],cloudCol:'#fff0dc',cloudShade:'#f6b08a',
      top:'#f58fb3', topS:['#f79cbc','#ea80a6','#fbb0c8','#fff0c8'], cap:'#f58fb3', capL:'#ffc8dc', capD:'#c25a84', fringe:['#f58fb3','#ffc8dc','#fbf8f1','#e8708f'],
      peaks:['#e8574a','#f59a3c','#9a7ae0','#f6cf4a'], peaksFar:['#f2a6a0','#f6b890','#d0b0f0'], grade:{shadow:[1.0,0.95,1.02],high:[1.06,1.01,0.94]}},
    /* newsprint: grey sky, sepia paper, the ground printed with dots */
    {sky:['#8e949c','#c8c8c0','#ebe4d2'],fog:0xdcd6c6,sunCol:0xf4ecd8,hemiSky:0xf2eee2,hemiGround:0xcfc8b6,hemiI:0.7,sunI:0.62,glowCol:0xf0e6cc,sunGlow:0.4,disc:['#ece4d0','#cfc6b0','#3a3a3a'],cloud:0.28,cloudCol:'#f2eee4',cloudShade:'#bcb6aa',
      top:'#d8d4c6', topS:['#c8c4b6','#e6e2d4','#a8a498','#ece8da'], cap:'#d8d4c6', capL:'#f2efe4', capD:'#8a867a', dirt:'#ece6d4', dirtS:['#dcd6c4','#f4eee0','#c8c2b0'], fringe:['#d8d4c6','#f2efe4','#a8a498','#ece8da'],
      peaks:['#b8b4a8','#9a968c','#cfcabe','#a8a296'], peaksFar:['#c4c0b6','#d0ccc2'], snow:'#f4f0e4', scraps:['#f4f0e4','#d8d4c6','#a8a498','#ece6d4','#3a3a3a'], air:'wind', news:1,
      sat:0.62, grade:{shadow:[1.0,0.97,0.92],high:[1.06,1.02,0.94]}},
    /* blueprint: everything drawn in white on blue paper */
    {sky:['#1d3f80','#2f5fae','#5a86d0'],fog:0x3a68b4,fogNear:16,fogFar:130,sunCol:0xe6f0ff,hemiSky:0xd6e6ff,hemiGround:0x6a8ac0,hemiI:0.7,sunI:0.62,glowCol:0xbcd4ff,sunGlow:0.5,disc:['#dfe9ff','#bcd4ff','#1d3f80'],cloud:0,
      top:'#3a6cc0', topS:['#4678ca','#2f5fae','#5a8ad6','#3266b8'], cap:'#3a6cc0', capL:'#dfe9ff', capD:'#1d3f80', dirt:'#2a54a0', dirtS:['#3060ac','#24498c','#5a86d0'], fringe:['#dfe9ff','#bcd4ff','#3a6cc0','#ffffff'],
      hard:['#dfe9ff','#ffffff','#8aa8e0'], peaks:['#2f5fae','#3a6cc0','#2a54a0'], peaksFar:['#4a78c4','#5a86d0'], snow:'#ffffff', scraps:['#ffffff','#dfe9ff','#bcd4ff'], air:'hum', blue:1,
      kiteCols:['#ffffff','#dfe9ff','#f6cf4a','#ffffff','#bcd4ff'], grade:{shadow:[0.94,0.97,1.1],high:[1.02,1.03,1.04]}},
    /* night, with stars cut out of gold paper and hung on threads, and the lanterns lit */
    {sky:['#1b1840','#3a2f72','#7a5aa0'],fog:0x3a3470,sunCol:0xc8b8ff,hemiSky:0xd8ccff,hemiGround:0x6a5a98,hemiI:0.5,sunI:0.48,glowCol:0xffe0a0,sunGlow:0.4,disc:['#fff2c2','#ffe9a0','#8a6a3a'],cloud:0,stars:0,
      top:'#6a5ab8', topS:['#7464c2','#5e50aa','#8a7ad0','#fff2c2'], cap:'#6a5ab8', capL:'#a898e8', capD:'#3e3480', dirt:'#d8ccea', dirtS:['#c8bce0','#e4dcf2','#b8acd4'], fringe:['#6a5ab8','#a898e8','#fff2c2','#8a7ad0'],
      peaks:['#3e3480','#4a3f8a','#2c2a66'], peaksFar:['#2c2a66','#38327a'], snow:'#fff2c2', scraps:['#ffe9a0','#fff2c2','#f6cf4a'], air:'crickets', lit:true,
      liquid:{kind:'ink',a:'#0f1230',b:'#3a3a80',op:0.96,far:70,glint:'#ffe9a0',flow:0.35}, grade:{shadow:[0.92,0.94,1.12],high:[1.08,1.02,0.96]}}],
  /* the far view: three ranks of pop-up mountains on hinges, giant pencils, rulers laid from peak to peak, card clouds
     hung on threads, cranes and paper planes on the move, scraps of paper on the wind; at night, cut-out stars */
  scenery(S,R){
    const W=S.W, far=S.far, lit=!!TH.lit, pk=TH.peaks, pf=TH.peaksFar, sn=TH.snow;
    /* the farthest range, pale */
    for(let x=-80;x<W+80;x+=26+R()*22) w27Peak(far,x,-3,-92-R()*10,26+R()*18,16+R()*12,pick(R,pf),sn,R);
    /* the middle range, with rulers bridging some of the gaps */
    let last=null;
    for(let x=-60;x<W+60;x+=22+R()*20){ const z=-56-R()*10, w=18+R()*14, h=12+R()*9; w27Peak(far,x,-2,z,w,h,pick(R,pk),sn,R);
      if(last&&R()<0.4){ const y=Math.min(h,last.h)*0.55-2, x0=last.x, x1=x; far.push([x0,y,z+1,x1-x0,0.7,1.6,'#f2c94c'],[x0,y+0.7,z+1,x1-x0,0.12,1.6,'#fbe38a']); for(let t=x0+1;t<x1;t+=1) far.push([t,y+0.2,z+2.62,0.1,(t|0)%5?0.25:0.45,0.05,'#4a3a1a']); }
      last={x,h}; }
    /* near range and big pencils */
    for(let x=-40;x<W+40;x+=30+R()*30){ const z=-30-R()*8; w27Peak(far,x,-2,z,14+R()*10,9+R()*6,pick(R,pk),sn,R); }
    for(let x=10+R()*30;x<W;x+=60+R()*50) w27FarPencil(far,x,-2,-44-R()*12,9+R()*6,pick(R,w27Card));
    /* newsprint: lines of print on the far ranges; blueprint: a grid drawn over the sky */
    if(TH.news) for(let x=-40;x<W+40;x+=18+R()*16){ const z=-48-R()*30, y=1+R()*5; for(let i=0;i<4;i++) far.push([x,y+i*0.9,z+1,6+R()*4,0.35,0.1,'#5a5a5a']); far.push([x,y+4,z+1,8,0.9,0.1,'#2a2a2a']); }
    if(TH.blue){ for(let y=-2;y<34;y+=4) S.glowFar.push([-60,y,-104,W+120,0.12,0.1,'#4a7acc']); for(let x=-60;x<W+60;x+=4) S.glowFar.push([x,-2,-104,0.12,36,0.1,'#4a7acc']); }
    /* card clouds hung on threads */
    if(!TH.blue) for(let x=-30;x<W+30;x+=16+R()*18){ const z=-26-R()*40, y=10+R()*7, w=5+R()*5, h=1.4+R()*1, c=TH.news?'#f2eee4':lit?'#5a4f9a':'#ffffff';
      far.push([x,y,z,w,h,0.4,c],[x+w*0.15,y+h,z,w*0.4,h*0.8,0.4,c],[x+w*0.5,y+h,z,w*0.3,h*0.45,0.4,c],[x+0.3,y-0.25,z-0.1,w-0.6,0.3,0.4,shade(c,0.86)]);
      far.push([x+w*0.35,y+h*1.8,z,0.06,40,0.06,'#9a9aa8']); }
    skyDisc(TH.disc,null,14.5);
    if(lit){ for(let x=-20;x<W+20;x+=5+R()*7){ const z=-20-R()*60, y=8+R()*10; w27StarCut(far,S.glowFar,x,y,z,0.5+R()*0.8,pick(R,['#ffe9a0','#fff2c2','#f6cf4a'])); }
      for(let x=4;x<W;x+=9+R()*9) w27StarCut(S.far,S.glow,x,9+R()*4,-3.5-R()*3,0.22+R()*0.15,'#ffe9a0'); }
    /* scraps of paper on the wind, near and far */
    if(S.L.plats.some(d=>d.axis==='r')) w27CraneCarts();
    S.addWeather('confetti',{n:70,cols:TH.scraps,size:[0.2,0.14],vel:[-0.5,-0.7,0]}); S.addWeather('confetti',{n:10,z:6,cols:TH.scraps,size:[0.3,0.2],box:[46,18,4],vel:[-0.6,-0.6,0]});
    if(!lit&&!TH.blue) for(let x=12;x<W;x+=16+R()*16) S.addShaft(x,5+R()*3,-3.5-R()*2,2+R()*2,9,'#fff4dc',-0.42);
    /* cranes flapping across the sky, and paper planes looping in the middle distance */
    for(let i=0;i<Math.ceil(W/70)+1;i++){ const g=new T.Group(), b=new T.Mesh(geo('w27craneB',w27mCrane),MAT.vox), wl=new T.Mesh(geo('w27craneL',()=>w27mCraneWing(-1)),MAT.vox), wr=new T.Mesh(geo('w27craneR',()=>w27mCraneWing(1)),MAT.vox);
      wl.position.set(-2*S8,3.4*S8,-0.4*S8); wr.position.set(2*S8,3.4*S8,-0.4*S8); g.add(b,wl,wr); g.rotation.y=Math.PI/2; g.scale.setScalar(2.4);
      const z=-16-R()*22, y0=10+R()*5, sp=1.4+R()*1.2, x0=R()*(W+80), ph=R()*9; world.add(g);
      critters.push({tick(dt,time){ const x=((x0+time*sp)%(W+80))-40; g.position.set(x,y0+Math.sin(time*0.8+ph)*0.8,z); const f=Math.sin(time*4.5+ph)*0.75; wl.rotation.z=f; wr.rotation.z=-f; }}); }
    for(let i=0;i<Math.ceil(W/50);i++){ const c=pick(R,TH.kiteCols), m=new T.Mesh(geo('w27plane'+c,()=>w27mPlane(c)),MAT.vox), x0=R()*W, y0=7+R()*5, z=-6-R()*8, ph=R()*9, sp=0.35+R()*0.25, r=4+R()*3;
      m.scale.setScalar(1.4); world.add(m);
      critters.push({tick(dt,time){ const a=time*sp+ph; m.position.set(x0+Math.cos(a)*r,y0+Math.sin(a*2)*1.2,z); m.rotation.y=Math.sin(a)>0?0:Math.PI; m.rotation.z=Math.cos(a*2)*0.25; }}); }
  },
  /* on the card: origami trees and animals, pencils, pop-up houses, lanterns that light up at night, pinwheels, paper
     grass, and the clutter of a desk (books, tacks, erasers, clips, screwed-up paper) */
  decor(S,D,R){
    const r=R(), y=D.ty*8, lit=!!TH.lit;
    if(D.wet) return;
    if(r<0.08&&D.free(6)&&D.open) put(S.flora,w27dTree(R,pick(R,TH.blue?['#dfe9ff','#bcd4ff']:TH.news?['#c8c4b6','#a8a498']:['#6cc47a','#4fae9a','#8ac06a','#3fb8b0'])),D.jx(),y,D.zb(2.6,5),0.25);
    else if(r<0.12&&D.free(6)&&D.open) put(S.near,w27dPencil(pick(R,w27Card),R),D.jx(),y,D.zb(3.4,5.2));
    else if(r<0.16&&D.free(3)){ const x=D.jx(), z=D.zb(1.6,4.4), c=pick(R,w27LanternCols); put(S.near,w27dLantern(c),x,y,z); if(lit){ S.glow.push([x+1.1,y+5.4,z+1.55,3.2,2.8,0.12,'#ffe9a0']); lamps.push({x:x/8+0.35,y:D.ty+0.8,z:z/8+0.3,col:0xffd27a,power:1.3,reach:7}); } }
    else if(r<0.18&&D.free(5)&&D.open){ const x=D.jx(), z=D.zb(4,4.8); put(S.near,w27dHouse(pick(R,w27Card)),x,y,z); if(lit){ S.glow.push([-5+x,3.2+y,z+4.25,2.6,2.6,0.1,'#ffd27a'],[2.4+x,3.2+y,z+4.25,2.6,2.6,0.1,'#ffd27a']); lamps.push({x:x/8,y:D.ty+0.6,z:z/8+0.8,col:0xffc060,power:1.3,reach:7}); } }
    else if(r<0.22&&D.free(2)) put(S.near,R()<0.5?w27dFox():w27dRabbit(),D.jx(),y,D.zb(1.4,4.6));
    else if(r<0.25&&D.free(3)&&D.open) put(S.near,w27dCutCloud(),D.jx(),y,D.zb(2,4.6));
    else if(r<0.36) put(S.flora,w27dFlower(pick(R,w27Card)),D.jx(),y,D.zb(1.2,5.4),1.2);
    else if(r<0.42) put(S.near,w27dBooks(R),D.jx(),y,D.zb(1.3,5));
    else if(r<0.46) put(S.near,w27dCrayon(pick(R,w27Card)),D.jx(),y,D.zb(1.2,5));
    else if(r<0.5) put(S.near,w27dWad(),D.jx(),y,D.zb(1.2,5.2));
    else if(r<0.62) put(S.flora,w27dGrass(R,TH.cap),D.jx(),y,D.zb(1.2,5.4),1);
    const f=R(), zf=D.zf();
    if(f<0.1) put(S.near,w27dTack(pick(R,w27Card)),D.jx(),y,zf);
    else if(f<0.16) put(S.near,w27dEraser(),D.jx(),y,zf);
    else if(f<0.21) put(S.near,w27dClip(),D.jx(),y,zf);
    else if(f<0.36) put(S.flora,w27dGrass(R,TH.cap),D.jx(),y,zf,1);
  }
};

/* ---------- the island on the map ---------- */
/* a giant origami crane on a stack of books, and its wings */
function w27mpBooks(){ const b=[]; const cs=['#e8574a','#5a8fe0','#f6cf4a','#6cc47a']; for(let i=0;i<4;i++){ const w=20-i*2.4, d=16-i*1.6, y=i*2.2; b.push([-w/2,y,-d/2,w,2.2,d,cs[i]],[-w/2+0.5,y+0.3,d/2,w-1,1.6,0.15,'#fbf8f1']); } return b; }
function w27mpCrane(){ const c='#fbf8f1',d='#e2dccf',p='#f58fb3',k='#2c2447', b=[];
  /* body: a diamond of folded paper */
  for(let i=0;i<5;i++){ const w=12-Math.abs(i-2)*3.2, h=1.6; b.push([-w/2,i*h,-3,w/2,h,6,c],[0,i*h,-3,w/2,h,6,d]); }
  /* the neck rising to the right, the head bent over; the tail rising to the left */
  for(let i=0;i<8;i++) b.push([4+i*0.9,4+i*1.8,-0.8,1.6,1.9,1.6,i%2?c:d],[-5.6-i*0.9,4+i*1.8,-0.8,1.6,1.9,1.6,i%2?d:c]);
  b.push([10.4,18.4,-0.9,3.6,1.6,1.8,c],[13.6,17.8,-0.5,2.2,1,1,p],[11.4,19,0.92,0.6,0.6,0.1,k],[-13.6,18.4,-0.6,2,3,1.2,d]);
  /* the wings: folded plates stepping up and out to either side, in a V */
  for(let i=0;i<7;i++){ const w=11-i*1.3, y=5+i*1.7, o=2.4+i*1.5; b.push([-w/2,y,o,w,1.2,1.6,i%2?d:c],[-w/2,y,-o-1.6,w,1.2,1.6,i%2?c:d]); }
  b.push([-1,17,12.4,2,1,1.4,p],[-1,17,-13.8,2,1,1.4,p]);
  return b; }

/* ---------- the Fortune, a paper fortune-teller ---------- */
/* shut: a little pyramid of four coloured folds on two feet; open: its four points spread wide and sharp, red inside */
const w27FortCols=['#f58fb3','#f6cf4a','#5a8fe0','#6cc47a'];
function w27mFortune(open){ const c=w27FortCols, k='#2c2447', f='#f2d2a0', b=[[-2.6,0,-1.2,1.6,1.2,2.2,f],[1,0,-1.2,1.6,1.2,2.2,f]];
  if(!open){ for(let i=0;i<4;i++){ const w=7.2-i*1.7, y=1.2+i*1.5;
      b.push([-w/2,y,-w/2,w/2,1.5,w/2,c[0]],[0,y,-w/2,w/2,1.5,w/2,c[1]],[-w/2,y,0,w/2,1.5,w/2,c[2]],[0,y,0,w/2,1.5,w/2,c[3]]); }
    b.push([-0.3,7.2,-0.3,0.6,0.5,0.6,'#fbf8f1'],[-2.4,2.7,3.6,1.3,1.4,0.15,WHITE],[0.9,2.7,3.6,1.3,1.4,0.15,WHITE],[-1.9,2.8,3.72,0.6,0.9,0.12,k],[1.4,2.8,3.72,0.6,0.9,0.12,k]);
    return b; }
  b.push([-3.4,1.2,-3.4,6.8,1.6,6.8,'#fbf8f1'],[-2.6,2.8,-2.6,5.2,0.3,5.2,'#e8453c'],[-2.4,1.5,3.42,1.3,1.1,0.15,WHITE],[0.9,1.5,3.42,1.3,1.1,0.15,WHITE],[-1.9,1.5,3.55,0.6,0.7,0.12,k],[1.4,1.5,3.55,0.6,0.7,0.12,k],[-0.9,1.25,3.45,1.8,0.25,0.12,k]);
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach((q,j)=>{ for(let i=0;i<3;i++){ const s=2.4-i*0.7, x=q[0]*(1.9+i*1), z=q[1]*(1.9+i*1); b.push([x-s/2,2.8+i*1.3,z-s/2,s,1.3,s,i===2?'#fbf8f1':c[j]]); } });
  return b; }
/* It walks its beat and turns at ledges. Every few seconds it stops and shivers (the tell), then snaps its points open
   for a second: open, it cannot be stomped. Shut, a stomp folds it flat. */
defEnemy('paperFortune',{h:0.9,stomp:true, init(e){ e.vx=-1.5; e.face=-1; e.st=0; e.stT=1.2+Math.random()*1.5; },
  mesh(){ const g=new T.Group(), u=g.userData; u.shut=vmesh('w27fortS',()=>w27mFortune(0)); u.open=vmesh('w27fortO',()=>w27mFortune(1)); u.open.visible=false; g.add(u.shut,u.open); return g; },
  spiky:e=>e.st===2,
  tick(e,dt){ e.stT-=dt;
    if(e.st===0){ if(ledgeAhead(e)) e.vx=-e.vx; walk(e,dt); if(e.vx) e.face=e.vx>0?1:-1; if(e.stT<=0){ e.st=1; e.stT=0.6; } }
    else { const v=e.vx; e.vx=0; walk(e,dt); e.vx=v;
      if(e.st===1&&e.stT<=0){ e.st=2; e.stT=1.1; if(onScreen(e)){ soundAt(e.x); sfx.spit(); } }
      else if(e.st===2&&e.stT<=0){ e.st=0; e.stT=1.8+Math.random()*1.2; } } },
  anim(e,m,dt,time){ const u=m.userData; u.shut.visible=e.st!==2; u.open.visible=e.st===2; m.rotation.y=e.face*0.5;
    if(e.st===1) m.position.x+=Math.sin(time*60)*0.05; else if(e.st===0) m.rotation.z=Math.sin(time*10+e.x)*0.08; }});

/* ---------- origami cranes on the rails ---------- */
/* Every rail cart in the peaks is a crane: its neck and head at the front, its tail behind, a wing folded down its
   side and the far wing beating behind the rider. Looks only: the cart is still the ledge. */
function w27mCartCrane(w8){ const c='#fbf8f1',d='#e2dccf',l='#ffd0de',p='#f58fb3',k='#2c2447';
  return [[w8-1,-3.4,-1.2,2.4,2.4,2.4,c],[w8+0.8,-1.6,-1,2,3,2,d],[w8+1.8,1.2,-1,2,3,2,c],[w8+2.4,4,-1.2,3.2,2,2.4,c],[w8+5.6,4.4,-0.4,1.8,0.8,0.8,p],
    [w8+3.8,4.8,1.22,0.6,0.7,0.12,k],[w8+3.8,4.8,-1.34,0.6,0.7,0.12,k],[-2.6,-3.4,-1,2.6,2,2,d],[-4.4,-1.8,-0.8,2.2,2.6,1.6,c],[-5.6,0.6,-0.6,1.6,2.8,1.2,d],
    [2,-4,7.45,w8-4,3,0.2,l],[w8/2-0.5,-2.6,7.6,1,0.3,0.1,p]]; }
function w27mCartWing(w8){ const c='#fbf8f1',d='#e2dccf',p='#f58fb3'; return [[-w8/2+1,0,-0.3,w8-2,0.4,0.6,c],[-w8/2+1.6,0.4,-0.3,w8-3.2,4,0.4,c],[-w8/2+2.6,4.4,-0.3,w8-5.2,3,0.4,d],[-1,7.4,-0.3,2,1.6,0.4,p]]; }
function w27CraneCarts(){ const cr=[];
  critters.push({tick(dt,time){ for(const pl of plats){ if(pl.ax!=='r') continue; let g=cr[pl.i];
    if(!g){ const w8=Math.round(pl.w*8), dir=pl.pts[pl.pts.length-1][0]>=pl.pts[0][0]?1:-1;
      g=new T.Group(); const b=vmesh('w27cc'+w8,()=>w27mCartCrane(w8)), wg=vmesh('w27cw'+w8,()=>w27mCartWing(w8)); wg.position.set(w8/2*S8,-0.5*S8,-8*S8); g.add(b,wg);
      g.userData={wg,dir,w:pl.w}; if(dir<0) g.scale.x=-1; world.add(g); cr[pl.i]=g; }
    const u=g.userData; g.position.set(pl.x+(u.dir<0?u.w:0),pl.y,0); u.wg.rotation.x=-0.5-(pl.trig===1?0.45+Math.sin(time*9+pl.i)*0.45:Math.sin(time*2+pl.i)*0.12); } }}); }

/* ---------- the levels ---------- */
/* 27-1: Fold-Out Foothills, on a white page in the morning. Bridges and steps of blue card that fold out of the page
   while a timed button ticks, and a red card gate that folds away with them; the Fortune, which snaps its points open;
   lanterns over the ink, and the first ride on an origami crane. A pipe goes down to a card box with a cracked lid. */
function w27l1(){
  const B=LevelBuilder(270,'paper');
  B.room(0,239).room(244,269,0,15,true);
  B.ground(0,40).ground(53,80).ground(91,135).ground(151,185).ground(204,239);
  /* for Blorp: a pencil of a pillar behind the start, with nothing to kick off */
  B.fill(0,2,1,12,HARD).coins(0,13,2);
  B.coins(7,3,3).row(11,5,'?M?');
  B.sign(16,'A Fortune! When it shivers its points snap open. Stomp it only while it is shut.');
  B.enemy('paperFortune',22);
  /* for Tumble: a card box with a cracked door */
  B.cracked(27,2,27,3).fill(27,4,31,4,HARD).fill(31,2,31,3,HARD).coinBox(28,2,30,3);
  B.enemy('paperHopper',36);
  /* the first fold-out bridge, and the first drop over it */
  B.sign(37,'A fold-out bridge! Step on the button, and run before the blue card folds away.');
  B.button(39,2,6).row(41,2,'UUUUUUUUUUUU').drop(46,4).coins(42,4,3).coins(49,4,3);
  B.enemy('gloop',60).row(63,5,'B?B');
  /* a red gate that folds away while the button ticks; a pipe down to the card box just before it */
  B.warp(66,2,'w27a').button(73,2,5).fill(78,2,78,15,RED).enemy('paperHopper',76);
  /* lanterns over the ink */
  B.sign(80,'Paper lanterns fold away once bounced on.');
  B.enemy('paperLantern',83,3).enemy('paperLantern',87,3.4).arc(82,7,8);
  B.warp(93,3,'w27b',true).checkpoint(99).row(103,5,'?M?').enemy('paperFortune',110);
  /* fold-out steps up to the second drop, on a ruler high over the path */
  B.button(115,2,6).row(117,4,'UU').row(120,6,'UU').row(123,8,'UU').row(126,10,'UU').row(129,11,'===').drop(130,13).coins(117,6,2).coins(123,10,2);
  B.enemy('swoop',128,13,{span:8});
  /* the first crane ride */
  B.sign(132,'An origami crane! Step aboard and it flies you along its rail.');
  B.cart(136,2,3,[[12,0]],4.5).coins(139,4,8);
  B.enemy('paperHopper',158).row(162,5,'B?BIB').enemy('paperFortune',168);
  /* for Pogo: a ruler seven up */
  B.row(173,9,'==').coins(173,10,2).enemy('gloop',178);
  /* a long bridge, and a red post halfway along it that goes as the bridge comes */
  B.button(183,2,5).row(186,2,'UUUUUUUUUUUUUUUUUU').fill(194,3,194,4,RED).coins(187,4,6).coins(196,4,6);
  /* for Zig: coins out over the ink, at a full-tilt leap */
  B.coins(190,7,3);
  B.enemy('paperFortune',210).goal(216);
  /* the card box: a cracked lid, the third drop under it, a life, and a pipe back */
  B.fill(240,0,243,15,GROUND).ground(244,269).fill(244,2,244,15,HARD).fill(269,2,269,15,HARD);
  B.warp(246,2,'w27a',true).coinBox(250,2,251,3).fill(253,2,263,4,HARD).clear(254,2,262,3).cracked(257,4,258,4).drop(255,2).coins(258,2,4).row(258,8,'?L?').warp(265,2,'w27b');
  B.sign(250,'Pound the cracked card: {down} in the air.');
  return B.L;
}
/* 27-2: Paper Plane Pass, on coloured card in the warm of the afternoon. Wide gulfs of ink crossed by bouncing from
   plane to plane as the flocks come over, desk fans blowing up the cliffs, a ruler bridge with scissors running along
   it, and a door in the cliff top into the fan room. */
function w27l2(){
  const B=LevelBuilder(290,'paper');
  B.room(0,259).room(264,289,0,15,true);
  B.ground(0,30).ground(41,62).ground(79,91).ground(92,118,9).ground(135,160,6).ground(183,200,6).ground(201,211).ground(225,259);
  B.coins(6,3,3).row(10,5,'?M?').enemy('paperHopper',17);
  /* for Pogo: a ruler seven up */
  B.row(21,9,'==').coins(21,10,2).enemy('paperFortune',26);
  /* the first flock: bounce on a plane to cross */
  B.sign(28,'Paper planes fly over in flocks. Bounce from one to the next!');
  B.flock(31,40,4,1.7,-1).coins(33,7,6);
  B.enemy('gloop',50).row(53,5,'B?B').enemy('paperHopper',59);
  /* the long gulf: a chain of planes, the first drop over it; for Pip, coins far out and high */
  B.flock(63,78,5,1.4,-1).drop(70,9).coins(66,12,3);
  /* a desk fan blows up the cliff */
  B.sign(81,'A desk fan! Stand in its draught and float up.');
  B.wind(86,2,90,13,0,115).coins(88,10,2).enemy('paperFortune',84);
  B.checkpoint(97,9).row(102,12,'?M?').enemy('paperHopper',110,9);
  /* a door in the cliff top, to the fan room */
  B.door(115,9,'w27c');
  /* the second flock, from the cliff down to the lower shelf */
  B.flock(119,134,8,1.5,-1).coins(124,11,4);
  B.enemy('swoop',146,13,{span:9}).fill(150,10,151,10,HARD).enemy('skitter',150,11).row(140,9,'B?B');
  /* the ruler bridge, scissors running along it */
  B.row(161,5,'======================').enemy('saw',163,6.2,{rx:9,sp:1}).coins(165,8,12);
  /* for Rocko: coins on a bed of spikes */
  B.spikes(186,189,6).coins(186,7,4).enemy('paperStamp',193,11);
  /* a fan up to a high ruler, and the second drop on it */
  B.wind(196,6,197,13,0,115).row(198,12,'===').drop(199,14).coins(198,13,2);
  B.enemy('paperFortune',206).row(207,5,'?I?');
  /* the last flock, and for Nutmeg, a Spikit on a ledge of coins */
  B.flock(212,224,4,1.5,-1).coins(214,7,4);
  B.row(228,6,'=====').coins(228,7,5).enemy('spikit',230,7);
  B.goal(236);
  /* the fan room: a draught up to a high ruler with the third drop, and a life */
  B.fill(260,0,263,15,GROUND).ground(264,289).fill(264,2,264,15,HARD).fill(289,2,289,15,HARD);
  B.door(267,2,'w27c').coinBox(270,2,271,3).wind(274,2,275,12,0,115).row(276,11,'=====').drop(279,12).coins(276,12,3).row(283,5,'?L?');
  return B.L;
}
/* 27-3: The Inkwell, on newsprint under a grey sky. Somebody has knocked over the ink, and it is rising up a tall
   folded cliff from the moment the level begins. Five floors of card to climb ahead of it: rulers stepping up, a chimney
   of sticky tape to kick up, a lift past a rubber stamp, an eraser to bounce from with jump held, and the last rulers to
   the flag. A door on the second floor opens on a filing room above the flood, with a door out onto the third. */
function w27l3(){
  const B=LevelBuilder(70,'paper',62);
  B.room(0,39,0,61).room(44,69,44,61,true).rise(0.26,36,6);
  B.ground(0,39).fill(0,2,0,61,HARD).fill(39,2,39,61,HARD).fill(40,0,43,61,GROUND);
  /* the first floor: rulers up to the right; for Tumble, a card box with a cracked door */
  B.sign(5,'The ink is rising! Climb!').coins(2,3,2).row(6,5,'?M?').enemy('paperFortune',15);
  B.row(11,5,'=====').row(18,8,'=====').row(25,11,'======').drop(20,12).coins(12,7,3);
  B.fill(32,2,37,4,HARD).clear(33,2,36,3).cracked(32,2,32,3).coinBox(33,2,36,3);
  B.fill(1,14,28,14,HARD).row(29,14,'==========');
  /* the second floor: a chimney of sticky tape on the left; the door to the filing room on the right */
  B.door(36,15,'w27d').enemy('paperHopper',24,15).coins(27,16,3);
  B.sign(11,'Sticky tape! Kick up between the strips.',15);
  B.fill(1,15,2,25,HARD).sticky(3,15,3,25).sticky(7,17,7,25).coinCol(5,18,6);
  /* for Pogo: a ruler seven up */
  B.row(14,21,'==').coins(14,22,2);
  B.fill(8,26,38,26,HARD);
  /* the third floor: the halfway flag, a stamp, and a lift up the shaft on the right */
  B.checkpoint(13,27).row(17,30,'?M?').enemy('paperStamp',23,34).door(27,27,'w27e',true);
  B.row(9,33,'==').coins(9,34,2);
  B.plat(32,28,3,'y',11,0.9).coins(33,31,2).coins(33,35,2);
  B.fill(1,38,30,38,HARD);
  /* the fourth floor: scissors along it, a lantern up to the second drop, and an eraser to bounce from */
  B.enemy('saw',10,39.1,{rx:12,sp:0.8}).enemy('paperLantern',22,42).drop(24,46).coins(16,42,3);
  B.sign(7,'An eraser! Hold {jump} as you land on it to bounce high.',39);
  B.row(2,38,'JJJJ').row(2,45,'====').coins(2,47,3);
  B.fill(7,48,38,48,HARD);
  /* the top: a Fortune, a ruler, and the flag */
  B.enemy('paperFortune',30,49).row(12,51,'====').row(9,52,'?L?').coins(13,53,2);
  B.fill(17,53,38,53,HARD).goal(19,54);
  /* the filing room, high above the flood: the third drop on a stack of files, and a door out to the third floor */
  B.fill(44,0,69,45,GROUND).fill(44,46,44,61,HARD).fill(69,46,69,61,HARD);
  B.door(47,46,'w27d',true).coinBox(50,46,51,47).fill(54,46,56,49,HARD).drop(55,51).coins(54,50,3).row(59,50,'?L?').enemy('paperFortune',62,46).door(66,46,'w27e');
  return B.L;
}
/* 27-4: The Pop-Up Book, drawn on blueprint. The level is a book of five pages, each walled off to the top and joined
   by doors. A switch folds the red card flat and the blue card up; a bridge over the ink is half of
   each, with the switch on an island halfway. The thunderplum's bolt breaks cracked card and flips switches from afar:
   a pocket in the binding hides a drop behind cracked card over the ink. Then a crane flies the fourth page under red
   posts, and a door on the last page leads up to the attic. */
function w27l4(){
  const B=LevelBuilder(295,'paper');
  B.room(0,264).room(268,293,0,15,true);
  for(const x of [44,100,156,216,265]) B.fill(x,0,x+2,15,GROUND);
  /* page one: the thunderplum, and a switch that opens the red gate */
  B.ground(0,43).coins(4,3,3).row(9,5,'?T?');
  B.sign(13,'A thunderplum! Its bolt ({run}) breaks cracked card and flips switches from afar.');
  B.enemy('paperFortune',19);
  /* for Tumble: a card box with a cracked door */
  B.cracked(23,2,23,3).fill(23,4,27,4,HARD).fill(27,2,27,3,HARD).coinBox(24,2,26,3);
  B.sign(29,'Hit the switch: the red card folds flat and the blue folds up.');
  B.row(32,5,'X').row(31,9,'UUU').coins(31,10,3).fill(37,2,37,15,RED).door(41,2,'p1');
  /* page two: a bridge half blue and half red, with a switch on an island halfway */
  B.ground(47,55).ground(76,99).door(49,2,'p1').row(53,6,'X');
  B.sign(51,'Flip the switch halfway across!');
  B.row(56,4,'UUUUUUUUU').fill(65,0,66,4,HARD).row(65,8,'X').row(67,4,'RRRRRRRRR').drop(60,7).coins(69,6,5);
  B.enemy('gloop',82).row(86,5,'B?B').enemy('paperHopper',91).door(96,2,'p2');
  /* page three: the halfway flag; a stamp over the way; and past the door on, a pocket of cracked card over the ink */
  B.ground(103,139).door(105,2,'p2').checkpoint(109).row(113,5,'?T?').enemy('paperStamp',120,9).enemy('paperHopper',125);
  B.door(130,2,'p3').enemy('paperFortune',135).row(135,9,'==').coins(135,10,2);
  B.fill(143,2,155,15,HARD).clear(144,2,146,4).cracked(143,2,143,4).drop(145,2,'storm').coins(146,2,1);
  /* page four: a crane over the ink, red posts to hop, coins for a hop from the crane; for Pip, coins high */
  B.ground(159,170).door(161,2,'p3').row(164,5,'B?B');
  B.sign(166,'Hop the posts as the crane flies!');
  B.cart(171,2,3,[[31,0]],4.5).fill(180,2,180,2,RED).fill(194,2,194,2,RED).coins(186,6,3).coins(182,4,3).coins(196,4,3).coins(176,10,4);
  B.ground(205,215).enemy('paperFortune',209).door(213,2,'p4');
  /* page five: the flag, and a door up to the attic */
  B.ground(219,264).door(221,2,'p4').row(225,5,'?L?').door(229,2,'att').enemy('paperHopper',233).goal(238);
  /* the attic: a springshroom up to a ruler with the third drop */
  B.ground(268,294).fill(268,2,268,15,HARD).fill(293,2,294,15,HARD).door(271,2,'att').coinBox(274,2,275,3).spring(278,2).row(280,8,'===').drop(281,9).coins(285,3,4);
  return B.L;
}
/* 27-5: Crumple's Crease, at night under cut-out stars, the lanterns lit. A last climb over everything the peaks have
   shown: a crane up onto a shelf, a bridge that folds out while the button ticks, a flock of planes over the ink, a
   paper rope to swing on, and a card box with a cracked lid; then a pipe down into the paper dragon's den. */
function w27l5(){
  const B=LevelBuilder(217,'paper');
  B.ground(0,30).ground(57,80,5).ground(97,120).ground(135,150,4).ground(157,216);
  B.coins(5,3,3).row(9,5,'?M?').enemy('paperHopper',16).enemy('paperFortune',25);
  /* a crane up onto the shelf, under a post */
  B.cart(31,2,3,[[10,0],[5,3],[8,0]],4.5).fill(38,2,38,2,HARD).coins(42,5,3).coins(36,8,3);
  /* the shelf: a stamp, and for Pogo, a ruler seven up */
  B.enemy('paperStamp',64,11).row(68,12,'==').coins(68,13,2).enemy('gloop',71,5);
  /* a bridge that folds out while the button ticks, the first drop over it */
  B.button(76,5,5).row(81,4,'UUUUUUUUUUUUUUUU').drop(89,7).coins(83,6,3).coins(92,6,3);
  B.checkpoint(102).row(106,5,'?M?').enemy('paperFortune',113).enemy('swoop',117,12,{span:8});
  /* planes over the ink; for Pip, coins far out and high */
  B.flock(121,134,4,1.5,-1).coins(125,10,4);
  /* a rope over the ink, and the second drop for a leap from the far end of its swing */
  B.enemy('paperHopper',140,4).row(143,8,'?L?');
  B.vine(155,10,5).drop(160,10).coins(152,9,2);
  /* a card box with a cracked lid, and the third drop inside; for Rocko, coins on spikes */
  B.ground(160,170,5).clear(161,2,168,3).cracked(164,4,165,4).drop(162,2).coins(166,2,2).spikes(173,176).coins(173,3,4);
  B.sign(171,"Crumple's den. Jump his low swoops, stay under the high ones, and stomp him when he lies flat.");
  B.warp(178,2,'w27in');
  /* the den: walls to the top, the pipe out at the left, the dragon in the middle */
  B.fill(181,2,182,15,HARD).fill(215,2,216,15,HARD).warp(183,2,'w27in',true);
  B.boss(201,187,212,12,'crumple');
  return B.L;
}

defWorld({n:27,name:'Papercraft Peaks',theme:'paper',levels:[w27l1,w27l2,w27l3,w27l4,w27l5],
  map:{
    /* flat sheets of cream paper, green card on the low ground, folded coloured card on the heights */
    ground:(h,p)=>[h>=4?(p<0.5?['#f6cf4a','#f2c23a']:['#f58fb3','#ef80a8']):p<0.25?['#fbf8f1','#f1ead8']:['#7ccf86','#72c47c'],['#f1e6cf','#e2d4b8']],
    pond:['#4a5aa8','#2c3566','#1d2452'],
    scatter(M,c){ const r=c.r;
      if(r<0.1&&c.clear(2.2)) M.put(M.flora,w27dTree(c.R,pick(c.R,['#6cc47a','#4fae9a','#3fb8b0','#8ac06a'])),c.x,c.y,c.z,0.6,0.2);
      else if(r<0.15&&c.clear(2.6)) M.put(M.land,w27dPencil(pick(c.R,w27Card),c.R),c.x,c.y,c.z,0.55);
      else if(r<0.19&&c.clear(1.6)){ M.put(M.land,w27dHouse(pick(c.R,w27Card)),c.x,c.y,c.z,0.45); if(c.r2<0.3) M.lamp(c.x,c.y+0.5,c.z+0.4,0xffd27a,0.9,4); }
      else if(r<0.23){ M.put(M.land,w27dLantern(pick(c.R,w27LanternCols)),c.x,c.y,c.z,0.6); M.glow.push([c.x+0.1,c.y+0.42,c.z-0.05,0.2,0.18,0.18,'#ffe9a0']); }
      else if(r<0.36) M.put(M.flora,w27dFlower(pick(c.R,w27Card)),c.x,c.y,c.z,0.75,1);
      else if(r<0.42) M.put(M.land,w27dBooks(c.R),c.x,c.y,c.z,0.5);
      else if(r<0.46) M.put(M.land,r<0.44?w27dFox():w27dRabbit(),c.x,c.y,c.z,0.7);
      if(r>0.92) M.mote({kind:1,x:c.x,y:c.y+0.5+c.r2*0.6,z:c.z,col:pick(c.R,['#fbf8f1','#f6cf4a','#f58fb3']),size:0.05,span:0.8,rate:0.2+c.r2*0.2}); },
    /* the crane, bobbing a little on its books */
    landmark(M,x,y,z){ M.put(M.land,w27mpBooks(),x,y,z,1); const cr=M.part(w27mpCrane(),x,y+8.8*S8+0.15,z,1.5);
      M.bob(cr,0.1,0.7,0.04); M.lamp(x,y+1.4,z+1.6,0xfff1c8,1.1,6); }
  }});
