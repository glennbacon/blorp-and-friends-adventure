/* ================= World 20: Midnight Museum ================= */
/* The great museum after closing time. Marble halls with columns and gilt-framed paintings, statues in their niches,
   suits of armour, vases on pedestals, display cases behind velvet ropes, and moonlight falling through tall windows
   onto a chequered floor. The magpie has been here too: the planetarium dome is empty, and there is not a star in the
   sky outside. Every level is dark, lit by brass lamps, lanterns on chains, the moon and whatever glows, and the
   exhibits do not stay put once the doors are locked.
   It closes the Dim, and it has three creatures of its own: Sir Clank, a suit of armour who creeps up while the hero's back is turned and freezes with his
   visor up when caught; the Spitting Image, a grumpy portrait who spits paint; and the Urnie, a vase that is not.
   Doors lead between the wings, alarm beams answer to timed buttons and switches, the armour hall stands to attention,
   the planetarium's orrery still turns, keys open the vault, and in the dinosaur hall waits Rex Rattle, the
   tyrannosaur skeleton. */

/* ---------- the tune ---------- */
/* @song */
/* "Tiptoe Through the Exhibits". A minor, with the raised seventh (G sharp) for a creak of suspense: a plucked
   harpsichord carries the tune in short staccato steps, a music-box celesta answers on the off-beats, a soft museum
   organ holds the chords far back in the room, a pizzicato bass sneaks along underneath, and the drums are a clock's
   tick and tock with a rim click, a little swung. The middle eight climbs out of the shadows on long notes. */
SONGS.museum=(()=>{
  const h='A4 . C5 . E5 . D5 C5  B4 . . A4 G#4 - A4 .  D5 . F5 . A5 . G5 F5  E5 - - . G#4 . B4 . ';
  const a=h+'C5 . B4 . A4 . E5 .  F5 . E5 . D5 . C5 .  B4 . D5 . F5 - E5 D5  E5 - - - . . . . ';
  const a2=h+'C5 . E5 . A5 . G#5 .  A5 . F5 . C5 . A4 .  B4 . G#4 . E4 . B4 .  A4 - - - . . . . ';
  const b='C6 - - A5 F5 - A5 .  C6 - A5 - G5 - F5 .  E5 - - G5 C6 - G5 .  E5 - D5 - C5 - - .  D5 - F5 - A5 - D6 -  C6 - A5 - F5 - D5 .  E5 - G#5 - B5 - D6 -  B5 - G#5 - E5 - . . ';
  const ch='Am Am Dm E Am F Dm E  Am Am Dm E Am F E Am  F F C C Dm Dm E7 E7  Am Am Dm E Am F E Am';
  const d='kT . t . nT . t . ', d2='kT . t . nT . t r ';
  const drums=(d+d2).repeat(8)+'xkT . t . nT . t . '+d2+(d+d2).repeat(3)+(d+d2).repeat(3)+d+'k . m m l . l . ';
  return song({key:'A minor',bpm:116,sw:0.12,ec:0.75,fb:0.36},
    [{w:'square',v:0.055,lp:[5,1.1],g:0.55,e:1,r:0.35,pan:-0.12},a+a2+b+a2],
    [{w:'triangle',v:0.04,h:4,g:0.4,e:1,r:0.5,pan:0.35},musArp(ch,8,'. 5 . 8 . 3^ . 5','A3')],
    [{w:'sine',v:0.032,a:0.12,s:0.9,g:1,h:2,vib:5,r:0.75,pan:0.2},musChord(ch,8,'x - - - - - - -','A3')],
    [{w:'triangle',v:0.22,g:0.32,lp:[3,0.8]},musArp(ch,8,'1 . 5 . 8 . 5 .','E2')],
    [{dr:1,v:0.7},drums]);
})();
/* @endsong */

/* ---------- colours ---------- */
const w20G='#d4a640', w20GD='#9a7224', w20GL='#f6d98a', w20M='#e8e1d1', w20MD='#bdb39e', w20ML='#f8f4ea', w20Iron='#1e1c2a';
const w20Bone='#efe6cf', w20Bone2='#d9cdb0', w20Bone3='#b3a684', w20Sock='#2a2238';

/* ---------- models: decor (in eighths of a tile) ---------- */
/* a brass standard lamp; its shade is a light of its own */
function w20dLampStand(){ return [[-1.8,0,-1.8,3.6,0.6,3.6,w20GD],[-1.2,0.6,-1.2,2.4,0.4,2.4,w20G],[-0.35,1,-0.35,0.7,10,0.7,w20G],[-0.6,5,-0.6,1.2,0.5,1.2,w20GD],[-0.8,11,-0.8,1.6,0.6,1.6,w20GD]]; }
function w20dLampShade(c){ return [[-2.4,11.6,-2.4,4.8,2.4,4.8,c],[-1.8,14,-1.8,3.6,0.6,3.6,mixc(c,'#ffffff',0.4)]]; }
/* a marble bust on a plinth: a hero in a laurel wreath, a lady with her hair up, or a gentleman with whiskers */
function w20dBust(R){ const m=w20M,d=w20MD,l=w20ML, k=(R()*3)|0, b=[[-2.4,0,-2.4,4.8,0.8,4.8,d],[-1.8,0.8,-1.8,3.6,5.6,3.6,m],[-2.3,6.4,-2.3,4.6,0.6,4.6,d],[-0.6,2.4,1.85,1.2,2,0.1,w20G],
    [-2.6,7,-1.3,5.2,1.6,2.6,m],[-1.6,8.6,-1.1,3.2,1,2.2,l],[-0.6,9.4,-0.5,1.2,1,1,m],[-1.4,10.2,-1.3,2.8,3,2.6,m],[-0.3,10.9,1.3,0.6,0.9,0.5,l],[-0.9,11.9,1.3,0.5,0.3,0.1,d],[0.4,11.9,1.3,0.5,0.3,0.1,d]];
  if(k===0) b.push([-1.6,12.4,-1.5,3.2,0.6,3,'#8fb86a'],[-1.8,12,-0.6,0.4,0.8,1.2,'#8fb86a'],[1.4,12,-0.6,0.4,0.8,1.2,'#8fb86a']);
  else if(k===1) b.push([-1.3,13.2,-1.2,2.6,0.8,2.4,l],[-0.8,14,-0.8,1.6,1.2,1.6,m]);
  else b.push([-1.6,10.2,1.1,3.2,0.6,0.4,l],[-1.7,10.8,-1.2,0.4,1.6,2.2,l],[1.3,10.8,-1.2,0.4,1.6,2.2,l],[-1.4,13.2,-1.3,2.8,0.4,2.6,l]);
  return b; }
/* an amphora on a pedestal, with a painted band and two handles */
function w20dVase(c){ const d=shade(c,0.7), l=mixc(c,'#ffffff',0.3), k='#2a1c14'; return [[-1.6,0,-1.6,3.2,3.4,3.2,w20MD],[-1.9,3.4,-1.9,3.8,0.4,3.8,w20M],
  [-0.9,3.8,-0.9,1.8,0.6,1.8,d],[-1.6,4.4,-1.6,3.2,1.2,3.2,c],[-2,5.6,-2,4,2,4,c],[-2.05,6.1,-2.05,4.1,0.7,4.1,k],[-1.5,6.25,2.06,0.6,0.4,0.05,l],[0.2,6.25,2.06,0.6,0.4,0.05,l],
  [-1.6,7.6,-1.6,3.2,0.8,3.2,c],[-0.8,8.4,-0.8,1.6,1.6,1.6,d],[-1.2,10,-1.2,2.4,0.5,2.4,c],[-2.6,7.2,-0.3,0.5,2.6,0.6,d],[2.1,7.2,-0.3,0.5,2.6,0.6,d],[-2.6,9.4,-0.3,1.2,0.4,0.6,d],[1.4,9.4,-0.3,1.2,0.4,0.6,d]]; }
/* a display case on a wooden stand; what is inside it glows */
function w20dCase(){ const w='#5a3520',g='#9fc4d8',gl='#cfe6f2'; return [[-4,0,-2.6,8,3.6,5.2,w],[-4.2,3.6,-2.8,8.4,0.4,5.6,'#3e2414'],[-3.8,4,-2.4,0.3,4,0.3,gl],[3.5,4,-2.4,0.3,4,0.3,gl],[-3.8,4,2.1,0.3,4,0.3,gl],[3.5,4,2.1,0.3,4,0.3,gl],
  [-3.8,8,-2.4,7.6,0.3,4.8,gl],[-3.6,4.4,2.3,7.2,3.5,0.05,g],[-3.4,4,-0.6,2,0.5,1.6,'#c9b48a'],[1.2,4,-0.8,2.2,0.5,1.8,'#c9b48a'],[-0.5,0.8,2.65,1,0.6,0.1,w20G]]; }
function w20dCaseGem(c){ return [[-2.8,4.5,-0.4,0.8,0.8,0.8,c],[1.8,4.5,-0.4,1,1.2,1,mixc(c,'#ffffff',0.4)],[-2.6,5.3,-0.2,0.4,0.4,0.4,mixc(c,'#ffffff',0.6)]]; }
/* velvet ropes on brass posts */
function w20dRopes(){ const p=[], r='#b0203a', rd='#7a1028';
  for(const x of [-7,0,7]) p.push([x-0.5,0,-0.5,1,0.4,1,w20GD],[x-0.3,0.4,-0.3,0.6,3.4,0.6,w20G],[x-0.5,3.8,-0.5,1,0.7,1,w20GL]);
  for(const s of [-1,1]){ const a=s<0?-6.7:0.3; p.push([a,3,-0.25,1.6,0.5,0.5,r],[a+1.5,2.4,-0.25,3.4,0.5,0.5,rd],[a+4.8,3,-0.25,1.6,0.5,0.5,r]); }
  return p; }
function w20dBench(){ const w='#5a3520',l='#7a4c2e',v='#8a1830'; return [[-5,2.2,-1.6,10,0.6,3.2,l],[-4.8,2.8,-1.4,9.6,0.5,2.8,v],[-4.6,0,-1.4,0.8,2.2,0.8,w],[3.8,0,-1.4,0.8,2.2,0.8,w],[-4.6,0,0.6,0.8,2.2,0.8,w],[3.8,0,0.6,0.8,2.2,0.8,w]]; }
/* a potted palm, for the flora list */
function w20dPalm(R){ const g='#3f8a4a',gl='#5aa85e',p='#b0603a', b=[[-1.8,0,-1.8,3.6,3,3.6,p],[-2,3,-2,4,0.6,4,shade(p,1.2)],[-0.3,3.6,-0.3,0.6,5,0.6,'#6e4a2e']];
  for(let i=0;i<6;i++){ const a=i/6*6.283+R(), dx=Math.cos(a), dz=Math.sin(a); b.push([dx*1.8-1,8.2,dz*1.8-1,2,0.5,2,gl],[dx*3.4-0.9,7.4,dz*3.4-0.9,1.8,0.5,1.8,g],[dx*4.6-0.7,6.2,dz*4.6-0.7,1.4,0.5,1.4,g]); }
  return b; }
/* a little raptor's skeleton on a base */
function w20dRaptor(){ const b=w20Bone,d=w20Bone2, k=[[-6,0,-2,12,1,4,'#4a3424'],[-5.6,1,-1.6,11.2,0.3,3.2,'#6e4c34'],[-0.2,1.3,-0.8,0.6,4,0.6,w20GD]];
  k.push([-2,5,-0.5,4,1,1,b],[2,5.6,-0.5,1,1.4,1,b],[2.6,7,-0.6,2.6,1.4,1.2,b],[5.2,7.2,-0.5,1.2,0.8,1,d],[3.4,7.8,-0.65,0.5,0.4,1.3,w20Sock]);
  for(let i=0;i<4;i++) k.push([-2-1.2*(i+1),5.2-0.3*i,-0.4,1,0.8,0.8,i%2?b:d]);
  for(let i=0;i<3;i++) k.push([-1.4+i*1.1,3.4,-0.8,0.35,1.6,0.35,b],[-1.4+i*1.1,3.4,0.45,0.35,1.6,0.35,b]);
  k.push([-1.2,1.3,-0.9,0.6,3.8,0.5,d],[0.4,1.3,0.4,0.6,3.8,0.5,d],[-1.6,1.3,-0.9,1.6,0.4,0.5,b],[0,1.3,0.4,1.6,0.4,0.5,b],[3,5.2,-0.8,1.4,0.4,0.4,d]);
  return k; }
