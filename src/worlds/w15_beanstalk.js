/* ================= World 15: Beanstalk Heights ================= */
/* A giant's kitchen garden, and the beanstalk that grows out of it, at the end of the Wildwood. The first two levels
   are the garden at hero height: cabbages like cottages, flowerpots like towers, watering cans the size of barns, bean
   canes, seed packets on sticks. Then the beanstalk itself: leaves for ledges, branches of stalk, sap that sticks,
   leaves that let go, tendrils to swing on and pea-pods that fire you upward, up through the clouds to a cabbage patch
   on the top, where Colonel Munch the caterpillar is eating it, and where somebody has been locked away in the
   giant's rockery. Dugg the mole, Buzzby the bumblebee, Gloop (here a blob of strawberry jam), a garden toad and
   ladybirds share the garden with its own creatures: Trudge the snail, whose shell is a step once he is in it; the
   greenfly, a swarm that scatters when stomped and gathers again; and Podge the pea-pod, who spits peas along the
   ground. The seeds of dandelion clocks ride the wind high up, to bounce across. */

/* ---------- the tune ---------- */
/* @song */
/* D mixolydian, a jig in six-eight: a fiddle (a sawtooth through a closing filter) saws the tune, a banjo of plucked
   triangles rolls the chords, the bass goes oom-pah on the dotted beats and a bodhran of toms and a wood block drives
   it. The B part climbs a rung at a time, as a beanstalk tune should, and drops home with the flat seventh. */
SONGS.beanstalk=(()=>{
  const a1='D5 - A4 D5 E5 F#5  G5 F#5 E5 D5 - B4  C5 - A4 C5 D5 E5  D5 C5 A4 G4 - A4 ';
  const a='' +a1+'D5 - A4 D5 E5 F#5  G5 - A5 B5 A5 G5  F#5 E5 D5 C5 - A4  D5 - - D5 - - ';
  const a2=a1+'A5 - F#5 A5 B5 A5  G5 F#5 E5 C5 - E5  D5 E5 F#5 E5 C5 A4  D5 - - - . . ';
  const b='A5 - B5 C6 - A5  B5 - G5 A5 - F#5  G5 - E5 F#5 - D5  E5 C5 A4 C5 E5 G5  A5 - B5 C6 - D6  C6 A5 G5 A5 - F#5  G5 F#5 E5 D5 C5 A4  D5 - - D5 E5 F#5 ';
  /* a tin whistle that only joins in for the climb */
  const w0='. . . . . .  '.repeat(8), wb='E6 - - - - -  D6 - - - - -  B5 - - - - -  C6 - - - - -  E6 - - - - -  E6 - - D6 - -  B5 - - A5 - -  F#5 - - - . . ';
  const ch='D G C C D G C D  D G C C D C Am D  Am G Em C Am D C D  D G C C D C Am D';
  const d1='l . w m . w ', d2='l r w m r w ', df='l l m m l m ', dx='lk . w m . w ';
  const dA=dx+d1+d2+d1+d1+d2+d1+df;
  return song({key:'D mixolydian',bpm:116,spb:3,bpb:2,ec:0.5,fb:0.28},
    [{w:'sawtooth',v:0.05,lp:[5,1.6],q:1.5,vib:12,s:0.55,a:0.012,g:0.92,e:1,r:0.3,pan:-0.12},a+a2+b+a2],
    [{w:'sine',v:0.045,vib:16,s:0.85,a:0.06,g:1,e:1,r:0.5,pan:0.32},w0+w0+wb+w0],
    [{w:'triangle',v:0.06,h:3,g:0.35,lp:[8,2],pan:0.38},musArp(ch,6,'1 5 8 3^ 8 5','A3')],
    [{w:'triangle',v:0.25,g:0.7},musArp(ch,6,'1 . . 5 . .','D2')],
    [{dr:1,v:0.85},dA+dA+dA+dA]);
})();
/* @endsong */

/* ---------- models: the garden ---------- */
const w15Greens=['#5fbf3a','#4aa82e','#7fd655','#3f8f2a'];
/* a cabbage: a heart of pale leaves inside a ring of big floppy dark ones */
function w15dCabbage(R,bit){ const c=['#9ad86a','#86c858','#b4e88a','#6fb24a'], b=[[-4,0,-4,8,5.4,8,c[0]],[-3,5.4,-3,6,1.4,6,c[2]],[-0.3,5.6,-3.1,0.6,1.3,6.2,'#e6f6c8'],[-3.1,5.6,-0.3,6.2,1.3,0.6,'#e6f6c8']];
  for(let i=0;i<9;i++){ const a=i/9*6.283+R()*0.4, r=4.2, s=3.4+R()*1.4; b.push([Math.cos(a)*r-s/2,0.2+R()*0.8,Math.sin(a)*r*0.9-s/2,s,3.6+R()*1.8,s,i%2?c[3]:c[1]],[Math.cos(a)*(r+1.2)-s*0.35,3+R(),Math.sin(a)*(r+1.2)*0.9-s*0.35,s*0.7,0.8,s*0.7,c[3]]); }
  if(bit) b.push([1.4,4.2,2.4,2.4,2.6,2.4,'#3a2a1a'],[-3.8,2.6,2.8,2,1.8,2,'#3a2a1a'],[2.6,5.2,-2,1.6,1.6,1.6,'#3a2a1a']); /* munched */
  return b; }
function w15dPumpkin(){ const o='#ff9a2e',d='#e07a1a',l='#ffc06a'; return [[-5,0,-4,10,6,8,o],[-4,0,-5,8,6,10,d],[-4.5,0.5,-4.5,9,5.4,9,o],[-1,6,4.2,2,0.2,0.4,l],[-3.6,0.6,4.6,0.6,5,0.4,d],[3,0.6,4.6,0.6,5,0.4,d],
  [-0.6,6,-0.6,1.2,2.2,1.2,'#5a7a2a'],[0.6,7.4,-0.5,2.4,0.7,1,'#5a7a2a'],[-3.4,6,-1,3,0.4,2.2,'#6fb24a']]; }
/* a flowerpot of terracotta with a geranium in it */
function w15dPot(c){ const t='#d9774a',d='#a8502e',l='#f2a878'; return [[-3,0,-3,6,5,6,t],[-3.6,5,-3.6,7.2,1.6,7.2,l],[-3.6,4.8,3.4,7.2,0.4,0.4,d],[-2.6,6.6,-2.6,5.2,0.4,5.2,'#5a3a24'],
  [-0.4,6.6,-0.4,0.8,3,0.8,'#3f8f2a'],[-2.4,8,-2,4.8,1.6,4,'#4aa82e'],[-1.8,9.6,-1.4,3.6,2,2.8,c],[-1.2,11.6,-0.8,2.4,0.8,1.6,shade(c,1.2)],[-3,8.6,-0.6,1.4,1,1.2,c]]; }
/* the watering can: galvanised, with a long spout and its rose */
function w15dCan(){ const g='#9fb8c8',d='#7a92a6',l='#d4e4ee'; return [[-5,0,-3.5,10,8,7,g],[-5,7.6,-3.5,10,0.6,7,l],[-4,8.2,-2.5,8,0.4,5,d],[-2,8.6,-0.6,1,4,1.2,d],[1,8.6,-0.6,1,4,1.2,d],[-2,12.2,-0.6,4,1,1.2,d],
  [5,2,-1,2,2,2,g],[6.6,3.4,-0.9,2,2,1.8,g],[8.2,5,-0.8,2,2,1.6,g],[9.8,6.6,-0.8,2,2,1.6,g],[11.2,7.8,-1.6,1.2,3,3.2,l],[-6,2,-0.8,1,6,1.6,d],[-5.4,0,-3.6,10.8,0.6,7.2,d]]; }
/* a packet of seeds on a stick, with a picture of what it grows */
function w15dPacket(R){ const bg=pick(R,['#ffe14d','#7fd0ff','#ff9fc6','#b8f07a']), pic=pick(R,['#ff5a3a','#ff9a2e','#8a4ac9','#e8322a']); return [[-0.4,0,-0.4,0.8,5,0.8,'#c9a46a'],
  [-2.6,4,-0.4,5.2,6.4,0.6,bg],[-2.6,9.6,-0.5,5.2,0.8,0.8,shade(bg,0.8)],[-1.4,5.2,0.2,2.8,2.8,0.2,pic],[-0.3,8,0.2,0.6,1,0.2,'#3f8f2a'],[-2,4.6,0.2,4,0.4,0.2,'#5a3a24']]; }
/* runner beans up a wigwam of canes, with red flowers and hanging pods */
function w15dCanes(R){ const c='#d8c08a',g=w15Greens, b=[];
  for(const q of [[-4,-3,1],[4,-3,-1],[-3,3,1],[3,3,-1]]) for(let y=0;y<20;y+=2) b.push([q[0]+q[2]*y*0.17-0.4,y,q[1]-q[1]*y*0.03-0.4,0.8,2.2,0.8,c]);
  for(let i=0;i<16;i++){ const y=2+R()*16, a=R()*6.28, r=3.6-y*0.15; b.push([Math.cos(a)*r-1,y,Math.sin(a)*r-1,2.2,1.4,2,pick(R,g)]);
    if(R()<0.4) b.push([Math.cos(a)*r,y+1.2,Math.sin(a)*r,0.9,0.9,0.9,'#ff3a2a']); else if(R()<0.4) b.push([Math.cos(a)*r,y-2.2,Math.sin(a)*r,0.7,2.6,0.7,'#6fc44a']); }
  b.push([-1,20,-1,2,0.6,2,'#a8804a']); return b; }
function w15dSunflower(R){ const h=16+R()*8, b=[]; for(let y=0;y<h;y+=2) b.push([-0.5,y,-0.5,1,2.2,1,'#5a9a2e']);
  b.push([0.4,h*0.4,-1,3,0.5,2,'#5fbf3a'],[-3.4,h*0.6,-1,3,0.5,2,'#4aa82e'],[-3,h,-0.6,6,6,1,'#ffc928'],[-2.2,h-0.8,-0.6,4.4,7.6,1,'#ffc928'],[-3.8,h+0.8,-0.6,7.6,4.4,1,'#ffb02e'],[-1.6,h+1.4,0.4,3.2,3.2,0.6,'#6a3a1a'],[-1,h+2,0.9,1,1,0.3,'#8a5a2a']);
  return b; }
function w15dCarrot(R){ const b=[[-1.2,0,-1.2,2.4,1.4,2.4,'#ff8a2e'],[-0.9,1.4,-0.9,1.8,0.5,1.8,'#ffa64a']];
  for(let i=0;i<5;i++){ const a=i*1.26+R(), l=2.5+R()*2; b.push([Math.cos(a)*0.8-0.3,1.6,Math.sin(a)*0.8-0.3,0.6,l,0.6,'#5fbf3a'],[Math.cos(a)*1.4-0.7,1.4+l,Math.sin(a)*1.4-0.7,1.4,0.9,1.4,'#7fd655']); }
  return b; }