/* a suit of armour on a stand: Sir Clank's cousins, who keep still */
function w20dArmour(){ const dull={'#d8304a':'#5a5a6e','#ffe14d':'#141220','#aab4c4':'#8a92a2','#dce4ef':'#b0b8c6'}; return [[-3,0,-2.2,6,0.8,4.4,'#4a3424']].concat(w20mKnight().map(q=>[q[0],q[1]+0.8,q[2],q[3],q[4],q[5],dull[q[6]]||q[6]]),w20mVisor().map(q=>[q[0],q[1]+12.2,q[2]+1.7,q[3],q[4],q[5],q[6]])); }
/* a globe on a stand, and a brass telescope on three legs, for the planetarium */
function w20dGlobe(){ const o='#2e5a9a',g='#5aa86a'; return [[-1.6,0,-1.6,3.2,0.6,3.2,'#5a3520'],[-0.3,0.6,-0.3,0.6,4,0.6,w20G],[-2.6,4.6,-2.6,5.2,5.2,5.2,o],[-1.6,6.4,2.62,2.4,2,0.1,g],[0.4,5.4,2.62,1.6,1.4,0.1,g],[-2.6,8,-1.2,1.2,1,0.1,g],[-3,4.4,-0.2,0.4,5.6,0.4,w20G],[2.6,4.4,-0.2,0.4,5.6,0.4,w20G],[-3,9.8,-0.2,6,0.4,0.4,w20G]]; }
function w20dScope(){ const b=w20G,d=w20GD; return [[-2.6,0,-0.3,0.5,6,0.5,'#5a3520'],[2.1,0,-0.3,0.5,6,0.5,'#5a3520'],[-0.25,0,-2.4,0.5,6,0.5,'#5a3520'],[-1,6,-1,2,0.8,2,d],[-3,6.8,-0.7,7,1.4,1.4,b],[3.6,7.6,-0.9,1.4,1.8,1.8,d],[-3.8,6.6,-0.5,1,1,1,d]]; }
/* a mummy's case standing up, in gold and lapis */
function w20dMummy(){ const g='#d4a640',b='#2e4a9a',f='#f0c890'; return [[-2.2,0,-1.4,4.4,1,2.8,'#4a3424'],[-2,1,-1.2,4,9,2.4,g],[-1.8,10,-1.1,3.6,2.4,2.2,b],[-1.2,9,1.2,2.4,2.6,0.3,f],[-0.8,10,1.5,0.5,0.4,0.1,INK],[0.3,10,1.5,0.5,0.4,0.1,INK],[-2.1,7,1.2,4.2,0.6,0.2,b],[-2.1,5,1.2,4.2,0.6,0.2,b],[-2.1,3,1.2,4.2,0.6,0.2,b],[-0.3,8,1.3,0.6,2,0.2,'#8a1830']]; }
/* a little brass label on a post, small enough for the lip in front of the lane */
function w20dLabel(){ return [[-0.2,0,-0.2,0.4,1.4,0.4,w20GD],[-0.9,1.4,-0.3,1.8,0.9,0.4,w20G],[-0.7,1.6,0.1,1.4,0.5,0.05,'#2a1c14']]; }
/* a brass lantern on a chain, hung `len` eighths below where it is put; its panes are lights */
function w20Chain(len){ const b=[]; for(let y=0,i=0;y<len;y+=3,i++) b.push([i%2?-0.3:-0.4,-Math.min(len,y+3),-0.3,i%2?0.6:0.8,Math.min(3,len-y),0.6,i%2?w20GD:w20G]); return b; }
function w20LanternBody(){ return [[-1.8,-0.8,-1.8,3.6,0.8,3.6,w20GD],[-1.4,0,-1.4,2.8,0.6,2.8,w20G],[-0.4,0.6,-0.4,0.8,0.8,0.8,w20GD],[-1.8,-5.6,-1.8,3.6,0.6,3.6,w20GD],[-1.7,-5,-1.7,0.4,4.2,0.4,w20G],[1.3,-5,-1.7,0.4,4.2,0.4,w20G],[-1.7,-5,1.3,0.4,4.2,0.4,w20G],[1.3,-5,1.3,0.4,4.2,0.4,w20G],[-0.6,-6.4,-0.6,1.2,0.8,1.2,w20G]]; }
function w20LanternGlow(){ return [[-1.3,-5,-1.3,2.6,4.2,2.6,'#ffd88a'],[-0.6,-4.2,-0.6,1.2,2.4,1.2,'#fff4d0']]; }
/* a painting that is a door: a gilt frame standing behind a pipe, and a moonlit archway painted in it */
function w20DoorFrame(h){ const g=w20G,d=w20GD, b=[[-15,0,-1,30,2,1.6,d],[-15,h-2,-1,30,2,1.6,d],[-15,0,-1,2,h,1.6,g],[13,0,-1,2,h,1.6,g],[-16,h-2.6,-1.2,32,1.2,2,g],[-2,h-1.6,0,4,2.4,0.8,w20GL],[-13,2,-1,26,h-4,0.3,'#1a1430']];
  return b; }
function w20DoorPaint(h){ return [[-11,2,-0.6,22,h-6,0.1,'#141430'],[-8,2,-0.5,16,h-9,0.1,'#1e2650'],[-6,h-7,-0.5,12,2,0.1,'#1e2650'],[-4,h-5,-0.5,8,1,0.1,'#1e2650'],[-5,2,-0.4,10,h-10,0.1,'#2e3a72'],[-3,h-8,-0.4,6,1,0.1,'#2e3a72'],[-2,4,-0.3,4,0.6,0.1,'#6a78b8'],[-1.6,6,-0.3,3.2,0.6,0.1,'#6a78b8'],[-0.5,h-12,-0.3,1,1,0.1,'#e8e0b0']]; }

/* ---------- models: creatures (in eighths) ---------- */
/* Sir Clank: a suit of armour with a red plume, and his visor, hinged at its top edge */
function w20mKnight(){ const s='#aab4c4',l='#dce4ef',d='#6c7690',p='#d8304a',g='#e0b040'; return [[-2.5,0,-1.3,1.9,0.8,2.9,d],[0.6,0,-1.3,1.9,0.8,2.9,d],[-2.2,0.8,-0.9,1.4,3.5,1.8,s],[0.8,0.8,-0.9,1.4,3.5,1.8,s],[-2.35,2.3,0.9,1.7,0.9,0.3,l],[0.65,2.3,0.9,1.7,0.9,0.3,l],
  [-2.8,4.2,-1.6,5.6,1.4,3.2,d],[-2.9,5.4,-1.7,5.8,0.4,3.4,g],[-2.8,5.8,-1.6,5.6,3.2,3.2,s],[-1.4,6.4,1.6,2.8,2.2,0.3,l],[-0.2,6.2,1.9,0.4,2.8,0.1,g],
  [-4.2,7.8,-1.5,1.8,1.3,3,l],[2.4,7.8,-1.5,1.8,1.3,3,l],[-4,4.8,-0.8,1.3,3,1.6,s],[2.7,4.8,-0.8,1.3,3,1.6,s],[-4.1,3.9,-0.8,1.5,0.9,1.6,d],[2.6,3.9,-0.8,1.5,0.9,1.6,d],
  [-1.9,9,-1.7,3.8,3.2,3.4,s],[-1.9,9,-1.7,3.8,0.5,3.4,d],[-1.4,9.6,1.6,2.8,2.2,0.1,'#141220'],[-1.1,10.5,1.7,0.8,0.6,0.1,'#ffe14d'],[0.3,10.5,1.7,0.8,0.6,0.1,'#ffe14d'],
  [-0.3,12.2,-1.5,0.6,0.6,3,g],[-0.6,12.6,-2,1.2,1.4,2.6,p],[-0.5,13.4,-2.8,1,1,1.6,shade(p,0.8)],
  [3.6,0,0.1,0.5,14,0.5,'#6e4a2e'],[3.2,11.8,-0.1,1.4,2.4,0.9,l],[3.4,14,0,0.6,1.2,0.6,l]]; }
function w20mVisor(){ const s='#b8c2d2',d='#6c7690'; return [[-2,-2.6,0,4,2.6,0.6,s],[-1.5,-1.4,0.6,3,0.35,0.1,'#141220'],[-1.5,-0.8,0.6,3,0.35,0.1,'#141220'],[-0.3,-2.6,0.5,0.6,2.6,0.2,d],[-2,-0.2,-0.1,4,0.3,0.8,d]]; }
/* the Spitting Image: an old gentleman in a gilt frame, very cross, on a cord from the ceiling */
function w20mPortrait(c){ const g=w20G,d=w20GD,f='#f0c8a0',fd='#d49a78'; return [[-6,0,-0.8,12,1.4,1.6,d],[-6,10.6,-0.8,12,1.4,1.6,d],[-6,0,-0.8,1.4,12,1.6,g],[4.6,0,-0.8,1.4,12,1.6,g],[-1.4,11.4,-0.6,2.8,1.6,1.2,w20GL],
  [-4.6,1.4,-0.6,9.2,9.2,0.4,c],[-3.6,1.4,-0.2,7.2,2.8,0.3,'#2a2030'],[-1.2,3.6,0,2.4,0.9,0.3,'#f4f0e6'],[-2.2,4.2,-0.1,4.4,4.8,0.4,f],[-2.4,8.6,0,4.8,1.2,0.4,'#e8e8e8'],[-2.6,7,0,0.8,1.8,0.4,'#e8e8e8'],[1.8,7,0,0.8,1.8,0.4,'#e8e8e8'],
  [-1.7,7.2,0.3,1.3,0.4,0.1,INK],[0.4,7.4,0.3,1.3,0.4,0.1,INK],[-1.5,6.4,0.3,0.7,0.7,0.1,WHITE],[0.6,6.4,0.3,0.7,0.7,0.1,WHITE],[-1.3,6.5,0.4,0.35,0.4,0.05,INK],[0.8,6.5,0.4,0.35,0.4,0.05,INK],[0.5,6.2,0.35,1,1,0.05,w20G],
  [-0.4,5.4,0.3,0.8,1.2,0.4,fd],[-1.6,4.9,0.3,3.2,0.5,0.2,'#5a4030'],[-0.5,4.4,0.35,1,0.5,0.1,'#5a1020'],
  [-0.15,13,-0.15,0.3,22,0.3,'#7a1028']]; }
function w20mPaint(c){ return ()=>[[-1.6,-1.6,-1.6,3.2,3.2,3.2,c],[-1,1.6,-1,2,0.8,2,mixc(c,'#ffffff',0.4)],[-2,-0.8,-0.8,0.6,1.6,1.6,shade(c,0.8)]]; }
/* the Urnie: a vase that is not, shut and open */
function w20mUrnShut(){ const c='#3a6aa8',d='#24487a',l='#9fc4ee',k='#f2e8d4'; return [[-2.6,0,-2.6,5.2,0.8,5.2,d],[-3.4,0.8,-3.4,6.8,3.6,6.8,c],[-3.45,2,-3.45,6.9,1.2,6.9,k],[-2.4,4.4,-2.4,4.8,1.2,4.8,c],[-1.6,5.6,-1.6,3.2,1.4,3.2,d],[-2.2,7,-2.2,4.4,0.8,4.4,c],[-4.2,3.6,-0.4,1,2.6,0.8,d],[3.2,3.6,-0.4,1,2.6,0.8,d],[-2.4,2.3,3.5,0.8,0.6,0.05,l],[-0.4,2.3,3.5,0.8,0.6,0.05,l],[1.6,2.3,3.5,0.8,0.6,0.05,l]]; }
function w20mUrn(){ const b=w20mUrnShut().filter(q=>q[1]<4.4); const c='#3a6aa8'; b.push([-3,4.8,-2.6,6,1.2,5.2,c],[-2.4,6,-2.4,4.8,1.4,4.8,c],[-2.8,7.4,-2.8,5.6,0.8,5.6,'#24487a'],[-2.4,4.1,3.4,4.8,0.9,0.1,'#5a1020'],
  [-2.2,4.4,3.5,0.7,0.6,0.1,WHITE],[-0.9,4.4,3.5,0.7,0.6,0.1,WHITE],[0.4,4.4,3.5,0.7,0.6,0.1,WHITE],[1.6,4.4,3.5,0.7,0.6,0.1,WHITE],...eye(-2.4,5.8,3.4,1.8,1.6,0.9,1,0.5,0.3),...eye(0.6,5.8,3.4,1.8,1.6,0.9,1,0.4,0.3),
  [-3.6,0,-1.5,2.4,0.8,3.4,'#ff8f3c'],[1.2,0,-1.5,2.4,0.8,3.4,'#ff8f3c']); return b; }
/* a Volt in the museum is a desk lamp with a bad wire: brass legs, a body with eyes, and a cream shade */
function w20mVoltLamp(){ const b='#d4a640',d='#8a6a26',s='#f2e2b0',k='#2c2447'; return [[-2.2,0,-0.8,1.4,1,2.6,d],[0.8,0,-0.8,1.4,1,2.6,d],[-1.4,1,-0.6,0.6,1.2,0.6,b],[0.8,1,-0.6,0.6,1.2,0.6,b],[-2.4,2.2,-2.2,4.8,3.4,4.4,b],[-2.45,3.8,-2.25,4.9,0.4,4.5,d],
  ...eye(-2.1,2.7,2.2,1.8,1.8,0.9,1,0.6,0.3),...eye(0.3,2.7,2.2,1.8,1.8,0.9,1,0.3,0.3),[-0.4,5.6,-0.4,0.8,1.2,0.8,d],[-3.2,6.8,-2.8,6.4,0.8,5.6,s],[-2.6,7.6,-2.2,5.2,0.8,4.4,s],[-1.8,8.4,-1.6,3.6,0.6,3.2,mixc(s,'#ffffff',0.4)],[-0.3,6.4,-0.3,0.6,0.6,0.6,'#fff3a0']]; }

/* ---------- Rex Rattle (in eighths, shown at twice the size) ---------- */
function w20rBody(){ const b=w20Bone,d=w20Bone2,e=w20Bone3, k=[[-6,6,-1.4,4,2,2.8,d],[-6.6,7.4,-0.6,1.2,1,1.2,b]];
  for(let i=0;i<7;i++){ const x=-4.8+i*1.3, y=8.3+i*0.22; k.push([x,y,-0.7,1.1,1.1,1.4,i%2?b:d],[x+0.3,y+1.1,-0.3,0.5,0.6+(i===3?0.3:0),0.6,d]); }
  k.push([4.4,9.9,-0.6,1,1,1.2,b],[5.2,10.4,-0.6,1,1,1.2,d]);
  for(let i=0;i<8;i++){ const s=1.1-0.08*i, x=-7.4-1.1*i, y=7.7-0.4*i; k.push([x-s/2,y,-s/2,s,s,s,i%2?d:b]); }
  for(let i=0;i<5;i++){ const x=-3.2+i*1.15, ln=3.6-Math.abs(i-1.6)*0.3; k.push([x,8.4-ln,-1.5,0.45,ln,0.45,b],[x,8.4-ln,1.05,0.45,ln,0.45,b],[x,8.2-ln,-1.5,0.45,0.45,3,d]); }
  for(const z of [-1.3,0.8]) k.push([3.2,6.6,z,0.5,1.8,0.5,b],[3.4,6.2,z,1.4,0.5,0.5,d],[4.7,5.8,z,0.35,0.6,0.35,e],[4.7,6.6,z,0.35,0.4,0.35,e]);
  return k; }
function w20rLeg(){ const b=w20Bone,d=w20Bone2,e=w20Bone3; return [[-1.2,-3.6,-0.5,2.2,3.8,1,b],[-0.8,-4.4,-0.55,1.4,1,1.1,d],[-0.4,-6.4,-0.45,1,2.2,0.9,b],[-1.1,-7,-0.6,3.4,0.7,1.2,d],[2.2,-7,-0.6,0.9,0.5,0.35,e],[2.2,-7,0.25,0.9,0.5,0.35,e],[-1.6,-7,-0.3,0.6,0.5,0.6,e]]; }
function w20rSkull(){ const b=w20Bone,d=w20Bone2,t='#fffaf0', k=[[0,0,-1.4,3.2,2.6,2.8,b],[1.6,2.4,-1.5,1.8,0.5,3,d],[0.4,2.6,-1,1.4,0.5,2,d],[3.2,0.3,-1.1,3,1.8,2.2,b],[3.2,2.1,-0.9,2.4,0.3,1.8,d],[6.1,0.4,-1,0.5,1.4,2,d],
  [1.8,1.2,-1.45,1.1,1,2.9,w20Sock],[5.6,1.4,-1.15,0.5,0.4,2.3,w20Sock],[0.4,0.3,-1.45,1,0.9,2.9,w20Sock]];
  for(let i=0;i<6;i++) k.push([3.4+i*0.48,-0.3,-1,0.28,0.4,0.28,t],[3.4+i*0.48,-0.3,0.72,0.28,0.4,0.28,t]);
  return k; }
function w20rEyes(){ return [[2.05,1.4,-1.55,0.6,0.6,3.1,'#ff4a30']]; }
function w20rJaw(){ const b=w20Bone,d=w20Bone2,t='#fffaf0', k=[[0.3,-1,-1,5.6,0.8,2,d],[0.3,-0.6,-1.1,1.4,0.6,2.2,b]];
  for(let i=0;i<5;i++) k.push([2+i*0.7,-0.2,-0.9,0.3,0.4,0.3,t],[2+i*0.7,-0.2,0.6,0.3,0.4,0.3,t]);
  return k; }
function w20rHeap(){ const b=w20Bone,d=w20Bone2,e=w20Bone3; return [[-5,0,-2,9,1.2,4,d],[-4,1.2,-1.5,6.5,1,3,b],[-2.5,2.2,-1,3,0.8,2,d],
  [-3.4,0.8,-1.8,0.45,2.8,0.45,b],[-2.2,0.8,1.3,0.45,3.2,0.45,b],[-1,0.8,-1.8,0.45,2.6,0.45,b],[0.4,0.8,1.3,0.45,2.2,0.45,b],[1.4,1.6,-1.6,0.45,2,0.45,b],
  [-7,0,1.6,5,0.8,0.8,b],[-6.6,0,1.4,1.2,1.1,1.2,d],[2,0,-2.6,4.4,0.8,0.8,b],[5.6,0,-2.8,1.2,1.1,1.2,d],[3,0,1.8,1,1,1,b],[4.4,0,0.6,0.9,0.9,0.9,d],[-6,0,-2.6,0.9,0.9,0.9,e],[1.4,2.4,0,1,0.8,1,e]]; }

/* ---------- monsters of the museum's own ---------- */
/* Sir Clank: walks toward the hero, visor down and not to be stomped, only while the hero's back is turned. Caught
   in the hero's eye he freezes on the spot with his visor up to peek, and then he can be stomped. He minds his step at
   ledges. */
defEnemy('museumKnight',{w:0.8,h:1.45,stomp:true,
  init(e){ e.vx=0; e.caught=true; e.dir=-1; e.legs=0; },
  mesh(){ const g=new T.Group(), u=g.userData; u.body=vmesh('w20knight',w20mKnight); u.visor=vmesh('w20visor',w20mVisor); u.visor.position.set(0,12.2*S8,1.7*S8); u.body.add(u.visor); g.add(u.body); return g; },
  spiky:e=>!e.caught,
  tick(e,dt){ const p=player, dx=p.x-e.x, was=e.caught;
    e.caught=p.dead||p.face*dx<0||Math.abs(dx)>12||Math.abs(p.y-e.y)>6;
    if(e.caught) e.vx=0;
    else { e.dir=dx<0?-1:1; e.vx=e.dir*1.7; if(ledgeAhead(e)||Math.abs(dx)<0.3) e.vx=0; e.legs+=dt*7; }
    if(was&&!e.caught&&onScreen(e)){ soundAt(e.x); sfx.clonk(); }
    walk(e,dt); },
  anim(e,m,dt,time){ const u=m.userData; u.visor.rotation.x+=((e.caught?-1.35:0)-u.visor.rotation.x)*Math.min(1,dt*14);
    u.body.rotation.y=e.dir*0.55; u.body.rotation.z=e.caught?0:Math.sin(e.legs)*0.07; u.body.position.y=e.caught?0:Math.abs(Math.sin(e.legs))*0.05; }});
/* The Spitting Image: a portrait hung on a cord. When the hero comes within nine tiles it puffs out its cheeks, and
   half a second later spits a blob of paint in an arc that lands where he stood. A stomp knocks it off its cord. */
const w20PaintCols=['#ff6a3d','#3fb8ff','#ffd23e'];
defEnemy('museumPortrait',{w:1.5,h:1.5,stomp:true,fly:true,
  init(e){ e.cd=0.8+Math.random()*1.2; e.puff=0; e.c=Math.floor(e.x)%3; e.face=-1; },
  mesh(e){ const bg=['#2e4a3a','#4a2e3a','#2e3a5a'][Math.floor(e.x)%3]; return G1('w20portrait'+bg,()=>w20mPortrait(bg)); },
  tick(e,dt){ const p=player, dx=p.x-e.x, dy=p.y+0.4-(e.y+0.5); e.face=dx<0?-1:1; e.cd-=dt;
    if(e.puff>0){ e.puff-=dt; if(e.puff<=0){ e.puff=0; e.cd=2.3+Math.random()*0.6;
        const T_=clamp(Math.abs(dx)/5,0.6,1.3), g=20; throwAt(e.x,e.y+0.5,dx/T_,(dy+0.5*g*T_*T_)/T_,w20mPaint(w20PaintCols[e.c]),'w20paint'+e.c,{g,r:0.3,col:w20PaintCols[e.c]});
        if(onScreen(e)){ soundAt(e.x); sfx.spit(); } } }
    else if(e.cd<=0&&!p.dead&&Math.abs(dx)<9&&Math.abs(dy)<7){ e.puff=0.55; if(onScreen(e)){ soundAt(e.x); sfx.puff(); } } },
  anim(e,m,dt,time){ const k=e.puff>0?1+(0.55-e.puff)*0.25:1; m.scale.set(k,k,1); m.rotation.y=e.face*0.25; m.rotation.z=Math.sin(time*1.3+e.x)*0.04+(e.puff>0?Math.sin(time*40)*0.03:0); }});
/* the Urnie: a Mimic in the shape of a vase. Sits still until the hero is close, then hops after him. */
defEnemy('museumUrn',{w:0.9,h:0.95,stomp:true,solo:true, init(e){ e.st=0; e.stT=0; },
  mesh(){ const g=new T.Group(), u=g.userData; u.shut=vmesh('w20urnShut',w20mUrnShut); u.open=vmesh('w20urn',w20mUrn); u.open.visible=false; g.add(u.shut,u.open); return g; },
  tick(e,dt){ const p=player;
    if(e.st===0){ walk(e,dt); if(!p.dead&&Math.abs(p.x-e.x)<2.6&&Math.abs(p.y-e.y)<2.5){ e.st=1; e.stT=0.4; if(onScreen(e)){ soundAt(e.x); sfx.chomp(); } } return; }
    e.stT-=dt;
    if(e.onGround){ e.vx=0; if(e.stT<=0){ e.vy=11; e.vx=(p.x<e.x?-1:1)*4.4; e.onGround=false; e.stT=0.75; } }
    const vx=e.vx; walk(e,dt); if(!e.onGround&&e.vx===-vx&&vx) e.vx=0; },
  anim(e,m,dt,time){ const u=m.userData; u.shut.visible=e.st===0; u.open.visible=e.st!==0; if(e.st){ const k=e.onGround?1-Math.max(0,0.3-e.stT)*0.8:1+clamp(e.vy,-6,8)*0.02; m.scale.set(1/Math.sqrt(k),k,1/Math.sqrt(k)); m.rotation.y=(player.x>e.x?1:-1)*0.5; } }});

/* ---------- the boss ---------- */
/* Rex Rattle, the tyrannosaur from the great hall. He stamps after the hero (once he is angry, every step he takes,
   or every other one, sends a shockwave along the floor to be jumped), stops and roars with his head up, then puts
   his head down and charges for the wall on the hero's side, to be jumped. He hits the wall and falls to pieces: a
   heap of bones against the wall, and his skull lying on the floor nearer the middle. Only the skull can be hurt, and
   only from above; it is harmless to touch. Stomp it and he pulls himself together at once; leave it, and he does so
   anyway, a little quicker every time. */