function w15dLettuce(R){ const c=['#b4e88a','#9ad86a','#c8f0a0'], b=[[-2.4,0,-2.4,4.8,2.4,4.8,c[1]]]; for(let i=0;i<6;i++){ const a=i*1.05+R()*0.3; b.push([Math.cos(a)*2-1.4,0.4,Math.sin(a)*2-1.4,2.8,2.8+R(),2.8,c[i%3]]); } b.push([-1,2.6,-1,2,1.4,2,'#e6f6c8']); return b; }
function w15dBarrow(){ const r='#e8443a',d='#a82a24',w='#c9a46a',k='#3a3a4a'; return [[-7,3,-3.5,12,1,7,d],[-7,4,-3.5,12,4,0.8,r],[-7,4,2.7,12,4,0.8,r],[-7,4,-3.5,0.8,4,7,r],[4.2,4,-3.5,0.8,4,7,r],[-6.2,4,-2.7,10.4,3,5.4,'#7a5232'],
  [5,0,-1,2.6,2.6,2,k],[5.6,0.6,-1.2,1.4,1.4,2.4,'#6a6a7a'],[-9,4.2,-3,6,0.6,0.6,w],[-9,4.2,2.4,6,0.6,0.6,w],[-4,0,-3,0.6,3,0.6,w],[-4,0,2.4,0.6,3,0.6,w]]; }
/* a garden gnome with a fishing rod, whose fish he has never caught */
function w15dGnome(){ const r='#e8322a',b='#3a6ad0',s='#ffd2b0',w='#ffffff'; return [[-1.6,0,-1.4,3.2,3.4,2.8,b],[-1.8,3.4,-1.6,3.6,0.6,3.2,'#3a2a1a'],[-1.6,4,-1.4,3.2,2.6,2.8,'#4aa82e'],[-1.2,6.6,-1,2.4,2,2.2,s],
  [-1.3,5.2,1,2.6,2,0.6,w],[-0.8,4,1.2,1.6,1.4,0.5,w],[-1.4,8.6,-1.2,2.8,1,2.6,r],[-1,9.6,-0.8,2,1.2,1.8,r],[-0.6,10.8,-0.5,1.2,1.2,1.2,r],[-0.3,12,-0.3,0.6,0.8,0.6,r],
  [-0.6,7.4,1.1,0.4,0.4,0.2,INK],[0.3,7.4,1.1,0.4,0.4,0.2,INK],[-0.2,6.9,1.2,0.5,0.5,0.3,'#ff9b8a'],[1.6,4.4,0,0.4,0.4,0.4,'#7a5232'],[1.9,4.6,0,0.3,5,0.3,'#7a5232'],[2.1,9.4,0,4,0.25,0.25,'#7a5232'],[5.8,4,0,0.15,5.4,0.15,'#e8e8f0']]; }
function w15dTendril(R){ const g='#6fc44a', b=[[-0.3,0,-0.3,0.6,2,0.6,g]]; let x=0,y=2; for(let i=0;i<5;i++){ const a=i*1.4; b.push([x+Math.cos(a)*0.8-0.3,y+Math.sin(a)*0.6,-0.3,0.6,0.6,0.6,g]); y+=0.6; x+=Math.cos(a)*0.4; }
  if(R()<0.5) b.push([0.4,1.2,-1,2.4,0.4,1.6,'#7fd655']); return b; }
function w15dBeanFlower(){ return [[-0.3,0,-0.3,0.6,2.4,0.6,'#4aa82e'],[-1,2.2,-0.8,2,1.2,1.6,'#ff3a2a'],[-0.6,3.2,-0.5,1.2,0.8,1,'#ff6a4a'],[0.8,1,-0.6,2,0.4,1.4,'#5fbf3a']]; }
function w15dDandelion(){ return [[-0.25,0,-0.25,0.5,4.5,0.5,'#7cc244'],[-1.6,4.4,-1.6,3.2,3.2,3.2,'#f6f6ee'],[-2,4.8,-1,4,2.4,2,WHITE],[-1,4.8,-2,2,2.4,4,WHITE],[-0.6,7.6,-0.6,1.2,0.6,1.2,'#ffffff'],[0.8,1,-0.4,2,0.4,1,'#5fbf3a']]; }
function w15dCloudTuft(R){ const b=[], n=3+((R()*3)|0); for(let i=0;i<n;i++){ const s=2.4+R()*2.4; b.push([(i-n/2)*2+R(),0,-s/2+R()-0.5,s,s*0.7,s,i%2?'#ffffff':'#f2f6ff']); } return b; }
function w15dLantern(){ return [[-0.3,0,-0.3,0.6,9,0.6,'#5a4a3a'],[-0.3,9,-0.3,3,0.6,0.6,'#5a4a3a'],[2,6.4,-0.2,0.3,2.6,0.3,'#5a4a3a'],[0.8,3.6,-1.2,2.6,0.4,2.4,'#a85a22'],[0.8,6.6,-1.2,2.6,0.4,2.4,'#a85a22']]; }
/* a giant leaf, for the far view and for the stalk behind the lane */
function w15dLeaf(R,s){ s=s||1; const c=pick(R,w15Greens), b=[]; for(let i=0;i<5;i++){ const w=(5-Math.abs(i-1.5)*1.5)*s; b.push([i*2.4*s,-0.3*i*s,-w/2,2.6*s,0.6*s,w,i%2?c:shade(c,1.08)]); }
  b.push([0,0.1*s,-0.25*s,11*s,0.8*s,0.5*s,'#a8e07a']); return b; }

/* ---------- models: the creatures ---------- */
/* Trudge the snail: his head is on his right, and he turns to face where he goes */
function w15mSnail(){ const s='#d9c49a',d='#b8a070',k='#8a7450'; return [[-4.4,0,-2,8.4,1.6,4,s],[-4.8,0,-1.6,0.8,0.8,3.2,d],[2.6,0.4,-1.6,2.6,3.4,3.2,s],[3,3.8,-1.2,1.6,0.6,2.4,d],
  [3.6,3.8,-1.1,0.5,2.2,0.5,k],[3.6,3.8,0.6,0.5,2.2,0.5,k],[3.1,5.8,-1.5,1.4,1.4,1.4,WHITE],[3.1,5.8,0.2,1.4,1.4,1.4,WHITE],[4.1,6.1,-1.2,0.5,0.8,0.8,INK],[4.1,6.1,0.5,0.5,0.8,0.8,INK],
  [5.2,1.4,-0.8,0.2,0.4,1.6,'#7a3a2a'],[4.2,2.2,1.6,0.8,0.6,0.2,'#ff9b8a']]; }
function w15mShell(){ const o='#e8903a',d='#a8582a',l='#ffc27a'; return [[-3.4,1.4,-2.2,6,5.4,4.4,o],[-4,2.2,-2.2,7.2,3.8,4.4,o],[-2.6,6.8,-2.2,4.4,0.8,4.4,o],[-3.4,1.6,-2.4,6,5,4.8,d],
  [-3,2.2,2.4,5.2,4.2,0.3,d],[-2.2,3,2.6,3.6,2.6,0.3,o],[-1.4,3.6,2.8,2,1.4,0.3,l],[-0.8,4,2.95,0.8,0.6,0.2,d],[-3.8,2.6,-1.6,0.5,3,3.2,l],[-2.2,7.2,-1.4,3,0.4,2.8,l]]; }
function w15mFly(){ return [[-0.8,-0.5,-0.6,1.6,1,1.2,'#8fe04a'],[0.6,-0.3,-0.4,0.6,0.7,0.8,'#5fbf3a'],[0.9,0,-0.45,0.25,0.3,0.2,INK],[0.9,0,0.25,0.25,0.3,0.2,INK],[-0.6,0.5,-0.8,1.1,0.15,0.6,'#e6fff6'],[-0.6,0.5,0.2,1.1,0.15,0.6,'#e6fff6']]; }
/* Podge the pea-pod: two halves on a stalk that part to show the peas, and a face across them */
function w15mPodStalk(){ return [[-0.5,0,-0.5,1,2.6,1,'#3f8f2a'],[-3,0,-1.2,2.6,0.6,2.4,'#4aa82e'],[0.6,0,-1,2.6,0.6,2.2,'#5fbf3a'],[-1.2,2.2,-1.2,2.4,0.8,2.4,'#4aa82e'],[-0.6,2.2,-0.6,1.2,5,1.2,'#c8f0a0'],
  [-0.4,3.2,0.6,0.8,0.8,0.6,'#9ae86a'],[-0.4,5,0.6,0.8,0.8,0.6,'#9ae86a'],[-0.4,6.8,0.6,0.8,0.8,0.6,'#9ae86a']]; }
function w15mPodHalf(sx){ const c=sx<0?'#7fd655':'#6fc44a', d='#4f9a32', b=[[0,0,-1.6,2.6,7.6,3.4,c],[0.4,7.6,-1.2,1.8,1.4,2.6,c],[0.8,9,-0.6,1,1,1.2,d],[0,-0.4,-1.2,2.2,0.6,2.6,d],[2.4,1,-1.4,0.3,6,3,shade(c,1.1)],
  [0.4,4.6,1.8,1.7,1.7,0.3,WHITE],[sx<0?0.6:1.2,4.8,2.05,0.7,1,0.2,INK],[0.3,6.6,1.8,2,0.5,0.3,d],[0.6,3,1.8,1.6,0.4,0.25,'#2a5a1a']];
  return sx<0?mirrored(b):b; }
function w15mPea(){ return [[-1.6,-1.6,-1.6,3.2,3.2,3.2,'#8fe05a'],[-1.9,-1.2,-1.2,3.8,2.4,2.4,'#7fd04a'],[-1,0.4,1.5,1.2,0.9,0.3,'#d4ffb0']]; }
/* shared monsters in this garden's colours: a bumblebee, a ladybird, a dandelion clock, a whirl of leaves, jam */
function w15mBumble(){ const y='#ffc928',k='#2a2018',f='#ffe680'; return [[-2.8,0.6,-2.8,5.6,4.8,5.6,y],[-3,1,-2.6,6,4,1.4,k],[-3,1,1.2,6,4,1,k],[-2.4,5.2,-2.2,4.8,0.8,4.4,f],[-2.4,0.6,2.4,4.8,4.4,1.6,y],
  ...eye(-2,2.6,3.9,1.6,1.6,0.8,0.9,0.7,0.3),...eye(0.4,2.6,3.9,1.6,1.6,0.8,0.9,0.1,0.3),[-0.8,1.4,4,1.6,0.5,0.3,k],[-0.4,1.6,-4.2,0.8,0.8,1.4,'#fff1d0'],
  [-1.4,5.6,2.4,0.4,1.6,0.4,k],[1,5.6,2.4,0.4,1.6,0.4,k],[-1.7,7.1,2.2,1,0.8,0.8,k],[0.7,7.1,2.2,1,0.8,0.8,k],[-3.2,2,-1,0.4,2,2,f],[2.8,2,-1,0.4,2,2,f]]; }
function w15mLadybird(){ const r='#e8322a',k='#1f1a1a',l='#ff6a5a'; const b=[[-3,0.8,-2.6,5.6,2.8,5.2,r],[-2.4,3.6,-2,4.4,0.9,4,r],[-0.2,0.8,-2.7,0.4,3.7,5.4,k],[2.6,0.8,-1.8,1.6,2.4,3.6,k],
  [3.4,1.6,1.8,0.9,1.1,0.2,WHITE],[3.7,1.8,1.95,0.4,0.6,0.15,INK],[2.8,1.6,1.8,0.6,1.1,0.2,WHITE],[-1.8,3.2,-1.4,1.3,1.3,1.3,l]];
  for(const q of [[-2.4,2.4,2.4],[-1.4,4.4,0.8],[1,4.4,-1],[1.4,2.4,2.4],[-2.4,2.4,-2.8],[1.2,2.6,-2.8]]) b.push([q[0],q[1],q[2],1.2,1.2,0.5,k]);
  for(const x of [-2.6,-0.6,1.4]) for(const z of [-2.4,1.8]) b.push([x,0,z,0.6,1.2,0.6,k]); return b; }