defBoss('rex','Rex Rattle','Rex Rattle goes back on his plinth in a hundred pieces. In a display case behind it, labelled "Extinct", a very speedy lizard in red shoes is tapping on the glass: it is Zig!',{
  init(e,d){ bossInit(e,d); e.w=3.4; e.h=2.9; e.st='wait'; e.stT=1.4; e.spiky=true; e.dir=-1; e.legs=0; e.step=0.4; e.n=0; e.bx=e.x; e.jaw=0; },
  mesh(){ const g=new T.Group(), rig=new T.Group(), u=g.userData, k=S8;
    u.body=vmesh('w20rexBody',w20rBody); u.legA=vmesh('w20rexLeg',w20rLeg); u.legB=vmesh('w20rexLeg',w20rLeg); u.heap=vmesh('w20rexHeap',w20rHeap);
    u.neck=new T.Group(); u.skull=vmesh('w20rexSkull',w20rSkull); u.jaw=vmesh('w20rexJaw',w20rJaw); u.eyes=vmesh('w20rexEyes',w20rEyes,MAT.glow); u.eyes.castShadow=false;
    u.legA.position.set(-4*k,7*k,-1.7*k); u.legB.position.set(-4*k,7*k,1.4*k); u.neck.position.set(5.6*k,9.4*k,0); u.jaw.position.set(0.2*k,0.2*k,0);
    u.neck.add(u.skull,u.jaw,u.eyes); rig.add(u.body,u.legA,u.legB,u.neck,u.heap); u.heap.visible=false; rig.scale.setScalar(2.2); g.add(rig); u.rig=rig; return g; },
  touch(e){ const p=player, b=hitBox(e), above=p.vy<0&&p.y>b[0]+b[1]*0.4&&!p.swim;
    if(e.st==='heap'){ if(above||p.star>0||p.dash>0||p.roll){ if(above) stompBounce(b[0]+b[1]); else { p.vx=sgn(p.x-e.x)*5; p.vy=6; p.onGround=false; p.dash=0; } if(e.inv<=0) damageBoss(e,3); } return; }
    if(p.star>0||p.dash>0){ if(p.dash>0){ p.dash=0; p.vx=-p.dashDir*6; p.vy=7; p.inv=Math.max(p.inv,0.5); } damageBoss(e,3); return; }
    if(e.inv<0.6) hurtPlayer(); },
  tick(e,dt){ const p=player, rage=(e.hp0-e.hp)/e.hp0; e.inv=Math.max(0,e.inv-dt); e.stT-=dt;
    if(e.st==='walk') e.st='wait';
    e.spiky=e.st!=='heap'; e.h=e.st==='heap'?0.95:e.st==='charge'?2.2:2.9;
    if(e.st==='wait'){ e.vx=0; e.dir=p.x<e.x?-1:1; if(e.stT<=0){ e.st='stamp'; e.stT=2.4-rage*0.6; e.step=0.35; } }
    else if(e.st==='stamp'){ e.dir=p.x<e.x?-1:1; e.vx=Math.abs(p.x-e.x)<2.7?0:e.dir*(1.4+rage*1.4); e.legs+=dt*(5+rage*3);
      e.step-=dt; if(e.step<=0){ e.step=0.8-rage*0.2; e.n++;
        if(e.onGround){ dust(e.x+e.dir*0.6,e.y,2,e.dir); if(rage>0.2&&(rage>0.45||e.n%2===0)){ shockwave(e.x,e.y); shake(0.15); if(onScreen(e)){ soundAt(e.x); sfx.thud(); } } else if(onScreen(e)){ soundAt(e.x); sfx.clonk(); } } }
      if(e.stT<=0){ e.st='roar'; e.stT=1-rage*0.25; e.vx=0; e.dir=p.x<e.x?-1:1; soundAt(e.x); sfx.bossRoar(); shake(0.15); } }
    else if(e.st==='roar'){ e.vx=0; if(e.stT<=0){ e.st='charge'; e.vx=e.dir*(7.5+rage*3); } }
    else if(e.st==='charge'){ e.vx=e.dir*(7.5+rage*3); e.legs+=dt*15; if(Math.random()<dt*14) dust(e.x-e.dir*1.2,e.y,1,-e.dir); }
    else if(e.st==='heap'){ e.vx=0; if(e.stT<=0){ e.st='rise'; e.stT=0.6; soundAt(e.x); sfx.rattle(); } }
    else if(e.st==='rise'){ e.vx=0; e.x+=(e.bx-e.x)*Math.min(1,dt*9); if(e.stT<=0){ e.x=e.bx; e.st='stamp'; e.stT=1.7-rage*0.5; e.step=0.45; } }
    bossMove(e,dt);
    if(e.st==='charge'&&e.wall){ e.st='heap'; e.stT=3.3-rage*1.5; e.bx=e.x; e.x=clamp(e.x-e.dir*2.2,e.x0,e.x1); e.vx=0; e.h=0.95;
      shake(0.45); jolt(0.02); sfx.thud(); soundAt(e.x); sfx.rattle(); burst(e.bx,e.y+1.5,w20Bone,14,6,0.2,0.7); ripple(e.bx,e.y+1,0.02,0.5,0.5); } },
  hurt(e){ if(e.st==='heap'){ e.st='rise'; e.stT=0.6; } },
  down(e){ sfx.rattle(); burst(e.x,e.y+1.5,w20Bone,20,8,0.22,1); },
  anim(e,m,dt,time){ const u=m.userData, heap=e.st==='heap', rise=e.st==='rise', k=S8;
    u.rig.scale.set(2.2*e.dir,2.2,2.2);
    u.body.visible=u.legA.visible=u.legB.visible=!heap; u.heap.visible=heap;
    if(heap){ u.heap.position.set(1,0,0); u.neck.position.set(-3*k,1.25*k,0); u.neck.rotation.z=0.22; u.jaw.rotation.z=-0.3; u.rig.position.y=0; bossStars(e,time); }
    else { const s=Math.sin(e.legs), q=rise?Math.max(0,e.stT/0.6):0;
      u.legA.rotation.z=s*(e.st==='charge'?0.55:0.35); u.legB.rotation.z=-s*(e.st==='charge'?0.55:0.35);
      u.body.rotation.z=e.st==='charge'?-0.1:0; u.rig.position.y=e.st==='stamp'||e.st==='charge'?Math.abs(s)*0.07:0;
      u.neck.position.set(5.6*k,9.4*k-q*6*k,0); u.body.position.y=-q*0.4;
      const want=e.st==='roar'?0.42+Math.sin(time*30)*0.04:e.st==='charge'?-0.5:Math.sin(time*2)*0.05;
      u.neck.rotation.z+=(want-u.neck.rotation.z)*Math.min(1,dt*10); u.jaw.rotation.z+=((e.st==='roar'?-0.7:e.st==='charge'?-0.25:-0.05-Math.max(0,Math.sin(time*3))*0.1)-u.jaw.rotation.z)*Math.min(1,dt*12);
      if(rise) m.position.x=e.x+Math.sin(time*50)*0.05; }
    glowAt(e.x+e.dir*(heap?0:1.9),e.y+(heap?0.5:2.8),0.6,0xff5030,0.5,3.5); bossBlink(e,m,time); }});

/* ---------- the far view: a painting on the wall, in tiles ---------- */
function w20Canvas(far,gf,kind,x,y,w,h,z){ const d=0.05, a=(c,px,py,pw,ph,l)=>far.push([x+px*w,y+py*h,z+d*(l||1),pw*w,ph*h,d,c]);
  if(kind===0){ a('#7ab0e0',0,0.45,1,0.55); a('#ffe08a',0,0.45,1,0.12,1); a('#ffd860',0.68,0.66,0.14,0.16,2); a('#5a9a4a',0,0,1,0.45); a('#4a8a3e',0.1,0.3,0.45,0.22,2); a('#3e7a34',0.55,0.25,0.4,0.18,2); a('#5a3a20',0.25,0.3,0.04,0.26,3); a('#2e6a2e',0.18,0.5,0.18,0.2,3); }
  else if(kind===1){ a('#e8a070',0,0.55,1,0.45); a('#f6d090',0,0.48,1,0.12,1); a('#2e6aa0',0,0,1,0.5); a('#4a8ac0',0,0.2,1,0.06,1); a('#4a8ac0',0,0.36,1,0.05,1); a('#6a3a20',0.35,0.36,0.3,0.08,2); a('#f6f0e0',0.46,0.44,0.03,0.36,2); a('#f6f0e0',0.5,0.5,0.16,0.26,2); }
  else if(kind===2){ a('#2e3a2a',0,0,1,1); a('#2a2030',0.18,0,0.64,0.32,1); a('#f4f0e6',0.42,0.24,0.16,0.1,2); a('#f0c8a0',0.36,0.32,0.28,0.36,1); a('#4a3020',0.33,0.62,0.34,0.14,2); a('#4a3020',0.33,0.4,0.05,0.24,2); a('#4a3020',0.62,0.4,0.05,0.24,2); a(INK,0.42,0.5,0.05,0.05,2); a(INK,0.54,0.5,0.05,0.05,2); a('#b04a4a',0.46,0.38,0.08,0.03,2); }
  else if(kind===3){ a('#3a6a6a',0,0,1,1); a('#5a8a7a',0,0,1,0.18,1); a('#1a1a22',0.28,0.3,0.36,0.3,1); a('#f6f6f0',0.36,0.3,0.2,0.16,2); a('#1a1a22',0.58,0.5,0.16,0.18,1); a('#1a1a22',0.06,0.36,0.24,0.08,1); a('#2a3a8a',0.3,0.46,0.12,0.06,2); a('#e8b030',0.74,0.55,0.08,0.04,2); a('#5a4030',0.2,0.26,0.6,0.04,1);
    gf.push([x+0.8*w,y+0.5*h,z+0.12,0.1*w,0.12*h,0.05,'#ffe14d']); }
  else if(kind===4){ a('#f2eee4',0,0,1,1); a('#d83030',0,0.55,0.4,0.45,1); a('#2a50b0',0.62,0,0.38,0.3,1); a('#f0c820',0.7,0.7,0.3,0.3,1); a('#141414',0.4,0,0.04,1,2); a('#141414',0,0.52,1,0.04,2); a('#141414',0.6,0,0.03,0.52,2); a('#141414',0.6,0.3,0.4,0.03,2); a('#141414',0.66,0.55,0.03,0.45,2); }
  else if(kind===5){ a('#1a2450',0,0,1,1); a('#2e4a8a',0.05,0.55,0.7,0.12,1); a('#2e4a8a',0.25,0.72,0.6,0.1,1); a('#4a6ab0',0.15,0.6,0.4,0.05,2); a('#3a5a9a',0.4,0.82,0.5,0.06,2); a('#ffe9a0',0.78,0.74,0.13,0.15,2);
    a('#0e1430',0.1,0.85,0.05,0.06,2); a('#0e1430',0.5,0.6,0.05,0.06,3); a('#0e1430',0.3,0.45,0.05,0.06,2); a('#0e1430',0.65,0.88,0.05,0.06,3); a('#0a1020',0,0,1,0.3,1); a('#141a30',0.6,0.3,0.06,0.5,2); a('#141a30',0.57,0.62,0.12,0.12,2); }
  else { a('#4a3020',0,0,1,1); a('#6a4428',0,0,1,0.3,1); a('#c8c0b0',0.2,0.28,0.5,0.16,2); a('#d83a2a',0.26,0.42,0.14,0.16,3); a('#7ab040',0.4,0.42,0.12,0.14,3); a('#f09a20',0.52,0.42,0.13,0.15,3); a('#8a3a8a',0.34,0.54,0.12,0.1,3); a('#e8e0c8',0.72,0.28,0.1,0.34,2); }
}

/* ---------- the theme ---------- */
THEMES.museum={ music:'museum', air:'hum',
  sky:['#070b1e','#141c3e','#2a3462'], skyMid:0.5, stars:0, sunGlow:0.55, glowCol:0x9fb4ff, disc:['#e8ecff','#f6f8ff','#7a82a8'], discX:0.55,
  fog:0x1a1830, fogNear:14, fogFar:110,
  hemiSky:0xc8d4ff, hemiGround:0x5a4a60, hemiI:0.66, sunI:0.5, sunCol:0xc4d2ff, sunDir:[-0.4,0.8,0.45],
  top:'#e9e3d6', topS:['#f2ede2','#ddd5c6','#e6dfd0','#d6cebe'], dirt:'#8c8274', dirtS:['#7d7366','#998e80','#71675b'], cap:'#d8d0c0', capL:'#f6f1e7', capD:'#9c927f', stone:true,
  brick:['#c9a66b','#8a6a3c','#e8cc94'], hard:['#8f97ae','#c4cbdc','#5a6178'], pipe:['#c9a24a','#f2d98a','#8a6a26','#3a2a10'],
  semi:'slab', semiCols:['#6e4a2e','#9c7048','#4a2e1a'], plat:['#c9a24a','#7a5a20'], dust:'#e8e2d6', back:-5.5,
  liquid:{kind:'void'}, crack:['#d8d2c4','#f2eee4','#a49c8c'], laser:'#ff3b4b',
  bounce:{kind:'jelly',cols:['#b0203a','#e8607a','#6a1022']}, bounceCol:'#e8607a',
  dark:0.5, darkAmb:0x2e2e56, bloom:0.95, hi:0.12, rays:0.25, vig:0.5, sat:1.05, ao:0.85, grade:{shadow:[0.94,0.95,1.1],high:[1.06,1.01,0.94]},
  skins:{volt:w20mVoltLamp}, wispCol:0xa8e0ff,
  /* chandelier chains, brass gongs for bumpers, and doors of polished walnut */
  rope:['#9a7224','#6a4c18','#f6d98a'], bumper:['#d4a640','#8a1830','#fff3c8'], door:['#4a2e1a','#7a4c2e','#f6d98a'],
  /* what the scenery reads: the walls, the floor, what fills each bay, and whether there are chandeliers */
  wall:['#34565a','#2d4c50'], dado:'#4e3626', drape:'#7a1830', floorC:['#ece6d8','#8c8496'], bays:['win','paint','win','niche'], kit:'hall', chand:1, moon:'#9fb4ff',
  looks:[null,
    /* the long gallery: crimson damask, warm picture lights, a pinker moon */
    {wall:['#6e2230','#5e1a28'], dado:'#3a2418', drape:'#2e3a6a', floorC:['#e8dcc8','#5a3a2a'], bays:['paint','win','paint','paint'], kit:'gallery', chand:0,
      sky:['#0e0a26','#221a46','#3e2c62'], fog:0x221828, hemiSky:0xffe0d0, hemiGround:0x6a4038, darkAmb:0x3a2a48, disc:['#ffe6ee','#fff4f8','#a8788a'], glowCol:0xffb0c8, discX:-0.5,
      grade:{shadow:[1.0,0.93,1.04],high:[1.07,1.0,0.92]}},
    /* the planetarium: a dome of night with every star gone, and the orrery still turning */
    {dome:1, wall:['#222a5a','#1a2048'], dado:'#2a2440', drape:'#3a2a6a', floorC:['#3a3a5a','#24243e'], kit:'dome', chand:0, moon:'#b8a8ff',
      sky:['#04040c','#0a0a1c','#161632'], fog:0x0c0c22, fogFar:90, hemiSky:0xb0b8ff, hemiGround:0x3a3460, hemiI:0.6, sunCol:0xb8b0ff, darkAmb:0x1e1e48, neb:['#2a1a5a','#1a3a6a'], nebI:0.25,
      grade:{shadow:[0.92,0.92,1.14],high:[1.02,1.0,1.04]}},
    /* the armoury: slate walls, banners, and the alarm keeping watch */
    {wall:['#3c4250','#343a48'], dado:'#2e2a28', drape:'#6a1a1a', floorC:['#c8c4bc','#5a5450'], bays:['banner','win','banner','niche'], kit:'armoury', chand:0,
      sky:['#081022','#121c38','#1e2a4a'], fog:0x141820, hemiSky:0xd8dcff, hemiGround:0x4a4248, darkAmb:0x302a44, glowCol:0xb0c0ff, discX:-0.7,
      grade:{shadow:[0.98,0.94,1.06],high:[1.08,1.0,0.94]}},
    /* the great hall: sandstone and marble, chandeliers, and the brightest moon of all */
    {wall:['#6e6454','#62584a'], dado:'#4a3424', drape:'#1e3a5a', floorC:['#f2ecdc','#6a6070'], bays:['win','niche','win','paint'], kit:'hall', chand:1, moon:'#c8d4ff',
      sky:['#0c1436','#1e2c5e','#40508a'], fog:0x202238, hemiSky:0xdce4ff, hemiI:0.72, sunI:0.55, darkAmb:0x34365e, sunGlow:0.8, discX:0.2,
      grade:{shadow:[0.95,0.96,1.08],high:[1.06,1.02,0.95]}}],

  /* The far view. Close behind the lane, a wall of the museum the length of the level, in bays between marble
     columns: tall windows with the moon and a garden beyond (moonlight falls through them onto the floor), paintings
     under brass picture lights, niches with statues, banners and shields in the armoury, and a grandfather clock now
     and then with its pendulum going. The planetarium has a dome instead, its stars gone, with an orrery turning in
     it. Lanterns on chains hang where a level asks; a painting stands behind every pipe; the great hall keeps Rex
     Rattle's empty plinth. */
  scenery(S,R){
    const W=S.W, H=S.H, L=S.L, far=S.far, gf=S.glowFar, WALL=TH.wall, top=H+16, cy=H>18?H-2.6:13.4, zW=-10.6, zF=-8.6, base=L.dark===undefined?(TH.dark||0):L.dark;
    const sol=(x,y)=>x>=0&&x<W&&y>=0&&y<H&&SOLID[L.tiles[y*W+x]]===1;
    /* the floor between the lane and the wall: big squares of two marbles */
    for(let x=-40,i=0;x<W+40;x+=1.5,i++) far.push([x,1,-8.6,1.5,1,1.56,TH.floorC[i%2]],[x,1,-7.05,1.5,1,1.56,TH.floorC[(i+1)%2]]);
    /* the garden outside, seen through the windows: a hedge, dark trees, a far line of hills */
    if(!TH.dome){ far.push([-60,-4,-26,W+120,6.2,1,'#0c1428']);
      for(let x=-50;x<W+50;x+=4+R()*5){ const h=4+R()*5, w=2+R()*2; far.push([x,1,-30-R()*6,w,h,w,pick(R,['#0e1a30','#101c36','#0c162a'])],[x+w*0.4,1-2,-29,0.4,3,0.4,'#0a0f1c']); }
      for(let x=-60;x<W+60;x+=24+R()*20) hill(far,x,6+R()*4,-60-R()*20,28+R()*18,'#0e1530',R,false); }
    const clocks=[];
    if(!TH.dome){
      let i=(R()*4)|0;
      for(let bx=-36;bx<W+36;bx+=12,i++){ const kind=TH.bays[i%TH.bays.length], cx=bx+6;
        /* the column at the left of the bay */
        far.push([bx-1,2,-9.6,2,0.6,2,w20MD],[bx-0.78,2.6,-9.38,1.56,0.3,1.56,w20M],[bx-0.6,2.9,-9.2,1.2,cy-3.7,1.2,w20M],[bx-0.36,2.9,-8.02,0.14,cy-3.7,0.06,w20MD],[bx+0.22,2.9,-8.02,0.14,cy-3.7,0.06,w20MD],[bx-0.05,2.9,-8.02,0.1,cy-3.7,0.06,w20ML],
          [bx-0.85,cy-0.8,-9.45,1.7,0.35,1.7,w20MD],[bx-1,cy-0.45,-9.6,2,0.45,2,w20M]);
        /* dado, its rail and skirting, cornice and frieze */
        far.push([bx,2,-8.78,12,2.2,0.2,TH.dado],[bx,4.2,-8.86,12,0.25,0.34,w20GD],[bx,2,-8.92,12,0.35,0.4,shade(TH.dado,0.7)],[bx,cy,-9,12,0.4,0.5,w20M],[bx,cy+0.4,-9.2,12,0.5,0.7,w20MD],[bx,cy+0.9,-8.9,12,1.2,0.3,shade(WALL[0],0.85)]);
        for(let k=0;k<6;k++) far.push([bx+0.6+k*2,cy+1.2,-8.62,0.7,0.6,0.05,w20GD]);
        if(kind==='win'){ const hw=1.6, wy0=5.2, wy1=Math.min(cy-1.6,12.4);
          far.push([bx,-14,zW,cx-hw-bx,top+14,2,WALL[0]],[cx+hw,-14,zW,bx+12-cx-hw,top+14,2,WALL[0]],[cx-hw,-14,zW,2*hw,wy0+14,2,WALL[0]],[cx-hw,wy1,zW,2*hw,top-wy1,2,WALL[0]],
            [cx-hw,wy1-0.7,zW,0.6,0.7,2,WALL[0]],[cx+hw-0.6,wy1-0.7,zW,0.6,0.7,2,WALL[0]],[cx-hw,wy1-1.2,zW,0.25,0.5,2,WALL[0]],[cx+hw-0.25,wy1-1.2,zW,0.25,0.5,2,WALL[0]],
            [cx-hw-0.4,wy0-0.3,-9,2*hw+0.8,0.3,0.7,w20M],[cx-hw-0.25,wy0,-8.75,0.25,wy1-wy0,0.15,w20MD],[cx+hw,wy0,-8.75,0.25,wy1-wy0,0.15,w20MD],
            [cx-0.08,wy0,-9.9,0.16,wy1-wy0,0.15,w20Iron],[cx-hw,wy0+(wy1-wy0)*0.62,-9.9,2*hw,0.14,0.15,w20Iron],[cx-hw,wy0+(wy1-wy0)*0.31,-9.9,2*hw,0.1,0.15,w20Iron],
            [cx-hw-1.15,wy0-0.8,-8.5,0.95,wy1-wy0+1.8,0.4,TH.drape],[cx+hw+0.2,wy0-0.8,-8.5,0.95,wy1-wy0+1.8,0.4,TH.drape],[cx-hw-1.3,wy1+0.6,-8.45,2*hw+2.6,0.8,0.5,shade(TH.drape,0.8)],[cx-hw-1.3,wy1+1.4,-8.4,2*hw+2.6,0.2,0.5,w20G]);
          /* moonlight on the floor, and a shaft of it in the air */
          gf.push([cx-1.3,2.01,-8.55,2.8,0.02,1.4,'#2e3c74'],[cx-0.6,2.01,-7.15,2.8,0.02,1.4,'#26326a']);
          S.addShaft(cx+0.7,2,-7.8,2.4,wy1-2.6,TH.moon,0.32);
          lamps.push({x:cx,y:3.5,z:-7,col:0x9fb4ff,power:0.55,reach:7}); }
        else {
          far.push([bx,-14,zW,12,top+14,2,WALL[0]],[bx+1.2,4.9,-8.62,9.6,cy-5.7,0.04,WALL[1]]);
          if(kind==='paint'){ const pw=4.6+R()*1.6, ph=3.6+R()*1.2, x0=cx-pw/2, y0=6.2, f=0.38;
            far.push([x0-f,y0-f,-8.6,pw+2*f,f,0.32,w20GD],[x0-f,y0+ph,-8.6,pw+2*f,f,0.32,w20GD],[x0-f,y0,-8.6,f,ph,0.32,w20G],[x0+pw,y0,-8.6,f,ph,0.32,w20G],[x0,y0,-8.6,pw,ph,0.12,'#201810'],
              [cx-1.1,y0+ph+0.5,-8.55,2.2,0.2,0.45,w20GD],[cx-0.1,y0+ph+0.4,-8.6,0.2,0.4,0.3,w20GD]);
            gf.push([cx-0.9,y0+ph+0.42,-8.12,1.8,0.1,0.1,'#ffe6a0']);
            w20Canvas(far,gf,(R()*7)|0,x0,y0,pw,ph,-8.48);
            lamps.push({x:cx,y:y0+ph*0.5,z:-7.6,col:0xffd890,power:0.75,reach:6});
            if(R()<0.3) clocks.push(bx+(R()<0.5?2.2:9.8)); }
          else if(kind==='niche'){ const k=R();
            far.push([cx-1.9,2,-8.64,3.8,7.4,0.04,shade(WALL[0],0.62)],[cx-1.5,9.4,-8.64,3,0.5,0.04,shade(WALL[0],0.62)],[cx-0.9,9.9,-8.64,1.8,0.4,0.04,shade(WALL[0],0.62)],[cx-2.3,2,-8.66,0.5,7.6,0.24,w20MD],[cx+1.8,2,-8.66,0.5,7.6,0.24,w20MD],[cx-2.4,9.6,-8.7,4.8,0.5,0.3,w20M],[cx-0.35,9.5,-8.5,0.7,0.8,0.15,w20G],
              [cx-1.1,2,-9.3,2.2,1.6,1.6,w20MD],[cx-1.25,3.6,-9.4,2.5,0.25,1.8,w20M]);
            if(TH.kit==='armoury'||k<0.25) put(S.near,scaled(w20dArmour(),1.6),cx*8,3.85*8,-8.6*8);
            else if(k<0.5) put(S.near,scaled(w20dVase(pick(R,['#b0603a','#3a6aa8','#2a2a2a'])),2),cx*8,3.85*8,-8.6*8);
            else if(k<0.7&&TH.kit!=='gallery') put(S.near,scaled(w20dMummy(),1.9),cx*8,3.85*8,-8.6*8);
            else { const m=w20M, d=w20ML; far.push([cx-0.35,3.85,-8.85,0.3,1.4,0.4,m],[cx+0.05,3.85,-8.85,0.3,1.4,0.4,m],[cx-0.5,5.25,-8.95,1,1.6,0.6,d],[cx-0.25,6.85,-8.85,0.5,0.3,0.4,m],[cx-0.35,7.15,-8.9,0.7,0.75,0.5,d],
              [cx-0.85,5.6,-8.85,0.35,1.1,0.35,m],[cx+0.5,6.4,-8.85,0.35,1.5,0.35,m],[cx+0.45,7.9,-8.9,0.6,0.35,0.6,'#8fb86a']); }
            lamps.push({x:cx,y:6,z:-7.6,col:0xffe0b0,power:0.6,reach:5.5}); gf.push([cx-0.6,9.4,-8.5,1.2,0.12,0.1,'#ffe0a0']); }
          else if(kind==='banner'){ const cols=[['#8a1a24','#e0b040'],['#1e3a6a','#e8e8f0'],['#2e5a2e','#e0b040']], c=pick(R,cols);
            for(const s of [-1,1]){ const x=cx+s*2.6-0.9; far.push([x,6.2,-8.55,1.8,cy-6.8,0.08,c[0]],[x+0.25,6.2,-8.5,1.3,0.3,0.06,c[1]],[x+0.6,cy-3.2,-8.5,0.6,0.9,0.06,c[1]],[x-0.1,cy-0.7,-8.6,2,0.2,0.3,w20GD],[x,5.7,-8.55,0.6,0.5,0.08,c[0]],[x+1.2,5.7,-8.55,0.6,0.5,0.08,c[0]]); }
            far.push([cx-0.9,6.4,-8.5,1.8,2.2,0.2,'#8f97ae'],[cx-0.7,6.6,-8.35,1.4,1.8,0.06,pick(R,['#8a1a24','#1e3a6a'])],[cx-0.1,6.8,-8.3,0.2,1.4,0.04,'#e0b040'],[cx-2.2,8.9,-8.45,4.4,0.14,0.08,'#c4cbdc'],[cx-2.2,7,-8.4,4.4,0.14,0.08,'#c4cbdc']);
            lamps.push({x:cx,y:7,z:-7.6,col:0xffd0a0,power:0.6,reach:6}); gf.push([cx-0.8,cy-1.2,-8.4,1.6,0.12,0.1,'#ffe0a0']); }
        }
        /* a chandelier now and then, hung in front of the wall */
        if(TH.chand&&R()<0.5){ const yy=cy-1.6; far.push([cx-0.05,yy+0.6,-5.3,0.1,top-yy,0.1,w20GD],[cx-1.3,yy,-5.9,2.6,0.3,1.2,w20G],[cx-0.5,yy-0.5,-5.6,1,0.5,0.6,w20GD],[cx-0.2,yy+0.3,-5.5,0.4,0.4,0.4,w20G]);
          for(let k=0;k<5;k++) gf.push([cx-1.2+k*0.55,yy+0.3,-5.35,0.15,0.35,0.15,'#ffe6a0']);
          lamps.push({x:cx,y:yy-0.5,z:-5.3,col:0xffd080,power:1,reach:9}); }
      }
    } else {
      /* the planetarium: a great dome of panels with brass ribs; constellations drawn out on it, but nothing at the stars */
      far.push([-60,-14,-26,W+120,top+20,2,WALL[1]]);
      for(let x=-60,i=0;x<W+60;x+=1.6,i++) far.push([x,-14,-12.6,1.62,18.2+Math.sin(i*0.7)*0.02,2,i%2?WALL[0]:WALL[1]]);
      for(let cx=20+R()*10;cx<W+40;cx+=56+R()*16){ const r=26;
        for(let k=0;k<14;k++){ const y=4+k*1.6, half=Math.sqrt(Math.max(0,r*r-(y-2)*(y-2)*1.7)); if(half<1) break; far.push([cx-half,y,-24,half*2,1.62,1,k%2?WALL[0]:shade(WALL[0],1.12)]); }
        for(let k=1;k<14;k+=3){ const y=4+k*1.6, half=Math.sqrt(Math.max(0,r*r-(y-2)*(y-2)*1.7)); if(half<1) break; far.push([cx-half,y-0.08,-22.9,half*2,0.16,0.1,w20GD]); }
        /* constellations: dim lines between dots that should be stars, but are only dark sockets */
        for(let c=0;c<7;c++){ let px=cx+(R()-0.5)*40, py=7+R()*14; for(let s=0;s<4;s++){ const nx=px+(R()-0.5)*6, ny=py+(R()-0.5)*4;
          for(let t=0;t<6;t++){ const u=t/6; gf.push([px+(nx-px)*u-0.05,py+(ny-py)*u-0.05,-22.8,0.1,0.1,0.05,'#3a44a0']); }
          far.push([nx-0.25,ny-0.25,-22.85,0.5,0.5,0.1,'#05060e']); gf.push([nx-0.38,ny-0.38,-22.9,0.76,0.76,0.04,'#30306a']); px=nx; py=ny; } }
        /* the star projector in the middle of the floor, with nothing to project */
        far.push([cx-1.2,2,-14,2.4,4,2.4,'#3a3a4a'],[cx-0.4,6,-13.6,0.8,1.6,0.8,'#2a2a38'],[cx-2.4,7.2,-14.4,1.8,1.8,1.8,'#2e2e40'],[cx+0.6,7.2,-14.4,1.8,1.8,1.8,'#2e2e40'],[cx-0.6,7.6,-14,3.2,1,1,'#4a4a5a']);
        gf.push([cx-2,8,-12.55,0.3,0.3,0.1,'#6a5ab0'],[cx+1.4,8,-12.55,0.3,0.3,0.1,'#6a5ab0']);
        /* the orrery, which still turns: a brass sun and planets on arms */
        const g=new T.Group(); g.position.set(cx+(R()<0.5?-14:14),9,-11); world.add(g);
        const sun=new T.Mesh(geo('w20orrSun',()=>[[-4,-4,-4,8,8,8,'#ffd860'],[-3,-5,-3,6,10,6,'#ffe9a0'],[-5,-3,-3,10,6,6,'#ffe9a0']]),MAT.glow); g.add(sun);
        far.push([g.position.x-0.2,2,-11.2,0.4,6.5,0.4,w20GD],[g.position.x-1.2,2,-12.2,2.4,0.4,2.4,w20G]);
        lamps.push({x:g.position.x,y:9,z:-10,col:0xffd060,power:0.9,reach:9});
        const arms=[];
        for(let k=0;k<4;k++){ const a=new T.Group(), rr=2.2+k*1.5, pc=['#c06a3a','#3a8ad0','#d0a060','#8a5ad0'][k];
          a.add(new T.Mesh(geo('w20orrArm'+k,()=>[[0,-0.3,-0.3,rr*8,0.6,0.6,w20G]]),MAT.vox)); const pl=new T.Mesh(geo('w20orrPl'+k,()=>[[-1.6-k*0.3,-1.6-k*0.3,-1.6-k*0.3,3.2+k*0.6,3.2+k*0.6,3.2+k*0.6,pc]]),MAT.vox); pl.position.x=rr; a.add(pl);
          if(k===2){ const ring=new T.Mesh(geo('w20orrRing',()=>[[-4,-0.2,-4,8,0.4,8,'#e8d8a0']]),MAT.vox); ring.position.x=rr; ring.rotation.z=0.4; a.add(ring); }
          a.rotation.x=0.25; g.add(a); arms.push([a,0.5/(k+1)+0.1,R()*6]); }
        critters.push({tick(dt,time){ for(const q of arms) q[0].rotation.y=time*q[1]+q[2]; sun.rotation.y=time*0.3; }});
      }
      /* seats for the audience, in rows */
      for(let r=0;r<4;r++){ const z=-9.4-r*1.2, b=2+r*0.55; far.push([-40,1,z-1.2,W+80,b-1,1.2,'#1c1830']);
        for(let x=-30+r*0.65;x<W+30;x+=1.3) far.push([x,b,z-0.8,1,0.45,0.8,'#4a1830'],[x,b+0.45,z-1.05,1,0.75,0.25,'#5e2040']); }
    }
    /* grandfather clocks against the wall, pendulums swinging */
    for(const x of clocks){ far.push([x-0.65,2,-8.4,1.3,4.6,0.8,'#5a3420'],[x-0.8,6.6,-8.5,1.6,1,1,'#6e4428'],[x-0.5,7.6,-8.4,1,0.4,0.6,'#6e4428'],[x-0.45,3,-7.62,0.9,2.4,0.05,'#2a1810']);
      gf.push([x-0.45,6.75,-7.48,0.9,0.75,0.04,'#f4ecd0']); far.push([x-0.03,7.05,-7.42,0.06,0.3,0.03,INK],[x-0.03,7.08,-7.42,0.25,0.06,0.03,INK]);
      const m=new T.Mesh(geo('w20pend',()=>[[-0.3,-16,-0.2,0.6,16,0.4,w20GD],[-1.5,-18.5,-0.4,3,3,0.8,w20G]]),MAT.vox); m.position.set(x,5.6,-7.58); world.add(m); const ph=R()*6;
      critters.push({tick(dt,time){ m.rotation.z=Math.sin(time*2.9+ph)*0.22; }}); }
    /* a painting stands behind every pipe: the secret doors of the museum */
    for(const w of L.warps){ if(w.door) continue; const h=Math.max(30,(w.y-2.2)*8+16); put(S.near,w20DoorFrame(h),w.x*8,(w.y-L.pipes.find(p=>p.x+1===w.x&&p.y+p.h===w.y).h)*8+1,-1.5*8); put(S.glow,w20DoorPaint(h),w.x*8,(w.y-L.pipes.find(p=>p.x+1===w.x&&p.y+p.h===w.y).h)*8+1,-1.5*8); }
    /* lanterns on chains, where the level asks for light */
    for(const q of L.w20lamps||[]){ const x=q[0]+0.5, y=q[1], tx=Math.floor(x); let tp=Math.floor(y)+1; while(tp<H&&!sol(tx,tp)) tp++; const ty=tp>=H?top:tp;
      put(S.near,w20Chain(Math.max(2,(ty-y-0.8)*8)),x*8,ty*8,-13); put(S.near,w20LanternBody(),x*8,(y+0.8)*8,-13); put(S.glow,w20LanternGlow(),x*8,(y+0.8)*8,-13);
      lamps.push({x,y,z:-1.6,col:0xffd27a,power:1.2,reach:9}); }
    /* the great hall: Rex Rattle's plinth, empty, with its brass plate; and the room is lit for the fight */
    if(L.boss){ const cx=(L.boss.x0+L.boss.x1)/2; far.push([cx-6,2,-8.4,12,1.4,2.6,w20MD],[cx-6.3,3.4,-8.5,12.6,0.3,2.8,w20M],[cx-1.2,2.5,-5.85,2.4,0.6,0.05,w20GD],[cx-5.2,3.7,-7.6,1.4,0.6,1,w20Bone2],[cx+3.4,3.7,-7.8,1.6,0.4,0.8,w20Bone2]);
      for(let k=0;k<3;k++){ const x=L.boss.x0+4+k*((L.boss.x1-L.boss.x0-8)/2); lamps.push({x,y:11,z:-4,col:0xffe0b0,power:1.1,reach:11}); gf.push([x-1,12.5,-5.3,2,0.3,0.3,'#ffe6a0']); far.push([x-0.05,12.8,-5.2,0.1,top,0.1,w20GD],[x-1.3,12.2,-5.9,2.6,0.3,1.2,w20G]); }
      critters.push({tick(){ L.dark=camX>L.boss.x0-10?Math.min(base,0.3):base; }}); }
    /* dust turning in the moonlight, near and far */
    S.addWeather('dust',{n:60,cols:['#c8d4ff','#e8ecff','#ffe9c8'],op:0.7});
    S.addWeather('dust',{n:10,z:6,size:[0.12,0.12],box:[46,18,4],cols:['#e8ecff']});
  },
  /* on the marble floor: brass lamps, busts, vases, display cases, velvet ropes, benches, palms and small skeletons;
     globes and telescopes in the planetarium, suits of armour in the armoury; labels on the lip in front */
  decor(S,D,R){
    const r=R(), y=D.ty*8, kit=TH.kit, bs=S.L.boss;
    if(D.wet||(bs&&D.x>bs.x0-4&&D.x<bs.x1+4&&r>=0.065&&(r<0.21||r>=0.31))) return;
    if(r<0.065&&D.free(4)&&D.open){ const x=D.jx(), z=D.zb(1.8,3.6); put(S.near,w20dLampStand(),x,y,z); put(S.glow,w20dLampShade(pick(R,['#ffd88a','#ffe6a8','#ffc070'])),x,y,z); lamps.push({x:x/8,y:D.ty+1.6,z:z/8,col:0xffd080,power:1.1,reach:8}); }
    else if(r<0.12&&D.free(5)&&D.open){ const x=D.jx(), z=D.zb(2.6,4.8);
      if(kit==='dome') put(S.near,R()<0.5?w20dGlobe():w20dScope(),x,y,z);
      else if(kit==='armoury') put(S.near,w20dArmour(),x,y,z);
      else put(S.near,w20dBust(R),x,y,z); }
    else if(r<0.17&&D.free(3)) put(S.near,w20dVase(pick(R,['#b0603a','#3a6aa8','#2a2a2a','#c8a040','#5a8a6a'])),D.jx(),y,D.zb(2.2,5));
    else if(r<0.21&&D.free(3)&&D.open){ const x=D.jx(), z=D.zb(2.4,4.6); put(S.near,w20dCase(),x,y,z); put(S.glow,w20dCaseGem(pick(R,['#ff5fa8','#3fd8ee','#ffd23e','#8fff8a'])),x,y,z); }
    else if(r<0.31) put(S.near,w20dRopes(),D.jx(),y,D.zb(1.3,1.7));
    else if(r<0.35&&D.free(2)) put(S.near,w20dBench(),D.jx(),y,D.zb(2.6,4.6));
    else if(r<0.39&&D.free(4)&&D.open&&kit!=='armoury') put(S.flora,w20dPalm(R),D.jx(),y,D.zb(2.6,4.8),0.3);
    else if(r<0.41&&D.free(3)&&D.open&&kit!=='dome') put(S.near,w20dRaptor(),D.jx(),y,D.zb(3,4.8));
    if(R()<0.07) put(S.near,w20dLabel(),D.jx(),y,D.zf());
  }
};
/* a brass lantern on a chain, hung over a tile: the scenery reads the list */
function w20Lamp(B,x,y){ (B.L.w20lamps=B.L.w20lamps||[]).push([x,y]); return B; }