function w15mDandelionPuff(){ const w=WHITE,c='#f4f4e8', b=[[-2.6,1,-2.6,5.2,5.2,5.2,c],[-3.2,1.6,-1.8,6.4,4,3.6,w],[-1.8,1.6,-3.2,3.6,4,6.4,w],[-1.8,0.4,-1.8,3.6,6.4,3.6,w],
  [-1.5,3.4,2.6,1,1.2,0.15,INK],[0.5,3.4,2.6,1,1.2,0.15,INK],[-0.6,2.5,2.6,1.2,0.4,0.15,INK],[-2.4,2.6,2.6,0.8,0.5,0.1,'#ffb3c7'],[1.6,2.6,2.6,0.8,0.5,0.1,'#ffb3c7'],[-0.3,-2.4,-0.3,0.6,2.8,0.6,'#7cc244']];
  for(const q of [[-3.8,5,0],[3.2,5.2,0],[-0.4,7,0],[-3.6,1.2,0.4],[3,1.4,-0.4],[0,4,-3.8]]) b.push([q[0],q[1],q[2],0.7,0.7,0.7,'#fffaf0'],[q[0]+0.2,q[1]-0.6,q[2]+0.2,0.25,0.7,0.25,'#d8d0b0']);
  return b; }
function w15mLeafWhirl(){ return recolor(mWhirl(),{'#ffffff':'#eaf8e0','#d9f2ff':'#c8eab0','#a8dcff':'#9fd66a'}).concat([[-4.6,2,0,1.4,0.4,1,'#5fbf3a'],[3.6,4.6,-1,1.4,0.4,1,'#7fd655'],[-2,6.8,1,1.2,0.4,1,'#ffc928']]); }
/* a garden toad, warty and brown, on a Ribbit's rules */
function w15mToad(){ return mRibbit('#a89a52','#6e6230','#efe2a8').concat([[-2.6,3.6,-1.6,0.8,0.5,0.8,'#7e7238'],[1.4,3.8,-2,0.8,0.5,0.8,'#7e7238'],[-0.6,4.2,1,0.7,0.4,0.7,'#7e7238']]); }
/* a dandelion seed riding the wind, for a flock: a puff of down on a stalk, the seed tinted the flock's colour */
function w15mSeed(c){ const w='#ffffff', f='#f2f2e6', b=[[-4.4,1.6,-1.4,8.8,1.6,2.8,f],[-3.4,3.2,-1.2,6.8,1.2,2.4,w],[-1.8,4.4,-1,3.6,0.8,2,w],[-5,0.8,-0.8,1.4,1.4,1.6,w],[3.6,0.8,-0.8,1.4,1.4,1.6,w],
  [-0.25,-4.4,-0.25,0.5,6.2,0.5,'#e8e2c8'],[-0.8,-6.4,-0.7,1.6,2.2,1.4,c||'#c9a46a'],[-0.5,-7.2,-0.4,1,0.9,0.8,shade(c||'#c9a46a',0.75)],[-1.6,2.2,1.4,1,1.1,0.2,INK],[0.6,2.2,1.4,1,1.1,0.2,INK]];
  return b; }
function w15mJam(){ return mGloop('#d8324a','#9a1a30','#ff8a9a').concat([[-0.6,6.2,-0.6,1.2,0.5,1.2,'#5fbf3a'],[-0.2,6.6,-0.2,0.4,0.6,0.4,'#3f8f2a']]); }
/* Colonel Munch: a head in a tin helmet with a moustache to match, a chest with a medal on it, bristly green segments, a tail */
function w15mMunchHead(){ const g='#8fd64a',d='#6fb232',l='#b8ec7a',h='#7a8a62',hl='#97a77f',hd='#5a6a48',m='#efe6d6'; return [
  [-8,0,-7,16,11,14,g],[-9,1,-6,1.2,9,12,d],[-7,11,-6,14,1,12,l],[-6.8,0,6.8,13.6,2,0.5,d],
  [-9.6,10.6,-8.2,19.2,1.3,16.4,hd],[-7.4,11.9,-6.6,14.8,3.6,13.2,h],[-5.6,15.5,-5,11.2,1.2,10,hl],[-3,16.7,-3,6,0.6,6,hl],[-1.2,12.6,6.5,2.4,2.4,0.4,'#ffc928'],[-0.6,13.2,6.85,1.2,1.2,0.2,'#fff3a0'],[3.4,12.2,6.5,2,1.2,0.3,hd],
  ...eye(-7.2,5,7,3.6,3.8,1.7,2,0.2,0.6),...eye(-2.6,5,7,3.6,3.8,1.7,2,0.4,0.6),[-7.4,8.9,7.1,3.8,0.7,0.3,'#3a4a2a'],[-2.8,8.9,7.1,3.8,0.7,0.3,'#3a4a2a'],
  [-10.2,3.2,-4,3,1.6,8,m],[-11.6,2.4,-4.6,2,1.6,2.4,m],[-11.6,2.4,2.2,2,1.6,2.4,m],[-10.4,2,-2.6,1.6,1.2,5.2,'#d8ccb8'],[-9.8,4.6,-1,1.6,1.4,2,'#5a8a2a'],
  [-10.4,0,-4.2,2.4,1.8,1.6,'#4a6a22'],[-10.4,0,2.6,2.4,1.8,1.6,'#4a6a22'],[-6,3.2,7,2,1.2,0.3,'#ff9b8a'],[0.6,3.2,7,2,1.2,0.3,'#ff9b8a']]; }
function w15mMunchSeg(c){ const d=shade(c,0.82), k='#2a2a1a', y='#ffd23a', b=[[-5,0,-6,10,10,12,c],[-4,10,-5,8,1,10,shade(c,1.1)],[-5.2,4.2,-6.2,10.4,1.6,12.4,y],[-2,6.4,6.1,1.6,1.6,0.3,'#ff7a3a'],[-3,0,-6.6,2,1.6,13.2,d],[1,0,-6.6,2,1.6,13.2,d]];
  for(const z of [-4,-0.8,2.4]) b.push([-0.8,11,z,1.6,2.6,1.6,k],[-0.4,13.6,z+0.4,0.8,1.4,0.8,k]);
  for(const x of [-4,2.4]) b.push([x,7,6,1.4,1.4,1.6,k],[x+0.3,8.4,7,0.8,0.8,1.4,k]);
  return b; }
function w15mMunchChest(){ return w15mMunchSeg('#7fcf3a').concat([[-1.6,3,6.2,3.2,3,0.4,'#ffc928'],[-1,3.6,6.6,2,1.8,0.3,'#fff3a0'],[-1.2,6,6.2,1,2.2,0.4,'#e8322a'],[0.2,6,6.2,1,2.2,0.4,'#3a6ad0']]); }
function w15mMunchTail(){ return scaled(w15mMunchSeg('#8fd64a'),0.8).concat([[-3.6,2,-1,-1.6,2,2,'#6fb232']]); }
function w15mLeafBall(){ return [[-2.6,-2.6,-2.6,5.2,5.2,5.2,'#7fcf4a'],[-3,-1.6,-1.6,6,3.2,3.2,'#6fb232'],[-1.6,-3,-1.6,3.2,6,3.2,'#8fd65a'],[-1,1.4,2.4,2,1.2,0.6,'#b8ec7a'],[1.2,-1.6,2.4,1,1,0.5,'#4f9a32']]; }

/* ---------- the world's own monsters ---------- */
/* Trudge the snail: plods his beat and turns at ledges. Stomped, he goes into his shell, and for a while the shell is
   safe from every side and bounces whoever lands on it. A star, a dash, a roll or a fireball still sees him off. */
defEnemy('beanstalkSnail',{w:1,h:0.85, init(e){ e.vx=-0.75; e.hide=0; },
  mesh(){ const g=new T.Group(), u=g.userData; u.body=vmesh('w15snail',w15mSnail); u.shell=vmesh('w15shell',w15mShell); g.add(u.body,u.shell); return g; },
  touch(e){ const p=player, top=e.y+e.h;
    if(p.star>0||p.dash>0){ killEnemy(e,'flip',sgn(e.x-p.x)); comboScore(e.x,top); return; }
    if(p.vy<0&&p.y>e.y+e.h*0.4&&!p.swim){ stompBounce(top); soundAt(e.x); if(e.hide<=0){ sfx.stomp(p.combo); comboScore(e.x,top); } else sfx.boing(0,2); e.hide=5; e.vx=e.vx||-0.75; return; }
    if(p.roll){ killEnemy(e,'flip',sgn(e.x-p.x)); comboScore(e.x,top); return; }
    if(e.hide<=0) hurtPlayer(); },
  tick(e,dt){ if(e.hide>0){ e.hide-=dt; const v=e.vx; e.vx=0; walk(e,dt); e.vx=v; return; } if(ledgeAhead(e)) e.vx=-e.vx; walk(e,dt); },
  anim(e,m,dt,time){ const u=m.userData, h=e.hide>0; u.body.visible=!h; u.shell.position.y=h?-1.3*S8:0; m.rotation.y=e.vx>0?0:Math.PI;
    if(h){ m.rotation.z=e.hide<1?Math.sin(time*30)*0.06:0; m.scale.set(1,1,1); } else { m.rotation.z=0; const k=1+Math.sin(time*4+e.x)*0.05; m.scale.set(k,1/k,1); } }});
/* The greenfly: a knot of little green flies that drifts after the hero. Stomp it and it scatters; three seconds later
   it is back together where it began, and can be stomped again, which makes it a stepping stone in the air. */
const W15_FLIES=7;
defEnemy('beanstalkGreenfly',{w:1,h:0.9,stomp:true,fly:true, init(e,d){ e.ox=d.x; e.oy=d.y; e.rx=d.rx===undefined?3:d.rx; e.ry=d.ry===undefined?1:d.ry; e.scat=0; },
  mesh(){ const g=new T.Group(); for(let i=0;i<W15_FLIES;i++) g.add(vmesh('w15fly',w15mFly)); return g; },
  box:e=>e.scat>0?null:[e.y,e.h],
  stomped(e){ e.scat=3; soundAt(e.x); sfx.buzz(); burst(e.x,e.y+0.5,'#8fe04a',8,4,0.08,0.4); },
  tick(e,dt){ if(e.scat>0){ e.scat-=dt; if(e.scat<=0){ e.scat=0; e.x=e.ox; e.y=e.oy; } return; }
    const p=player, tx=clamp(p.x,e.ox-e.rx,e.ox+e.rx), ty=clamp(p.y+0.6,e.oy-e.ry,e.oy+e.ry); e.x+=clamp(tx-e.x,-1,1)*1.4*dt; e.y+=clamp(ty-e.y,-1,1)*1.1*dt; },
  anim(e,m,dt,time){ const s=e.scat, r=s>0?(s>2.4?(3-s)*6:s<0.5?s*5:9):0.42;
    m.position.set(s>0&&s<0.5?e.ox:e.x,s>0&&s<0.5?e.oy:e.y,0);
    m.children.forEach((f,i)=>{ const a=time*(5+i*0.7)+i*0.9; f.visible=r<8.5; f.position.set(Math.cos(a)*r,0.45+Math.sin(a*1.3+i)*r*0.7,Math.sin(a)*r*0.5); f.rotation.y=Math.cos(a)>0?Math.PI:0; f.rotation.z=Math.sin(time*40+i)*0.2; }); }});
/* Podge the pea-pod: stands on its stalk, and when the hero is near on its level it swells, opens and spits two peas
   straight along the ground, low enough to jump. Stomp it while it reloads. */