/* placeholder levels while the real ones are built */
/* 20-1: Galleries by Torchlight. The night porter has gone home and the lamps are low: a walk through the marble
   halls from lantern to lantern, with Rattles, an Urnie, Sir Clank and a portrait awake on its cord. Doors join the
   wings, and in the hall of three doors only one goes on: one plays a trick, and one opens on the porter's lodge and
   the third drop. Old floorboards give way over the cellar; two columns hung from the roof are to be kicked up between. */
function w20l1(){
  const B=LevelBuilder(250,'museum');
  B.room(0,221).room(224,249,0,15,true).set('dark',0.48).set('lightR',5.2);
  B.ground(0,31).ground(36,75).ground(83,221);
  B.coins(5,3,3).row(10,5,'?M?').enemy('bones',19).enemy('museumUrn',27);
  B.arc(31,3,6);
  B.sign(37,'Sir Clank creeps while your back is turned. Face him: he freezes, visor up. Then stomp!').enemy('museumKnight',44).row(47,5,'B?B').coins(47,8,3);
  /* the first wing wall, and the doorway through it */
  B.sign(50,'Doors join the wings. Stand at one and press {down}.').door(53,2,'a').fill(56,2,57,15,HARD).door(60,2,'a');
  B.sign(62,'The portraits are awake, and the grumpy ones spit paint.').enemy('museumPortrait',68,6.4).row(64,5,'?B?');
  /* rotten boards over the cellar; the first drop over the middle of them */
  B.row(76,1,'KKKKKKK').coins(77,3,2).drop(79,5).coins(81,3,2);
  /* for Pogo: a shelf seven up, with nothing to climb to it */
  B.row(88,8,'===').coins(88,9,3).enemy('bones',93);
  B.checkpoint(100);
  B.row(104,5,'?M?').enemy('ghost',110,5);
  /* the hall of three doors and a wall to the roof: the first goes on, the second is the porter's lodge, the third
     a trick that puts you back at the start of the hall */
  B.sign(114,'Three doors, and only one goes on.').door(118,2,'b').door(122,2,'c').door(126,2,'d').door(113,2,'d',true).coins(119,6,8);
  B.fill(130,2,131,15,HARD).door(134,2,'b').door(138,2,'e',true);
  B.enemy('museumKnight',146);
  /* two columns hung from the roof: kick up between them to the second drop */
  B.fill(151,6,151,14,HARD).fill(155,6,155,14,HARD).coinCol(153,4,4).drop(153,12);
  /* for Tumble: a cracked case with coins in it */
  B.cracked(162,2,162,3).fill(162,4,166,4,HARD).fill(166,2,166,3,HARD).coinBox(163,2,165,3).row(164,8,'?');
  B.enemy('museumUrn',171).enemy('museumPortrait',178,6.6);
  /* for Blorp: a column from the roof too high to jump to, with coins on its head */
  B.fill(184,5,184,12,HARD).coinCol(184,13,2);
  B.row(188,5,'B?B').enemy('bones',193);
  B.stairs(196,4).fill(200,2,200,5,HARD);
  B.goal(203);
  /* the porter's lodge: a bench of shelves up to the third drop, and a life */
  B.fill(222,2,223,15,GROUND).ground(224,249).fill(224,2,224,15,HARD).fill(249,2,249,15,HARD);
  B.door(226,2,'c',true).coinBox(229,2,231,3).row(232,5,'===').row(236,8,'===').row(240,11,'===').coins(236,9,3).drop(241,12).row(237,13,'?L?').door(246,2,'e');
  w20Lamp(B,30,8); w20Lamp(B,58,11); w20Lamp(B,79,9); w20Lamp(B,100,10); w20Lamp(B,122,10); w20Lamp(B,153,15); w20Lamp(B,184,15); w20Lamp(B,230,10); w20Lamp(B,244,10);
  return B.L;
}
/* 20-2: The Alarm Wing. The long crimson gallery, and every beam in it is armed. Some keep time by themselves; the
   rest answer to the night porter's buttons, which hush the red beams for a few seconds and wake the blue ones (and
   the blue blocks) instead. A corridor of red curtains to run, a bridge of blue blocks over the cellar, red curtains
   with blue beams low along the floor to jump, blue steps up to the second drop, and a red wall in the restorer's
   studio, behind a painting, with the third drop beyond it. */
function w20l2(){
  const B=LevelBuilder(262,'museum');
  B.room(0,229).room(232,261,0,15,true).set('dark',0.45).set('lightR',5.2);
  B.ground(0,79).ground(91,229);
  B.coins(5,3,3).row(10,5,'?M?').enemy('bones',19);
  /* beams on a timer: wait for one to go out, then go */
  B.sign(24,'Alarm beams! Wait for one to go out, then go.').laser(29,15,'d',14,2.6,0).laser(33,15,'d',14,2.6,1.3).coins(30,2,2);
  B.enemy('museumUrn',40).enemy('museumPortrait',48,6.4).row(44,5,'B?B');
  /* the first button: the red curtains sleep for six seconds. The first drop is in the middle of them. */
  B.sign(53,'A button hushes the red beams for a few seconds. Step on it, and run!').button(57,2,6);
  for(const x of [62,65,68,71]) B.laser(x,15,'d',14,0,0,{sw:'red'});
  B.drop(66,2).coins(63,2,2).coins(69,2,2);
  /* a bridge of blue blocks over the cellar, for as long as the button ticks */
  B.button(76,2,6).row(80,2,'UUUUUUUUUUU').coins(81,5,9);
  B.enemy('museumKnight',96);
  /* for Pogo: a shelf seven up */
  B.row(99,8,'===').coins(99,9,3);
  B.checkpoint(104);
  B.row(108,5,'?M?').enemy('volt',112);
  /* red curtains, and when they sleep, blue beams wake low along the floor: jump them */
  B.sign(116,'Mind the blue beams: they wake when the red ones sleep.').button(119,2,7);
  B.laser(124,15,'d',14,0,0,{sw:'red'}).laser(125,2,'r',2,0,0,{sw:'blue'}).laser(130,15,'d',14,0,0,{sw:'red'}).laser(131,2,'r',2,0,0,{sw:'blue'}).laser(136,15,'d',14,0,0,{sw:'red'});
  B.coins(126,5,3).coins(132,5,3);
  B.enemy('museumPortrait',142,6.6);
  /* blue steps that are only there while the button ticks, up to the second drop */
  B.button(146,2,8).row(149,4,'UU').row(152,7,'UU').row(155,10,'UU').drop(156,13).coins(152,10,1);
  /* for Nutmeg: a Spikit pacing a shelf of coins */
  B.row(163,5,'======').enemy('spikit',166,6).coins(163,6,2).coins(167,6,2);
  /* for Tumble: a cracked case with coins in it */
  B.cracked(172,2,172,3).fill(172,4,176,4,HARD).fill(176,2,176,3,HARD).coinBox(173,2,175,3);
  B.enemy('volt',181).laser(186,15,'d',14,2.4,0,{duty:0.45}).laser(189,15,'d',14,2.4,0.8,{duty:0.45});
  B.warp(194,2,'in').enemy('museumUrn',199).warp(202,3,'out',true);
  B.stairs(205,4).fill(209,2,209,5,HARD);
  B.goal(211);
  /* the restorer's studio: a red wall to the roof, a button to hush it, and the third drop and a life beyond */
  B.fill(230,2,231,15,GROUND).ground(232,261).fill(232,2,232,15,HARD).fill(261,2,261,15,HARD);
  B.warp(234,2,'in',true).coinBox(238,3,240,4).button(242,2,5).fill(248,2,248,15,RED).drop(252,2).row(251,5,'?L?').coins(253,2,3).warp(257,2,'out');
  w20Lamp(B,31,11); w20Lamp(B,57,9); w20Lamp(B,85,10); w20Lamp(B,119,9); w20Lamp(B,146,13); w20Lamp(B,166,11); w20Lamp(B,236,10); w20Lamp(B,255,10);
  return B.L;
}
/* 20-3: The Armour Hall and the Vault. Slate walls, banners, and suits of armour standing to attention, some of them
   less still than others. Switches flip the alarm from red to blue and back, and it stays as it is left: red curtains
   and blue curtains, a red wall to the roof, then a stretch that can be met either way round, where the blue blocks
   climb to the second drop. Chandeliers hang over the cellars on chains. At the end, the vault: a key for its gate, a
   strongbox inside it, and the strongbox's key on a high shelf to be bounced up to off a velvet ottoman. */
function w20l3(){
  const B=LevelBuilder(256,'museum');
  B.look(3).set('dark',0.52).set('lightR',5.2);
  B.ground(0,49).ground(60,137).ground(148,236);
  B.coins(5,3,3).row(10,5,'?M?').enemy('museumKnight',21);
  /* two switches and two curtains: red, then blue. The first drop waits between them. */
  B.sign(25,'A switch flips the alarm from red to blue, and back. Bump it from below.').row(29,5,'X').laser(35,15,'d',14,0,0,{sw:'red'});
  B.row(39,5,'X').drop(39,2).laser(44,15,'d',14,0,0,{sw:'blue'});
  /* a chandelier on a chain over the first cellar */
  B.vine(54,10,6).arc(51,8,8);
  B.enemy('museumKnight',68).row(71,5,'B?B').enemy('bones',76);
  /* a red wall to the roof, and a switch to put it out */
  B.row(84,5,'X').fill(89,2,89,15,RED).coins(86,2,2).enemy('museumUrn',94);
  B.checkpoint(99);
  B.row(102,5,'?M?');
  /* either way round: a switch before the blue curtain, a switch before the red one, and blue steps up to the second
     drop that are only there once the alarm is blue */
  B.sign(105,'The alarm stays as you leave it. Flip it as you need it.').row(108,5,'X').laser(112,15,'d',14,0,0,{sw:'blue'});
  B.row(117,5,'X').laser(122,15,'d',14,0,0,{sw:'red'}).row(125,5,'UU').row(128,8,'UU').row(131,11,'UU').drop(132,14).coins(128,10,2);
  /* a second cellar, and another chandelier */
  B.vine(141,10,6).arc(138,8,8);
  /* for Pogo: a shelf seven up */
  B.row(151,8,'===').coins(151,9,3).enemy('museumKnight',156);
  /* for Tumble: a cracked case with coins and a life in it */
  B.cracked(160,2,160,3).fill(160,4,164,4,HARD).fill(164,2,164,3,HARD).coins(161,2,3).row(162,3,'L');
  /* the vault: its key on a shelf, and its gate */
  B.sign(166,'The vault! Find its key.').row(168,5,'===').key(169,6).enemy('volt',172);
  B.locks(176,2,176,5).fill(176,6,177,15,HARD);
  /* inside: the strongbox, with the third drop in it; its key is up on a shelf, bounced to off the ottoman */
  B.fill(181,2,186,6,HARD).clear(182,2,185,5).locks(181,2,181,5).drop(184,2).coins(182,2,2).coins(181,7,6);
  B.row(191,2,'J').row(193,9,'===').key(194,10).coins(193,11,3);
  /* out by a door in the far wall */
  B.door(198,2,'v').fill(201,2,202,15,HARD).door(205,2,'v');
  B.enemy('museumKnight',210).stairs(213,3).fill(216,2,216,4,HARD);
  B.goal(218);
  w20Lamp(B,34,11); w20Lamp(B,58,13); w20Lamp(B,86,10); w20Lamp(B,112,11); w20Lamp(B,131,15); w20Lamp(B,145,13); w20Lamp(B,170,11); w20Lamp(B,189,12);
  return B.L;
}
/* 20-4: The Planetarium. The dome is dark, its stars stolen, and a few of them loose and burning (Wisps) about the
   place. Across the first pit on the orrery, four ledges turning slowly round a brass sun; then up the inside of the
   dome, ledge by ledge, to the gallery that runs round it twenty tiles up. A ledge turning under the roof reaches the
   second drop; a cracked plug in the gallery floor drops into the projector room beneath and the third; and along the
   rest of the gallery Smudge, the hero's own shadow, follows close behind. */