defEnemy('beanstalkPod',{w:0.9,h:1.15,stomp:true,solo:true, init(e){ e.st=0; e.stT=1+Math.random(); e.dir=-1; e.open=0; e.n=0; },
  mesh(){ const g=new T.Group(), u=g.userData; u.stalk=vmesh('w15podStalk',w15mPodStalk); u.l=vmesh('w15podL',()=>w15mPodHalf(-1)); u.r=vmesh('w15podR',()=>w15mPodHalf(1)); u.l.position.y=u.r.position.y=2*S8; g.add(u.stalk,u.l,u.r); return g; },
  tick(e,dt){ const p=player; walk(e,dt); e.stT-=dt;
    if(e.st===0){ e.open=Math.max(0,e.open-dt*3); e.dir=p.x<e.x?-1:1;
      if(e.stT<=0&&!p.dead&&!p.goal&&Math.abs(p.x-e.x)<9&&Math.abs(p.x-e.x)>1.4&&Math.abs(p.y-e.y)<2.2&&onScreen(e)){ e.st=1; e.stT=0.6; soundAt(e.x); sfx.fuse(); } }
    else if(e.st===1){ e.open=Math.min(1,e.open+dt*2.4); if(e.stT<=0){ e.st=2; e.stT=1; e.n=0; } }
    else { if(e.n<2&&e.stT<=1-e.n*0.55){ throwAt(e.x+e.dir*0.55,e.y+0.4,e.dir*6.4,0,w15mPea,'w15pea',{g:0,r:0.24,col:'#8fe05a',flat:true,life:2.3}); e.n++; if(onScreen(e,1)){ soundAt(e.x); sfx.spit(); } }
      if(e.stT<=0){ e.st=0; e.stT=2.2; } } },
  anim(e,m,dt,time){ const u=m.userData, o=e.open, k=e.st===1?1+(0.6-e.stT)*0.25:1;
    u.l.rotation.z=o*0.32; u.r.rotation.z=-o*0.32; u.l.position.x=-o*0.06; u.r.position.x=o*0.06; m.scale.set(k,1/Math.sqrt(k),k); m.rotation.y=e.dir*0.35; m.rotation.z=e.st===0?Math.sin(time*2+e.x)*0.05:0; }});

/* ---------- the boss ---------- */
/* Colonel Munch: a caterpillar as long as a bus, in a tin helmet. He humps along the floor toward the hero (his body
   bristles from end to end and is not to be touched), stops a few tiles off, puffs his cheeks and spits balls of
   chewed leaf, then rears up and crashes his head down a step further on: the crash sends a shockwave along the floor
   both ways, to be jumped. Then his head is on the floor and he sees stars: that is the moment to stomp it. Hit, he
   backs off down the arena and comes again. From halfway he spits three, and crashes twice before he is dizzy. */
const W15_SEGS=7;
function w15MunchSeg(e,i){ const k=i<3?[0.7,0.4,0.14][i]:0; return [e.x+1.55+i*1.15,e.y+e.lift*3.2*k]; }
function w15Spit(e){ const p=player, x=e.x-1.3, y=e.y+e.lift*3.2+1, T=0.8, tx=p.x+(Math.random()-0.5)*0.8, ty=p.y+0.4;
  throwAt(x,y,clamp((tx-x)/T,-11,1),(ty-y+13*T*T)/T,w15mLeafBall,'w15leafball',{r:0.42,col:'#8fd65a'}); soundAt(e.x); sfx.spit(); }
defBoss('munch','Colonel Munch','Colonel Munch has eaten his last leaf, and a boulder in the giant\'s rockery turns out to be Rocko!',{
  init(e,d){ bossInit(e,d); e.w=2; e.h=1.5; e.st='hump'; e.stT=2.5; e.dir=-1; e.lift=0; e.ph=0; e.spits=0; e.slam=0; e.spiky=true; },
  box:e=>[e.y+e.lift*3.2,e.st==='dizzy'?1.15:1.5],
  mesh(){ const g=new T.Group(), u=g.userData; u.head=vmesh('w15munchHead',w15mMunchHead); g.add(u.head); u.seg=[];
    for(let i=0;i<W15_SEGS;i++){ const s=i===0?vmesh('w15munchChest',w15mMunchChest):i===W15_SEGS-1?vmesh('w15munchTail',w15mMunchTail):vmesh('w15munchSeg'+(i%2),()=>w15mMunchSeg(i%2?'#8fd64a':'#7fcf3a')); g.add(s); u.seg.push(s); }
    return g; },
  tick(e,dt){ const p=player, rage=(e.hp0-e.hp)/e.hp0; e.inv=Math.max(0,e.inv-dt); e.stT-=dt; e.vx=0;
    if(e.st==='walk') e.st='hump';
    if(e.st==='hump'){ e.ph+=dt*(6+rage*3); e.lift=0; e.vx=-(2.3+rage*1.5)*(0.3+0.9*Math.max(0,Math.sin(e.ph)));
      if(e.x-p.x<5.6||e.stT<=0||e.x<=e.x0+0.05){ e.st='aim'; e.stT=0.6; e.spits=rage>=0.5?3:2; soundAt(e.x); sfx.chomp(); } }
    else if(e.st==='aim'){ if(e.stT<=0){ w15Spit(e); e.spits--; if(e.spits>0) e.stT=0.5; else { e.st='rear'; e.stT=0.95-rage*0.2; e.slam=0; soundAt(e.x); sfx.croak(); } } }
    else if(e.st==='rear'){ e.lift=Math.min(1,e.lift+dt*2.6); if(e.stT<=0) e.st='crash'; }
    else if(e.st==='crash'){ e.vx=-9; e.lift=Math.max(0,e.lift-dt*7);
      if(e.lift<=0){ e.vx=0; e.slam++; shockwave(e.x-0.3,e.y); shake(0.35); jolt(0.012); soundAt(e.x); sfx.clonk(); dust(e.x-1,e.y,4,-1); dust(e.x+1,e.y,4,1); burst(e.x-1,e.y+0.4,'#7fcf4a',6,4,0.12,0.5);
        if(rage>=0.5&&e.slam<2){ e.st='rear'; e.stT=0.6; } else { e.st='dizzy'; e.stT=2.6-rage*0.7; } } }
    else if(e.st==='dizzy'){ if(e.stT<=0){ e.st='back'; e.stT=0.45; } }
    else if(e.st==='back'){ e.vx=5.5; e.lift=0; if(e.stT<=0||e.x>=e.x1-0.05){ e.st='hump'; e.stT=3; } }
    e.spiky=e.st!=='dizzy';
    bossMove(e,dt);
    /* the body: bristles from end to end */
    if(!p.dead&&e.inv<0.6) for(let i=0;i<W15_SEGS;i++){ const s=w15MunchSeg(e,i); if(Math.abs(p.x-s[0])<0.6+p.w/2-0.06&&p.y<s[1]+1.4&&p.y+p.h>s[1]+0.05){ hurtPlayer(); break; } } },
  hurt(e){ if(e.hp>0){ e.st='back'; e.stT=1.25; e.lift=0; } },
  anim(e,m,dt,time){ const u=m.userData, hump=e.st==='hump', sw=e.st==='aim'?1+Math.min(1,(0.6-e.stT)*2.5)*0.14:1;
    u.head.position.set(0,e.lift*3.2+(hump?Math.max(0,Math.sin(e.ph+0.9))*0.2:0),0);
    u.head.rotation.z=e.st==='dizzy'?Math.sin(time*5)*0.1:-e.lift*0.45; u.head.scale.set(sw,sw,sw);
    for(let i=0;i<W15_SEGS;i++){ const s=u.seg[i], q=w15MunchSeg(e,i), h=hump?Math.max(0,Math.sin(e.ph-(i+1)*0.9))*0.5:0;
      s.position.set(q[0]-e.x,q[1]-e.y+h,0); s.rotation.z=Math.sin(time*3+i)*0.04+(i<2?-e.lift*0.3:0); }
    if(e.st==='dizzy') bossStars(e,time); bossBlink(e,m,time); }});

/* one-way ledges are leaves: a midrib, veins, and a ragged edge */
SEMI_LOOKS.beanstalk=function(g,part){ const c='#5fbf3a',l='#8fdc5a',d='#3f8f2a',v='#a8e07a';
  PX(g,c,0,0,16,16);
  if(part===0){ PX(g,v,0,7,16,2); for(let x=1;x<16;x+=4){ PX(g,l,x,5,2,1); PX(g,l,x+1,4,2,1); PX(g,l,x,10,2,1); PX(g,l,x+1,11,2,1); } PX(g,d,0,0,16,1); PX(g,d,0,15,16,1); return; }
  PX(g,l,0,0,16,1); PX(g,d,0,5,16,3); for(let x=0;x<16;x+=4) PX(g,d,x+2,4,2,1); PX(g,v,0,2,16,1);
  if(part===2){ PX(g,INK,5,1,1,2); PX(g,INK,10,1,1,2); PX(g,INK,6,3,4,1); } };
SEMI_UNDER.beanstalk='#3f8f2a';

/* ---------- the far view ---------- */
/* the beanstalk, or one of its cousins: a twisting stalk of boxes from y0 to y1 with leaves off it, in tiles */
function w15Stalk(S,R,x,z,y0,y1,r,near){ const far=S.far, c=['#4f9a32','#5fae3a','#46902e'];
  let k=0; for(let y=y0;y<y1;y+=1.6,k++){ const dx=Math.sin(y*0.12+x)*r*0.7; far.push([x+dx-r/2,y,z-r/2,r,1.75,r,c[k%3]]); if(k%3===0) far.push([x+dx-r/2-0.25,y+0.6,z-r/2+0.3,0.3,0.5,r-0.6,'#7fcf4a']);
    if(k%4===2){ const s=r*(near?0.2+R()*0.08:0.4+R()*0.15), side=(k>>2)%2?1:-1, lx=x+dx+side*r/2+(side<0?-s*11:0), ly=y+0.6;
      for(const b of w15dLeaf(R,s)) far.push([side<0?lx+s*11-b[0]-b[3]:lx+b[0],ly+b[1],z+b[2]-(near?0.8:0),b[3],b[4],b[5],b[6]]); }
    if(k%5===1&&r>1.5) far.push([x+dx+r/2,y+0.3,z-0.2,1.4,0.35,0.35,'#7fcf4a'],[x+dx+r/2+1.2,y+0.3,z-0.2,0.35,1.2,0.35,'#7fcf4a']); } }
/* the giant's cottage, a long way back: brick, a window with a light in it, a roof, a chimney */
function w15Cottage(S,x,z,w,h,lit){ const far=S.far;
  far.push([x-w/2,-3,z-10,w,h,10,'#c9785a'],[x-w/2-1,h-3,z-11,w+2,1.2,12,'#8a4a3a']);
  for(let k=0;k<6;k++){ const s=w+2-k*(w/6); far.push([x-s/2,h-1.8+k*2.4,z-11+k*1.5,s,2.4,12-k*3,k%2?'#6a4a5a':'#5a3a4a']); }
  far.push([x+w*0.22,h+6,z-6,3.4,9,3.4,'#a8604a'],[x+w*0.22-0.4,h+15,z-6.4,4.2,1,4.2,'#8a4a3a']);
  for(const wx of [-w*0.3,w*0.12]){ far.push([wx+x-4.4,h*0.35-0.4,z+0.05,8.8,8.8,0.4,'#f4ece0']); (lit?S.glowFar:far).push([wx+x-4,h*0.35,z+0.3,8,8,0.2,lit?'#ffd27a':'#9fc8e0']); far.push([wx+x-0.3,h*0.35,z+0.5,0.6,8,0.3,'#f4ece0'],[wx+x-4,h*0.35+3.7,z+0.5,8,0.6,0.3,'#f4ece0']); }
  far.push([x-3,-3,z+0.05,6,h*0.55,0.4,'#4a7a3a'],[x+1.6,h*0.25-3,z+0.5,0.8,0.8,0.3,'#ffc928']);
  for(let k=0;k<4;k++) S.soft.push([x+w*0.22+k*1.6-1,h+16.5+k*2.4,z-5,2.4+k,2,2.4+k,'#e8e4ea']); }