function w20l4(){
  const B=LevelBuilder(214,'museum',36);
  B.look(2).set('dark',0.6).set('lightR',5.2);
  B.ground(0,37).ground(55,94).fill(95,2,95,17,HARD).fill(95,18,150,19,HARD).ground(95,213);
  B.coins(5,3,3).row(10,5,'?M?').enemy('volt',19).row(24,5,'B?B').enemy('bones',30);
  /* the orrery: four ledges round a brass sun, and the first drop over it */
  B.sign(33,'The orrery still turns. Ride a planet across.');
  B.fill(45,5,46,6,HARD); for(let i=0;i<4;i++) B.plat(44.5,5.5,3,'c',3.5,0.5,i*Math.PI/2);
  B.drop(45.5,12).coins(39,8,2).coins(51,8,2);
  /* for Pogo: a shelf seven up */
  B.row(58,8,'==').coins(58,9,2).enemy('museumKnight',63);
  /* up the inside of the dome */
  B.row(68,5,'====').plat(74.5,9,3,'c',2.5,0.8).row(79,12,'====').enemy('wisp',83,15.5,{rx:1.6,ry:1}).row(86,15,'===').plat(89,17,3,'x',3,1.1).coins(69,6,3).coins(80,13,3);
  B.checkpoint(99,20);
  B.row(102,24,'?M?');
  /* a ledge turning under the roof, and from the top of its turn the second drop */
  B.plat(111.5,25,3,'c',2.5,0.8).row(118,29,'===').drop(119,31).coins(118,30,1);
  /* the cracked plug in the gallery floor: pound through it to the projector room */
  B.clear(108,18,109,18).cracked(108,19,109,19).coins(107,21,4);
  B.sign(121,'Smudge! Your own shadow, close behind you. Do not stop!',20).enemy('shade',124,20,{until:151});
  B.enemy('wisp',131,23,{rx:2,ry:1}).row(134,24,'B?B').enemy('wisp',142,23.5,{rx:1.5,ry:1.5});
  /* for Pip: coins far out from the end of the gallery */
  B.coins(153,21,8);
  /* the projector room under the gallery: the third drop on the projector, a life, and a door up to the gallery */
  B.stairs(100,3).fill(104,2,107,5,HARD).drop(105,6).coinBox(112,2,118,3).row(122,6,'?L?').enemy('volt',128).door(146,2,'p').door(147,20,'p',true);
  /* down on the floor again */
  B.enemy('museumKnight',164).row(168,5,'?B?').enemy('volt',174).enemy('bones',180);
  B.stairs(184,3).fill(187,2,187,4,HARD);
  B.goal(190);
  w20Lamp(B,45.5,15); w20Lamp(B,74.5,17); w20Lamp(B,99,27); w20Lamp(B,111.5,31); w20Lamp(B,105,12); w20Lamp(B,140,10); w20Lamp(B,170,13);
  return B.L;
}
/* 20-5: The Dinosaur Hall. The great hall under the brightest moon, and the bones of the old giants on their plinths.
   Over the brontosaurus first: up its tail, along a spine of crumbling vertebrae over the cellar (the first drop above
   it), and down its neck. Then alarm beams in step, a brass gong to bounce from up to the pterosaur hung from the roof
   and the second drop, and a painting with the fossil store behind it, where the third lies in a cracked slab of rock.
   Then in under the arch to the hall's empty plinth, where Rex Rattle has climbed down and is waiting. */
function w20l5(){
  const B=LevelBuilder(240,'museum');
  B.room(0,208).room(212,239,0,15,true).set('dark',0.48).set('lightR',5.2);
  B.ground(0,27).ground(33,46).ground(60,208);
  B.coins(5,3,3).row(10,5,'?M?').enemy('bones',18).enemy('museumPortrait',23,6.6);
  B.arc(27,3,7);
  /* the brontosaurus: up its tail, along its spine (the vertebrae crumble), and down its neck */
  B.sign(34,'Old bones crumble underfoot. Keep moving!');
  B.row(38,3,'H').row(40,5,'H').row(42,7,'H').fill(44,2,46,9,HARD).row(47,9,'KKKKKKKKKKKKK').fill(60,2,62,9,HARD);
  B.row(64,7,'H').row(66,5,'H').row(68,3,'H').drop(53,12).coins(48,11,3).coins(56,11,3);
  B.enemy('bones',74).row(78,5,'B?B').enemy('museumUrn',84);
  /* for Pogo: a shelf seven up */
  B.row(88,8,'===').coins(88,9,3).enemy('ghost',94,5);
  B.checkpoint(99);
  B.row(103,5,'?M?');
  /* beams in step */
  B.laser(109,15,'d',14,2.4,0,{duty:0.45}).laser(113,15,'d',14,2.4,0.8,{duty:0.45}).laser(117,15,'d',14,2.4,1.6,{duty:0.45}).coins(110,2,2).coins(114,2,2);
  /* a brass gong to bounce from, up to the pterosaur hung from the roof and the second drop */
  B.enemy('museumKnight',121).bumper(126,2,22).row(129,10,'====').fill(129,11,129,15,HARD).drop(131,11).coins(130,11,1).coins(132,11,1);
  /* for Tumble: a cracked case with a life in it */
  B.cracked(136,2,136,3).fill(136,4,140,4,HARD).fill(140,2,140,3,HARD).coins(137,2,2).row(139,2,'L');
  /* for Blorp: a column from the roof */
  B.fill(145,5,145,12,HARD).coinCol(145,13,2);
  B.warp(149,2,'in').enemy('museumUrn',154).warp(157,3,'out',true);
  B.sign(161,'Rex Rattle! Jump his charge. When he hits the wall he falls to bits: stomp his skull!').row(164,5,'?M?');
  /* the dinosaur hall: in under the arch, a wall at the far end, and nothing overhead */
  B.fill(170,6,171,15,HARD).fill(203,2,208,15,HARD);
  B.boss(196,173.8,201.2,12,'rex');
  /* the fossil store behind the painting: shelves of bones, and the third drop in a cracked slab of rock to pound */
  B.fill(209,2,211,15,GROUND).ground(212,239).fill(212,2,212,15,HARD).fill(239,2,239,15,HARD);
  B.warp(214,2,'in',true).coinBox(218,3,219,4).fill(221,2,227,4,HARD).clear(223,2,225,3).cracked(223,4,225,4).drop(224,2).coins(223,2,1).coins(225,2,1);
  B.row(229,5,'===').row(231,8,'?L?').warp(235,2,'out');
  w20Lamp(B,30,9); w20Lamp(B,53,15); w20Lamp(B,80,10); w20Lamp(B,113,8); w20Lamp(B,131,9); w20Lamp(B,166,10); w20Lamp(B,217,10); w20Lamp(B,233,11);
  return B.L;
}

/* ---------- the island on the map ---------- */
/* the museum on its great stone step: a portico of columns, a pediment, a green copper dome, and every window lit */
function w20mpMuseum(){ const m='#efe8da',d='#d6cebc',s='#c4bca8',r='#8f97ae', b=[[-15,0,-12,30,1.4,24,s],[-13.5,1.4,-10.5,27,1.2,21,d],[-8,0,12,16,0.5,2.5,s],[-7,0.5,11,14,0.5,2,d],[-6,1,10.5,12,0.6,1.6,m],
    [-12,2.6,-9,24,9,15,m],[-12.4,11.6,-9.4,24.8,0.8,15.8,d],[-12,12.4,-9,24,0.6,15,r]];
  for(let i=0;i<6;i++) b.push([-10.4+i*4,2.6,7.2,1.6,8.6,1.6,'#f8f4ea'],[-10.8+i*4,2.6,6.8,2.4,0.6,2.4,d],[-10.8+i*4,10.6,6.8,2.4,0.6,2.4,d]);
  b.push([-12,11.2,6.4,24,1.2,3,d],[-11,12.4,6.6,22,1,2.6,m],[-8,13.4,6.6,16,1,2.4,m],[-5,14.4,6.6,10,0.9,2.2,m],[-2.5,15.3,6.6,5,0.7,2,m],[-1.2,12.6,8.9,2.4,1.6,0.4,'#d4a640']);
  b.push([-6,13,-6,12,2.6,10,m],[-6.4,15.6,-6.4,12.8,0.5,10.8,d],[-5.4,16.1,-5,10.8,1.6,9,'#6fa89a'],[-4.4,17.7,-4,8.8,1.4,7,'#7ab8a8'],[-3.2,19.1,-3,6.4,1.2,5,'#6fa89a'],[-1.8,20.3,-1.8,3.6,0.9,3,'#7ab8a8'],[-0.8,21.2,-0.8,1.6,1.4,1.6,m],[-0.2,22.6,-0.2,0.4,1.8,0.4,'#d4a640']);
  b.push([-1.4,2.6,5.95,2.8,6,0.3,'#5a3420'],[-11.5,4,5.9,1.2,6,0.3,'#8a1830'],[10.3,4,5.9,1.2,6,0.3,'#8a1830']);
  return b; }
function w20mpMuseumGlow(){ const b=[]; for(let i=0;i<5;i++){ const x=-8.6+i*4; if(i===2) continue; b.push([x,4.4,5.95,1.4,2.6,0.1,'#ffe0a0'],[x,8,5.95,1.4,1.4,0.1,'#ffd27a']); }
  for(let i=0;i<4;i++) b.push([-12.05,4,-7+i*3.4,0.1,3,1.6,'#ffe0a0'],[11.95,4,-7+i*3.4,0.1,3,1.6,'#ffe0a0']);
  for(let i=0;i<4;i++) b.push([-4.6+i*2.6,13.6,4.05,1.2,1.4,0.1,'#ffd27a']);
  b.push([-1,3,6.3,2,4.4,0.1,'#ffe9b0']); return b; }
/* a topiary, a lamp post, and a hedge clipped into a tyrannosaur */
function w20mpTopiary(R){ const g='#3f8a4a', l='#5aa85e', k=(R()*3)|0;
  if(k===0) return [[-1.4,0,-1.4,2.8,1.6,2.8,'#8a5a3a'],[-2.6,1.6,-2.6,5.2,3,5.2,g],[-1.8,4.6,-1.8,3.6,2.4,3.6,l],[-1,7,-1,2,1.6,2,g]];
  if(k===1) return [[-1.4,0,-1.4,2.8,1.6,2.8,'#8a5a3a'],[-0.3,1.6,-0.3,0.6,2,0.6,'#6e4a2e'],[-2.4,3.6,-2.4,4.8,4.4,4.8,g],[-1.8,4.2,2.4,3.6,3,0.3,l]];
  return [[-3,0,-2,6,2,4,g],[-2.4,2,-1.6,4.8,1.6,3.2,l]]; }
function w20mpLampPost(){ return [[-0.4,0,-0.4,0.8,10,0.8,'#2a2838'],[-1.2,0,-1.2,2.4,0.8,2.4,'#2a2838'],[-1.4,10,-1.4,2.8,0.5,2.8,'#2a2838']]; }
function w20mpRexHedge(){ const g='#3f8a4a', l='#5aa85e'; return [[-3,0,-1,1.4,4,1.4,g],[0,0,-1,1.4,4,1.4,g],[-4,4,-1.6,6.4,3.4,3,l],[2,6,-1.2,2.4,2,2.2,g],[3.4,7.4,-1.2,3.6,2.2,2.2,l],[-7,5,-0.8,3.2,1.4,1.4,g],[-9.6,4.6,-0.6,2.8,1,1,g],[2.2,5.4,-0.4,1,1,0.6,g]]; }
defWorld({n:20,name:'Midnight Museum',theme:'museum',levels:[w20l1,w20l2,w20l3,w20l4,w20l5],
  map:{
    /* clipped lawns, gravel walks, and the pale stone of the great step on the high ground */
    ground:(h,p)=>[h>=4&&p<0.55?['#d2cab8','#c8c0ad']:p<0.18?['#d8cdb0','#cec2a4']:p<0.4?['#6cbd62','#62b35a']:['#5aaa56','#52a04e'],['#a89c88','#9a8e7a']],
    pond:['#7ad0e8','#3a9ad0','#2068a8'],
    scatter(M,c){ const r=c.r;
      if(r<0.12&&c.clear(1.6)) M.put(M.flora,w20mpTopiary(c.R),c.x,c.y,c.z,0.6+c.r2*0.2,0.15);
      else if(r<0.17&&c.clear(1.6)){ M.put(M.land,w20mpLampPost(),c.x,c.y,c.z,0.7); M.glow.push([c.x-0.1,c.y+0.72,c.z-0.1,0.2,0.18,0.2,'#ffe0a0']); if(c.r2<0.5) M.lamp(c.x,c.y+0.8,c.z+0.2,0xffd27a,1,5); }
      else if(r<0.21&&c.clear(1.8)) M.put(M.land,w20dBust(c.R),c.x,c.y,c.z,0.6);
      else if(r<0.24) M.put(M.land,w20dBench(),c.x,c.y,c.z,0.6);
      else if(r<0.26&&c.clear(1.8)) M.put(M.flora,w20mpRexHedge(),c.x,c.y,c.z,0.6,0.1);
      else if(r<0.4) M.put(M.flora,dFlower(pick(c.R,['#ff8fc7','#ffe14d','#ffffff','#b58cff','#ff6a5a'])),c.x,c.y,c.z,0.7,1);
      if(r>0.92) M.mote({kind:1,x:c.x,y:c.y+0.5+c.r2*0.6,z:c.z,col:'#fff3c8',size:0.04,span:0.6,rate:0.3+c.r2*0.3}); },
    landmark(M,x,y,z){ M.put(M.land,w20mpMuseum(),x,y,z,1.2); M.put(M.glow,w20mpMuseumGlow(),x,y,z,1.2); M.lamp(x,y+1.2,z+1.8,0xffd27a,1.6,8); M.lamp(x,y+2.4,z,0xffe0a0,1.1,6); }
  }});