/* the kitchen garden: hedges and hills, the cottage, a greenhouse, a beanstalk in the distance, the fence, and on the
   bed behind the lane the giant's own vegetables, canes and tools */
function w15GardenView(S,R,top){ const W=S.W, far=S.far, lit=!!TH.lit, base=0;
  for(let x=-80;x<W+80;x+=26+R()*30) hill(far,x,6+R()*10,-70-R()*30,22+R()*20,pick(R,['#5aa84a','#4f9a42','#62b052']),R,false);
  for(let i=0;i<Math.max(1,Math.round(W/170));i++) w15Cottage(S,W*(0.18+0.64*R())+i*40,-58-R()*8,26+R()*6,20+R()*4,lit);
  { const x=W*(0.65+R()*0.25); w15Stalk(S,R,x,-88,-3,(top||0)+70,3.2,false); for(let k=0;k<9;k++) S.soft.push([x-9+R()*14,(top||0)+64+R()*7,-90-R()*4,7+R()*5,3+R()*2,5,k%2?'#ffffff':'#eef4fb']); }
  /* hedge and greenhouse */
  for(let x=-40;x<W+40;x+=9+R()*5){ const h=5+R()*2.5; far.push([x,base-2,-52,9.4,h,5,'#3f8a3a'],[x+0.5,base-2+h,-51.6,8.4,1,4.2,'#4a9a42']); }
  for(let i=0;i<Math.max(1,Math.round(W/120));i++){ const x=W*(0.1+0.8*R()), z=-34, w=16, h=11;
    far.push([x-w/2,base-2,z-6,w,1.2,6,'#c9b49a']); for(let k=0;k<=4;k++) far.push([x-w/2+k*w/4-0.2,base-0.8,z-0.3,0.4,h,0.4,'#f4f4ee']);
    S.soft.push([x-w/2,base-0.8,z-6,w,h,6,'#7fb8a8']); far.push([x-w/2-0.3,base-0.8+h,z-6.3,w+0.6,0.4,6.6,'#f4f4ee'],[x-w/2,base-0.8+h,z-4,w,2.6,0.3,'#e4f4ec']); }
  /* the lawn, and stretches of fence as tall as a house to the hero */
  far.push([-60,-3,-60,W+120,4.7,52,'#5fae3a']);
  for(let x=-30;x<W+30;){ const run=18+R()*26;
    for(let q=x;q<x+run;q+=2.4){ const h=17+((q*7)|0)%2*0.9; far.push([q,base-2,-44,2.1,h,0.5,((q/2.4)|0)%2?'#c9a46a':'#bf9a5e'],[q+0.5,base-2+h,-44,1.1,0.7,0.5,'#d8b47a']); }
    far.push([x,base+3,-43.5,run,1,0.4,'#a8844e'],[x,base+10,-43.5,run,1,0.4,'#a8844e']); x+=run+16+R()*30; }
  for(let x=-20;x<W+20;x+=12+R()*14) put(S.flora,scaled(w15dSunflower(R),3.4),x*8,(base-1.4)*8,(-28-R()*8)*8,0.12);
  for(let x=-20;x<W+20;x+=18+R()*20) put(S.flora,scaled(w15dCanes(R),3.4),x*8,(base-1.4)*8,(-24-R()*6)*8,0.1);
  /* the raised bed behind the lane, and what grows in it, giant-sized */
  far.push([-40,-3,-17,W+80,5,10,'#5a3a24'],[-40,-3,-7.4,W+80,5.2,0.5,'#b8935a'],[-40,-3,-17.4,W+80,5.2,0.5,'#a8844e']);
  for(let x=-40;x<W+40;x+=1.6) far.push([x,2,-16.6+R()*0.4,0.8,0.15,9,'#4f3322']);
  const hutX=S.L.goal?S.L.goal.x+HUT_DX+2:-999;
  for(let x=-16;x<W+16;x+=6+R()*7){ const z=(-11-R()*4)*8, q=R(), y=2*8; if(Math.abs(x-hutX)<10) continue;
    if(q<0.32) put(S.near,scaled(w15dCabbage(R),3.8),x*8,y,z);
    else if(q<0.44) put(S.near,scaled(w15dPumpkin(),3.6),x*8,y,z);
    else if(q<0.56) put(S.near,scaled(w15dLettuce(R),4.4),x*8,y,z);
    else if(q<0.66) put(S.near,scaled(w15dCan(),3),x*8,y,z);
    else if(q<0.76) put(S.near,scaled(w15dPot(pick(R,['#ff3a5a','#ff7aa8','#ffffff'])),3.4),x*8,y,z);
    else if(q<0.9) put(S.flora,scaled(w15dCarrot(R),4.4),x*8,y,z,0.3);
    else put(S.near,scaled(w15dPacket(R),3.8),x*8,y,z); } }
/* the stalk behind the lane, for the levels that climb it */
function w15StalkLane(S,R){ const W=S.W, H=S.H; for(let x=10+R()*20;x<W;x+=40+R()*30) w15Stalk(S,R,x,-9-R()*3,-3,H+8,3.4+R()*0.8,true); }
/* the sky: a sea of cloud below, towers of cloud, beanstalk tops poking through it, and a balloon going over */
function w15CloudSea(S,R,y,cols){ const W=S.W;
  /* rows of puffs, each row a little higher and paler than the one in front, so the sea reads as a floor of cloud */
  [[-12,0],[-22,1],[-34,2],[-50,3],[-70,4],[-96,5]].forEach(([z,k])=>{ const c=cols[Math.min(cols.length-1,k)], c2=mixc(c,'#ffffff',0.12), yy=y+k*0.6;
    for(let x=-70;x<W+70;){ const w=5+R()*6, h=1+R()*2.2, zz=z-1-R()*3; S.soft.push([x,yy-3,zz-2,w,3+h*0.4,4,c],[x+w*0.15,yy-1,zz-1.6,w*0.7,1+h,3.2,c2],[x+w*0.3+R()*w*0.2,yy+h*0.6,zz-1.2,w*0.35,0.6+h*0.6,2.4,mixc(c2,'#ffffff',0.1)]); x+=w*(0.6+R()*0.3); } });
  for(let x=-60;x<W+60;x+=40+R()*40){ const z=-66-R()*30, n=3+((R()*4)|0); for(let k=0;k<n;k++){ const s=10-k*1.5+R()*2; S.soft.push([x-s/2+R()*3,y+k*2.8,z-s/2,s,3.2,s,mixc(cols[cols.length-1],'#ffffff',k*0.06)]); } } }
function w15Balloon(S,R,y){ const W=S.W, g=new T.Group(), c=pick(R,['#ff5a5a','#ffc928','#7a6ad0']);
  const m=new T.Mesh(geo('w15balloon'+c,()=>{ const b=[]; for(let k=0;k<8;k++){ const s=[6,9,11,12,12,11,9,6][k]; b.push([-s/2,10+k*2,-s/2,s,2,s,k%2?c:'#ffffff']); } b.push([-0.2,4,-0.2,0.4,6,0.4,'#7a5232'],[-3,0,-3,0.3,10.4,0.3,'#7a5232'],[2.7,0,2.7,0.3,10.4,0.3,'#7a5232'],[-2.4,0,-2.4,4.8,3.6,4.8,'#b8935a'],[-2.6,3.4,-2.6,5.2,0.5,5.2,'#8a6a3a']); return b; },1),MAT.vox);
  const x0=R()*W, z=-30-R()*20, sp=0.6+R()*0.4; m.scale.setScalar(0.35); world.add(m);
  critters.push({tick(dt,time){ m.position.set(((x0+time*sp)%(W+80))-40,y+Math.sin(time*0.4)*1.5,z); m.rotation.y=Math.sin(time*0.2)*0.3; }}); }
/* butterflies, bees and birds, for the scenery to move about */
function w15Butterflies(S,R,y0,y1){ const W=S.W;
  for(let i=0;i<Math.ceil(W/30);i++){ const c=pick(R,['#ffe14d','#ffffff','#ff9a3d','#7fdcff','#ff8fc7']), g=new T.Group(), wl=new T.Mesh(geo('w15flutL'+c,()=>[[-3,-1.4,-0.1,3,2.8,0.2,c],[-2,-0.8,0.1,1.4,1.4,0.1,shade(c,0.75)]]),MAT.vox), wr=new T.Mesh(geo('w15flutR'+c,()=>[[0,-1.4,-0.1,3,2.8,0.2,c],[0.6,-0.8,0.1,1.4,1.4,0.1,shade(c,0.75)]]),MAT.vox);
    g.add(wl,wr); const x0=R()*W, yy=y0+R()*(y1-y0), z=-1.8-R()*3, ph=R()*9, sp=0.5+R()*0.5; g.position.set(x0,yy,z); g.scale.setScalar(0.5); world.add(g);
    critters.push({tick(dt,time){ g.position.x=x0+Math.sin(time*sp+ph)*3; g.position.y=yy+Math.sin(time*sp*2.3+ph)*0.6; g.rotation.y=Math.cos(time*sp+ph)>0?0.5:-0.5; const f=Math.sin(time*16+ph)*1.1; wl.rotation.y=f; wr.rotation.y=-f; }}); } }
function w15Birds(S,R,y0,y1){ const W=S.W;
  for(let i=0;i<Math.ceil(W/50)+1;i++){ const g=new T.Group(), body=new T.Mesh(geo('w15bird',()=>[[-2,-1,-1,4,2,2,'#5a4a6a'],[2,-0.4,-0.4,1.4,0.8,0.8,'#ffb02e']]),MAT.vox),
      wl=new T.Mesh(geo('w15birdL',()=>[[-4,0,-1,4,0.4,2,'#4a3a5a']]),MAT.vox), wr=new T.Mesh(geo('w15birdR',()=>[[0,0,-1,4,0.4,2,'#4a3a5a']]),MAT.vox);
    wl.position.x=-0.2; wr.position.x=0.2; g.add(body,wl,wr); const x0=R()*W, yy=y0+R()*(y1-y0), z=-14-R()*20, rad=4+R()*6, sp=0.3+R()*0.2, ph=R()*6.28; g.scale.setScalar(0.9); world.add(g);
    critters.push({tick(dt,time){ const a=time*sp+ph, f=Math.sin(time*6+ph)*0.7; g.position.set(x0+Math.cos(a)*rad,yy+Math.sin(a*0.7)*1.2,z+Math.sin(a)*rad*0.3); g.rotation.y=Math.atan2(-Math.sin(a),0.3*Math.cos(a)); wl.rotation.z=f; wr.rotation.z=-f; }}); } }

THEMES.beanstalk={ music:'beanstalk', air:'birds', w15v:'garden',
  sky:['#5aa8f0','#bfe4ff','#fff2d6'], skyMid:0.5, glowCol:0xfff1c8, sunGlow:0.85, cloud:0.45, cloudShade:'#dfe8f4', cloudY:0.7, spokes:0.3,
  fog:0xe6f0e0, fogNear:20, fogFar:160,
  hemiSky:0xffffff, hemiGround:0xc8d8b0, hemiI:0.62, sunI:0.72, sunCol:0xfff4dc, sunDir:[-0.45,0.76,0.5],
  top:'#6fcf4a', topS:['#7fd85a','#62c23f','#86dc62','#9ae878'], dirt:'#7a5232', dirtS:['#6a4428','#8a6040','#5f3c24'], cap:'#6fcf4a', capL:'#a8ec7a', capD:'#3f9a32',
  brick:['#d9774a','#a04a2a','#f2a878'], hard:['#c9a46a','#ecd29a','#8a6a3a'], pipe:['#5fbf4a','#b4ee8a','#2f8a2a','#173f14'],
  semi:'beanstalk', plat:['#7fcf4a','#3f8a2e'], dust:'#e8dcc0', back:-6, fringe:['#7fd85a','#5fbf3a','#ffe14d','#a8ec7a'],
  liquid:{kind:'water',a:'#3a9ab8',b:'#e6fbff',op:0.8,far:60,mirror:0.5}, pool:{kind:'water',a:'#48a8c8',b:'#eafcff',op:0.6},
  bounce:{kind:'cap',cols:['#e8443a','#ff8a7a','#a82a24']}, bounceCol:'#ffe0d8', sticky:['#c99a2e','#f2d27a','#8a5a12'], stickyCol:'#d8a840',
  geyser:['#a8e4ff','#f2fdff'], scale:['#d9774a','#9a4a2a'], heapCol:'#6a4428', crack:['#b9a68a','#e0d2b8','#857560'],
  disc:['#ffe14d','#fff3a0','#e08a12'], bloom:0.9, hi:0.15, rays:0.3, grade:{shadow:[0.97,0.98,1.04],high:[1.04,1.02,0.96]},
  skins:{buzz:w15mBumble,skitter:w15mLadybird,puff:w15mDandelionPuff,whirl:w15mLeafWhirl,gloop:w15mJam,ribbit:w15mToad,kite:w15mSeed},
  stackCols:['#ff8a2e','#ffc928','#7fd655'], kiteCols:['#ffe14d','#ff9fc6','#ffffff','#b8f07a','#ffb02e'],
  rope:['#6fc44a','#3f8f2a','#ffe14d'], bumper:['#8fe05a','#ffffff','#ffc928'], door:['#7a5232','#5fae3a','#ffc928'],
  looks:[null,
    /* 2: watering day in the beds, at noon: a high sun, a sky full of fair-weather cloud, the ditches brim-full */
    {sky:['#2a84ea','#9fd2ff','#eefaff'],skyMid:0.52,fog:0xdcefe6,fogNear:22,fogFar:165,sunDir:[-0.25,0.9,0.4],sunI:0.8,hemiI:0.66,cloud:0.62,cloudY:0.64,cloudShade:'#d4e2f2',spokes:0.45,
      liquid:{kind:'water',a:'#2f9ac4',b:'#effdff',op:0.78,far:60,mirror:0.55},pool:{kind:'water',a:'#3aa8d4',b:'#f2feff',op:0.6},grade:{shadow:[0.96,0.98,1.05],high:[1.04,1.03,0.97]}},
    /* 3: up the beanstalk in the golden afternoon: the ground is stalk, the pits are the long drop to the garden */
    {w15v:'stalk',back:-3,sky:['#3f78d0','#e8c898','#ffb878'],skyMid:0.46,fog:0xf0d2aa,fogNear:22,fogFar:170,sunCol:0xffcf98,hemiSky:0xffe8cc,hemiGround:0xb8b080,sunDir:[-0.7,0.42,0.5],glowCol:0xffc070,sunGlow:1,disc:['#ffc23a','#ffe08a','#c8700a'],rays:0.5,
      cloud:0.55,cloudY:0.5,cloudCol:'#fff0d8',cloudShade:'#f0b890',
      top:'#8fdc5a',topS:['#9ae66a','#7fd04a','#a8ec7a','#86d856'],dirt:'#3f8a2a',dirtS:['#36802a','#4a9a32','#2f7a22'],cap:'#8fdc5a',capL:'#c8f4a0',capD:'#2f7a22',fringe:['#a8ec7a','#7fd655','#ff3a2a'],
      liquid:{kind:'void'},grade:{shadow:[1.0,0.95,1.02],high:[1.08,1.01,0.92]}},
    /* 4: above the clouds at sunset: the ground is cloud, and so are the ledges */
    {w15v:'cloud',sky:['#4a3d9a','#f0806a','#ffd89a'],skyMid:0.42,fog:0xf0b0a0,fogNear:24,fogFar:170,sunCol:0xffc49a,hemiSky:0xffe0d0,hemiGround:0xb89aa8,hemiI:0.6,sunI:0.62,glowCol:0xff9060,sunGlow:1,sunDir:[-0.66,0.42,0.5],
      disc:['#ff9a3d','#ffd27a','#b3520f'],cloud:0.5,cloudCol:'#ffe0c8',cloudShade:'#e08a90',cloudY:0.45,rays:0.5,stars:0.25,
      top:'#fbf6ff',topS:['#f4f0ff','#ffffff','#eee8fc','#f8f4ff'],dirt:'#d8d4f0',dirtS:['#cfc8ec','#e2def6','#c4bce4'],cap:'#ffffff',capL:'#ffffff',capD:'#c4cfe6',fringe:null,semi:'cloud',lip:false,
      liquid:{kind:'void'},grade:{shadow:[1.0,0.92,1.08],high:[1.08,0.99,0.92]}},
    /* 5: the cabbage patch at the top, by moonlight */
    {w15v:'night',lit:true,sky:['#141a46','#3a3a7a','#a87a9a'],skyMid:0.45,fog:0x6a6a9a,fogNear:20,fogFar:150,sunCol:0xc8d0ff,hemiSky:0xb8c4ff,hemiGround:0x6a6088,hemiI:0.62,sunI:0.55,glowCol:0xc0c8ff,sunGlow:0.6,sunDir:[-0.5,0.62,0.5],
      disc:['#fff6e0','#fffdf2','#c9b8e0'],cloud:0.3,cloudCol:'#8a8ac0',cloudShade:'#4a4a80',stars:0.85,shoot:1,rays:0.2,spokes:0,
      top:'#5fb23f',topS:['#6abe48','#58a83a','#72c652','#62b444'],dirt:'#5a3c2a',dirtS:['#4f3424','#664632','#4a3020'],cap:'#5fb23f',capL:'#8fd66a',capD:'#2f7a22',
      liquid:{kind:'void'},grade:{shadow:[0.92,0.95,1.12],high:[1.04,1.0,1.02]}}],
  /* the far view, as the level is: the garden, the stalk, the clouds, or the top at night */
  scenery(S,R){ const W=S.W, H=S.H, v=TH.w15v||'garden', tall=H>24;
    if(v==='garden'||v==='stalk'){ w15GardenView(S,R,tall?H:0); if(v==='stalk') w15StalkLane(S,R); }
    else { const night=v==='night';
      w15CloudSea(S,R,-2,night?['#262650','#2c2c5c','#343468','#3c3c72','#44447c','#4c4c86']:['#f8d8d8','#f4c8cc','#eebcc8','#e8b4c8','#e0acc8','#d8a8c8']);
      for(let x=-40;x<W+40;x+=20+R()*30) w15Stalk(S,R,x,-36-R()*50,-6,8+R()*(tall?H:14),2+R()*1.2,false);
      if(tall) w15StalkLane(S,R);
      if(night){ for(let x=-10;x<W+10;x+=9+R()*9) put(S.near,scaled(w15dCabbage(R,R()<0.5),2.2),x*8,-2*8,(-9-R()*6)*8);
        S.addWeather('firefly',{n:30,cols:['#fff3a0','#d4ff9a']}); }
      else { w15Balloon(S,R,tall?H*0.5:10); w15Balloon(S,R,tall?H*0.8:14); } }
    for(let x=-50;x<W+50;x+=12+R()*12) S.addCloud(x,(tall?R()*H:0)+9+R()*8,-34-R()*40,R,TH.cloudCol&&mixc(TH.cloudCol,'#ffffff',0.5));
    skyDisc(TH.disc,null,tall?H*0.7:14.5);
    if(v==='garden'){ S.addWeather('petal',{n:36,size:[0.1,0.1],vel:[0.35,0.2,0],spin:0.3,cols:['#ffffff','#f6f6ea']}); w15Butterflies(S,R,3,8); }
    else if(v==='stalk'){ S.addWeather('leaf',{n:30,cols:['#7fd655','#5fbf3a','#a8ec7a']}); w15Butterflies(S,R,3,H-4); w15Birds(S,R,10,H+4); }
    else if(v==='cloud'){ S.addWeather('petal',{n:30,size:[0.1,0.1],vel:[0.3,0.25,0],spin:0.3,cols:['#ffffff','#ffe8e0']}); w15Birds(S,R,6,H); }
    for(let x=10;x<W;x+=14+R()*16) S.addShaft(x,(tall?R()*(H-8):0)+5+R()*3,-3.5-R()*2,2.2+R()*2,9,v==='night'?'#c8d0ff':v==='cloud'?'#ffc49a':'#fff1c8',-0.42); },
  /* on the ground: in the garden, vegetables and pots and canes; on the stalk, tendrils and bean flowers; on the cloud,
     tufts and dandelions; at the top, the Colonel's cabbages (some of them half eaten) and lanterns */
  decor(S,D,R){ const r=R(), y=D.ty*8, v=TH.w15v||'garden';
    if(D.wet) return;
    if(v==='stalk'){
      if(r<0.18) put(S.flora,w15dTendril(R),D.jx(),y,D.zb(1.3,4.4),1);
      else if(r<0.3) put(S.flora,w15dBeanFlower(),D.jx(),y,D.zb(1.3,4.4),1);
      else if(r<0.36&&D.free(3)) put(S.near,scaled(w15dPot('#ff3a5a'),0.8),D.jx(),y,D.zb(1.6,4));
      else if(r<0.44) put(S.flora,scaled(w15dLeaf(R,0.5),1),D.jx()-3,y+1,D.zb(1.6,3.6),0.8);
      if(R()<0.16) put(S.flora,scaled(w15dTendril(R),0.6),D.jx(),y,D.zf(),1);
      return; }
    if(v==='cloud'){
      if(r<0.3){ const x=D.jx()/8, z=D.zb(1.6,4.6)/8; for(const b of w15dCloudTuft(R)) S.soft.push([x+b[0]/8,D.ty-0.15+b[1]/8,z+b[2]/8,b[3]/8,b[4]/8,b[5]/8,'#fff4f6']); }
      else if(r<0.42) put(S.flora,w15dDandelion(),D.jx(),y,D.zb(1.3,4.6),1);
      else if(r<0.48) put(S.flora,w15dTendril(R),D.jx(),y,D.zb(1.3,4.4),1);
      if(R()<0.2){ const x=D.jx()/8, z=D.zf()/8; for(const b of w15dCloudTuft(R)) S.soft.push([x+b[0]/16,D.ty-0.15+b[1]/16,z+b[2]/16,b[3]/16,b[4]/16,b[5]/16,'#fff8fa']); }
      return; }
    if(v==='night'){
      if(r<0.1&&D.free(3)&&D.open) put(S.near,w15dCabbage(R,R()<0.6),D.jx(),y,D.zb(2.4,4.6));
      else if(r<0.17&&D.free(3)){ const x=D.jx(), z=D.zb(1.6,3.4); put(S.near,w15dLantern(),x,y,z); S.glow.push([x+0.9,y+4,z-1.1,2.4,2.6,2.2,'#ffc860']); lamps.push({x:x/8+0.25,y:D.ty+0.6,z:z/8,col:0xffb060,power:1.3,reach:7}); }
      else if(r<0.3) put(S.near,w15dLettuce(R),D.jx(),y,D.zb(1.3,4.6));
      else if(r<0.42) put(S.flora,dFlower(pick(R,['#ffffff','#ffe14d','#b58cff'])),D.jx(),y,D.zb(1.2,5),1.2);
      else if(r<0.5) put(S.flora,w15dCarrot(R),D.jx(),y,D.zb(1.3,4.6),0.6);
      if(R()<0.14) put(S.flora,dFlower('#ffffff'),D.jx(),y,D.zf(),1);
      return; }
    if(r<0.05&&D.free(4)&&D.open) put(S.near,w15dCabbage(R),D.jx(),y,D.zb(2.6,4.8));
    else if(r<0.085&&D.free(5)&&D.open) put(S.flora,w15dSunflower(R),D.jx(),y,D.zb(2,4.8),0.25);
    else if(r<0.115&&D.free(5)&&D.open) put(S.flora,w15dCanes(R),D.jx(),y,D.zb(2.8,4.6),0.25);
    else if(r<0.15&&D.free(3)&&D.open) put(S.near,w15dPot(pick(R,['#ff3a5a','#ff7aa8','#ffffff','#b58cff'])),D.jx(),y,D.zb(1.6,4.6));
    else if(r<0.165&&D.free(3)&&D.open) put(S.near,w15dCan(),D.jx(),y,D.zb(2,4.4));
    else if(r<0.18&&D.free(3)&&D.open) put(S.near,w15dBarrow(),D.jx(),y,D.zb(2.4,4.4));
    else if(r<0.186&&D.free(3)&&D.open) put(S.near,w15dGnome(),D.jx(),y,D.zb(1.6,4));
    else if(r<0.23) put(S.near,w15dPacket(R),D.jx(),y,D.zb(1.3,4.6));
    else if(r<0.31) put(S.flora,w15dCarrot(R),D.jx(),y,D.zb(1.3,4.8),0.6);
    else if(r<0.38) put(S.near,w15dLettuce(R),D.jx(),y,D.zb(1.3,4.8));
    else if(r<0.5) put(S.flora,dFlower(pick(R,['#ff8fc7','#ffe14d','#ffffff','#ff5a3a'])),D.jx(),y,D.zb(1.2,5.2),1.2);
    else if(r<0.56) put(S.near,dRock(pick(R,['#c4bfb0','#aaa596'])),D.jx(),y,D.zb(1.2,5));
    const f=R();
    if(f<0.12) put(S.flora,dFlower(pick(R,['#ffffff','#ffe14d'])),D.jx(),y,D.zf(),1);
    else if(f<0.2) put(S.near,scaled(dRock('#b8b0a0'),0.5),D.jx(),y,D.zf()); }
};

/* ---------- the levels ---------- */
/* 15-1: The Kitchen Garden. Morning among the giant's vegetables, meeting the garden one thing at a time: Trudge the
   snail and his shell, mushroom caps, Podge the pea-pod, flowerpots with a flytrap in one, a ditch to cross on a pair
   of hanging pots. The ditches are only water. A rainbow drop over the first ditch, one high on a leaf for a held
   bounce, and one in the root cellar down the pot by the barrow. */
function w15l1(){
  const B=LevelBuilder(264,'beanstalk');
  B.room(0,233).room(238,263,0,15,true);
  B.ground(0,44).ground(50,96).ground(102,150).ground(158,233);
  B.coins(6,3,3).row(10,5,'?M?');
  B.sign(15,'Trudge the snail hides in his shell when stomped. The shell is safe, and good to bounce on.').enemy('beanstalkSnail',22);
  /* a raised bed of cabbages, with a brick or two over it */
  B.ground(26,35,4).row(29,8,'B?B').coins(26,5,2);
  /* the first caps: a hop gets a little, a held bounce gets the leaf and its drop */
  B.sign(37,'Mushroom caps are bouncy. Hold {jump} as you land on one to bounce high.');
  B.row(40,2,'JJ').coinCol(40,5,3).coinCol(41,5,3).row(42,10,'=====').coins(42,11,2).drop(45,11);
  /* the first ditch, with a drop in plain sight over it */
  B.arc(44,5,7).drop(47,6);
  B.sign(53,'Podge the pea-pod spits peas along the ground. Jump them, or stomp him while he reloads.').enemy('beanstalkPod',62);
  B.row(66,5,'?B?');
  /* flowerpots, the middle one with a flytrap in it */
  B.pipe(70,2).pipe(75,4,true).pipe(80,3).coins(75,9,2);
  B.enemy('dugg',86).coins(84,3,2);
  /* for Blorp: a bean cane far taller than a jump, standing in the air, with coins on top */
  B.fill(92,5,92,12,HARD).coinCol(92,13,3);
  B.enemy('buzz',100,8).arc(97,5,5);
  B.enemy('beanstalkSnail',108).row(112,5,'B?BB').enemy('beanstalkGreenfly',118,6);
  B.checkpoint(124);
  B.row(128,5,'?M?').enemy('beanstalkPod',137);
  /* a raised bed with a crate of cracked stone on it: for Tumble, coins inside */
  B.ground(141,146,3).fill(143,3,143,4,CRACK).fill(143,5,146,5,HARD).coinBox(144,3,146,4);
  /* the second ditch, crossed on two pots on one rope; for Pip, coins far out over it */
  B.sign(148,'Two pots on one rope. Stand on one to sink it, and the other rises.');
  B.scales(151,4,155,4,3,2.5).coins(148,11,10);
  B.enemy('beanstalkSnail',164);
  /* thistles: for Rocko, the coins among them */
  B.spikes(168,171).coins(168,3,4);
  B.enemy('beanstalkGreenfly',178,7).row(181,5,'B?B').row(182,9,'i').enemy('gloop',186);
  /* the pot by the barrow goes down to the root cellar */
  B.warp(191,2,'in').enemy('beanstalkPod',196).warp(200,3,'out',true);
  B.row(198,9,'===').coins(198,10,3);
  B.stairs(204,4).fill(208,2,208,5,HARD);
  B.goal(213);
  /* the root cellar: carrots overhead, a cap, a shelf, the third drop and a life */
  B.fill(234,0,237,15,GROUND).ground(238,263).fill(238,2,238,15,HARD).fill(263,2,263,15,HARD);
  B.warp(240,2,'in',true).coinBox(244,3,246,5).row(249,2,'J').coinCol(249,5,3).row(251,9,'====').coins(251,10,2).drop(253,10).row(252,13,'?L?').warp(258,2,'out');
  return B.L;
}
/* 15-2: Watering Day. Noon, and every can in the garden is spouting: ride the spray up a wall of seed trays, cross a
   bed of nettles on three cans that take turns, swim the water butt (a drop under the shelf at its bottom), then a
   lawn of sprinklers with leaves overhead, and a hose up to the potting bench, where a crate with a cracked lid holds
   the third drop. Toads and pea-pods keep the paths. */
function w15l2(){
  const B=LevelBuilder(240,'beanstalk',18);
  B.ground(0,43).ground(57,139).ground(146,240);
  B.coins(6,3,3).row(10,5,'?M?').enemy('beanstalkSnail',19);
  /* a wall of seed trays, and a can to ride up it */
  B.sign(23,'The watering cans will not hurt you. Ride the spray up, then {jump}.');
  B.geyser(30,2,8,4.5).coinCol(30,4,5).fill(33,2,36,8,HARD).coins(33,9,4).row(34,13,'?B?');
  /* the first ditch: two cans on posts, and for Pip coins far out over the water */
  B.fill(47,0,48,2,HARD).geyser(47,3,6,4,0).fill(52,0,53,2,HARD).geyser(53,3,6,4,2).coins(45,13,11).drop(50,9);
  B.enemy('ribbit',61).row(65,5,'B?B');
  /* the nettle bed: three cans on posts that take turns; Rocko can walk the nettles for the coins along them */
  B.sign(68,'Nettles! Hop from can to can.');
  B.spikes(72,95).coins(73,3,4).coins(86,3,4);
  B.fill(76,2,77,3,HARD).geyser(76,4,5,4.5,0).fill(82,2,83,3,HARD).geyser(83,4,5,4.5,1.5).fill(89,2,90,3,HARD).geyser(89,4,5,4.5,3);
  B.coinCol(76,6,3).coinCol(83,6,3).coinCol(89,6,3);
  B.enemy('beanstalkPod',101).enemy('buzz',104,8);
  /* the water butt: up the steps, in, across under the shelf for a drop, and out over the far rim */
  B.stairs(106,5).fill(111,2,111,6,HARD).water(112,2,130,6).fill(131,2,131,6,HARD).stairs(132,4,-1).fill(132,2,132,6,HARD);
  B.fill(117,4,124,4,HARD).drop(121,2).coins(118,2,3).enemy('puffer',115,5,{rx:2}).enemy('puffer',127,4,{rx:2});
  /* for Splosh, coins at the bottom of the butt; for Pogo, a leaf high over it */
  B.coins(125,2,4).row(120,13,'===').coins(120,14,3);
  B.checkpoint(137);
  /* a gap for Zig: two leaves nine tiles apart */
  B.row(141,9,'==').row(152,9,'===').coins(152,10,3);
  B.row(149,5,'?M?').enemy('ribbit',156);
  /* the sprinkler lawn: cans out of step under a run of leaves; toads and a pod below */
  B.geyser(160,2,7,4,0).row(162,9,'=====').geyser(169,2,7,4,2).row(171,9,'=====').coins(172,10,3);
  B.enemy('beanstalkPod',166).enemy('ribbit',175).enemy('beanstalkSnail',178);
  /* for Nutmeg: a Prickle on a shelf of coins */
  B.row(180,6,'HHHHH').enemy('prickle',182,7).coins(180,7,1).coins(184,7,1);
  /* a hose up to the potting bench, and the crate on it with a cracked lid: pound in */
  B.geyser(188,2,9,4.5).coinCol(188,4,6).row(189,10,'HHHHHHHHH').fill(192,11,192,12,HARD).fill(196,11,196,12,HARD).cracked(193,12,195,12).drop(194,11).coins(193,11,1).coins(195,11,1);
  B.row(198,11,'I');
  /* for Tumble: a hollow under the bench, one tile high */
  B.fill(200,3,204,4,HARD).coins(200,2,5);
  B.enemy('buzz',206,9).stairs(208,4).fill(212,2,212,5,HARD);
  B.goal(218);
  return B.L;
}
/* 15-3: Up the Stalk. A climb, all one level tall, from the garden to the first cloud: leaves up to the lowest
   branch, leaves that let go up to the second, a chimney of sap to the third, a tendril to swing across to a leaf, a
   pea-pod that fires you up through the leaves above, and leaves to the top. A fall lands on a branch below. A drop on
   the way, one over a cap on the third branch, and one in a hollow in the stalk, down the pot on the second. */
function w15l3(){
  const B=LevelBuilder(128,'beanstalk',64);
  B.room(0,95).room(100,127,0,15,true);
  B.ground(0,95).fill(96,0,99,63,GROUND);
  B.coins(5,3,3).row(9,5,'?M?').enemy('beanstalkSnail',14);
  /* up the leaves to the first branch */
  B.row(19,5,'===').row(23,8,'===').coins(19,6,3).coins(23,9,3);
  B.fill(28,8,60,9,GROUND);
  B.enemy('beanstalkPod',36,10).row(42,14,'B?B').drop(46,12).enemy('beanstalkSnail',52,10);
  /* for Blorp: a cane standing in the air over the branch; for Pogo, a leaf high over its end */
  B.fill(33,13,33,21,HARD).coinCol(33,22,2).row(29,15,'==').coins(29,16,2);
  /* leaves that let go, up to the second branch */
  B.sign(56,'Some leaves drop a moment after you land. Keep going!',10);
  B.fall(63,12,3).fall(68,15,3).coins(64,14,2).coins(69,17,2);
  B.fill(72,16,95,17,GROUND);
  B.enemy('dugg',76,18).row(78,22,'?B?');
  /* the pot down into the hollow stalk, and back */
  B.warp(80,2,'hollow',false,18).warp(84,3,'back',true,18);
  /* for Pip: coins far out over the drop */
  B.coins(62,23,7);
  /* the sap chimney */
  B.sign(86,'Sap is sticky: kick up between the sap and the stalk.',18);
  B.fill(88,21,88,29,HARD).fill(92,20,92,33,STICKY).coinCol(90,21,6);
  /* the third branch: halfway */
  B.fill(50,32,86,33,GROUND);
  B.checkpoint(80,34).row(74,38,'?M?').enemy('beanstalkGreenfly',62,36).enemy('beanstalkSnail',58,34);
  /* a cap, and a leaf high over it with a drop */
  B.row(66,34,'J').row(67,42,'===').coins(67,43,1).drop(69,43);
  /* a tendril to swing on, out over the drop to a leaf */
  B.sign(52,'Grab the tendril and swing! {jump} lets go.',34);
  B.vine(44,44,9).fill(20,36,33,37,GROUND).coins(37,37,4);
  B.enemy('gloop',28,38);
  /* a pea-pod that fires whoever climbs in up through the leaves */
  B.sign(30,'Climb into the pod, and up you go!',38);
  B.pod(23,39,0,27).row(18,47,'=================').fill(35,46,52,47,GROUND);
  B.row(26,51,'I').enemy('buzz',42,52).enemy('beanstalkPod',48,48).coins(38,49,3);
  /* leaves to the top */
  B.row(54,50,'===').row(57,53,'==').enemy('beanstalkGreenfly',57,57);
  B.fill(60,54,95,55,GROUND);
  B.goal(66,56);
  /* the hollow in the stalk: a cap, a shelf, the third drop */
  B.fill(100,2,100,15,HARD).fill(127,2,127,15,HARD).fill(100,16,127,63,HARD).ground(100,127);
  B.warp(102,2,'hollow',true).coinBox(106,3,108,5).row(111,2,'J').coinCol(111,5,3).row(113,9,'====').coins(113,10,2).drop(115,10).warp(123,2,'back');
  return B.L;
}
/* 15-4: Over the Clouds. Sunset at the top of the stalk, and a run along banks of cloud with nothing under them but
   the long way down. Dandelion seeds on the wind make a bridge to bounce across, a column of warm air lifts you over
   a gap (and higher still, to a drop on a puff of cloud nobody else can see from below), clouds that sag away, and a
   row of peas to bounce over the last gap. A drop over the first gap, and one on a leaf a whirl throws you to. */
function w15l4(){
  const B=LevelBuilder(250,'beanstalk',22);
  B.ground(0,30).ground(36,54).ground(61,82).ground(98,121).ground(134,160).ground(178,200).ground(210,249);
  B.coins(5,3,3).row(9,5,'?M?').enemy('beanstalkSnail',18).row(22,6,'B?B');
  /* the first gap, with a drop over it */
  B.arc(30,5,6).drop(33,7);
  B.enemy('puff',44,6,{rx:2}).enemy('beanstalkPod',50).row(40,6,'?B?');
  /* a cloud that rides up and down in the second gap; for Pip, coins far out over it */
  B.plat(56,3,3,'y',3,1.1).coins(55,11,6);
  B.enemy('beanstalkSnail',68).row(70,5,'B?B').enemy('buzz',74,9);
  /* a whirl of leaves throws whoever touches it up to a leaf with a drop on it */
  B.enemy('whirl',78,2,{rx:1,power:24}).row(76,11,'====').coins(76,12,2).drop(79,12);
  /* the seed bridge */
  B.sign(80,'Dandelion seeds on the wind! Bounce from one to the next.');
  B.flock(83,97,5,1.6,-1,0.5).coins(86,9,3).coins(92,9,3);
  B.checkpoint(104).row(108,5,'?M?').enemy('beanstalkGreenfly',114,6).enemy('ribbit',118);
  /* for Pogo: a puff of cloud high over the bank */
  B.row(100,9,'==').coins(100,10,2);
  /* warm air rising out of the cloud sea: float up, drift over; ride it to the top for the puff with a drop */
  B.sign(119,'Warm air rises here. Let it lift you, then drift across.');
  B.wind(123,0,130,18,0,110).coinCol(126,8,5).row(129,19,'===').drop(130,20);
  B.enemy('beanstalkPod',146).row(140,5,'B?B').enemy('buzz',152,9);
  /* for Nutmeg: a Prickle on a shelf of coins */
  B.row(154,6,'HHHH').enemy('prickle',155,7).coins(157,7,1);
  /* clouds that sag away under you */
  B.fall(163,3,3).fall(168,4,3).fall(173,3,3).coins(169,6,2);
  B.enemy('beanstalkGreenfly',184,6).row(186,5,'?I?').enemy('beanstalkSnail',192);
  /* for Zig: a cloud nine tiles out, with coins on it */
  B.row(181,9,'==').row(192,9,'===').coins(192,10,3);
  /* peas to bounce across the last gap */
  B.bumper(203,2).bumper(207,3).coins(203,6,1).coins(207,7,1);
  B.enemy('ribbit',216).stairs(220,3).fill(223,2,223,4,HARD);
  B.goal(228);
  return B.L;
}
/* 15-5: The Colonel's Cabbage Patch. Moonlight on the top of the beanstalk, lanterns in the rows, and the Colonel's
   patch to cross: half-eaten cabbages to climb, ditches with nothing under them, a tendril over the widest, pots on a
   rope, and every creature of the garden on guard. A drop over a cabbage, one in a hollow cabbage with a cracked
   heart (pound in), one at the top of a cane a cap reaches. Then down the hollow stalk to the Colonel's dining room. */
function w15l5(){
  const B=LevelBuilder(172,'beanstalk',20);
  B.room(0,123).room(126,171);
  B.ground(0,34).ground(40,62).ground(72,90).ground(100,123);
  B.coins(5,3,3).row(9,5,'?M?').enemy('beanstalkSnail',16);
  /* half-eaten cabbages to climb over, a drop over the second */
  B.ground(20,24,4).ground(27,31,6).drop(29,9).enemy('beanstalkGreenfly',29,11).coins(21,5,3);
  B.arc(34,7,6).enemy('beanstalkPod',48).enemy('buzz',52,8).row(44,6,'B?B');
  /* a cap, and a leaf at the top of a cane: the second drop */
  B.row(56,2,'J').coinCol(56,5,3).fill(59,5,59,10,HARD).row(58,11,'===').drop(59,12);
  /* the widest ditch: a tendril over it */
  B.vine(66,13,7).coins(65,5,3);
  B.checkpoint(75).row(78,5,'?M?').enemy('ribbit',81);
  /* for Rocko: thistles with coins among them; for Pogo, a leaf high over them */
  B.spikes(84,87).coins(84,3,4).row(85,9,'==').coins(85,10,2);
  /* pots on a rope over the last ditch */
  B.scales(92,4,96,5,2,2.5);
  B.enemy('dugg',101).enemy('gloop',104);
  /* a hollow cabbage: pound through its cracked heart for the third drop and a life */
  B.ground(107,114,6).clear(108,2,113,4).cracked(110,5,111,5).drop(109,2).coins(111,2,2);
  B.row(108,9,'?L?');
  B.fill(122,2,123,19,HARD).warp(118,2,'arena');
  /* the dining room */
  B.fill(126,2,127,19,HARD).fill(170,2,171,19,HARD).ground(126,171).warp(129,2,'arena',true);
  B.boss(160,134,168,12,'munch');
  return B.L;
}

/* ---------- the island on the map ---------- */
function w15mpStalk(){ const b=[[-8,0,-8,16,1,16,'#6a4428'],[-7,1,-7,14,0.6,14,'#7a5232']], c=['#4f9a32','#5fae3a','#46902e'];
  for(let k=0;k<44;k++){ const y=1.6+k*1.6, dx=Math.sin(k*0.45)*2.4, r=4.2-k*0.05; b.push([dx-r/2,y,-r/2,r,1.7,r,c[k%3]]);
    if(k%4===1){ const s=k%8===1?1:-1, l=4.5-k*0.04; b.push([s>0?dx+r/2:dx-r/2-l*2,y+0.4,-l*0.6,l*2,0.6,l*1.2,'#5fbf3a'],[s>0?dx+r/2:dx-r/2-l*2,y+0.9,-0.2,l*2,0.4,0.4,'#a8e07a']); } }
  return b; }
function w15mpCloud(){ return [[-11,0,-7,22,5,14,'#ffffff'],[-7,4,-5,14,4,10,'#f4f8ff'],[-15,1,-4,6,3.6,8,'#eef4ff'],[9,1,-4,7,3.6,8,'#f4f8ff'],[-4,7.4,-3,8,3,6,'#ffffff']]; }
defWorld({n:15,name:'Beanstalk Heights',theme:'beanstalk',levels:[w15l1,w15l2,w15l3,w15l4,w15l5],
  map:{
    /* lawn, and dug beds of dark earth in stripes on the higher shelf */
    ground:(h,p,x,z)=>[h>=3&&((z|0)%3===0)?['#6a4428','#5f3c24']:p<0.3?['#86dc62','#7fd85a']:['#6fcf4a','#64c442'],['#7a5232','#6a4428']],
    pond:['#58c4ea','#2f95d6','#1f66b0'],
    scatter(M,c){ const r=c.r;
      if(r<0.08) M.put(M.land,w15dCabbage(c.R),c.x,c.y,c.z,0.55+c.r2*0.2);
      else if(r<0.13&&c.clear(2)) M.put(M.flora,w15dCanes(c.R),c.x,c.y,c.z,0.5,0.3);
      else if(r<0.17&&c.clear(2)) M.put(M.flora,w15dSunflower(c.R),c.x,c.y,c.z,0.45,0.3);
      else if(r<0.21) M.put(M.land,w15dPot(pick(c.R,['#ff3a5a','#ffffff','#ff7aa8'])),c.x,c.y,c.z,0.6);
      else if(r<0.23) M.put(M.land,w15dCan(),c.x,c.y,c.z,0.5);
      else if(r<0.3) M.put(M.flora,w15dCarrot(c.R),c.x,c.y,c.z,0.9,0.8);
      else if(r<0.4) M.put(M.flora,dFlower(pick(c.R,['#ff8fc7','#ffe14d','#ffffff'])),c.x,c.y,c.z,0.75,1);
      else if(r<0.46) M.put(M.land,w15dLettuce(c.R),c.x,c.y,c.z,0.8);
      if(r>0.93) M.mote({kind:1,x:c.x,y:c.y+0.5+c.r2*0.6,z:c.z,col:'#ffffff',size:0.04,span:0.8,rate:0.2+c.r2*0.2}); },
    /* the beanstalk itself, going up into a cloud */
    landmark(M,x,y,z){ M.put(M.land,w15mpStalk(),x,y,z,1); M.put(M.soft,w15mpCloud(),x+0.3,y+8.8,z,1); M.put(M.soft,scaled(w15mpCloud(),0.5),x-1.6,y+7.6,z+0.8,1); }
  }});
